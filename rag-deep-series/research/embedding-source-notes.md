# Embedding 研究补充

核验日期：2026-10-03。微信文章用于议题发现，不作为性能数字或 API 正确性的唯一证据。

## 已核实一手来源
- [BGE-M3 模型卡](https://huggingface.co/BAAI/bge-m3)：规格为 1024 维、8192 tokens，支持 dense/sparse/multi-vector；卡中明确 M3 的 query 不再要求附加指令。不能把多粒度说成任意可变维度，也不能把某次 benchmark 当成 2026 年所有任务最优。
- [multilingual-e5-large 模型卡](https://huggingface.co/intfloat/multilingual-e5-large)：非对称检索需要 query:/passage: 前缀；长输入截断到最多 512 tokens。配置要求是模型相关，不是统一模板。
- 单位向量欧氏距离平方等于 2−2cos，因此精确检索的排序与余弦相同；不归一化时不能直接套用。

## 对文章的处理
文章：RAG 全解析：Embedding 选型、微调与避坑（二）
URL：https://mp.weixin.qq.com/s/P2AaLUcoCN_ezCJjEg4lSw
对应课程（v4）：EP04 选型/参数/资源/归一化；EP07 评测；EP08 领域微调/LoRA/难负例。
不采用无来源“80%检索失败”、维度越高越好或 384 维只能测试等绝对结论。
LoRA add_adapter 返回值与数据加载是否真正使用显式负例，必须先做可运行实验。
尚未验证本机模型效果、微调 API、2026 最新排行；不写入第一集成绩。

## 第一集事实来源
RAG 定义、上下文、检索/生成分离与边界沿用 ../sources.md 的原始 RAG 论文、DPR、RAG Survey、Ragas、Lost in the Middle、长上下文比较研究。
退货政策 RET-2026 §2、七天与十题八中均为合成教学设定/指标算例，不是实际公司政策或项目实验结果。
