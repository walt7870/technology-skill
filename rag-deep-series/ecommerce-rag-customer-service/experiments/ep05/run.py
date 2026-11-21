"""BM25/dense/RRF and HNSW against exact FAISS neighbors, all synthetic."""

import hashlib
import importlib.metadata
import json
from pathlib import Path
import sys
import time
import subprocess
import tempfile
from datetime import datetime, timezone

import faiss
import numpy as np
from rank_bm25 import BM25Okapi

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from search import corpus, current, reciprocal_rank_fusion, tokenize


def main():
    faiss.omp_set_num_threads(1)
    all_documents = corpus()
    documents = [d for d in all_documents if current(d, "2026-10-03")]
    texts = [d["text"] for d in documents]
    tokens = [tokenize(s) for s in texts]
    bm25 = BM25Okapi(tokens, k1=1.5, b=0.75, epsilon=0.25)
    questions = [
        ("lamp-exact", "SKU-LAMP-002 保修多久？", ["lamp-002"]),
        ("lamp-other", "SKU-LAMP-003 的非人为损坏保修是多少？", ["lamp-003"]),
        ("thermos-exact", "SKU-THERMOS-001 保修期限", ["thermos-001"]),
        ("opened", "杯子拆封了还能退吗？", ["return-current", "opened"]),
        ("unused", "未使用的保温杯申请退货要什么条件？", ["return-current"]),
        ("seal", "密封圈丢失能直接通过吗？", ["seal"]),
        ("shipping", "多久发货，能保证到货日期吗？", ["shipping"]),
        ("shipping-synonym", "一般什么时候寄出，可以保证哪天收到吗？", ["shipping"]),
        ("refund", "退款时间从联系客服开始算吗？", ["refund"]),
        ("refund-synonym", "钱什么时候原路打回来，计时起点是什么？", ["refund"]),
        ("old-policy", "现在签收后多少天能申请退货？", ["return-current"]),
        ("catalog-exact", "SKU-LAMP-100 保修期限", ["catalog-000"]),
    ]
    with tempfile.TemporaryDirectory(prefix="rag-ep05-encode-") as temporary:
        request = Path(temporary) / "request.json"
        response = Path(temporary) / "response.json"
        request.write_text(json.dumps({"documents": texts, "queries": [q for _, q, _ in questions]}, ensure_ascii=False))
        subprocess.run([sys.executable, str(Path(__file__).with_name("encode.py")), str(request), str(response)], check=True)
        encoded = json.loads(response.read_text())
    vectors = np.asarray(encoded["documents"], dtype=np.float32)
    query_vectors = np.asarray(encoded["queries"], dtype=np.float32)
    assert vectors.shape == (len(documents), 384)
    assert np.max(np.abs(np.linalg.norm(vectors, axis=1)-1)) < 1e-5
    exact = faiss.IndexFlatIP(vectors.shape[1])
    exact.add(vectors)
    report = {
        "created_at": datetime.now(timezone.utc).isoformat(),
        "scope": "Synthetic teaching corpus with 240 templated distractors, 12 development questions, one E5 model; not production scale or held-out benchmark. No LLM generation.",
        "dependencies": {p: importlib.metadata.version(p) for p in ["rank-bm25", "jieba", "faiss-cpu", "numpy"]},
        "model": encoded["model"],
        "runtime_isolation": "E5/Torch child process; FAISS main process; no KMP_DUPLICATE_LIB_OK; temporary JSON interchange removed on exit",
        "code_fingerprints": {str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest() for p in [Path(__file__), Path(__file__).with_name("search.py"), Path(__file__).with_name("encode.py"), ROOT / "model-config.json", ROOT / "app/local_models.py"]},
        "corpus_sha256": hashlib.sha256(json.dumps(all_documents, ensure_ascii=False, sort_keys=True).encode()).hexdigest(),
        "documents": all_documents,
        "eligible_document_ids": [d["id"] for d in documents],
        "as_of": "2026-10-03", "filter_before_candidate_selection": True,
        "bm25": {"implementation": "rank_bm25.BM25Okapi", "k1": 1.5, "b": 0.75, "epsilon": 0.25, "idf": "log((N-df+0.5)/(df+0.5)); negative replaced by epsilon*mean_idf; not Lucene IDF", "tokenizer": "preserve ASCII hyphen IDs; jieba HMM=False for Chinese segments"},
        "budget": {"candidate_max": 10, "final_k": 3, "single_branch": "top 10 -> first 3", "hybrid": "BM25 top 5 + dense top 5, union <=10, RRF constant=60 -> first 3", "scope": "Equal maximum returned-candidate budget, not equal compute cost or globally identical candidate pool"},
        "cases": [], "ann": [], "manual_review": "pending",
    }
    exact_scores, exact_indices = exact.search(query_vectors, 10)
    for qi, (id_, question, gold) in enumerate(questions):
        scores = bm25.get_scores(tokenize(question))
        matched = [i for i, counts in enumerate(bm25.doc_freqs) if any(token in counts for token in tokenize(question))]
        lexical = sorted(matched, key=lambda i: (-float(scores[i]), documents[i]["id"]))[:10]
        lexical_ids = [documents[i]["id"] for i in lexical]
        dense_ids = [documents[i]["id"] for i in exact_indices[qi] if i >= 0]
        fused, fused_scores = reciprocal_rank_fusion([lexical_ids[:5], dense_ids[:5]])
        case = {"id": id_, "question": question, "gold_ids": gold, "query_tokens": tokenize(question), "bm25": [{"id": documents[i]["id"], "score": float(scores[i])} for i in lexical], "dense": [{"id": documents[i]["id"], "score": float(score)} for i, score in zip(exact_indices[qi], exact_scores[qi]) if i >= 0], "hybrid": [{"id": key, "score": fused_scores[key]} for key in fused], "recall_3": {name: len(set(ranking[:3]) & set(gold)) / len(gold) for name, ranking in [("bm25", lexical_ids), ("dense", dense_ids), ("hybrid", fused)]}}
        assert len(fused) <= 10
        assert "return-old" not in lexical_ids + dense_ids + fused
        report["cases"].append(case)
    started = time.perf_counter()
    approximate = faiss.IndexHNSWFlat(vectors.shape[1], 16, faiss.METRIC_INNER_PRODUCT)
    approximate.hnsw.efConstruction = 40
    approximate.add(vectors)
    build_seconds = time.perf_counter() - started
    for ef in [8, 64]:
        approximate.hnsw.efSearch = ef
        started = time.perf_counter()
        ann_scores, ann_indices = approximate.search(query_vectors, 10)
        search_seconds = time.perf_counter() - started
        cases = []
        for i, (id_, _, gold) in enumerate(questions):
            retrieved = [documents[j]["id"] for j in ann_indices[i] if j >= 0]
            cases.append({"id": id_, "neighbors": retrieved, "scores": ann_scores[i].tolist(), "neighbor_recall_10": len(set(ann_indices[i]) & set(exact_indices[i])) / 10, "business_recall_3": len(set(retrieved[:3]) & set(gold)) / len(gold)})
        report["ann"].append({"index": "IndexHNSWFlat", "M": 16, "efConstruction": 40, "efSearch": ef, "threads": 1, "same_graph_reused": True, "insertion_order": "eligible_document_ids", "rng": "FAISS library default, not externally reseeded", "build_seconds": build_seconds, "search_seconds_all_12": search_seconds, "cases": cases, "mean_neighbor_recall_10": sum(c["neighbor_recall_10"] for c in cases)/len(cases), "mean_business_recall_3": sum(c["business_recall_3"] for c in cases)/len(cases)})
    report["summary"] = {name: sum(c["recall_3"][name] for c in report["cases"])/len(report["cases"]) for name in ["bm25", "dense", "hybrid"]}
    report["timing_scope"] = "HNSW runs sequentially, one shared graph build and one search per ef; not warmed/repeated or production latency comparison; dense score ties may make exact-neighbor set boundary ambiguous"
    output = ROOT / "reports/ep05-retrieval.json"
    output.write_text(json.dumps(report, ensure_ascii=False, indent=2)+"\n")
    print(json.dumps({"summary": report["summary"], "ann": [{"ef": r["efSearch"], "neighbor_recall_10": r["mean_neighbor_recall_10"], "business_recall_3": r["mean_business_recall_3"]} for r in report["ann"]]}, indent=2))


if __name__ == "__main__":
    main()
