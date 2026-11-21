"""Authored contrast pairs; business groups, documents and questions stay together."""


def dataset():
    groups = [
        ("train", "engraving", "刻字差错", "实际刻字与确认稿不同，走制作差错核验。", "实际刻字与确认稿一致但确认稿写错，走确认记录核验。", "刻出来的字和我确认的稿子不一样", "稿子就写错了，刻出来倒和稿子一样"),
        ("train", "refund", "退款范围", "整单所有商品退回，走整单退款核算。", "只退订单部分商品，走部分退款核算。", "这一单的杯子全部退回", "这单有三个杯子，我只退一个"),
        ("train", "dispatch", "发货起点", "常规商品按支付时间起算发货窗口。", "预售商品按页面约定日期起算发货窗口。", "不是预售，什么时候开始算发货期限", "预售订单要从哪个日子算发货期限"),
        ("train", "repair", "维修检测", "使用中突然故障但无碰撞痕迹，走故障检测。", "跌落造成明显凹陷后故障，走外力损伤检测。", "没摔没碰，杯盖突然不能锁上", "杯子掉地上撞凹后锁不上盖"),
        ("train", "parts", "配件补发", "开箱发现原包装缺少密封圈，走包装缺件核验。", "使用后自行遗失密封圈，走配件购买查询。", "刚打开包装就没有密封圈", "用了几天，把密封圈弄丢了"),
        ("train", "invoice", "发票变更", "尚未开具发票，走开票信息修改。", "已经开具发票，走已开票更正申请。", "还没开票，我要换抬头", "已经收到发票，抬头需要改"),
        ("train", "address", "地址变更", "尚未交承运商，走发货前地址变更申请。", "已交承运商，走运输中改址协商。", "还没交快递，想换收货地址", "已经寄出了，想换收货地址"),
        ("train", "coupon", "优惠核验", "支付前优惠未生效，走结算优惠条件核验。", "支付后要求补用优惠，走已支付优惠申请核验。", "还没付款，券怎么没减钱", "已经付款了，忘了用券能补吗"),
        ("validation", "points", "积分回退", "整单取消且积分抵扣，按整单积分回退规则核算。", "部分商品取消且积分抵扣，按部分积分分摊规则核算。", "用了积分的订单全部取消", "用了积分的订单只取消一个商品"),
        ("validation", "damage", "玻璃破损", "签收开箱即发现玻璃破损，走到货破损核验。", "使用后自行碰碎玻璃，走使用损伤核验。", "刚签收打开就碎了", "用的时候碰倒摔碎了"),
        ("test", "subscription", "订阅暂停", "下一期尚未进入打包，走本期暂停申请。", "下一期已完成打包并交运，走已发货售后查询。", "下期还没打包，我想暂停", "下期已经发出了，我想暂停"),
        ("test", "warranty", "保修起点", "商品换新且规则延续原订单，保修按原订单起算。", "配件单独购买且规则单独计算，保修按配件订单起算。", "整只杯子换新的，保修从什么时候算", "我另外买了杯盖，保修从什么时候算"),
    ]
    documents, cases = [], []
    for split, group, topic, left, right, qleft, qright in groups:
        for side, text, query in [("a", left, qleft), ("b", right, qright)]:
            docid = f"{group}-{side}"
            documents.append({"id": docid, "group": group, "split": split, "text": f"合成店铺{topic}：{text}仅供客服教学，不表示已执行操作。"})
            questions = [query] if split == "train" else [query, f"我来咨询{topic}：{query}，应该查哪条处理规则？"]
            for index, question in enumerate(questions):
                cases.append({"id": f"{docid}-q{index}", "group": group, "split": split, "question": question,
                              "gold_id": docid, "negative_id": f"{group}-{'b' if side == 'a' else 'a'}"})
    return {"scope": "Authored small synthetic set, 8 train/2 validation/2 test business groups; no independent annotation, blind test or production distribution claim. Hard candidates hand-authored, not mined. Shared condition patterns limit independence despite disjoint groups.", "documents": documents, "cases": cases}


def batches(data, batch_size=4):
    cases = [c for c in data["cases"] if c["split"] == "train"]
    ordered = [c for side in ["a", "b"] for c in cases if c["gold_id"].endswith("-" + side)]
    return [ordered[i:i+batch_size] for i in range(0, len(ordered), batch_size)]


def validate(data):
    documents = {d["id"]: d for d in data["documents"]}
    if len(documents) != len(data["documents"]):
        raise ValueError("Duplicate document IDs")
    groups, seen = {}, set()
    for case in data["cases"]:
        if case["id"] in seen:
            raise ValueError("Duplicate question IDs")
        seen.add(case["id"])
        if case["split"] not in {"train", "validation", "test"}:
            raise ValueError("Invalid split")
        if case["group"] in groups and groups[case["group"]] != case["split"]:
            raise ValueError("Group leaked across splits")
        groups[case["group"]] = case["split"]
        if case["gold_id"] == case["negative_id"]:
            raise ValueError("Gold is explicit negative")
        for id_ in [case["gold_id"], case["negative_id"]]:
            if documents[id_]["group"] != case["group"] or documents[id_]["split"] != case["split"]:
                raise ValueError("Document group/split mismatch")
    for batch in batches(data):
        golds = {c["gold_id"] for c in batch}
        if len(golds) != len(batch) or len({c["group"] for c in batch}) != len(batch):
            raise ValueError("Duplicate positive/business group within batch")
        if golds & {c["negative_id"] for c in batch}:
            raise ValueError("Explicit negative is another batch gold")
    return groups
