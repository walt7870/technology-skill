# 电商客服贯穿案例 v3

更新时间：2026-10-03。EP01 只讲全景，不声称完成最小系统。

工程增量：EP02 真实 Embedding/LLM 与引用 Trace；EP03 解析切块；EP04 模型实验；EP05 检索基线/混合；EP06 重排/上下文；EP07 评测；EP08 微调；EP09 订单授权与生命周期；EP10 高级检索；EP11 Wiki；EP12 交付回归。详细输入、对照和验收见 teaching-blueprint.md。

## 当前事实
本地 ecommerce-rag-customer-service 已实现两种明确模式：local 使用真实 multilingual-e5-small（384 维、CPU）与 MLX Qwen3-4B-Instruct-2507 4bit；simulation 使用 96 维哈希向量与模板，只观察数据流。固定 revision 见工程 model-config.json。
两种模式使用内存精确索引与标准库 HTTP；当前政策时点过滤在候选选择前执行。模型缺失或输出不合法会报错，不静默模拟。
19 项基础/HTTP 测试重跑通过；真实 v8 开发题 10/10 自动通过，重要断言已由代理逐题对照原文，记录见工程 reports/ep02-engineering-review.md，不等同独立人类审校或留出评测。真实 local HTTP 的 health、问答、拒答、订单工具未接入、Trace 回读和错误参数已验证，临时服务已关闭。
早期“拆封不影响退货”的过宽概括及条件遗漏已修正并重跑；v5/v6/v7 失败报告继续保留。当前答复区分拆封和使用，说明时限及完整条件，再追问个人情况。
EP03 独立 Markdown 合成资料已完成五种切块策略、六道开发题的真实 E5 检索和拆封题真实生成；九项结构测试通过。结构化块未必找全条件，父块证据完整仍可能产生过宽答复。当前未改动在线客服语料，详见 experiments/ep03/README.md。
没有真实订单、业务身份认证、订单权限、持久化或完整留出评测，不可用于真实客服。

## 后续验收
真实模型配置可复现；正确引用、未知问题拒答、澄清和 Trace 均有实际请求证据。检索和生成分别评测。权限在检索/工具访问之前执行，不仅写在 Prompt。所有订单为合成，不自动退款。
EP04 核对 BGE-M3、multilingual-e5 模型卡与 SentenceTransformers/FAISS 文档。
EP08 核对 LoRA/add_adapter 接口及显式难负例训练，不直接复制疑似错误代码。
EP11 原始 LLM Wiki 方案已读，实践需核实派生页溯源、更新、冲突处理、删除影响和权限。
GitHub 目标账号/仓库尚未确认，不创建或推送远程。提交前运行仓库安全门禁。
