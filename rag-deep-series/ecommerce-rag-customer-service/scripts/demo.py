import sys
import argparse
import json
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from app.service import CustomerServiceRAG


ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=["local", "simulation"], default="local")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    service = CustomerServiceRAG(mode=args.mode)
    count = service.ingest(ROOT / "data")
    print(f"indexed_chunks={count}")
    traces = []
    for question in [
        "签收后多久可以无理由退货？",
        "随行保温杯多久能到？",
        "你能保证明天一定送到吗？",
        "杯子拆封了还能退吗？",
        "你们卖的手机支持卫星通信吗？",
        "订单 123456 到哪里了？",
    ]:
        result = service.chat(question)
        print(f"\nquestion: {question}")
        print(f"answer: {result.answer}")
        print(f"citations: {result.citations}")
        print(f"trace_id: {result.trace_id}")
        trace = service.trace_json(result.trace_id)
        traces.append(trace)
        print(json.dumps(trace, ensure_ascii=False, indent=2))
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(json.dumps({"runtime": service.describe(), "traces": traces}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
