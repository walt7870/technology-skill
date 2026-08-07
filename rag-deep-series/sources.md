# RAG 深度科普 EP01：事实来源与表述边界

| claim | source | allowed wording | avoid wording | scene |
| --- | --- | --- | --- | --- |
| Lewis 等人在 2020 年提出的 RAG，把生成模型的参数化记忆与可检索的非参数化记忆结合起来。 | Lewis et al., [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), 2020 | “原始 RAG 把模型参数中的记忆，与外部可检索的非参数记忆结合。” | “RAG 就是把文档塞进提示词”；“RAG 最早就是今天常见的向量库加聊天模型。” | 01 |
| 2020 年 RAG 论文研究的是一套具体架构；现代工程语境中的 RAG 已扩展为检索、增强、生成这一大类系统，不要求复现原论文的联合训练方式。 | Gao et al., [Retrieval-Augmented Generation for Large Language Models: A Survey](https://arxiv.org/abs/2312.10997), 2023/2024；Lewis et al., [RAG](https://arxiv.org/abs/2005.11401), 2020 | “今天说 RAG，通常泛指先找外部证据，再把证据加入当前输入并生成答案的一类系统。” | “所有 RAG 都必须联合训练检索器与生成器”；“现代 RAG 与 2020 年原始架构完全相同。” | 01 |
| 一次常见的 RAG 查询是在推理时检索外部证据并增强当前输入，不等于为每个问题重新训练或改写模型权重。 | Gao et al., [RAG Survey](https://arxiv.org/abs/2312.10997) | “RAG 通常改变的是这一次生成可见的上下文，不是临时重写模型参数。” | “RAG 会把新知识永久写进模型”；“接上知识库就完成了微调。” | 01、05 |
| DPR 用双编码器把问题与段落映射为稠密向量，并据此高效检索相关段落，是稠密检索的代表工作。 | Karpukhin et al., [Dense Passage Retrieval for Open-Domain Question Answering](https://arxiv.org/abs/2004.04906), 2020 | “Embedding 模型把问题和段落编码为向量，检索器据此寻找语义相关候选。” | “向量数据库理解了文本”；“DPR 直接判断答案真假。” | 02、04 |
| 文档索引通常需要解析、切块、向量化，并保留来源、版本、地区和生效日期等元数据；具体组件是工程选择，不是所有 RAG 的固定标准件。 | Gao et al., [RAG Survey](https://arxiv.org/abs/2312.10997) | “一种常见做法是解析、切块、生成 Embedding，再把向量和元数据写入索引。” | “RAG 必须使用某一种向量数据库”；“元数据过滤是所有 RAG 的必选步骤。” | 02、04 |
| 向量相似度是相关性排序信号，不是真实性证明；语义相近的旧制度也可能被排到前面。 | Karpukhin et al., [DPR](https://arxiv.org/abs/2004.04906)；Es et al., [Ragas: Automated Evaluation of Retrieval Augmented Generation](https://arxiv.org/abs/2309.15217), 2023 | “相似度帮助排序相关候选；候选是否有效，还要检查来源、版本和适用条件。” | “最相似的段落就是真相”；“向量距离越近，事实越可靠。” | 03、04 |
| 检索到证据后，模型仍然在生成文本；检索正确不代表答案一定忠实，引用存在也不自动证明每个断言得到来源支持。 | Es et al., [Ragas](https://arxiv.org/abs/2309.15217)；Gao et al., [RAG Survey](https://arxiv.org/abs/2312.10997) | “要分别检查检索结果、上下文、答案和引用之间是否一致。” | “带引用的答案一定正确”；“模型只是把数据库记录原样返回。” | 06、07 |
| RAG 可以引入可更新、可追溯的外部证据，但语料、切块、检索和生成各层都可能失败，因此不能保证消除幻觉。 | Gao et al., [RAG Survey](https://arxiv.org/abs/2312.10997)；Es et al., [Ragas](https://arxiv.org/abs/2309.15217) | “RAG 为事实核查创造条件，也可能降低部分无依据生成，但不能保证不出错。” | “RAG 消灭幻觉”；“只要接入知识库，回答就可靠。” | 06、08 |
| 长上下文与 RAG 的效果和成本取决于模型、任务、语料与资源条件；特定实验里长上下文可能质量更好，而 RAG 可能更经济，没有跨场景的固定赢家。 | Li et al., [Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach](https://arxiv.org/abs/2407.16833), 2024 | “长上下文与 RAG 是质量、成本和证据选择之间的工程权衡，要在自己的任务上验证。” | “RAG 永远优于长上下文”；“长上下文已经淘汰 RAG。” | 09 |
| 长输入并不等于模型能稳定利用其中每个位置的信息；相关信息所处位置会影响表现。 | Liu et al., [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172), 2023 | “即使装得下，模型也未必同样稳定地使用长上下文每个位置的信息。” | “上下文窗口足够大，就一定不会漏掉证据。” | 05、09 |
| 微调、长上下文和 RAG 解决的问题有交集但不等价：微调更适合改变行为或任务能力；频繁更新、需要出处的事实通常更适合外部证据机制。 | Gao et al., [RAG Survey](https://arxiv.org/abs/2312.10997) | “先判断要改变的是模型行为、一次输入容量，还是可更新证据，再选择机制。” | “微调就是知识库”；“只要做 RAG，就完全不需要微调。” | 09 |
| `Q-001`、`DOC-2026-TRAVEL §3.2`、`DOC-2024-TRAVEL §3.2`、`TRACE-RAG-001` 及 600 元、800 元均为教学案例设定，不对应法律或任何真实公司的制度。 | 本项目已批准的虚构教学案例；无现实来源 | “以下是虚构公司的内部规则，只用于演示系统链路。” | “法规规定”；“真实公司标准”；任何暗示现实效力的表述。 | 00–09 |

