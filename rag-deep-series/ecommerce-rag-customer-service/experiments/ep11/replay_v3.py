"""Explicit JSON example regression; same known inputs, all outputs preserved."""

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
SYSTEM='''只解释给定合成电商资料，不执行任何业务动作。不要添加政策或无关建议。
输出一个JSON对象，例如：{"status":"answer","answer":"该型号不兼容，依据如下。","citations":["给定ID"]}
status的合法值只有三个单词：answer、clarify、refuse。禁止填status、status=answer或其他字符串。
有证据解释问题（包括不能批准、不兼容、不保证、超过期限等否定结论）使用answer并引用支持解释的给定ID，不代表已执行动作。
没有具体问题的证据使用refuse，answer非空说明不足，citations为空数组。只有顾客遗漏必要信息才clarify，不能将已明确的未使用/完好/配件齐全再次判为未知。
citations只能选allowed_ids中的完整字符串，不加方括号、不拼接来源版本或span。正文中的来源标记不是可选ID。
当前证据已按可信主体权限筛选；已提供私有案例可向该主体解释，不得扩大公开范围。没有该案例不得猜。
逐项核查数字、条件、否定与型号。不得把案例配件缺失推广到顾客明确配件齐全的商品。缺RETURN-A正文时不得猜7/10/12天、平台政策或物流凭证。'''


def main():
    output_path=ROOT/"reports/ep11-protocol-v3.json"
    protocol_path=HERE/"protocol-v3.json"
    first_path=ROOT/"reports/ep11-lifecycle.json"
    if output_path.exists() or protocol_path.exists():
        raise ValueError("Preserve first v3 output")
    first=json.loads(first_path.read_text())
    assert first["completed_at"] and first["fingerprints"]==fingerprints()
    protocol={"created_at":datetime.now(timezone.utc).isoformat(),"first_sha256":sha(first_path),
              "script_sha256":sha(Path(__file__)),"system":SYSTEM,"fingerprints":fingerprints(),
              "scope":"All same 24 known-case inputs; protocol revision after v1/v2 failures inspected; not held-out testing."}
    protocol_path.write_text(json.dumps(protocol,ensure_ascii=False,indent=2)+"\n")
    config=json.loads((ROOT/"model-config.json").read_text())
    answerer=MLXAnswerer(config["generation"],ROOT)
    report={"created_at":datetime.now(timezone.utc).isoformat(),"protocol_sha256":sha(protocol_path),"records":[],"scope":protocol["scope"],"semantic_review":"pending"}
    for index,row in enumerate(first["queries"]):
        if not row["model_called"]:
            continue
        ids=[c["chunk_id"] for c in row["evidence"]]
        messages=[{"role":"system","content":SYSTEM},{"role":"user","content":row["question"]+"\nallowed_ids: "+json.dumps(ids,ensure_ascii=False)+"\n证据：\n"+"\n\n".join(f"证据ID={c['chunk_id']}\n{c['text']}" for c in row["evidence"])}]
        output=generate(answerer,messages)
        try:
            parsed=parse_answer(output["raw"],[SearchResult(Chunk(**c),0) for c in row["evidence"]])
            output.update(schema_valid=True,parsed={"status":parsed.status,"answer":parsed.text,"citations":parsed.citations})
        except RuntimeError as error:
            output.update(schema_valid=False,error=type(error).__name__)
        report["records"].append({"original_query_index":index,"stage":row["stage"],"question_id":row["question_id"],"mode":row["mode"],"principal":row["principal"],"evidence_ids":ids,"output":output})
        output_path.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
        print(index,row["stage"],row["mode"],output["schema_valid"],flush=True)
    report["completed_at"]=datetime.now(timezone.utc).isoformat()
    report["summary"]={"real_calls":len(report["records"]),"schema_valid":sum(r["output"]["schema_valid"] for r in report["records"])}
    output_path.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(report["summary"]))


if __name__=="__main__":
    main()
