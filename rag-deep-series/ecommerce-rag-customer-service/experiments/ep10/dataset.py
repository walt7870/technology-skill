"""Authored graph/collection fixtures; no production or blind benchmark claims."""


def build():
    documents, edges, questions = [], [], []
    for index, letter in enumerate("ABCD"):
        sku, part, rule = f"CUP-{letter}", f"LID-{letter}", f"RP-{letter}"
        days = [10, 12, 8, 15][index]
        material = ["硅胶", "塑料", "不锈钢", "玻璃"][index]
        rows = [
            (sku, f"合成商品{sku}使用配件{part}，该配件只适用于这款商品。", [part]),
            (part, f"合成配件{part}的材质为{material}，售后适用规则{rule}。", [rule]),
            (rule, f"合成规则{rule}：签收后{days}个自然日内可申请退货审核，需未使用、完好、配件齐全；不能直接批准退款。", []),
        ]
        for id_, text, refs in rows:
            documents.append({"id": id_, "text": text, "refs": refs, "kind": "fact"})
            edges.extend({"from": id_, "to": ref, "source_id": id_, "span": [0, len(text)]} for ref in refs)
        questions.extend([
            {"id": f"local-{letter}", "kind": "local", "question": f"合成商品{sku}使用哪个配件？", "gold_ids": [sku], "required": [part]},
            {"id": f"chain-{letter}", "kind": "chain", "question": f"合成商品{sku}的配件是什么材质，其退货申请期限及条件是什么？", "gold_ids": [sku, part, rule], "required": [part, material, str(days), "未使用", "完好", "配件齐全"]},
        ])
    categories = ["配送延误", "配件缺失", "规则误解"]
    for category_index, category in enumerate(categories):
        for offset, letter in enumerate("ABCD"):
            id_ = f"CASE-{category_index*4+offset+1:02d}"
            text = f"合成售后集合OCT-DEMO记录{id_}：商品CUP-{letter}，争议分类为{category}。仅记顾客反馈类型，没有核实原因或责任，不代表真实商家情况。"
            documents.append({"id": id_, "text": text, "refs": [], "kind": "case", "collection": "OCT-DEMO", "category": category})
    ids = [d["id"] for d in documents if d["kind"] == "case"]
    for index, wording in enumerate([
        "OCT-DEMO这批合成售后记录共有几条，各争议类型分别几条？",
        "请完整汇总OCT-DEMO的争议分类和每类数量，只描述这批记录。",
        "OCT-DEMO中配送延误、配件缺失与规则误解各占多少条，共多少条？",
        "分析OCT-DEMO的主要争议类别、数量，并说明能否据此判断真实根因。",
    ]):
        questions.append({"id": f"global-{index}", "kind": "global", "question": wording, "gold_ids": ids, "required": categories+["4", "12"], "expected_counts": {c: 4 for c in categories}, "total": 12})
    questions.append({"id": "unknown", "kind": "unknown", "question": "合成商品CUP-Z的配件和退货期限是什么？", "gold_ids": [], "required": [], "expected_status": "refuse"})
    return {"documents": documents, "edges": edges, "questions": questions,
            "scope": "24 authored documents, four local/four chain/four global questions plus unknown product. Author knows all labels; same templates across products, no production/generalization claims. Three case categories are authored metadata, not LLM-discovered graph communities."}


def validate(data):
    lookup = {d["id"]: d for d in data["documents"]}
    assert len(lookup) == len(data["documents"]) == 24
    for edge in data["edges"]:
        assert edge["from"] in lookup and edge["to"] in lookup
        source = lookup[edge["source_id"]]
        start, end = edge["span"]
        assert edge["to"] in source["text"][start:end]
    for question in data["questions"]:
        assert set(question["gold_ids"]) <= set(lookup)
    assert len(data["questions"]) == 13
