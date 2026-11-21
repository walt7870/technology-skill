"""Validate preserved inputs and metrics without rerunning model generation."""

from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from app.local_models import parse_answer
from app.models import Chunk, SearchResult

HERE = Path(__file__).resolve().parent


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    report_path = ROOT / "reports/ep10-retrieval.json"
    frozen_path = HERE / "frozen-protocol.json"
    summaries_path = ROOT / "reports/ep10-summaries.json"
    review_path = ROOT / "reports/ep10-summary-review.json"
    report = json.loads(report_path.read_text())
    frozen = json.loads(frozen_path.read_text())
    summaries = json.loads(summaries_path.read_text())
    review = json.loads(review_path.read_text())
    assert report["completed_at"] and summaries["completed_at"]
    assert report["freeze_sha256"] == summaries["freeze_sha256"] == sha(frozen_path)
    assert report["summary_sha256"] == review["input_sha256"] == sha(summaries_path)
    assert report["review_sha256"] == sha(review_path)
    assert report["fingerprints"] == summaries["fingerprints"] == frozen["fingerprints"]
    for name, digest in frozen["fingerprints"].items():
        assert sha(ROOT / name) == digest, name
    assert review["reviewed_before_query"] is True
    documents = {d["id"]: d for d in frozen["data"]["documents"]}
    summary_lookup = {}
    for row in summaries["records"]:
        assert row["id"] in review["approved_ids"]
        assert row["output"]["schema_valid"]
        assert set(row["source_ids"]) == {
            d["id"] for d in documents.values() if d.get("category") == row["category"]
        }
        assert set(row["output"]["parsed"]["citations"]) == set(row["source_ids"])
        summary_lookup[row["id"]] = {
            "id": row["id"], "source_ids": row["source_ids"],
            "text": "已逐条核查的分组摘要：" + row["output"]["parsed"]["answer"],
        }
    assert set(summary_lookup) == set(review["approved_ids"])
    questions = {q["id"]: q for q in frozen["data"]["questions"]}
    methods = frozen["protocol"]["methods"]
    expected = {(q, m) for q in questions for m in methods}
    observed = set()
    metrics = {m: {"calls": 0, "schema_valid": 0, "search_calls": 0,
                   "input_tokens": [], "generation_seconds": 0,
                   "raw_recall_by_kind": {}, "lineage_by_kind": {}} for m in methods}
    failures = []
    for case in report["cases"]:
        key = (case["question_id"], case["method"])
        assert key in expected and key not in observed
        observed.add(key)
        question = questions[key[0]]
        assert case["question"] == question["question"]
        assert case["kind"] == question["kind"]
        assert case["gold_ids"] == question["gold_ids"]
        ids = case["evidence_ids"]
        assert len(ids) == len(set(ids)) and len(ids) <= 6
        rows = [documents[id_] if id_ in documents else summary_lookup[id_] for id_ in ids]
        raw_ids = set(ids) & set(documents)
        lineage = raw_ids | {id_ for row in rows for id_ in row.get("source_ids", [])}
        gold = set(question["gold_ids"])
        recall = len(gold & raw_ids) / len(gold) if gold else None
        coverage = len(gold & lineage) / len(gold) if gold else None
        assert case["original_evidence_recall"] == recall
        assert case["source_lineage_coverage"] == coverage
        output = case["output"]
        assert output["messages"][1] == {
            "role": "user", "content": question["question"] + "\n\n证据：\n" +
            "\n\n".join(f"[{r['id']}] {r['text']}" for r in rows),
        }
        assert output["messages"][0]["role"] == "system"
        assert 0 < output["input_tokens"] <= frozen["protocol"]["input_tokens_limit"]
        assert output["output_tokens"] > 0 and output["generation_seconds"] > 0
        evidence = [SearchResult(Chunk(r["id"], r["id"], r["text"], {}), 0) for r in rows]
        try:
            parsed = parse_answer(output["raw"], evidence)
        except RuntimeError:
            assert output["schema_valid"] is False
            failures.append({"question": key[0], "method": key[1]})
        else:
            assert output["schema_valid"] is True
            assert output["parsed"] == {"status": parsed.status, "answer": parsed.text,
                                         "citations": parsed.citations}
        for search in case["search_calls"]:
            assert search["k"] <= 6 and len(search["ids"]) <= search["k"]
            assert set(search["ids"]) <= set(documents)
        if key[1] == "multi6":
            assert len(case["search_calls"]) <= 3
            assert case["steps"][-1].get("stop") in {
                "no_new_reference", "repeated_query", "no_new_evidence",
                "evidence_budget", "round_budget",
            }
        m = metrics[key[1]]
        m["calls"] += 1
        m["schema_valid"] += int(output["schema_valid"])
        m["search_calls"] += len(case["search_calls"])
        m["input_tokens"].append(output["input_tokens"])
        m["generation_seconds"] += output["generation_seconds"]
        if gold:
            m["raw_recall_by_kind"].setdefault(case["kind"], []).append(recall)
            m["lineage_by_kind"].setdefault(case["kind"], []).append(coverage)
    assert observed == expected and len(observed) == 65
    assert report["summary"]["schema_valid"] == 65 - len(failures) == 52
    for m in metrics.values():
        m["input_tokens_min_max"] = [min(m["input_tokens"]), max(m["input_tokens"])]
        del m["input_tokens"]
        for field in ("raw_recall_by_kind", "lineage_by_kind"):
            m[field] = {k: sum(v) / len(v) for k, v in m[field].items()}
    audit = {"checked_at": datetime.now(timezone.utc).isoformat(), "passed": True,
             "report_sha256": sha(report_path), "freeze_sha256": sha(frozen_path),
             "metrics": metrics, "format_or_citation_failures": failures,
             "limits": ["No generation rerun or semantic keyword grader.",
                        "Token counts are stored runtime measurements, not independently retokenized.",
                        "Lineage coverage does not prove model use or factual correctness."]}
    (ROOT / "reports/ep10-input-audit.json").write_text(
        json.dumps(audit, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({"passed": True, "cases": 65, "schema_valid": 52,
                      "report_sha256": audit["report_sha256"]}))


if __name__ == "__main__":
    main()
