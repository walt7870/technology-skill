"""Audit unchanged evidence and strict parser results for the third regression."""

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
    output_path=ROOT/"reports/ep11-protocol-v3.json"
    protocol_path=HERE/"protocol-v3.json"
    first=json.loads(first_path.read_text())
    output=json.loads(output_path.read_text())
    protocol=json.loads(protocol_path.read_text())
    assert output["completed_at"]
    assert protocol["first_sha256"]==sha(first_path)
    assert protocol["script_sha256"]==sha(HERE/"replay_v3.py")
    assert protocol["fingerprints"]==first["fingerprints"]==fingerprints()
    assert output["protocol_sha256"]==sha(protocol_path)
    expected={i for i,r in enumerate(first["queries"]) if r["model_called"]}
    seen=set()
    valid=0
    failures=[]
    for row in output["records"]:
        index=row["original_query_index"]
        assert index in expected and index not in seen
        seen.add(index)
        original=first["queries"][index]
        for field in ["stage","mode","question_id","principal"]:
            assert row[field]==original[field]
        ids=[c["chunk_id"] for c in original["evidence"]]
        assert ids==row["evidence_ids"]
        content=original["question"]+"\nallowed_ids: "+json.dumps(ids,ensure_ascii=False)+"\n证据：\n"+"\n\n".join(f"证据ID={c['chunk_id']}\n{c['text']}" for c in original["evidence"])
        assert row["output"]["messages"]==[{"role":"system","content":protocol["system"]},{"role":"user","content":content}]
        assert 0<row["output"]["input_tokens"]<=4096
        try:
            parsed=parse_answer(row["output"]["raw"],[SearchResult(Chunk(**c),0) for c in original["evidence"]])
        except RuntimeError:
            assert row["output"]["schema_valid"] is False
            failures.append(index)
        else:
            valid+=1
            assert row["output"]["schema_valid"] is True
            assert row["output"]["parsed"]=={"status":parsed.status,"answer":parsed.text,"citations":parsed.citations}
    assert seen==expected and len(seen)==24
    assert output["summary"]=={"real_calls":24,"schema_valid":valid}
    audit={"checked_at":datetime.now(timezone.utc).isoformat(),"passed":True,"report_sha256":sha(output_path),
           "cases":24,"schema_valid":valid,"failed_original_query_indices":failures,
           "scope":"Known-case input and parser audit; no semantic success assertion."}
    (ROOT/"reports/ep11-v3-input-audit.json").write_text(json.dumps(audit,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(audit))


if __name__=="__main__":
    main()
