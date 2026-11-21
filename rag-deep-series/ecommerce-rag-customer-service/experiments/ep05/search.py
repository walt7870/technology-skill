"""Teaching retrieval helpers, with library BM25 and preserved SKU tokens."""

from datetime import date
import re

import jieba

TOKEN = re.compile(r"[A-Za-z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)+|[A-Za-z0-9]+|[\u4e00-\u9fff]+")


def tokenize(text):
    result = []
    for match in TOKEN.finditer(text):
        part = match.group()
        if re.fullmatch(r"[\u4e00-\u9fff]+", part):
            result.extend(x for x in jieba.cut(part, HMM=False) if x.strip())
        else:
            result.append(part.lower())
    return result


def current(document, as_of):
    point = date.fromisoformat(as_of)
    start = document.get("effective_from")
    end = document.get("effective_to")
    return (not start or date.fromisoformat(start) <= point) and (not end or point < date.fromisoformat(end))


def reciprocal_rank_fusion(rankings, constant=60):
    if isinstance(constant, bool) or not isinstance(constant, int) or constant < 0:
        raise ValueError("constant must be a nonnegative integer")
    scores = {}
    for ranking in rankings:
        seen = set()
        for position, doc_id in enumerate(ranking, 1):
            if doc_id in seen:
                raise ValueError("A ranking cannot contain duplicate document IDs")
            seen.add(doc_id)
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (constant + position)
    return sorted(scores, key=lambda doc_id: (-scores[doc_id], doc_id)), scores


def corpus():
    rows = [
        {"id": "return-old", "text": "退货申请规则：签收后 30 天内可申请，商品未使用且完好，配件齐全。", "effective_from": "2025-01-01", "effective_to": "2026-01-01"},
        {"id": "return-current", "text": "保温杯退货申请规则：签收后 7 天内申请，商品未使用且完好，杯盖、密封圈及随附配件齐全。", "effective_from": "2026-01-01"},
        {"id": "opened", "text": "保温杯退货说明：拆封本身不等于使用；已经盛放饮品属于已使用，不能当作未使用。"},
        {"id": "seal", "text": "缺配件处理：保温杯缺少密封圈，不能直接按配件齐全批准退货，应记录情况并转人工核实。"},
        {"id": "shipping", "text": "配送规则：普通商品通常在付款后 1 到 3 个工作日发出，不能保证固定送达日期。"},
        {"id": "refund", "text": "退款时效：仓库验收通过后，通常在 1 到 3 个工作日原路退回，起点不是首次联系客服。"},
        {"id": "lamp-002", "text": "商品 SKU-LAMP-002 桌面护眼灯：非人为损坏保修 1 年，需购买记录与完整配件。"},
        {"id": "thermos-001", "text": "商品 SKU-THERMOS-001 随行保温杯：非人为损坏保修 6 个月，需保留购买记录。"},
        {"id": "lamp-003", "text": "商品 SKU-LAMP-003 桌面护眼灯：非人为损坏保修 2 年，需购买记录与完整配件。"},
    ]
    # Deterministic near-topic distractors, not real products or independent data.
    for i in range(240):
        sku = f"SKU-THERMOS-{i+100:03d}" if i % 2 else f"SKU-LAMP-{i+100:03d}"
        product = "随行保温杯" if i % 2 else "桌面护眼灯"
        rows.append({"id": f"catalog-{i:03d}", "text": f"商品 {sku} {product} 合成型号 {i}：非人为损坏保修 {(i % 12)+1} 个月，购买记录、完整配件和商品信息用于人工核实。颜色编号 COLOR-{i:03d}。"})
    return rows
