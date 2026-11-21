"""Verify exact gate decisions and preserved real generation inputs."""

from datetime import datetime, timezone
import json
from pathlib import Path
from gate import Principal, required_evidence
from run import ROOT, sha, fingerprints
from replay_v3 import SYSTEM
from app.local_models import parse_answer
from app.models import Chunk, SearchResult

HERE=Path(__file__).resolve().parent


def main():
    first_path=ROOT/"reports/ep11-lifecycle.json"
    path=ROOT/"reports/ep11-gated.json"
    frozen_path=HERE/"protocol-gated.json"
    first=json.loads(first_path.read_text())
    report=json.loads(path.read_text())
    frozen=json.loads(frozen_path.read_text())
    assert report["completed_at"] and report["protocol_sha256"]==sha(frozen_path)
    assert frozen["first_sha256"]==sha(first_path)
    assert first["fingerprints"]==fingerprints()
    for file,digest in frozen["files"].items():
        assert sha(ROOT/file)==digest
    stages={s["name"]:s for s in first["stages"]}
    seen=set()
    calls=refusals=valid=0
    for row in report["records"]:
        i=row["original_query_index"]
        assert i not in seen and 0<=i<27
        seen.add(i)
        original=first["queries"][i]
        for key in ["stage","mode","question_id","principal"]:
            assert original[key]==row[key]
        if not original["model_called"]:
            assert not row["model_called"] and row["route"]=="unresolved_conflict"
            refusals+=1
            continue
        gate=required_evidence(original["question_id"],original["evidence"],stages[original["stage"]]["snapshot"],Principal(**original["principal"]),original["day"])
        assert row["gate"]==gate
        if not gate["allowed"]:
            assert not row["model_called"] and row["result"]==gate["result"]
            refusals+=1
            continue
        assert row["model_called"]
        calls+=1
        ids=[c["chunk_id"] for c in original["evidence"]]
        text=original["question"]+"\nallowed_ids: "+json.dumps(ids,ensure_ascii=False)+"\n证据：\n"+"\n\n".join(f"证据ID={c['chunk_id']}\n{c['text']}" for c in original["evidence"])
        output=row["output"]
        assert output["messages"]==[{"role":"system","content":SYSTEM},{"role":"user","content":text}]
        assert 0<output["input_tokens"]<=4096
        try:
            parsed=parse_answer(output["raw"],[SearchResult(Chunk(**c),0) for c in original["evidence"]])
        except RuntimeError:
            assert output["schema_valid"] is False
        else:
            valid+=1
            assert output["schema_valid"] is True
            assert output["parsed"]=={"status":parsed.status,"answer":parsed.text,"citations":parsed.citations}
    assert len(seen)==27 and calls==18 and refusals==9
    assert report["summary"]=={"records":27,"real_calls":18,"program_refusals":9,"schema_valid_model_outputs":valid}
    result={"checked_at":datetime.now(timezone.utc).isoformat(),"passed":True,"report_sha256":sha(path),"real_calls":calls,"program_refusals":refusals,"schema_valid":valid,
            "limits":"Gate supports four trusted fixture intents; provenance/current-source presence not answer semantic proof. No fresh E5 retrieval in replay, no HTTP integration."}
    (ROOT/"reports/ep11-gated-input-audit.json").write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(result))


if __name__=="__main__":
    main()
