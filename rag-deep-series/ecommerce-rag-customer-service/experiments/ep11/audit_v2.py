"""Audit protocol-only known-case regression without reclassifying raw outputs."""

from datetime import datetime, timezone
import json
from pathlib import Path
import sys

ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT))
from app.local_models import parse_answer
from app.models import Chunk, SearchResult
from run import sha, fingerprints

HERE=Path(__file__).resolve().parent


def main():
    first_path=ROOT/"reports/ep11-lifecycle.json"
    second_path=ROOT/"reports/ep11-protocol-v2.json"
    protocol_path=HERE/"protocol-v2.json"
    first=json.loads(first_path.read_text())
    second=json.loads(second_path.read_text())
    protocol=json.loads(protocol_path.read_text())
    assert second["completed_at"]
    assert second["first_report_sha256"]==protocol["first_report_sha256"]==sha(first_path)
    assert second["protocol_sha256"]==sha(protocol_path)
    assert protocol["replay_sha256"]==sha(HERE/"replay_v2.py")
    assert protocol["fingerprints"]==first["fingerprints"]==fingerprints()
    indices={i for i,r in enumerate(first["queries"]) if r["model_called"]}
    seen=set()
    valid=0
    errors=[]
    for row in second["records"]:
        index=row["original_query_index"]
        assert index in indices and index not in seen
        seen.add(index)
        previous=first["queries"][index]
        for name in ["stage","mode","question_id","principal"]:
            assert row[name]==previous[name]
        ids=[c["chunk_id"] for c in previous["evidence"]]
        assert row["evidence_ids"]==ids
        expected=previous["question"]+"\n\nevidence_ids: "+json.dumps(ids,ensure_ascii=False)+"\n\n证据：\n"+"\n\n".join(f"[{c['chunk_id']}] {c['text']}" for c in previous["evidence"])
        assert row["output"]["messages"]==[{"role":"system","content":protocol["system"]},{"role":"user","content":expected}]
        try:
            parsed=parse_answer(row["output"]["raw"],[SearchResult(Chunk(**c),0) for c in previous["evidence"]])
        except RuntimeError:
            assert row["output"]["schema_valid"] is False
            errors.append(index)
        else:
            valid+=1
            assert row["output"]["schema_valid"] is True
            assert row["output"]["parsed"]=={"status":parsed.status,"answer":parsed.text,"citations":parsed.citations}
        assert 0<row["output"]["input_tokens"]<=4096
    assert seen==indices and len(seen)==24 and valid==7
    audit={"checked_at":datetime.now(timezone.utc).isoformat(),"passed":True,
           "report_sha256":sha(second_path),"cases":24,"schema_valid":valid,
           "failed_original_query_indices":errors,
           "scope":"Protocol-only known-case replay inputs audited; semantic correctness not automatically graded."}
    (ROOT/"reports/ep11-v2-input-audit.json").write_text(json.dumps(audit,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(audit))


if __name__=="__main__":
    main()
