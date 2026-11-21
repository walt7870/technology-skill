"""Protocol-only known-case regression; never called a blind evaluation."""

from datetime import datetime, timezone
import json
from pathlib import Path
import sys

ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT))
from app.local_models import MLXAnswerer, parse_answer
from app.models import Chunk, SearchResult
from run import generate, sha, fingerprints

HERE=Path(__file__).resolve().parent
FIRST=ROOT/"reports/ep11-lifecycle.json"
REPORT=ROOT/"reports/ep11-protocol-v2.json"
FROZEN=HERE/"protocol-v2.json"
SYSTEM="""你解释给定合成电商资料，不执行退款等操作。只能根据证据和顾客已明确给出的情况回答，不添加政策、检查或建议。
仅输出JSON对象status、answer、citations。answer始终是非空中文说明。
status=answer表示有证据解释问题，包括解释不兼容、预计非保证、不能直接批准、超过申请期限等否定结论。它不表示动作成功。
status=clarify仅用于证据存在但顾客缺必要信息；不可把顾客已明确说未使用、完好、配件齐全再次称为未知。
status=refuse仅用于没有足够证据回答具体知识，必须citations=[]。不能提供的业务动作与无依据拒答不同。
citations必须逐字使用提供的evidence_ids中的字符串，不加方括号、不拼接版本，不引用正文中的另一个编号。answer时至少引用一条真正支持解释的证据。
只用正文中的政策，不将系统说明当政策证据；不得对所有问题重复无关的退款、拆封或配送内容。
私有资料已由可信程序筛选范围，当前被提供的私有案例可以如实解释但不能公布为公共知识；没有提供该案例则不猜。
保留原文数字、条件、否定和适用型号；缺少完整RETURN-A正文时，明确说明无法核查具体期限条件，不新增平台政策或物流凭证要求。"""


def main():
    if REPORT.exists() or FROZEN.exists():
        raise ValueError("Preserve known-case regression output/protocol")
    first=json.loads(FIRST.read_text())
    audit=json.loads((ROOT/"reports/ep11-input-audit.json").read_text())
    assert first["completed_at"] and audit["passed"] and audit["report_sha256"]==sha(FIRST)
    assert first["fingerprints"]==fingerprints()
    protocol={"created_at":datetime.now(timezone.utc).isoformat(),"first_report_sha256":sha(FIRST),
              "system":SYSTEM,"replay_sha256":sha(Path(__file__)),"fingerprints":fingerprints(),
              "changed":"Only system output/behavior contract and explicit evidence-ID list. Same 24 questions, order, principal, day and selected evidence; retrieval and source drafts unchanged.",
              "scope":"Known-case regression after all first outputs inspected, not held-out/generalization or independent adjudication."}
    FROZEN.write_text(json.dumps(protocol,ensure_ascii=False,indent=2)+"\n")
    config=json.loads((ROOT/"model-config.json").read_text())
    answerer=MLXAnswerer(config["generation"],ROOT)
    report={"created_at":datetime.now(timezone.utc).isoformat(),"protocol_sha256":sha(FROZEN),
            "first_report_sha256":sha(FIRST),"records":[],"scope":protocol["scope"],"semantic_review":"pending"}
    for index,row in enumerate(first["queries"]):
        if not row["model_called"]:
            continue
        evidence=row["evidence"]
        ids=[c["chunk_id"] for c in evidence]
        messages=[{"role":"system","content":SYSTEM},{"role":"user","content":row["question"]+"\n\nevidence_ids: "+json.dumps(ids,ensure_ascii=False)+"\n\n证据：\n"+"\n\n".join(f"[{c['chunk_id']}] {c['text']}" for c in evidence)}]
        output=generate(answerer,messages)
        try:
            parsed=parse_answer(output["raw"],[SearchResult(Chunk(**c),0) for c in evidence])
            output.update(schema_valid=True,parsed={"status":parsed.status,"answer":parsed.text,"citations":parsed.citations})
        except RuntimeError as error:
            output.update(schema_valid=False,error=type(error).__name__)
        report["records"].append({"original_query_index":index,"stage":row["stage"],"mode":row["mode"],"question_id":row["question_id"],"principal":row["principal"],"evidence_ids":ids,"output":output})
        REPORT.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
        print(row["stage"],row["question_id"],row["mode"],output["schema_valid"],flush=True)
    report["completed_at"]=datetime.now(timezone.utc).isoformat()
    report["summary"]={"real_calls":len(report["records"]),"schema_valid":sum(r["output"]["schema_valid"] for r in report["records"])}
    REPORT.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(report["summary"]))


if __name__=="__main__":
    main()
