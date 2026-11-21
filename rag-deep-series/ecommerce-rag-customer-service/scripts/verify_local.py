"""Smoke-check real models; retain every outcome, including failures."""

import argparse
import hashlib
import importlib.metadata
import json
import math
import platform
import re
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from app.generation import compose_prompt
from app.service import CustomerServiceRAG


def fingerprint() -> dict:
    paths = [ROOT / "model-config.json", *sorted((ROOT / "app").rglob("*.py")), *sorted((ROOT / "data").rglob("*.md")), ROOT / "data/products.jsonl", ROOT / "data/eval/ep02-smoke.jsonl"]
    return {str(path.relative_to(ROOT)): hashlib.sha256(path.read_bytes()).hexdigest() for path in paths}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=ROOT / "reports/ep02-local-smoke.json")
    args = parser.parse_args()
    started = time.perf_counter()
    service = CustomerServiceRAG(mode="local")
    service.ingest(ROOT / "data")
    vector = service.index.embedder.encode_query("拆封后能退货吗")
    assert len(vector) == 384 and math.isclose(sum(x*x for x in vector), 1, abs_tol=1e-5)
    report = {
        "created_at": datetime.now(timezone.utc).isoformat(),
        "scope": "EP02 development smoke set; not a held-out production benchmark",
        "environment": {"python": platform.python_version(), "system": platform.system(), "machine": platform.machine(), "packages": {name: importlib.metadata.version(name) for name in ["sentence-transformers", "mlx-lm", "mlx", "torch", "transformers"]}},
        "runtime": service.describe(), "fingerprints": fingerprint(),
        "load_and_ingest_seconds": round(time.perf_counter() - started, 6),
        "embedding": {"dimensions": len(vector), "squared_norm": sum(x*x for x in vector), "first_eight_values": vector[:8]},
        "cases": [],
    }
    cases = [json.loads(row) for row in (ROOT / "data/eval/ep02-smoke.jsonl").read_text(encoding="utf-8").splitlines() if row.strip()]
    for case in cases:
        print(f"Running {case['id']}: {case['question']}", flush=True)
        errors = []
        try:
            result = service.chat(case["question"], top_k=3)
            trace = service.trace_json(result.trace_id)
            allowed_statuses = case["expected_status"] if isinstance(case["expected_status"], list) else [case["expected_status"]]
            if trace["status"] not in allowed_statuses:
                errors.append(f"status: expected {case['expected_status']}, got {trace['status']}")
            used = [item for item in trace["candidates"] if item["chunk_id"] in trace["citations"]]
            if case["expected_source"] and not any(item["metadata"]["source"] == case["expected_source"] for item in used):
                errors.append("expected source not cited")
            for pattern in case["required_terms"]:
                if not re.search(pattern, result.answer):
                    errors.append(f"missing content pattern: {pattern}")
            for pattern in case["forbidden_terms"]:
                if re.search(pattern, result.answer):
                    errors.append(f"forbidden content pattern: {pattern}")
            report["cases"].append({"id": case["id"], "expected": case, "trace": trace, "errors": errors})
        except Exception as exc:
            failed_trace = service.trace_json(exc.trace_id) if hasattr(exc, "trace_id") else None
            report["cases"].append({"id": case["id"], "expected": case, "trace": failed_trace, "errors": [f"{type(exc).__name__}: {exc}"]})
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    question = cases[0]["question"]
    baseline_failed = False
    try:
        reply = service.answerer.answer(question, [], compose_prompt(question, []))
        report["without_evidence"] = {"question": question, "status": reply.status, "answer": reply.text, "citations": reply.citations, "constraint": "same evidence-only prompt; this is not a hallucination benchmark"}
        baseline_failed = reply.status != "refuse"
    except Exception as exc:
        baseline_failed = True
        report["without_evidence"] = {"question": question, "error": f"{type(exc).__name__}: {exc}"}
    failures = sum(bool(case["errors"]) for case in report["cases"]) + int(baseline_failed)
    report["summary"] = {"cases": len(cases), "failed_cases": failures, "automatic_gate_passed": failures == 0, "manual_assertion_support_review": "pending"}
    args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report["summary"], ensure_ascii=False), flush=True)
    raise SystemExit(1 if failures else 0)


if __name__ == "__main__":
    main()
