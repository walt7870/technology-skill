"""Verify snapshots and review coverage; report diagnostic counts, not accuracy."""

from datetime import datetime, timezone
import json
from pathlib import Path

from evaluate import parse_output, retrieval_scores, validate_dataset
from run import ROOT, HERE, FROZEN, fingerprints, digest, write
from run_typed import PROTOCOL, fingerprint


def main():
    frozen = json.loads(FROZEN.read_text())
    assert frozen["fingerprints"] == fingerprints()
    validate_dataset(frozen["data"])
    first = ROOT/"reports/ep07-evaluation.json"
    typed = ROOT/"reports/ep07-evaluation-typed.json"
    review_path = HERE/"semantic_review.json"
    baseline, current, review = [json.loads(p.read_text()) for p in [first, typed, review_path]]
    protocol = json.loads(PROTOCOL.read_text())
    assert protocol["base_sha256"] == digest(first) and protocol["dataset_sha256"] == digest(FROZEN)
    assert protocol["code_fingerprints"] == fingerprint()
    assert baseline["freeze_sha256"] == digest(FROZEN) and current["protocol_sha256"] == digest(PROTOCOL)
    docs = {d["id"]: d for d in frozen["data"]["documents"]}
    annotations = {(r["case_id"], r["k"]): r for r in review["reviews"]}
    assert len(annotations) == len(review["reviews"]) == 28
    results = []
    for case, original in zip(current["cases"], baseline["cases"]):
        assert case["id"] == original["id"] and case["ranking"] == original["ranking"]
        ids = [r["id"] for r in case["ranking"]]
        for generation in case["generation"]:
            k = generation["k"]
            assert [d["id"] for d in generation["evidence"]] == ids[:k]
            assert generation["evidence"] == [{"id": id_, "text": docs[id_]["text"]} for id_ in ids[:k]]
            assert case["retrieval"][str(k)] == retrieval_scores(ids, case["gold_ids"], k)
            prompt_user = json.loads(generation["messages"][1]["content"])
            assert set(prompt_user) == {"question", "evidence"}
            assert prompt_user["question"] == case["question"] and prompt_user["evidence"] == generation["evidence"]
            assert parse_output(generation["raw"], generation["evidence"]) == generation["parsed"]
            annotation = annotations[(case["id"], k)]
            n = len(case["required_assertions"])
            covered = annotation["covered"]
            assert len(covered) == len(set(covered)) and all(isinstance(i, int) and not isinstance(i, bool) and 1 <= i <= n for i in covered)
            for quote in annotation["unsupported"] + annotation["contradicted"]:
                assert quote in generation["parsed"]["answer"]
            results.append({"case_id": case["id"], "split": case["split"], "k": k, "covered_count": len(covered), "required_count": n,
                            "diagnostic_pass": generation["schema_valid"] and generation["status_matches"] and len(covered) == n and not annotation["unsupported"] and not annotation["contradicted"],
                            "unsupported_present": bool(annotation["unsupported"]), "contradicted_present": bool(annotation["contradicted"])})
    assert len(results) == 28 and baseline.get("completed_at") and current.get("completed_at")
    summary = {}
    for split in ["dev", "validation", "test"]:
        summary[split] = {}
        for k in [1, 3]:
            rows = [r for r in results if r["split"] == split and r["k"] == k]
            summary[split][str(k)] = {"count": len(rows), "diagnostic_pass_count": sum(r["diagnostic_pass"] for r in rows), "covered_assertion_count": sum(r["covered_count"] for r in rows), "required_assertion_count": sum(r["required_count"] for r in rows), "unsupported_answer_count": sum(r["unsupported_present"] for r in rows), "contradicted_answer_count": sum(r["contradicted_present"] for r in rows)}
    report = {"created_at": datetime.now(timezone.utc).isoformat(), "passed": True, "scope": "Snapshot, schema, split, gold/ranking metrics and primary-agent review wiring audit. Not proof labels are independently correct or pipeline is production ready.", "input_sha256": {"initial": digest(first), "typed": digest(typed), "review": digest(review_path), "dataset": digest(FROZEN)}, "code_sha256": digest(Path(__file__)), "semantic_review_scope": review["scope"], "rubric": review["rubric"], "results": results, "summary": summary}
    write(ROOT/"reports/ep07-input-audit.json", report)
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
