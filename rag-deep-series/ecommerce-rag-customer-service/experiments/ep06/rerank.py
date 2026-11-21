"""Rerank frozen EP05 candidates, no FAISS imports and no hidden fallback."""

import hashlib
import importlib.metadata
import json
from pathlib import Path
import time
from datetime import datetime, timezone

import numpy as np
import torch
from sentence_transformers import CrossEncoder

from metrics import scores

ROOT = Path(__file__).resolve().parents[2]


def main():
    input_path = ROOT / "reports/ep05-retrieval.json"
    source = json.loads(input_path.read_text())
    config_path = Path(__file__).with_name("model-config.json")
    config = json.loads(config_path.read_text())
    model_path = ROOT / config["local_dir"]
    if not (model_path / "model.safetensors").is_file():
        raise FileNotFoundError("Run experiments/ep06/download.py first")
    model = CrossEncoder(str(model_path), device=config["device"], local_files_only=True,
                         max_length=config["max_length"], activation_fn=torch.nn.Identity())
    docs = {d["id"]: d for d in source["documents"]}
    cases = []
    for case in source["cases"]:
        for branch in ["dense", "hybrid"]:
            before = [r["id"] for r in case[branch]]
            pairs = [(case["question"], docs[id_]["text"]) for id_ in before]
            started = time.perf_counter()
            values = model.predict(pairs, batch_size=config["batch_size"], show_progress_bar=False,
                                   activation_fn=torch.nn.Identity())
            elapsed = time.perf_counter() - started
            assert len(values) == len(before) and np.isfinite(values).all()
            ranked = sorted(zip(before, values.tolist()), key=lambda row: (-row[1], row[0]))
            after = [id_ for id_, _ in ranked]
            assert set(before) == set(after)
            cases.append({"id": case["id"], "branch": branch, "question": case["question"],
                          "gold_ids": case["gold_ids"], "before": before,
                          "reranked": [{"id": id_, "logit": value} for id_, value in ranked],
                          "before_metrics_3": scores(before, case["gold_ids"]),
                          "after_metrics_3": scores(after, case["gold_ids"]),
                          "predict_seconds_once": elapsed})
    summary = {}
    for branch in ["dense", "hybrid"]:
        rows = [c for c in cases if c["branch"] == branch]
        summary[branch] = {phase: {key: sum(c[phase+"_metrics_3"][key] for c in rows)/len(rows)
                                   for key in ["recall", "rr", "ndcg"]} for phase in ["before", "after"]}
    digest = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
    report = {"created_at": datetime.now(timezone.utc).isoformat(), "model": config,
              "dependencies": {p: importlib.metadata.version(p) for p in ["sentence-transformers", "torch", "transformers"]},
              "scope": "Same fixed candidate sets from EP05; 12 synthetic development queries, no generation or held-out accuracy. Raw identity logits are not probabilities. Timings one pass, not a warmed latency benchmark.",
              "input_sha256": digest(input_path),
              "code_fingerprints": {str(p.relative_to(ROOT)): digest(p) for p in [Path(__file__), config_path, Path(__file__).with_name("metrics.py")]},
              "cases": cases, "summary": summary}
    output = ROOT / "reports/ep06-rerank.json"
    output.write_text(json.dumps(report, ensure_ascii=False, indent=2)+"\n")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
