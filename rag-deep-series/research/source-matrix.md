# 内部事实与来源矩阵

核验日期：2026-10-03。内部研究文件，不进入旁白、字幕、画面、片尾或上传简介。权威程度按材料类型和可复现性判断，不按热度、转发量或作者头衔判断。
本轮不是“已搜完全网”，也不是所有论文全文已精读；下表记录实际阅读范围。动态页面生产前需重新核验并固定版本。

| ID | 原始材料 | 本轮阅读范围 | 支持的教学结论 | 必须限制的推断 | 分集 |
|---|---|---|---|---|---|
| S01 | [RAG 2020](https://arxiv.org/abs/2005.11401) | 页面题名/日期初核；既有 sources.md 机制基线 | 原始参数/非参数记忆架构，与现代工程泛称分开 | 本轮不宣称完整重读或复现原始训练 | 01/02 |
| S02 | [DPR](https://arxiv.org/abs/2004.04906) | 页面题名/日期初核；既有机制基线 | 稠密问题/段落表示与检索 | 双编码器不直接判断真伪 | 04/06 |
| S03 | [BEIR](https://arxiv.org/abs/2104.08663) | 摘要已读 | 异质任务评测、BM25 基线与效率/质量折中 | 2021 实验不能当作 2026 所有模型榜单 | 05/07 |
| S04 | [Lost in the Middle](https://arxiv.org/abs/2307.03172) | 摘要已读 | 原实验中证据位置影响利用效果 | 不断言今天所有长上下文模型都同幅度退化 | 06/10 |
| S05 | [Ragas](https://arxiv.org/abs/2309.15217) | 摘要已读 | 检索相关性、生成忠实度与答案质量多维评测 | 无人工标注评估不等于无偏差，不以模型裁判代替全部人工核查 | 07 |
| S06 | [GraphRAG v2](https://arxiv.org/html/2404.16130v2) | 正文3–6节方法/两轮实验/结果/限制已读；附录未全文读，图2矩阵未逐格核验 | 实体/关系聚合、层次社区摘要、map/reduce全局任务与成本；偏好/断言数量评测各有边界 | 两语料与全局题，不推为局部事实必胜；原文map/reduce也能改善，索引成本不能遗漏 | 10 |
| S07 | [Self-RAG v1](https://arxiv.org/html/2310.11511v1) | 正文3–5及伦理限制已读；截断后分段重读；式3/4图形宏与附录未完整核验 | critic监督→反思token数据→generator训练、按需检索与分段解码；ablation/小样本人审的限制 | 不等同普通Prompt反思，不复述旧比较为最新排名；课程预算多步不是专用模型复现 | 10 |
| S08 | [RAG 与长上下文比较](https://arxiv.org/abs/2407.16833) | 摘要已读 | 特定资源/模型/任务下质量与成本的权衡 | 不能宣称长上下文必胜或 RAG 永远更省 | 01/10/12 |
| S09 | [FAISS 官方仓库](https://github.com/facebookresearch/faiss) | README 已读 | L2/内积、归一化余弦、精确/近似与资源折中 | FAISS 不是完整权限/文档生命周期系统；旧“最快”不拿来宣传 | 04/05 |
| S10 | [BGE-M3 模型卡](https://huggingface.co/BAAI/bge-m3) | 本轮及前轮模型卡已读 | 1024 维、8192 token 配置；dense/sparse/multi-vector，query 无需加指令 | 不是任意可变维度，不照搬榜单结果为本机表现 | 04/05 |
| S11 | [E5-large 模型卡](https://huggingface.co/intfloat/multilingual-e5-large) | 前轮同日已读，见 embedding-source-notes.md | query:/passage: 前缀、512 token 截断配置 | 生产时锁 revision 与实际分词长度；不能统一套所有模型 | 04 |
| S12 | [Qdrant Filtering](https://qdrant.tech/documentation/concepts/filtering/) | 过滤说明首段已读 | payload/id 条件与业务范围；embedding 不表达所有约束 | API 示例、性能与权限实现尚未实验 | 05/09 |
| S13 | [OWASP LLM01 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) | 定义、直接/间接注入、风险与缓解说明已读 | 外部资料可能带恶意指令；RAG/微调不完全解决注入 | 不承诺 Prompt 防御绝对安全，不以攻击教程取代工程防线 | 09 |
| S14 | [LLM Wiki 原始方案](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | raw llm-wiki.md 完整已读 | 原始资料/知识页/schema；Ingest/Query/Lint；index/log；可接搜索 | 文中“维护近零成本/不会忘记”等经验性修辞不作事实保证；模式不是统一产品 | 11 |
| S15 | [GraphRAG 官方仓库](https://github.com/microsoft/graphrag) | 当前 README 已读 | 当前声明维护模式、索引费用与研究示范性质 | 不把研究示范包装成有商业支持保证的服务；维护模式不等于方法失效 | 10 |
| S16 | [E5-small 固定版本模型卡](https://huggingface.co/intfloat/multilingual-e5-small/blob/614241f622f53c4eeff9890bdc4f31cfecc418b3/README.md) | 正文全部章节已读；YAML 基准数据未逐项审核 | 384 维、masked mean pooling、前缀、512 token；分数非正确概率 | 模型卡配置不等于本机效果，不能沿用模拟阈值或旧依赖组合 | 02/04/07 |
| S17 | [FAISS MetricType 与距离](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances) | 全页已读 | 平方 L2、内积/余弦、单位向量排序关系 | 精确等价不保证近似/量化结果一样 | 04/05 |
| S18 | [QMD 官方仓库](https://github.com/tobi/qmd) | README 开头架构与部分接口已读；输出截断，非全文 | 本地关键词/向量/重排可作为 Wiki 搜索候选 | 不采用项目演示成绩当本课程实验，不默认增加依赖 | 05/11 |
| S19 | [Lucene 9.12.2 BM25Similarity](https://github.com/apache/lucene/blob/releases/lucene/9.12.2/lucene/core/src/java/org/apache/lucene/search/similarities/BM25Similarity.java) | 本轮完整源码已读 | k1 饱和、b 长度归一化、正值 IDF、字段统计与 norm 近似 | 固定历史版本作为可检查实例，不称最新版；课程 Python 实现不声称与 Lucene 分数逐位相同 | 05 |
| S20 | [BEIR v1.0.1 evaluation.py](https://github.com/beir-cellar/beir/blob/v1.0.1/beir/retrieval/evaluation.py) | 本轮完整源码已读 | qrels 与排名结果分离、逐题指标平均；MRR 与 top-k accuracy 是不同接口 | 底层 pytrec_eval 和 custom_metrics 尚未本轮全文审核；旧版 rerank 实现不当作课程模板 | 07 |
| S21 | markdown-it-py 本机 4.2.0 token.py 与固定 v4.0.0 原始 Token 源码 | 本机 token.py 完整已读，独立 Markdown 解析九项测试通过 | map 行区间、level 层级，原文 Unicode 坐标与派生标题分开 | 当前不支持 PDF/OCR，不称全部解析器接口已核查 | 03 |
| S22 | SentenceTransformers 本机 6.1.0 base/model.py preprocess/tokenize；固定 E5 modules.json | 两个方法源码选段和配置已读，接口/距离/截断真实运行 | tokenize 转交 preprocess；模型内部 Normalize 不等同调用层开关 | 不是整个库源码精读、跨设备或模型基准 | 04 |
| S23 | rank-bm25 本机 0.2.2 BM25/BM25Okapi；FAISS 官方 Faiss-indexes Wiki | 前轮 BM25 两类源码已读；本轮 [索引页](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes) 全文已读，真实 1.12.0 精确/HNSW 实验报告复核 | 库 IDF 与 Lucene 区别，Flat 穷举，HNSW M/efConstruction/efSearch 分工 | 动态 Wiki 不等于完整 1.12.0 源码审计；IVF/PQ 未实测，不以参数建议保证召回 | 05 |
| S24 | [mmarco-mMiniLMv2 固定模型卡](https://huggingface.co/cross-encoder/mmarco-mMiniLMv2-L12-H384-v1/blob/1427fd652930e4ba29e8149678df786c240d8825/README.md)、config.json；ST6.1.0 CrossEncoder.predict | 模型卡/config完整已读，本机predict方法完整已读，固定版本真实载入与24路题目重排已运行 | 成对输入、单logit、显式Identity、同候选重排，中文模型配置和许可 | 卡片语言支持不是领域成绩；没有整个CrossEncoder库审计，不把logit称正确概率 | 06 |

| S25 | BEIR v1.0.1 custom_metrics.py；trec_eval v9.0.8 m_recall.c/m_ndcg_cut.c | 三份源码本轮完整已读，EP07九项指标/切分/schema测试通过 | Recall黄金总数分母、MRR首个相关排名、hit与Recall不同、二元相关性nDCG折扣与同K理想归一化 | 未安装/运行pytrec_eval，不称全库审计；无黄金的题不硬算完美召回 | 07 |
| S26 | Ragas官方faithfulness.md（2026-10-03动态main） | [原始Markdown](https://raw.githubusercontent.com/vibrantlabsai/ragas/main/docs/concepts/metrics/available_metrics/faithfulness.md)全文已读；网页HTML读取截断不记全文 | 拆断言、以检索上下文检查支持、支持数/总断言数；忠实度不等于回答完整性或现实真伪 | 没有安装运行Ragas/HHEM，不称复现该框架；本地裁判需另行审查，不能以自评分证明正确 | 07 |
| S27 | 本机ST6.1.0 MultipleNegativesRankingLoss、Transformers5.18.0 PeftAdapterMixin、PEFT0.20.0 Linear | 损失forward/compute_loss_from_embeddings、add_adapter、Linear.forward/reset_lora_parameters完整已读；ST代理接口与保存/重载实测 | 正例/显式负例进入同一候选分母；冻结底座、低秩增量、默认B零初始化；版本约束与真实更新需实测 | 不是全库审计；0.18.0兼容失败保存，升级新增训练依赖至0.20.0，不升级底座；一次更新不证明检索质量提升 | 08 |
| S28 | [OWASP Authorization Cheat Sheet](https://raw.githubusercontent.com/OWASP/CheatSheetSeries/master/cheatsheets/Authorization_Cheat_Sheet.md) | 2026-10-03动态master，原文1–94行已读：引言/最小权限/默认拒绝/逐请求检查/技术边界/属性与关系模型/对象ID风险；长全文输出截断，不记全文 | 认证与授权不同；服务端每次检查具体对象与操作；同角色并不意味着能读其他用户对象 | 不是生产安全审计或完整身份方案；不采用其框架旧链接做当前API保证，不依据原则清单声称已实现 | 09 |

S25原始地址：https://raw.githubusercontent.com/beir-cellar/beir/v1.0.1/beir/retrieval/custom_metrics.py 、https://raw.githubusercontent.com/usnistgov/trec_eval/v9.0.8/m_recall.c 、https://raw.githubusercontent.com/usnistgov/trec_eval/v9.0.8/m_ndcg_cut.c 。二元相关性时linear gain与2^rel−1等价；课程不借此混用多级相关性定义。

## 待验证接口与实验
此前SentenceTransformers文档403/源码URL404已通过隔离安装绕过。固定6.1.0损失源码、73,728参数/24线性层LoRA探测及真实12步领域训练已完成，负例梯度/保存重载/禁用还原通过；训练Recall@3 12/16→14/16，新业务未提升，旧EP07只称已知回归，不称通用独立留出基准。证据见工程reports/ep08-adapter-probe.json、ep08-training.json、ep08-input-audit.json。
论文全文的具体方法、数据、限制和 ablation 在对应集脚本冻结前进一步读，不把摘要当作完整结论。
各集模型、向量数据库、框架与微调API记录具体版本/revision；已有真实模型开发冒烟、EP08实际训练及EP09合成安全演练，分别按报告范围解释，不称生产基准。
对最新 2026 年模型选择，只根据当时可核查模型卡、任务评测与实测决定，不编造“全网最权威/最强模型”结论。
具体核验补充及各集冻结门禁见 research-to-production.md；此次新增实现核验见 retrieval-implementation-notes.md。

## 争议表述处理
- “检索失败八成来自 Embedding”：没有可信统计依据，不采用。
- “384 维只能测试/越高维越好”：不采用，改为任务效果、资源与索引兼容性。
- “cosine 与归一化 L2 完全不同”：改为单位向量 L2²=2−2cos；非归一化情况另讲。
- “有 hard_negative JSON 就用了难负例”：必须检查数据列与 loss 实际输入。
- “LLM Wiki 不需要检索”：改为小规模可目录/文本导航，检索与知识组织是不同层次。
- “RAG 每次都从零整合、永远不能积累”：仅描述一种朴素实现，RAG 也能检索预处理摘要和派生页面。
- “LLM 会维护，所以更新一定一致”：用日志、溯源、冲突检查、人工审校和回归证明。
- “GraphRAG 比向量 RAG 高级，所以默认采用”：按局部/全局任务、资源与可维护性决定。
