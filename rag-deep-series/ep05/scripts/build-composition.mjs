import fs from "node:fs";
import beats from "../episode.mjs";
import {buildLesson,panel,table,esc} from "../../tools/build-lesson.mjs";
const e=JSON.parse(fs.readFileSync("assets/data/evidence-snapshot.json","utf8"));
const find=id=>e.cases.find(c=>c.id===id);
const names={"return-current":"当前申请条件","opened":"拆封说明","seal":"缺配件处理","shipping":"配送规则","refund":"退款时效","lamp-002":"SKU-LAMP-002","lamp-003":"SKU-LAMP-003","thermos-001":"SKU-THERMOS-001","catalog-000":"SKU-LAMP-100"};
const name=id=>names[id]??id;
const rank=(id,branch)=>table([branch+" 排名","资料","分数"],find(id)[branch].slice(0,3).map((r,i)=>[i+1,name(r.id),r.score.toFixed(4)]));
const doc=id=>e.documents.find(d=>d.id===id);
const formula=value=>'<div class="formula">'+esc(value)+'</div>';
const panels=new Map([
 ["s00-c1",panel("顾客问题","SKU-LAMP-100 保修多久？")+panel("当前资料的商品信息",doc("catalog-000").text)],
 ["s00-c2",rank("catalog-exact","bm25")+rank("catalog-exact","dense")],
 ["s00-c3",panel("证据一：拆封说明",doc("opened").text)+panel("证据二：当前申请条件",doc("return-current").text)],
 ["s00-c4",table(["输入规模","本轮范围"],[["全部合成资料","249 条"],["有效资料","248 条；旧政策先排除"],["开发题","12 道；拆封题需两份证据"],["模板干扰项","240 条；不是独立真实商品"]])],
 ["s01-c0",panel("真实型号查询词项",find("catalog-exact").query_tokens.join("\n"),true)+panel("真实拆封查询词项",find("opened").query_tokens.join(" / "))],
 ["s01-c1",table(["词项（倒排机制示意）","可指向的文档"],[["sku-lamp-100","catalog-000"],["拆封","opened"],["密封圈","return-current / seal"]])],
 ["s01-c2",panel("实际配置","中文片段：jieba.cut(part, HMM=False)\nASCII 片段：保留型号并小写",true)+panel("观察真实查询词项",find("shipping-synonym").query_tokens.join(" / "))],
 ["s01-c3",panel("完整型号","SKU-LAMP-100\n↓ lowercase\nsku-lamp-100",true)+panel("不拆成","sku / lamp / 100\n\n型号整体参与词项匹配")],
 ["s01-c4",panel("实际候选条件","any(query_token in doc_terms)\n↓\n按实际 BM25 分数排序",true)+panel("不能机械替换为","score > 0\n\n不同实现可能有负权重")],
 ["s01-c5",panel("词项不存在","unknown token\n→ 全部 BM25 分数为 0\n→ 本轮无匹配候选",true)],
 ["s02-c0",formula("BM25 = 查询词贡献求和\n每项结合：TF、IDF、文档长度")],
 ["s02-c1",formula("词频项 = TF × (k1 + 1)\n÷ [TF + k1 × (1 − b + b × len/avgLen)]")],
 ["s02-c2",table(["统计量","意思","示意"],[["TF","词在一份文档的次数","rare 在文档 A 中出现 2 次"],["DF","多少份文档包含词","rare 只在 1 份文档中出现"],["N","语料文档总数","算例 N=3；实际 N=248"]])],
 ["s02-c3",panel("当前参数","k1 = 1.5\nb = 0.75\nepsilon = 0.25",true)+panel("长度调整","len / avgLen\n\nb = 0：关闭这一长度项")],
 ["s02-c4",panel("当前库 IDF","log((N − DF + 0.5) / (DF + 0.5))\n\n负值替换：epsilon × mean_idf",true)+panel("另一种实现","log(1 + (N − DF + 0.5)\n          / (DF + 0.5))\n\n两者分数不逐位相同",true)],
 ["s02-c5",panel("三文档算例","A：rare rare common\nB：other common\nC：third common\n\nrare：TF=2，DF=1，N=3",true)+panel("实际实验","当前资料匹配、排序\n再核对保修期限和条件\n\n算例不是业务效果证明")],
 ["s03-c0",panel("固定编码合同","E5-small / 384 dimensions\nquery: / passage:\nnormalized float32",true)+panel("精确索引","IndexFlatIP(384)\nindex.add(vectors)\nindex.search(query, 10)",true)],
 ["s03-c1",panel("本轮穷举比较","1 个问题向量\n× 248 条有效向量\n↓\n按内积从大到小排序")],
 ["s03-c2",rank("shipping-synonym","bm25")+rank("shipping-synonym","dense")],
 ["s03-c3",rank("opened","bm25")+rank("opened","dense")],
 ["s03-c4",rank("catalog-exact","dense")+panel("黄金证据","catalog-000\n商品 SKU-LAMP-100\n\nTop3 命中；Top1 并非它")],
 ["s03-c5",panel("精确搜索提供","可检查的邻居参照\n明确表示与距离协议")+panel("近似索引选型还需","规模 / 延迟 / 内存\n允许召回损失\n更新与维护方式")],
 ["s04-c0",panel("多层导航机制示意","上层：稀疏连接 → 接近位置\n下层：局部探索 → 候选邻居\n\n不是本轮实际访问节点日志")],
 ["s04-c1",table(["参数","本轮取值","职责"],[["M","16","图连接与存储"],["efConstruction","40","加入资料时探索"],["efSearch","8 / 64","查询时探索；同图复用"]])],
 ["s04-c2",panel("三个量不能混读","efSearch：探索参数\nK=10：最终返回邻居数\n业务 Top3：用于证据指标",true)],
 ["s04-c3",table(["efSearch","邻居 Recall@10","参照"],e.ann.map(a=>[a.efSearch,a.mean_neighbor_recall_10.toFixed(4),"IndexFlatIP Top10"]))],
 ["s04-c4",table(["方法","业务 Recall@3","黄金证据"],[["HNSW ef8",e.ann[0].mean_business_recall_3.toFixed(4),"人工设定资料 ID"],["HNSW ef64",e.ann[1].mean_business_recall_3.toFixed(4),"同一套黄金证据"],["FlatIP 精确",e.summary.dense.toFixed(4),"同一套黄金证据"]])],
 ["s04-c5",panel("计时限制","一次构建 / 每个 ef 一次搜索\n未预热重复统计\n不报告稳定加速倍数")+panel("指标限制","12 道开发题\n小型模板语料\n精确 TopK 边界可能同分")],
 ["s05-c0",panel("实际型号题分数","BM25：5.0834\ndense：0.9259\n\n不是同一尺度",true)+panel("融合的两个决定","各路取多少候选？\n怎样合并并排序？")],
 ["s05-c1",table(["路线","候选上限","最终检查"],[["BM25","Top10","Top3"],["dense","Top10","Top3"],["混合","BM Top5 + dense Top5\n去重并集 ≤ 10","RRF Top3"]])],
 ["s05-c2",formula("RRF(d) = Σ 1 / (60 + rankᵢ(d))\n未进入该路候选：该路贡献为 0")],
 ["s05-c3",table(["手工算例","第一路：甲、乙","第二路：乙、丙","贡献和"],[["甲","1/61","0","0.01639"],["乙","1/62","1/61","0.03252"],["丙","0","1/62","0.01613"]])],
 ["s05-c4",rank("catalog-exact","hybrid")+panel("真实正确款","1/61 + 1/63\n= 0.03226646\n\n两路均包含 catalog-000",true)],
 ["s05-c5",panel("融合输入的边界","必要资料不在任一路 Top5\n↓\n不在融合并集\n↓\nRRF 无法恢复")],
 ["s06-c0",table(["方法","平均 Recall@3","拆封题"],[["BM25",e.summary.bm25.toFixed(4),"1 / 2 = 0.5"],["dense",e.summary.dense.toFixed(4),"2 / 2 = 1"],["RRF",e.summary.hybrid.toFixed(4),"2 / 2 = 1"]])],
 ["s06-c1",table(["问题类型","这次应该核查什么"],[["精确型号","正确款第几位；是否取错商品"],["拆封退货","说明与申请条件是否齐全"],["同义问法","实际词项和逐题排名"],["政策版本","旧政策在候选前是否排除"]])],
 ["s06-c2",table(["政策","有效区间","本轮 2026-10-03"],[["旧：30 天","2025-01-01 至 2026-01-01（不含）","排除"],["当前：7 天","2026-01-01 起","进入索引"]])],
 ["s06-c3",panel("子进程：E5 / Torch","编码正文与问题\n↓ 写入临时 JSON\n退出释放运行时")+panel("主进程：FAISS","读取 float32 向量\n建索引与搜索\n临时文件自动清理")],
 ["s06-c4",panel("检查和运行",".venv/bin/python -m pip check\n.venv/bin/python -m unittest discover\n  -s experiments/ep05 -p 'test_*.py'\n.venv/bin/python experiments/ep05/run.py",true)+panel("逐题报告字段","query_tokens / gold_ids\nbm25 / dense / hybrid\nrecall_3 / ANN cases\ncode_fingerprints",true)],
 ["s06-c5",rank("catalog-exact","hybrid")+panel("随堂核查","型号：为什么升到首位？\n拆封：关键词缺哪份证据？\nANN：两种 Recall 各指什么？")],
 ["s07-c0",panel("型号正确款",doc("catalog-000").text)+panel("退货仍需澄清","签收多久？\n是否已经使用？\n商品与配件是否齐全？")],
 ["s07-c3",panel("诊断顺序","资料与过滤\n→ 分词与表示\n→ 候选预算与近似参数\n→ 融合与证据选择")],
 ["s07-c4",panel("当前已得到","可检查的候选排名\n有完整证据的开发题")+panel("仍待处理","重复、相近而非必要的候选\n上下文长度和条件完整性\n生成是否正确利用证据")],
]);
buildLesson({episode:"EP05",title:"关键词、向量与混合检索｜BM25、HNSW与真实实验｜第5集",beats,panels,description:"从精确商品型号和拆封退货问题出发，搭建关键词、精确向量与混合检索基线。解释中文分词、BM25、HNSW 参数、两种召回和 RRF，并用真实候选与失败结果判断优化发生在哪一层。",tags:["RAG","BM25","混合检索","向量检索","智能客服","AI教程"],scope:"248 条有效合成资料、12 道开发题、单一 E5 模型；不是生产规模或留出评测，没有生成回答测试。单次索引计时不作性能排名。所有商品与政策均为教学数据。"});
