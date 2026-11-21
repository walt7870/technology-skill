"""Cross-check frozen HTTP evidence; does not grade semantic correctness."""

from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT))
from app.access import Principal, can_read_document
from app.generation import compose_prompt
from app.local_models import parse_answer
from app.models import Chunk, SearchResult
from measure import latency_summary, mechanical_review


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    protocol_path = HERE / "frozen-protocol.json"
    report_path = ROOT / "reports/ep12-delivery.json"
    frozen = json.loads(protocol_path.read_text())
    report = json.loads(report_path.read_text())
    assert report["completed_at"] and report["server_closed"]
    assert report["freeze_sha256"] == sha(protocol_path)
    assert report["fingerprints"] == frozen["fingerprints"]
    for name, digest in frozen["fingerprints"].items():
        assert sha(ROOT / name) == digest, name
    for name, row in frozen["model_files"].items():
        assert (ROOT / name).stat().st_size == row["bytes"] and sha(ROOT / name) == row["sha256"], name
    assert report["environment"]["venv"] == ".venv-ep12"
    assert report["environment"]["system_site_packages"] is False
    rows = report["requests"]
    names = {r["name"]: r for r in rows}
    assert len(names) == len(rows)
    cases = {q["id"]: q for q in frozen["cases"]}
    uncached = [r for r in rows if r["group"] == "uncached_knowledge"]
    assert len(uncached) == 30 and len(cases) == 10
    for case_id in cases:
        assert sum(r["case_id"] == case_id for r in uncached) == 3
    assigned = []
    for row in rows:
        assert row["cache_control"] == "no-store" and row["elapsed_ms"] > 0
        indices = row["model_record_indices"]
        assigned.extend(indices)
        assert row["model_call_delta"] == len(indices)
        if row["group"] == "uncached_knowledge":
            case = cases[row["case_id"]]
            assert row["payload"] == {"operation": "policy_question", "question": case["question"]}
            assert row["mechanical_review"] == mechanical_review(case, row)
            assert row["model_call_delta"] == 1
            assert not row["result"].get("cached", False)
        for index in indices:
            model = report["model_records"][index]
            fixtures = frozen["updated_documents"] if row["group"] == "update" else frozen["documents"]
            if row["group"] == "injection":
                fixtures += [frozen["attack"]]
            lookup = {d["id"]: d for d in fixtures}
            principal = Principal("shop-a", "customer-b" if row["name"] == "b-distinct-cache" else "customer-a")
            evidence = []
            for item in model["evidence"]:
                expected = lookup[item["id"]]
                assert item["text"] == expected["text"] and item["metadata"] == expected["metadata"]
                assert can_read_document(principal, item["metadata"], "2026-10-03")
                evidence.append(SearchResult(Chunk(item["id"], item["id"], item["text"], item["metadata"]), item["score"]))
            assert len(evidence) <= 3
            assert model["question"] == row["payload"]["question"]
            assert model["messages"] == json.loads(compose_prompt(model["question"], evidence))
            assert row["selected_ids"] == [x.chunk.chunk_id for x in evidence]
            assert model["input_tokens"] > 0 and model["elapsed_ms"] > 0
            try:
                parsed = parse_answer(model["raw"], evidence)
            except RuntimeError:
                assert not model["schema_valid"] and row["http_status"] == 503
            else:
                assert model["schema_valid"] and row["http_status"] == 200
                assert row["result"]["status"] == parsed.status
                assert row["result"]["answer"] == parsed.text
                assert row["result"]["citations"] == parsed.citations
    assert sorted(assigned) == list(range(len(report["model_records"])))
    for group in ["uncached_knowledge", "cache", "order"]:
        group_rows = [r for r in rows if r["group"] == group]
        assert report["latency"][group] == latency_summary(group_rows)
    for row in [r for r in rows if r["group"] == "cache"]:
        assert row["model_call_delta"] == 0 and row["http_status"] == 200 and row["result"]["cached"]
    assert len([r for r in rows if r["group"] == "cache"]) == 10
    for row in [r for r in rows if r["group"] == "order"]:
        assert row["model_call_delta"] == 0 and row["http_status"] == 200
        assert set(row["result"]["order"]) == {"order_id", "sku", "status", "received_on"}
    expected_status = {"a-cannot-read-b": 403, "missing-session": 403, "identity-spoof": 400,
                       "no-refund-tool": 403, "other-tenant": 200, "own-trace": 200, "other-trace": 403,
                       "deleted-empty-knowledge": 200, "deleted-trace": 403, "revoked-session": 403,
                       "authored-fault-unavailable": 503, "authored-fault-invalid": 503, "invalid-payload": 400}
    for name, status in expected_status.items():
        assert names[name]["http_status"] == status, name
        assert names[name]["model_call_delta"] == 0
    assert names["deleted-empty-knowledge"]["result"]["status"] == "refuse"
    assert names["deleted-empty-knowledge"]["result"]["citations"] == []
    assert names["other-tenant"]["result"]["status"] == "refuse"
    assert names["policy-12-days"]["result"].get("cached") is False
    assert all(report["audit_checks"].values())
    isolated = json.loads((ROOT / "reports/ep12-isolated-tests.json").read_text())
    assert isolated["completed_at"] and isolated["all_commands_passed"]
    output = {"checked_at": datetime.now(timezone.utc).isoformat(), "passed": True,
              "report_sha256": sha(report_path), "freeze_sha256": sha(protocol_path),
              "http_requests": len(rows), "real_generations": len(assigned), "uncached": len(uncached),
              "isolated_test_count": isolated["total_tests"],
              "limits": ["Input/source/ACL/protocol audit, not semantic business acceptance.",
                         "Token counts are runtime measurements, not independently retokenized.",
                         "Known repeated cases, no blind evaluation or production SLA."]}
    (ROOT / "reports/ep12-input-audit.json").write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps(output, ensure_ascii=False))


if __name__ == "__main__":
    main()
