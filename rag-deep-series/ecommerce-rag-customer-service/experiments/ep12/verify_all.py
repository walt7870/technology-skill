"""Run separate test processes to avoid cross-episode module-name collisions."""

from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "reports/ep12-isolated-tests.json"


def main():
    if OUTPUT.exists():
        raise ValueError("Preserve existing isolation evidence")
    report = {"created_at": datetime.now(timezone.utc).isoformat(), "venv": Path(sys.prefix).name,
              "scope": "Structure/numerical/test-double tests; not real model generations or human acceptance", "commands": []}
    commands = [["-m", "pip", "check"]]
    commands += [["-m", "unittest", "discover", "-s", folder, "-p", "test*.py", "-v"]
                 for folder in ["tests"] + [f"experiments/ep{n:02d}" for n in [3, 4, 5, 6, 7, 8, 10, 11, 12]]]
    commands += [["experiments/ep09/audit.py"], ["experiments/ep10/audit.py"],
                 ["experiments/ep11/audit.py"], ["experiments/ep11/audit_v2.py"],
                 ["experiments/ep11/audit_v3.py"], ["experiments/ep11/audit_gated.py"]]
    for arguments in commands:
        result = subprocess.run([sys.executable, *arguments], cwd=ROOT, text=True, capture_output=True)
        combined = result.stdout + result.stderr
        counts = re.findall(r"Ran (\d+) tests? in", combined)
        # Local paths are not needed in the durable report.
        record = {"command": [".venv-ep12/bin/python", *arguments], "exit_code": result.returncode,
                  "test_count": int(counts[-1]) if counts else None,
                  "output": combined.replace(str(ROOT), "<project>")}
        report["commands"].append(record)
        OUTPUT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
        print(" ".join(arguments), "exit", result.returncode, "tests", record["test_count"], flush=True)
    report.update(completed_at=datetime.now(timezone.utc).isoformat(),
                  all_commands_passed=all(r["exit_code"] == 0 for r in report["commands"]),
                  total_tests=sum(r["test_count"] or 0 for r in report["commands"]))
    OUTPUT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    if not report["all_commands_passed"]:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
