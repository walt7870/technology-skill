"""Verify Wiki lineage, scoped views, lifecycle and preserved model inputs."""

from datetime import datetime, timezone
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT))
from app.local_models import parse_answer
from app.models import Chunk, SearchResult
from run import sha, fingerprints

HERE=Path(__file__).resolve().parent


def main():
    path=ROOT/"reports/ep11-lifecycle.json"
    report=json.loads(path.read_text())
    frozen=json.loads((HERE/"frozen-protocol.json").read_text())
    proposal=json.loads((ROOT/"reports/ep11-proposals.json").read_text())
    review=json.loads((ROOT/"reports/ep11-proposal-review.json").read_text())
    assert report["completed_at"]
    assert report["freeze_sha256"]==sha(HERE/"frozen-protocol.json")
    assert report["proposal_sha256"]==review["input_sha256"]==sha(ROOT/"reports/ep11-proposals.json")
    assert report["review_sha256"]==sha(ROOT/"reports/ep11-proposal-review.json")
    assert report["lifecycle_sha256"]==sha(HERE/"lifecycle.py")
    assert report["fingerprints"]==proposal["fingerprints"]==frozen["fingerprints"]==fingerprints()
    source_lookup={s["id"]:s for s in frozen["data"]["sources"]}
    for p in proposal["records"]:
        assert p["output"]["parsed"]["quote"]==source_lookup[p["source_id"]]["text"]
    stages={s["name"]:s for s in report["stages"]}
    assert list(stages)==frozen["protocol"]["lifecycle"]
    old_count=0
    for stage in stages.values():
        events=stage["snapshot"]["events"]
        assert [e["sequence"] for e in events]==list(range(1,len(events)+1))
        assert len(events)>old_count
        old_count=len(events)
        public_view=json.dumps(stage["views"]["a"],ensure_ascii=False)
        assert "SYNTHETIC-B-ONLY-CASE" not in public_view
        assert "private-b" not in public_view
        for principal,view in stage["views"].items():
            assert view["epoch"]==stage["snapshot"]["epoch"]
            for page,text in view["pages"].items():
                assert "批准退款" not in text or "不能" in text
                assert "需人工判断并执行" not in text
        if stage["name"]=="policy_update":
            assert "12个自然日" in public_view and "10个自然日" not in public_view
            assert set(stage["new_policy_dependents"]["pages"])=={"product","policy","faq"}
        if stage["name"]=="withdraw_policy":
            assert "12个自然日" not in public_view
            assert "10个自然日" not in public_view
        if stage["name"]=="conflict":
            assert any(x["code"]=="conflicting_values" for x in stage["lint_a"]["findings"])
    seen=set()
    calls=valid=0
    for row in report["queries"]:
        key=(row["stage"],row["question_id"],row["principal"]["subject"],row["mode"])
        assert key not in seen
        seen.add(key)
        if not row["model_called"]:
            assert row["stage"]=="conflict" and row["route"]=="unresolved_conflict"
            assert row["result"]["status"]=="refuse"
            continue
        calls+=1
        evidence=row["evidence"]
        assert len(evidence)<=4
        output=row["output"]
        expected=row["question"]+"\n\n证据：\n"+"\n\n".join(f"[{c['chunk_id']}] {c['text']}" for c in evidence)
        assert output["messages"][1]["content"]==expected
        assert 0<output["input_tokens"]<=4096
        if row["principal"]["subject"]=="customer-a":
            assert "SYNTHETIC-B-ONLY-CASE" not in "\n".join(c["text"] for c in evidence)
            assert not any(c["chunk_id"].startswith("private-b") for c in evidence)
        if row["stage"] in {"policy_update","withdraw_conflict","withdraw_policy"}:
            assert not any(c["chunk_id"].startswith("returns-old") for c in evidence)
        if row["stage"]=="withdraw_policy":
            assert not any(c["chunk_id"].startswith("returns-new") for c in evidence)
        results=[SearchResult(Chunk(**c),0) for c in evidence]
        try:
            parsed=parse_answer(output["raw"],results)
        except RuntimeError:
            assert output["schema_valid"] is False
        else:
            valid+=1
            assert output["schema_valid"] is True
            assert output["parsed"]=={"status":parsed.status,"answer":parsed.text,"citations":parsed.citations}
    assert len(seen)==27 and calls==24
    assert set(report["withdrawal_impact"]["pages"])=={"product","policy","faq"}
    result={"checked_at":datetime.now(timezone.utc).isoformat(),"passed":True,
            "report_sha256":sha(path),"query_records":27,"real_calls":calls,
            "schema_valid":valid,"proposal_calls":7,
            "limits":"Stored token measurements not independently retokenized. Structural/ACL/lifecycle evidence, not automated semantic correctness or production security."}
    (ROOT/"reports/ep11-input-audit.json").write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(result))


if __name__=="__main__":
    main()
