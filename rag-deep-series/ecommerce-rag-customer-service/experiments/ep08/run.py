"""Fixed-step CPU adapter training with new-group and known-question regression."""

import argparse
from datetime import datetime, timezone
import hashlib
from importlib.metadata import version
import json
from pathlib import Path
import platform
import threading
import time

import numpy as np
from peft import LoraConfig
import psutil
from sentence_transformers import SentenceTransformer
from sentence_transformers.sentence_transformer.losses import MultipleNegativesRankingLoss
import torch

from dataset import batches, dataset, validate

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
FROZEN = HERE / "frozen-protocol.json"
OUTPUT = ROOT / "reports/ep08-training.json"
ADAPTER = ROOT / ".models/ep08-adapter"
PROTOCOL = {"seed": 808, "epochs": 3, "batch_size": 4, "steps": 12, "lr": 2e-4,
            "weight_decay": 0.01, "scale": 20, "device": "cpu", "dtype": "float32",
            "threads": 4, "lora": {"r": 4, "lora_alpha": 8, "target_modules": ["query", "value"], "lora_dropout": 0, "bias": "none"},
            "selection": "No model selection, early stopping, threshold tuning or rerun after test. All data known to author; fixed disjoint business groups, not a blind benchmark. Validation reported but not used to change hyperparameters. No generation quality claim."}


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def fingerprints():
    return {str(path.relative_to(ROOT)): digest(path) for path in [HERE/"dataset.py", HERE/"run.py", ROOT/"model-config.json", ROOT/"requirements-training.txt", ROOT/"experiments/ep07/frozen-dataset.json"]}


def write(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")


def rank(queries, documents, vectors, query_vectors):
    scores = query_vectors @ vectors.T
    rows = []
    for case, row in zip(queries, scores):
        indices = sorted(range(len(documents)), key=lambda i: (-float(row[i]), documents[i]["id"]))
        gold = set(case.get("gold_ids", [case.get("gold_id")])) - {None}
        ids = [documents[i]["id"] for i in indices]
        found = [i+1 for i, id_ in enumerate(ids) if id_ in gold]
        rows.append({"id": case["id"], "split": case["split"], "question": case["question"], "gold_ids": sorted(gold),
                     "ranking": [{"id": documents[i]["id"], "score": float(row[i])} for i in indices[:5]],
                     "recall1": len(gold & set(ids[:1]))/len(gold) if gold else None,
                     "recall3": len(gold & set(ids[:3]))/len(gold) if gold else None,
                     "rr3": 1/found[0] if found and found[0] <= 3 else (0 if gold else None)})
    summary = {}
    for split in sorted({c["split"] for c in rows}):
        subset = [c for c in rows if c["split"] == split]
        applicable = [c for c in subset if c["gold_ids"]]
        summary[split] = {"questions": len(subset), "with_gold": len(applicable),
                          **{"mean_"+key: sum(c[key] for c in applicable)/len(applicable) for key in ["recall1", "recall3", "rr3"]}}
    return {"cases": rows, "summary": summary}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("phase", choices=["freeze", "run"])
    args = parser.parse_args()
    if args.phase == "freeze":
        if FROZEN.exists():
            raise ValueError("Protocol exists; do not replace after seeing outputs")
        data = dataset()
        validate(data)
        write(FROZEN, {"created_at": datetime.now(timezone.utc).isoformat(), "data": data,
                       "protocol": PROTOCOL, "fingerprints": fingerprints()})
        print("Frozen", digest(FROZEN))
        return
    frozen = json.loads(FROZEN.read_text())
    if frozen["fingerprints"] != fingerprints() or frozen["protocol"] != PROTOCOL:
        raise ValueError("Input/code changed after freeze")
    if OUTPUT.exists() or ADAPTER.exists():
        raise ValueError("Keep first-run evidence and weights; do not overwrite")
    data = frozen["data"]
    validate(data)
    regression = json.loads((ROOT/"experiments/ep07/frozen-dataset.json").read_text())["data"]
    torch.manual_seed(PROTOCOL["seed"])
    torch.set_num_threads(PROTOCOL["threads"])
    config = json.loads((ROOT/"model-config.json").read_text())["embedding"]
    model = SentenceTransformer(str(ROOT/config["local_dir"]), device="cpu", local_files_only=True)
    def encode(texts, prefix):
        model.eval()
        return model.encode([prefix+t for t in texts], batch_size=4, normalize_embeddings=True, convert_to_numpy=True, show_progress_bar=False)
    docs, cases = data["documents"], data["cases"]
    old_docs, old_cases = regression["documents"], regression["cases"]
    base_docs = encode([d["text"] for d in docs], "passage: ")
    base_queries = encode([q["question"] for q in cases], "query: ")
    old_base_docs = encode([d["text"] for d in old_docs], "passage: ")
    old_base_queries = encode([q["question"] for q in old_cases], "query: ")
    baseline = rank(cases, docs, base_docs, base_queries)
    old_baseline = rank(old_cases, old_docs, old_base_docs, old_base_queries)
    model.add_adapter(LoraConfig(**PROTOCOL["lora"]))
    parameters = {n: p for n, p in model.named_parameters() if p.requires_grad}
    assert parameters and all("lora_" in name for name in parameters)
    before = {n: p.detach().clone() for n, p in parameters.items()}
    def frozen_hash():
        result = hashlib.sha256()
        for name, parameter in model.named_parameters():
            if name not in parameters:
                result.update(name.encode())
                result.update(parameter.detach().contiguous().numpy().tobytes())
        return result.hexdigest()
    base_hash = frozen_hash()
    initial = encode([q["question"] for q in cases], "query: ")
    assert np.max(np.abs(initial-base_queries)) < 1e-6
    lookup = {d["id"]: d["text"] for d in docs}
    loss_function = MultipleNegativesRankingLoss(model, scale=PROTOCOL["scale"])
    optimizer = torch.optim.AdamW(parameters.values(), lr=PROTOCOL["lr"], weight_decay=PROTOCOL["weight_decay"])
    training_rows = batches(data, PROTOCOL["batch_size"])
    process = psutil.Process()
    samples, stop = [process.memory_info().rss], threading.Event()
    def sample_memory():
        while not stop.wait(0.05):
            samples.append(process.memory_info().rss)
    sampler = threading.Thread(target=sample_memory, daemon=True)
    sampler.start()
    steps, started = [], time.perf_counter()
    try:
        for epoch in range(PROTOCOL["epochs"]):
            for batch in training_rows:
                model.train()
                columns = [["query: "+c["question"] for c in batch],
                           ["passage: "+lookup[c["gold_id"]] for c in batch],
                           ["passage: "+lookup[c["negative_id"]] for c in batch]]
                features = [model.preprocess(texts) for texts in columns]
                optimizer.zero_grad()
                loss = loss_function(features, None)
                if not torch.isfinite(loss):
                    raise ValueError("Non-finite loss")
                loss.backward()
                grad = sum(float(p.grad.detach().abs().sum()) for p in parameters.values() if p.grad is not None)
                assert grad > 0
                optimizer.step()
                record = {"step": len(steps)+1, "epoch": epoch+1, "case_ids": [c["id"] for c in batch], "loss": float(loss.detach()), "adapter_gradient_l1": grad}
                steps.append(record)
                print(record, flush=True)
    finally:
        elapsed = time.perf_counter()-started
        stop.set()
        sampler.join()
        samples.append(process.memory_info().rss)
    assert len(steps) == PROTOCOL["steps"] and frozen_hash() == base_hash
    deltas = {n: float((p.detach()-before[n]).abs().max()) for n, p in parameters.items()}
    assert max(deltas.values()) > 0
    new_docs = encode([d["text"] for d in docs], "passage: ")
    new_queries = encode([q["question"] for q in cases], "query: ")
    old_new_docs = encode([d["text"] for d in old_docs], "passage: ")
    old_new_queries = encode([q["question"] for q in old_cases], "query: ")
    trained = rank(cases, docs, new_docs, new_queries)
    stale = rank(cases, docs, base_docs, new_queries)
    old_trained = rank(old_cases, old_docs, old_new_docs, old_new_queries)
    model[0].auto_model.save_pretrained(ADAPTER, safe_serialization=True)
    reloaded = SentenceTransformer(str(ROOT/config["local_dir"]), device="cpu", local_files_only=True)
    reloaded.load_adapter(ADAPTER)
    reloaded.eval()
    restored = reloaded.encode(["query: "+c["question"] for c in cases], batch_size=4, normalize_embeddings=True, convert_to_numpy=True, show_progress_bar=False)
    reload_error = float(np.max(np.abs(restored-new_queries)))
    assert reload_error < 1e-6
    model.disable_adapters()
    disabled = encode([q["question"] for q in cases], "query: ")
    disabled_error = float(np.max(np.abs(disabled-base_queries)))
    assert disabled_error < 1e-6
    report = {"created_at": datetime.now(timezone.utc).isoformat(), "scope": data["scope"],
              "protocol": PROTOCOL, "freeze_sha256": digest(FROZEN), "fingerprints": fingerprints(),
              "versions": {n: version(n) for n in ["sentence-transformers", "transformers", "peft", "torch", "psutil", "accelerate"]},
              "environment": platform.platform(), "model": config, "steps": steps,
              "total_parameters": sum(p.numel() for p in model.parameters()), "trainable_parameters": sum(p.numel() for p in parameters.values()),
              "parameter_max_abs_deltas": deltas, "frozen_base_parameters_sha256": base_hash,
              "base_parameters_unchanged": True, "training_seconds": elapsed,
              "sampled_peak_rss_bytes": max(samples), "rss_samples": len(samples),
              "resource_scope": "Current Python process RSS sampled every 50ms during 12-step loop, includes loaded base, tensors and optimizer; excludes model load/evaluation/reload, not whole machine memory or full-finetune comparison.",
              "initial_embedding_max_abs_error": float(np.max(np.abs(initial-base_queries))),
              "query_embedding_max_abs_delta": float(np.max(np.abs(new_queries-base_queries))),
              "document_embedding_max_abs_delta": float(np.max(np.abs(new_docs-base_docs))),
              "baseline": baseline, "trained_rebuilt_index": trained, "wrong_stale_index": stale,
              "known_ep07_regression": {"baseline": old_baseline, "trained": old_trained, "scope": "Previously exposed authored EP07 questions, not new held-out general-domain benchmark; generated answers not tested."},
              "adapter_files": {p.name: {"sha256": digest(p), "bytes": p.stat().st_size} for p in ADAPTER.iterdir() if p.is_file()},
              "reload_embedding_max_abs_error": reload_error, "disabled_embedding_max_abs_error": disabled_error,
              "passed_engineering_checks": True, "semantic_label_review": "pending agent review, no independent human annotation"}
    write(OUTPUT, report)
    print(json.dumps({k: report[k] for k in ["training_seconds", "sampled_peak_rss_bytes", "query_embedding_max_abs_delta", "document_embedding_max_abs_delta"]}, indent=2))
    for name in ["baseline", "trained_rebuilt_index", "wrong_stale_index"]:
        print(name, json.dumps(report[name]["summary"], ensure_ascii=False))
    print("Known regression", json.dumps({k: v["summary"] for k, v in report["known_ep07_regression"].items() if isinstance(v, dict)}, ensure_ascii=False))


if __name__ == "__main__":
    main()
