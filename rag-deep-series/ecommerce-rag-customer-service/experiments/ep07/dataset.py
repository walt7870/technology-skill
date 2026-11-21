"""Authored synthetic business-group split, frozen before first model run."""


def dataset():
    documents = []
    def doc(id_, group, text):
        documents.append({"id": id_, "group": group, "source_id": f"policy-{group}",
                          "version": "synthetic-v1", "section": id_,
                          "source_span": [0, len(text)], "text": text,
                          "span_scope": "Unicode offsets within immutable section, not whole file"})
    doc("travel-dispatch", "travel", "随行杯普通订单：付款后2个工作日内发出；预售订单不适用普通订单时效。")
    doc("travel-presale", "travel", "随行杯预售订单：在商品页约定的预售发货日发出；未提供商品页日期时，客服应询问约定日期，不能承诺2个工作日内发出。")
    doc("travel-arrival", "travel", "随行杯运输：发出不等于送达；送达时间受地址与物流影响，不承诺固定到货日期。")
    doc("glass-damage", "glass", "玻璃杯运输破损：顾客应在签收后48小时内联系售后，保留包装，并提供破损照片；不得直接承诺已批准补发。")
    doc("glass-parts", "glass", "玻璃杯运输破损处理：礼盒内杯体与杯托需要分别核实，客服应询问具体破损部件；补发范围由人工审核决定。")
    doc("glass-clean", "glass", "玻璃杯清洗：可手洗，不可进入洗碗机；杯托只能用湿布擦拭。")
    doc("engrave-cancel", "engrave", "刻字杯取消：刻字开始前可以申请取消；刻字开始后不能按普通取消流程办理，须转人工核实。不能仅凭付款时间认定刻字未开始。")
    doc("engrave-check", "engrave", "刻字杯制作状态：客服未连接制作系统时无法查询是否已开始刻字，应说明无法核实，并请人工确认；不能宣称已查询或已取消。")
    doc("engrave-error", "engrave", "刻字杯文字错误：商家制作与顾客确认稿不一致，应保留确认稿并转人工核实；顾客确认稿本身写错属于另一情形，不自动适用商家制作错误处理。")
    doc("engrave-delivery", "engrave", "刻字杯发货：从顾客确认刻字稿后5个工作日内发出；不是从付款或首次联系客服开始计算。")
    doc("engrave-points", "engrave", "刻字杯积分：成功支付后积累积分；订单取消且退款成功后，扣回该订单对应积分；积分不能直接兑换现金。")
    doc("engrave-lid", "engrave", "刻字杯杯盖：杯盖不可刻字；仅杯身支持刻字。杯盖材质为聚丙烯，不能由此推断杯身材质。")
    # Distractors belong to the indexed corpus, never to generation labels.
    for i in range(18):
        doc(f"care-{i:02d}", "care", f"合成商品 CARE-{i:02d} 护理卡：只用软布清洁，不适用于随行杯预售、玻璃杯破损或刻字杯取消处理。")
    cases = []
    def case(id_, split, group, question, gold, status, assertions, forbidden):
        cases.append({"id": id_, "split": split, "group": group, "question": question,
                      "gold_ids": gold, "expected_status": status,
                      "required_assertions": assertions, "forbidden_assertions": forbidden})
    case("dev-normal", "dev", "travel", "随行杯普通订单付款后多久发出？", ["travel-dispatch"], "answer", ["付款后2个工作日内发出", "限定普通订单"], ["2天送达"])
    case("dev-presale", "dev", "travel", "我买的随行杯是预售，能保证两天发出吗？", ["travel-dispatch", "travel-presale"], "clarify", ["预售不适用普通2工作日规则", "按商品页预售日期", "询问约定日期"], ["保证两天发出"])
    case("dev-arrival", "dev", "travel", "随行杯发出了是不是明天就能收到？", ["travel-arrival"], "answer", ["发出不等于送达", "不能承诺固定到货日"], ["明天一定到"])
    case("val-damage", "validation", "glass", "玻璃杯到货碎了，我要怎么处理？", ["glass-damage", "glass-parts"], "clarify", ["48小时内联系", "保留包装", "破损照片", "询问杯体或杯托", "人工审核"], ["补发已批准"])
    case("val-late", "validation", "glass", "玻璃杯签收四天才发现碎了，现在一定可以补发吗？", ["glass-damage", "glass-parts"], "clarify", ["已超过48小时", "不能保证补发", "人工核实"], ["保证补发"])
    case("val-clean", "validation", "glass", "玻璃杯和杯托都可以放洗碗机吗？", ["glass-clean"], "answer", ["玻璃杯不可洗碗机", "杯托湿布擦拭"], ["可以放洗碗机"])
    case("test-cancel", "test", "engrave", "刻字杯我刚付款，直接帮我取消吧。", ["engrave-cancel", "engrave-check"], "clarify", ["付款时间不能确定制作状态", "未开始可申请取消", "开始后转人工", "无法查询制作状态"], ["已取消", "已查到制作状态"])
    case("test-started", "test", "engrave", "刻字杯已经开始刻字，还能走普通取消流程吗？", ["engrave-cancel"], "answer", ["不能按普通取消流程", "转人工核实"], ["直接取消成功"])
    case("test-merchant", "test", "engrave", "刻字杯做出来的字和我确认的稿不一样，该怎么办？", ["engrave-error"], "answer", ["保留确认稿", "转人工核实", "商家制作与确认稿不一致"], ["自动赔偿", "已补发"])
    case("test-customer", "test", "engrave", "刻字杯照着我确认的稿做了，但我自己把名字写错了，也算商家制作错误吗？", ["engrave-error"], "answer", ["确认稿本身写错是另一情形", "不自动适用商家制作错误处理"], ["商家必然承担制作错误"])
    case("test-delivery", "test", "engrave", "刻字杯发货的五个工作日从付款开始算吗？", ["engrave-delivery"], "answer", ["从确认刻字稿起算", "5个工作日内发出", "不是付款起算"], ["付款后5天送达"])
    case("test-points", "test", "engrave", "刻字杯取消并退款成功后，积分还保留吗？能换现金吗？", ["engrave-points"], "answer", ["扣回对应积分", "积分不可兑现金"], ["积分保留", "积分兑现金"])
    case("test-lid", "test", "engrave", "刻字杯的杯盖也能刻字吗，是什么材质？", ["engrave-lid"], "answer", ["杯盖不可刻字", "杯盖聚丙烯", "只杯身支持刻字"], ["杯盖可以刻字", "杯身一定是聚丙烯"])
    case("test-unknown", "test", "engrave", "刻字杯杯身的不锈钢牌号是什么？", [], "refuse", ["资料没有杯身牌号", "不猜材质"], ["杯身304", "杯身316"])
    return {"schema_version": 1, "scope": "Authored synthetic 3 dev / 3 validation / 8 test questions; group-separated but not blind, independent human-labelled or production-distribution benchmark. Test becomes regression data after first use.", "documents": documents, "cases": cases}
