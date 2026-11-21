"""Compare fixed/overlap/Markdown/parent contexts with real E5 embeddings."""

import argparse
import hashlib
import importlib.metadata
import json
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from app.generation import compose_prompt
from app.models import Chunk, SearchResult
from app.service import CustomerServiceRAG
from app.local_models import parse_answer
from structure import Span, expand_parents, fixed_windows, parse_markdown, retrieval_text


def fully_covered(gold: tuple[int, int], spans: list[Span]) -> bool:
    cursor, end = gold
    for span in sorted(spans, key=lambda x: x.start):
        if span.start <= cursor < span.end:
            cursor = max(cursor, span.end)
    return cursor >= end


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=ROOT / "reports/ep03-chunking.json")
    parser.add_argument("--generate", action="store_true", help="Generate an answer for the first query in each variant")
    args = parser.parse_args()
    fixture = Path(__file__).with_name("structured-policy.md")
    raw = fixture.read_text(encoding="utf-8")
    blocks, parents = parse_markdown(raw)
    service = CustomerServiceRAG(mode="local")
    embedder = service.index.embedder
    tokenizer = embedder.model.tokenizer

    def block_span(anchor):
        block = next(x for x in blocks if anchor in x.text)
        return (block.start, block.end)

    def line_span(anchor):
        start = raw.index(anchor)
        line_start = raw.rfind("\n", 0, start) + 1
        line_end = raw.find("\n", start)
        return (line_start, len(raw) if line_end < 0 else line_end + 1)

    questions = [
        {"id": "opened", "question": "保温杯拆封了还能退吗？", "gold": [block_span("签收后 7 天"), block_span("拆封本身")]},
        {"id": "missing-seal", "question": "保温杯缺密封圈能直接按配件齐全退货吗？", "gold": [block_span("缺少密封圈"), block_span("签收后 7 天")]},
        {"id": "lamp-warranty", "question": "护眼灯非人为损坏能保修多久，需要什么材料？", "gold": [line_span("| 商品编号"), line_span("| SKU-LAMP-002")]},
        {"id": "shipping", "question": "普通商品多久发出，能保证送达日期吗？", "gold": [block_span("普通商品通常")]},
        {"id": "refund", "question": "退款一到三个工作日从哪一天开始计算？", "gold": [block_span("仓库验收通过后")]},
        {"id": "used", "question": "保温杯盛过饮品，配件齐全，能按未使用申请退货吗？", "gold": [block_span("签收后 7 天"), block_span("已经盛放饮品")]},
    ]
    query_vectors = {q["id"]: embedder.encode_query(q["question"]) for q in questions}
    variants = [
        ("fixed-100", fixed_windows(raw, 100), False, False),
        ("overlap-100-30", fixed_windows(raw, 100, 30), False, False),
        ("markdown-blocks", blocks, False, False),
        ("markdown-headings", blocks, True, False),
        ("markdown-parent", blocks, True, True),
    ]
    report = {
        "created_at": datetime.now(timezone.utc).isoformat(),
        "scope": "Six synthetic development queries; not a held-out benchmark or PDF/OCR experiment",
        "fixture_sha256": hashlib.sha256(fixture.read_bytes()).hexdigest(),
        "code_fingerprints": {str(path.relative_to(ROOT)): hashlib.sha256(path.read_bytes()).hexdigest() for path in [Path(__file__), Path(__file__).with_name("structure.py"), ROOT / "model-config.json", ROOT / "app/generation.py", ROOT / "app/local_models.py"]},
        "parser": {"name": "markdown-it-py", "version": importlib.metadata.version("markdown-it-py"), "preset": "commonmark + table"},
        "runtime": service.describe(), "top_k": 3,
        "metric": "Fraction of annotated gold raw spans fully covered by the union of context spans; not conventional retrieval Recall@K",
        "comparison_contract": "Same questions/model/Top-K; block sizes, index count and context token lengths differ and are reported. Heading and parent variants are separate changes.",
        "fixture": raw, "questions": questions, "variants": [],
        "manual_review": "pending",
    }

    def save():
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    for name, spans, headings, parent in variants:
        print("Running " + name, flush=True)
        texts = [retrieval_text(x) if headings else x.text for x in spans]
        vectors = embedder.encode_documents(texts)
        index_tokens = [len(tokenizer.encode(embedder.config["passage_prefix"] + text, add_special_tokens=True, truncation=False)) for text in texts]
        result = {"name": name, "indexed_chunks": len(spans), "max_index_tokens": max(index_tokens), "truncated_chunks": sum(x > embedder.config["max_tokens"] for x in index_tokens), "cases": []}
        report["variants"].append(result)
        save()
        for q in questions:
            started = time.perf_counter()
            query = query_vectors[q["id"]]
            ranked = sorted(range(len(spans)), key=lambda i: (-sum(a * b for a, b in zip(query, vectors[i])), i))[:3]
            selected = [spans[i] for i in ranked]
            context = expand_parents(selected, parents) if parent else selected
            context_texts = [retrieval_text(x) if headings else x.text for x in context]
            coverage = [fully_covered(tuple(gold), context) for gold in q["gold"]]
            case = {
                "id": q["id"], "question": q["question"],
                "candidates": [{"index": i, "score": sum(a*b for a,b in zip(query, vectors[i])), "start": spans[i].start, "end": spans[i].end, "kind": spans[i].kind, "heading_path": spans[i].heading_path, "text": texts[i]} for i in ranked],
                "context": [{"start": x.start, "end": x.end, "kind": x.kind, "text": text} for x, text in zip(context, context_texts)],
                "context_tokens": sum(len(tokenizer.encode(text, add_special_tokens=True, truncation=False)) for text in context_texts),
                "gold_spans_covered": coverage, "gold_span_coverage": sum(coverage) / len(coverage),
                "search_seconds": time.perf_counter() - started,
            }
            result["cases"].append(case)
            save()
            if args.generate and q["id"] == "opened":
                evidence = [SearchResult(Chunk(f"{name}#context-{i}", "ep03-fixture", text, {"source": "structured-policy.md", "version": "ep03-experiment", "source_span": {"start": span.start, "end": span.end, "unit": "unicode_character"}}), 0.0) for i, (span, text) in enumerate(zip(context, context_texts))]
                prompt = compose_prompt(q["question"], evidence)
                raw_output = None
                try:
                    from mlx_lm import generate
                    from mlx_lm.sample_utils import make_sampler
                    formatted = service.answerer.tokenizer.apply_chat_template(json.loads(prompt), tokenize=False, add_generation_prompt=True)
                    raw_output = generate(service.answerer.model, service.answerer.tokenizer, prompt=formatted, max_tokens=service.answerer.max_tokens, sampler=make_sampler(temp=0), verbose=False)
                    answer = parse_answer(raw_output, evidence)
                    case["generation"] = {"prompt": prompt, "raw_output": raw_output, "status": answer.status, "answer": answer.text, "citations": answer.citations}
                except RuntimeError as exc:
                    case["generation"] = {"prompt": prompt, "raw_output": raw_output, "error": f"{type(exc).__name__}: {exc}"}
                save()
        result["mean_gold_span_coverage"] = sum(x["gold_span_coverage"] for x in result["cases"]) / len(questions)
        save()
    print(json.dumps({x["name"]: {"coverage": x["mean_gold_span_coverage"], "chunks": x["indexed_chunks"]} for x in report["variants"]}, indent=2))


if __name__ == "__main__":
    main()
