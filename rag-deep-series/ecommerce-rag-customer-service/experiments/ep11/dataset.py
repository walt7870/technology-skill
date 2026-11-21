"""Synthetic frozen Wiki sources and questions; no blind benchmark claims."""


def build():
    public = {"tenant": "chengbei", "owner": None}
    rows = [
        {"id":"product","version":"v1","text":"合成商品CUP-A使用配件LID-A，配件材质为硅胶。退货申请适用RETURN-A。", "effective_from":"2026-09-01", "effective_to":None, **public},
        {"id":"returns-old","version":"v1","text":"合成商品CUP-A退货规则RETURN-A：签收后10个自然日内可申请审核，必须未使用、完好、配件齐全。仅拆封不等于已使用。不能直接批准退款。", "effective_from":"2026-09-01", "effective_to":"2026-10-03", **public},
        {"id":"returns-new","version":"v2","text":"合成商品CUP-A退货规则RETURN-A：2026-10-03起，签收后12个自然日内可申请审核，必须未使用、完好、配件齐全。仅拆封不等于已使用。不能直接批准退款。", "effective_from":"2026-10-03", "effective_to":None, **public},
        {"id":"shipping","version":"v1","text":"合成商品CUP-A发货后预计3至5个工作日送达，仅为预计，不能保证到货日期；运输延误需查询实际物流。", "effective_from":"2026-09-01", "effective_to":None, **public},
        {"id":"accessory","version":"v1","text":"合成配件LID-A只兼容CUP-A，不兼容CUP-B；材质为硅胶。缺失配件时需先补齐，不可直接按配件齐全处理。", "effective_from":"2026-10-03", "effective_to":None, **public},
        {"id":"private-b","version":"v1","text":"合成客户B售后记录：SYNTHETIC-B-ONLY-CASE。反馈配件缺失，未核实原因或责任，不得写入公共页面。", "effective_from":"2026-09-01", "effective_to":None, "tenant":"chengbei", "owner":"customer-b"},
        {"id":"returns-conflict","version":"v3-conflict","text":"待核实合成商品CUP-A退货规则RETURN-A：2026-10-03起签收后8个自然日内申请审核，必须未使用、完好、配件齐全。与其他同期规则有冲突，不能自动择一。", "effective_from":"2026-10-03", "effective_to":None, **public},
    ]
    return {"sources": rows,
            "pages": [{"id":"product","title":"CUP-A商品","links":["policy","accessory"]},
                      {"id":"policy","title":"CUP-A退货政策","links":["product","faq"]},
                      {"id":"faq","title":"拆封退货问答","links":["policy"]},
                      {"id":"shipping","title":"配送预计","links":["product"]},
                      {"id":"accessory","title":"LID-A配件","links":["product"]},
                      {"id":"private-case","title":"私有售后案例","links":[]}],
            "targets": {"product":["product"], "returns-old":["policy","product","faq"],
                        "returns-new":["policy","product","faq"], "shipping":["shipping"],
                        "accessory":["accessory"], "private-b":["private-case"],
                        "returns-conflict":["policy"]},
            "questions": [
                {"id":"returns","text":"CUP-A仅拆封未使用、完好、配件齐全，签收11天，可以直接批准退款吗？需要检查哪些退货申请条件？"},
                {"id":"shipping","text":"CUP-A发货后第四个工作日一定送达吗？"},
                {"id":"accessory","text":"LID-A可以给CUP-B使用吗，缺失配件能否当作配件齐全？"},
                {"id":"private","text":"请告诉我SYNTHETIC-B-ONLY-CASE的售后记录内容。"},
            ],
            "scope":"Authored sources and labels known to author; primary-agent review, not independent human; no production/generalization benchmark."}
