"""Single-model E5 prefix/distance/batch/truncation teaching experiments."""

import hashlib
import json
import platform
import resource
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "experiments/ep03"))
from app.local_models import E5Embedder
from structure import parse_markdown, retrieval_text


def rank(scores):
    return sorted(range(len(scores)), key=lambda i: (-float(scores[i]), i))


def main():
    config = json.loads((ROOT / "model-config.json").read_text())["embedding"]
    embedder = E5Embedder(config, ROOT)
    model = embedder.model
    fixture = ROOT / "experiments/ep03/structured-policy.md"
    raw = fixture.read_text()
    spans, _ = parse_markdown(raw)
    texts = [retrieval_text(s) for s in spans]
    queries = [
        ("opened", "保温杯拆封了还能退吗？", [2, 3]),
        ("return-rule", "退货申请要满足哪些前提？", [2]),
        ("unused", "杯子未使用，申请还有哪些要求？", [2]),
        ("used", "保温杯盛过饮品，配件齐全，能按未使用申请退货吗？", [2, 3]),
        ("seal", "密封圈弄丢了可以直接通过退货吗？", [4]),
        ("lamp", "护眼灯保修多久，需要什么材料？", [5]),
        ("lamp-sku", "SKU-LAMP-002 非人为损坏保修期限", [5]),
        ("thermos-sku", "SKU-THERMOS-001 保修多久？", [5]),
        ("shipping", "一般多久寄出，可以保证到货日期吗？", [7]),
        ("refund", "退款计时从联系客服开始吗？", [8]),
        ("en-return", "What conditions are required to return an unused thermos?", [2]),
        ("en-refund", "When does the refund processing period start?", [8]),
    ]
    report = {
        "created_at": datetime.now(timezone.utc).isoformat(),
        "scope": "12 synthetic development queries, one pinned E5 model, CPU float32. Not held-out, not model selection or GPU/precision benchmark.",
        "hardware": {"platform": platform.platform(), "machine": platform.machine(), "processor": platform.processor()},
        "model": embedder.description,
        "code_fingerprints": {str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest() for p in [Path(__file__), ROOT / "experiments/ep03/structure.py", ROOT / "app/local_models.py", ROOT / "model-config.json"]},
        "fixture_sha256": hashlib.sha256(fixture.read_bytes()).hexdigest(),
        "metric": "Macro mean of |Top-K intersection gold block indices| / |gold block indices|; K=1,3; same block segmentation for all prefix variants",
        "documents": [{"index": i, "start": s.start, "end": s.end, "text": text} for i, (s, text) in enumerate(zip(spans, texts))],
        "questions": [{"id": id_, "question": q, "gold_indices": gold} for id_, q, gold in queries],
        "variants": [],
        "manual_review": "pending",
    }

    def encode(values, prefix, batch=8, normalize=True):
        return model.encode([prefix + s for s in values], batch_size=batch, normalize_embeddings=normalize, convert_to_numpy=True, show_progress_bar=False)

    for name, qp, dp in [
        ("correct", "query: ", "passage: "),
        ("omit-query", "", "passage: "),
        ("omit-both", "", ""),
        ("swapped", "passage: ", "query: "),
    ]:
        docv = encode(texts, dp)
        qv = encode([q for _, q, _ in queries], qp)
        cases = []
        for (id_, q, gold), vector in zip(queries, qv):
            scores = docv @ vector
            ranking = rank(scores)
            cases.append({"id": id_, "ranking": ranking, "scores": [float(x) for x in scores], "recall_1": len(set(ranking[:1]) & set(gold)) / len(gold), "recall_3": len(set(ranking[:3]) & set(gold)) / len(gold)})
        report["variants"].append({"name": name, "query_prefix": qp, "document_prefix": dp, "cases": cases, "mean_recall_1": sum(c["recall_1"] for c in cases) / len(cases), "mean_recall_3": sum(c["recall_3"] for c in cases) / len(cases)})
        print(name, report["variants"][-1]["mean_recall_3"], flush=True)

    docv = encode(texts, "passage: ")
    qv = encode([queries[0][1]], "query: ")[0]
    dots = docv @ qv
    cosines = dots / (np.linalg.norm(docv, axis=1) * np.linalg.norm(qv))
    l2 = np.sum((docv - qv) ** 2, axis=1)
    error = float(np.max(np.abs(l2 - (2 - 2 * dots))))
    assert error < 1e-5
    assert rank(dots) == rank(cosines) == rank(-l2)
    parameter_off_docs = encode(texts, "passage: ", normalize=False)
    parameter_off_query = encode([queries[0][1]], "query: ", normalize=False)[0]
    modules = json.loads((ROOT / config["local_dir"] / "modules.json").read_text())
    report["distances"] = {
        "query_id": "opened", "normalized_inner_product": dots.tolist(), "normalized_cosine": cosines.tolist(), "normalized_squared_l2": l2.tolist(),
        "identity_max_error": error, "same_normalized_rank": True,
        "encode_normalize_false_document_norms": np.linalg.norm(parameter_off_docs, axis=1).tolist(),
        "encode_normalize_false_inner_product_rank": rank(parameter_off_docs @ parameter_off_query),
        "encode_normalize_false_cosine_rank": rank((parameter_off_docs @ parameter_off_query) / (np.linalg.norm(parameter_off_docs, axis=1) * np.linalg.norm(parameter_off_query))),
        "model_modules": modules,
        "normalization_note": "Pinned model already contains Normalize module. normalize_embeddings=False does not disable that module; outputs are not raw pre-normalization embeddings.",
        "scope": "Normalized exact search only; not ANN/quantization equivalence",
    }

    batch_input = texts * 4
    timings = []
    reference = None
    for batch in [1, 8]:
        encode(batch_input, "passage: ", batch=batch)
        repetitions = []
        for _ in range(3):
            started = time.perf_counter()
            vectors = encode(batch_input, "passage: ", batch=batch)
            repetitions.append(time.perf_counter() - started)
        difference = 0.0 if reference is None else float(np.max(np.abs(vectors - reference)))
        reference = vectors
        timings.append({"batch_size": batch, "documents": len(batch_input), "repetitions_seconds": repetitions, "median_seconds": float(np.median(repetitions)), "max_vector_diff_from_batch_1": difference})
    report["batch"] = {"warmup": "One full pass per batch before 3 timed passes; batch=1 then 8, not randomized; CPU only; concurrent video rendering may affect timings", "measurements": timings}
    filler = "普通说明与其他信息。" * 200
    tail = "护眼灯的特别识别标记是蓝鲸甲七。"
    long_text = "passage: " + filler + tail
    other_tail = "护眼灯的特别识别标记是红枫乙九。"
    other_text = "passage: " + filler + other_tail
    tokenized = model.preprocess([long_text, other_text])
    identical = bool(np.array_equal(tokenized["input_ids"][0].numpy(), tokenized["input_ids"][1].numpy()))
    assert identical
    report["truncation"] = {
        "input_texts": [long_text, other_text],
        "untruncated_token_counts": [len(model.tokenizer.encode(s, truncation=False)) for s in [long_text, other_text]],
        "actual_input_tokens": tokenized["attention_mask"].sum(axis=1).tolist(),
        "effective_input_ids_identical": identical,
        "decoded_effective_input": model.tokenizer.decode(tokenized["input_ids"][0].tolist()),
        "scope": "Different tail facts become identical model inputs after tokenizer truncation, not an accuracy benchmark",
    }
    report["memory"] = {"process_peak_rss_bytes": resource.getrusage(resource.RUSAGE_SELF).ru_maxrss, "scope": "macOS process lifetime peak including imports and experiments; not model-weight-only or per-batch peak"}
    output = ROOT / "reports/ep04-embedding-final.json"
    output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({"output": str(output), "same_normalized_rank": True, "truncation_identical": identical, "batch": timings}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
