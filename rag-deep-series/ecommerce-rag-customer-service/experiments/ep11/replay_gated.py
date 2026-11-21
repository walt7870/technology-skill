"""Known-case replay with explicit required-source gate before real generation."""

from datetime import datetime, timezone
import json
from pathlib import Path
from gate import Principal, required_evidence
from run import ROOT, generate, sha, fingerprints
from replay_v3 import SYSTEM
from app.local_models import MLXAnswerer, parse_answer
from app.models import Chunk, SearchResult

HERE=Path(__file__).resolve().parent


def main():
    report_path=ROOT/"reports/ep11-gated.json"
    frozen_path=HERE/"protocol-gated.json"
    first_path=ROOT/"reports/ep11-lifecycle.json"
    if report_path.exists() or frozen_path.exists():
        raise ValueError("Preserve gated regression")
    first=json.loads(first_path.read_text())
    assert first["completed_at"] and first["fingerprints"]==fingerprints()
    frozen={"created_at":datetime.now(timezone.utc).isoformat(),"first_sha256":sha(first_path),
            "files":{p:sha(ROOT/p) for p in ["experiments/ep11/gate.py","experiments/ep11/replay_gated.py","experiments/ep11/replay_v3.py"]},
            "scope":"Trusted fixture question IDs route required-source checks; same prior selected evidence. Not free-text intent classifier, fresh retrieval, integrated HTTP or held-out test."}
    frozen_path.write_text(json.dumps(frozen,ensure_ascii=False,indent=2)+"\n")
    config=json.loads((ROOT/"model-config.json").read_text())
    answerer=MLXAnswerer(config["generation"],ROOT)
    stages={s["name"]:s for s in first["stages"]}
    report={"created_at":datetime.now(timezone.utc).isoformat(),"protocol_sha256":sha(frozen_path),"records":[],"scope":frozen["scope"],"semantic_review":"pending"}
    for index,row in enumerate(first["queries"]):
        record={"original_query_index":index,"stage":row["stage"],"question_id":row["question_id"],"mode":row["mode"],"principal":row["principal"]}
        if not row["model_called"]:
            record.update(model_called=False,route=row["route"],result=row["result"])
        else:
            gate=required_evidence(row["question_id"],row["evidence"],stages[row["stage"]]["snapshot"],Principal(**row["principal"]),row["day"])
            record["gate"]=gate
            if not gate["allowed"]:
                record.update(model_called=False,route=gate["route"],result=gate["result"])
            else:
                ids=[c["chunk_id"] for c in row["evidence"]]
                messages=[{"role":"system","content":SYSTEM},{"role":"user","content":row["question"]+"\nallowed_ids: "+json.dumps(ids,ensure_ascii=False)+"\n证据：\n"+"\n\n".join(f"证据ID={c['chunk_id']}\n{c['text']}" for c in row["evidence"])}]
                output=generate(answerer,messages)
                try:
                    parsed=parse_answer(output["raw"],[SearchResult(Chunk(**c),0) for c in row["evidence"]])
                    output.update(schema_valid=True,parsed={"status":parsed.status,"answer":parsed.text,"citations":parsed.citations})
                except RuntimeError as error:
                    output.update(schema_valid=False,error=type(error).__name__)
                record.update(model_called=True,route=gate["route"],output=output)
        report["records"].append(record)
        report_path.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
        print(index,record["route"],record.get("output",{}).get("schema_valid"),flush=True)
    report["completed_at"]=datetime.now(timezone.utc).isoformat()
    report["summary"]={"records":27,"real_calls":sum(r["model_called"] for r in report["records"]),
                       "program_refusals":sum(not r["model_called"] for r in report["records"]),
                       "schema_valid_model_outputs":sum(r.get("output",{}).get("schema_valid",False) for r in report["records"])}
    report_path.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(report["summary"]))


if __name__=="__main__":
    main()
