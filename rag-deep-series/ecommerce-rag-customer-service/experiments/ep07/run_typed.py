"""Post-test schema repair: all previously observed cases are regression data."""

import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import time

from evaluate import parse_output
from run import ROOT, HERE, FROZEN, SYSTEM, digest, write

BASE = ROOT / "reports/ep07-evaluation.json"
PROTOCOL = HERE / "typed-protocol.json"
OUTPUT = ROOT / "reports/ep07-evaluation-typed.json"
TYPED = SYSTEM + '\n准确JSON结构为{"status":"answer","answer":"非空中文答复","citations":["准确证据ID"]}。citations必须是字符串数组，不能是字符串或逗号分隔字符串。refuse也必须用非空answer说明缺少什么证据，并用citations:[]。'


def fingerprint():
    return {str(p.relative_to(ROOT)): digest(p) for p in [Path(__file__), HERE / "evaluate.py", ROOT / "model-config.json"]}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("phase", choices=["freeze", "run"])
    args = parser.parse_args()
    if args.phase == "freeze":
        if PROTOCOL.exists():
            raise ValueError("Do not overwrite typed protocol")
        write(PROTOCOL, {"created_at": datetime.now(timezone.utc).isoformat(), "base_sha256": digest(BASE), "dataset_sha256": digest(FROZEN), "code_fingerprints": fingerprint(), "system": TYPED, "scope": "Schema repair after all first-pass results were seen. Original test is now regression, not held-out final testing."})
        print("Typed protocol frozen", digest(PROTOCOL))
        return
    frozen = json.loads(PROTOCOL.read_text())
    if frozen["code_fingerprints"] != fingerprint() or frozen["base_sha256"] != digest(BASE) or frozen["dataset_sha256"] != digest(FROZEN):
        raise ValueError("Frozen typed inputs changed")
    if OUTPUT.exists():
        raise ValueError("Retain previous typed output")
    base = json.loads(BASE.read_text())
    config = base["models"]["generation"]
    from mlx_lm import load, generate
    from mlx_lm.sample_utils import make_sampler
    model, tokenizer = load(str(ROOT/config["local_dir"]))
    report = {"created_at": datetime.now(timezone.utc).isoformat(), "scope": frozen["scope"], "protocol_sha256": digest(PROTOCOL), "models": base["models"], "system": TYPED, "cases": [], "retrieval_summary_unchanged": base["summary"], "semantic_review": "pending", "timing_scope": base["timing_scope"]}
    for case in base["cases"]:
        record = {k:v for k, v in case.items() if k != "generation"}
        record["generation"] = []
        for old in case["generation"]:
            messages = [{"role": "system", "content": TYPED}, old["messages"][1]]
            prompt = tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=True)
            started = time.perf_counter()
            raw = generate(model, tokenizer, prompt=prompt, max_tokens=config["max_tokens"], sampler=make_sampler(temp=0), verbose=False)
            result = {"k": old["k"], "evidence": old["evidence"], "messages": messages, "full_prompt_tokens": len(tokenizer.encode(prompt, add_special_tokens=False)), "raw": raw, "seconds_once": time.perf_counter()-started}
            try:
                payload = parse_output(raw, old["evidence"])
                result.update(schema_valid=True, parsed=payload, status_matches=payload["status"] == case["expected_status"])
            except (ValueError, TypeError) as error:
                result.update(schema_valid=False, error=str(error), status_matches=False)
            record["generation"].append(result)
            print(case["id"], old["k"], result["schema_valid"], result.get("parsed", {}).get("status"), flush=True)
        report["cases"].append(record)
        write(OUTPUT, report)
    report["completed_at"] = datetime.now(timezone.utc).isoformat()
    report["summary"] = {}
    for split in ["dev", "validation", "test"]:
        rows = [c for c in report["cases"] if c["split"] == split]
        report["summary"][split] = {str(k): {"count": len(rows), "schema_valid_count": sum(g["schema_valid"] for c in rows for g in c["generation"] if g["k"] == k), "status_matches_count": sum(g["status_matches"] for c in rows for g in c["generation"] if g["k"] == k)} for k in [1, 3]}
    write(OUTPUT, report)
    print(json.dumps(report["summary"], indent=2))


if __name__ == "__main__":
    main()
