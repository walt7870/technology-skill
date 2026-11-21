"""Verify frozen inputs, scores, immutable base and real negative-embedding gradient."""

from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path

from peft import LoraConfig
from sentence_transformers import SentenceTransformer
from sentence_transformers.sentence_transformer.losses import MultipleNegativesRankingLoss
import torch

from dataset import batches, validate

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    report = json.loads((ROOT/"reports/ep08-training.json").read_text())
    frozen = json.loads((HERE/"frozen-protocol.json").read_text())
    assert report["freeze_sha256"] == digest(HERE/"frozen-protocol.json")
    assert report["fingerprints"] == frozen["fingerprints"]
    for name, sha in frozen["fingerprints"].items():
        assert digest(ROOT/name) == sha
    validate(frozen["data"])
    assert len(report["steps"]) == 12
    assert report["base_parameters_unchanged"]
    assert report["reload_embedding_max_abs_error"] < 1e-6
    assert report["disabled_embedding_max_abs_error"] < 1e-6
    for name, entry in report["adapter_files"].items():
        assert digest(ROOT/".models/ep08-adapter"/name) == entry["sha256"]
    for name in ["baseline", "trained_rebuilt_index", "wrong_stale_index"]:
        for case in report[name]["cases"]:
            ids = [r["id"] for r in case["ranking"]]
            golds = set(case["gold_ids"])
            assert case["recall1"] == len(golds & set(ids[:1]))/len(golds)
            assert case["recall3"] == len(golds & set(ids[:3]))/len(golds)
    torch.manual_seed(808)
    torch.set_num_threads(4)
    config = report["model"]
    model = SentenceTransformer(str(ROOT/config["local_dir"]), device="cpu", local_files_only=True)
    model.add_adapter(LoraConfig(**report["protocol"]["lora"]))
    model.eval()
    data = frozen["data"]
    lookup = {d["id"]: d["text"] for d in data["documents"]}
    batch = batches(data)[0]
    columns = [["query: "+c["question"] for c in batch], ["passage: "+lookup[c["gold_id"]] for c in batch], ["passage: "+lookup[c["negative_id"]] for c in batch]]
    features = [model.preprocess(texts) for texts in columns]
    embeddings = [model(feature)["sentence_embedding"] for feature in features]
    embeddings[2].retain_grad()
    loss = MultipleNegativesRankingLoss(model, scale=20).compute_loss_from_embeddings(embeddings, None)
    loss.backward()
    negative_gradient = float(embeddings[2].grad.abs().sum())
    assert negative_gradient > 0
    audit = {"created_at": datetime.now(timezone.utc).isoformat(), "input_sha256": {"report": digest(ROOT/"reports/ep08-training.json"), "frozen": digest(HERE/"frozen-protocol.json"), "audit_code": digest(Path(__file__))},
             "scope": "Fingerprints, stored ranking-derived recall, 12 updates, adapter reload/disable and real E5 negative-column autograd. Author-reviewed all 24 synthetic documents/32 gold questions; not independent human annotation or exhaustive metric audit.",
             "negative_gradient_l1": negative_gradient, "negative_rows": len(batch), "candidate_columns": 8,
             "semantic_review": "Single-rule gold and opposite-condition candidates reviewed; shared conditional patterns across business groups limit novelty. No real policy, production or general-domain claims.", "passed": True}
    (ROOT/"reports/ep08-input-audit.json").write_text(json.dumps(audit, ensure_ascii=False, indent=2)+"\n")
    print(json.dumps(audit, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
