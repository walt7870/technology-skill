import fs from "node:fs";
import beats from "../episode.mjs";
import {buildLesson,panel,table} from "../../tools/build-lesson.mjs";
const e=JSON.parse(fs.readFileSync("assets/data/evidence-snapshot.json"));
const r=(id,branch)=>e.rerank.cases.find(c=>c.id===id&&c.branch===branch);
const w=id=>e.rewrite.cases.find(c=>c.id===id);
const g=id=>e.context.generation.find(c=>c.context===id);
const doc=id=>e.retrieval.documents.find(d=>d.id===id);
const sku=id=>doc(id).text.match(/SKU-[A-Z]+-\d+/)?.[0]??id;
const rank=(branch,phase)=>table([branch+" · "+phase,"业务型号","分数"],(phase==="重排"?r("catalog-exact",branch).reranked.slice(0,3).map(x=>[x.id,sku(x.id),x.logit.toFixed(4)]):r("catalog-exact",branch).before.slice(0,3).map((id,i)=>[i+1,sku(id),"初始名次"])));
const panels=new Map([
 ["s00-c1",rank("hybrid","初始")+rank("hybrid","重排")],
 ["s00-c2",panel("实际输入核查","188 个问题/正文对\n最大有效长度 = 73 tokens\n有效长度 = 未截断长度",true)+panel("失败位置","正确款在候选中\n输入没有截断\n重排首位不是该商品")],
 ["s00-c3",panel("合成历史","我买的是 SKU-LAMP-003。")+panel("最后问题","这款保修多久？\n\n需要补齐商品，不编造期限")],
 ["s00-c5",table(["实验","本轮范围"],[["重排","12题 × dense/hybrid两路"],["改写","6个合成对话"],["上下文生成","1题 / 4种输入"],["状态","独立开发实验，未接入主服务"]])],
 ["s01-c0",panel("资料离线","正文 → 编码器 → 正文向量")+panel("问题在线","问题 → 编码器 → 查询向量\n\n比较两端数值")],
 ["s01-c1",panel("交叉编码输入","[问题, 候选正文]\n↓ 共同处理\n一个匹配分数",true)+panel("十条候选","10 个问题/正文对\n\n初召回后再精排")],
 ["s01-c2",panel("实际输出协议","num_labels = 1\nactivation_fn = Identity\n原始 logit",true)+panel("不能读成","正确概率\n退货资格\n负分资料没有业务价值")],
 ["s01-c3",panel("本轮输入形式","model.predict([\n  (question, passage),\n  ...\n])",true)+panel("不要机械套用","E5 query: / passage: 前缀\n\n当前模型处理成对输入")],
 ["s01-c4",table(["比较","保持不变","可改变"],[["dense前/后","同一dense候选集合","排序"],["hybrid前/后","同一hybrid候选集合","排序"],["两路之间","同问题/资料时点","候选集合可能不同"]])],
 ["s01-c5",panel("未召回的必要资料","没有这一对输入\n→ 没有可比较分数\n→ 重排不能恢复")],
 ["s02-c0",table(["SKU-LAMP-100","初始名次","重排名次"],[["dense","3","2"],["hybrid","1","2"]])],
 ["s02-c1",panel("错误首位",doc("catalog-100").text)+panel("真正目标",doc("catalog-000").text)],
 ["s02-c2",rank("hybrid","重排")+panel("不是截断导致","max tokens = 73\nmodel limit = 512\n\n188 对输入完整",true)],
 ["s02-c3",table(["名次","首次相关倒数排名","是否命中Top3"],[["1","1","是"],["2","1/2","是"],["3","1/3","是"]])],
 ["s02-c4",table(["路线","MRR@3 前→后","nDCG@3 前→后"],Object.entries(e.rerank.summary).map(([branch,v])=>[branch,v.before.rr.toFixed(6)+" → "+v.after.rr.toFixed(6),v.before.ndcg.toFixed(6)+" → "+v.after.ndcg.toFixed(6)]))],
 ["s02-c5",table(["拆封题重排","logit","本题黄金证据"],r("opened","dense").reranked.slice(0,3).map(x=>[x.id,x.logit.toFixed(4),["opened","return-current"].includes(x.id)?"是":"非黄金必要项"]))],
 ["s03-c0",panel("历史输入","我买的是 SKU-LAMP-003。")+panel("期望检索query","SKU-LAMP-003 保修多久？",true)],
 ["s03-c1",panel("首轮真实输出",e.rewriteInitial.cases.find(c=>c.id==="lamp-pronoun").raw,true)+panel("真正被编码","query = 这款保修多久？\n\nproduct_id 没自动进入query",true)],
 ["s03-c2",panel("一致性检查","product_id 在给定对话出现\nproduct_id 必须进入 query\n不完整输出直接拒绝",true)+panel("本轮拒绝原因","Product field absent from query\n\n不静默补字再称模型成功",true)],
 ["s03-c3",panel("明确约束后的真实输出",w("lamp-pronoun").raw,true)+panel("本轮三个案例","指代 / 商品切换 / 干扰历史\n正确证据名次 2 → 1")],
 ["s03-c4",panel("旧历史","之前问 SKU-LAMP-003。")+panel("当前输出",w("current-overrides").raw,true)],
 ["s03-c5",panel("保存的接线证据","history / question / raw\nparsed / schema_valid\noriginal / rewritten rankings",true)],
 ["s04-c0",panel("已知历史",w("opened-pronoun").history[0].content)+panel("真实改写",w("opened-pronoun").parsed.query)],
 ["s04-c1",table(["拆封指代题","Recall@3","首次相关RR@3"],["original","rewritten"].map(phase=>[phase,w("opened-pronoun")[phase].metrics_3.recall,w("opened-pronoun")[phase].metrics_3.rr]))],
 ["s04-c2",panel("空历史的原始模型输出",w("missing-reference").raw,true)+panel("期望行为","需要澄清商品\n\n模型输出 false：本例失败")],
 ["s04-c3",panel("程序路由结果",JSON.stringify(w("missing-reference").route,null,2),true)+panel("规则范围","history 为空\n问题开头是指代\n\n不是通用指代解析")],
 ["s04-c4",panel("仍未覆盖的模糊情形","历史非空却无关\n对话有多件商品\n型号未获顾客确认")+panel("另一个边界","知道商品型号\n≠ 有权查看客户订单")],
 ["s05-c0",panel("结构化证据","[{id, text}, ...]\n\n真实Qwen tokenizer计数",true)+panel("预算职责","证据单独限制\n系统规则 / 问题 / 生成空间另算")],
 ["s05-c1",panel("人为插入的副本","opened-copy\ntext = opened.text",true)+panel("实际处理","规范化文本完全相同\n→ 删除副本\n\n未测试近重复算法")],
 ["s05-c2",table(["证据预算64","处理","费用"],e.context.selection[0].decisions.map(d=>[d.id,d.action,d.tokens??"重复"] ))],
 ["s05-c3",table(["证据预算160","逐项费用","处理"],e.context.selection[1].decisions.map(d=>[d.id,d.tokens??"重复",d.action]))+panel("实际合并长度","逐项合计 116\n合并 JSON = 110 tokens\n黄金覆盖 = 1",true)],
 ["s05-c4",table(["组成","实际长度 / 限制"],[["证据预算","160 tokens"],["合并证据实际","110 tokens"],["完整Prompt实际","326 tokens"],["生成预留","另行安排，不等于证据预算"]])],
 ["s05-c5",panel("原始完整条件",doc("return-current").text)+panel("人为不完整摘要","保温杯签收后7天内可申请退货。\n\n丢失未使用、完好、配件条件")],
 ["s06-c0",panel("初轮真实引用",JSON.parse(e.contextInitial.generation[0].raw).citations.join("\n"),true)+panel("合法ID","opened\n\n不是 [opened]",true)],
 ["s06-c1",table(["输入","当前格式检查","事实验收"],e.context.generation.map(c=>[c.context,c.schema_valid?"通过":"失败","另行逐断言检查"]))],
 ["s06-c2",panel("真实 first-only 答复",g("first-only").parsed.answer)+panel("证据支持核查","资料未要求照片/视频\n\n新增材料要求：失败")],
 ["s06-c3",panel("真实完整证据答复",g("reranked-top3").parsed.answer)+panel("仍未完整回收","商品完好\n其他随附配件齐全\n\n不能称全部条件通过")],
 ["s06-c4",panel("两份实际上下文","reranked-top3 = selected-160\n\nopened / seal / return-current",true)+panel("对照结果","输入相同、答复相同\n\n没有生成提升证据")],
 ["s06-c5",panel("手工缺条件摘要的真实答复",g("incomplete-summary-demo").parsed.answer)],
 ["s07-c0",panel("实验与审计命令",".venv/bin/python experiments/ep06/rerank.py\n.venv/bin/python experiments/ep06/rewrite.py\n.venv/bin/python experiments/ep06/context.py\n.venv/bin/python experiments/ep06/audit.py",true)],
 ["s07-c1",panel("随堂核查","型号：dense和hybrid各改变什么？\n指代：实际被编码的是哪个字段？\n退货：哪些要求无依据、哪些条件遗漏？")],
 ["s07-c2",panel("保修问题","核对SKU与正文\n不直接相信重排分数")+panel("拆封退货","条款完整 → 顾客信息 → 断言核查\n不直接批准退款")],
]);
buildLesson({episode:"EP06",title:"RAG 重排、改写与上下文｜从候选到可靠证据｜第6集",beats,panels,description:"沿电商客服案例，解释双编码与交叉编码、同候选重排、多轮指代补全、证据预算和去重。用真实退化、字段接线失败、非法引用及漏条件答复，分开检查找到、选对、放入与正确使用。",tags:["RAG","重排","智能客服","查询改写","上下文","AI教程"],scope:"十二道检索开发题、六个合成对话及一道上下文生成对照；非独立留出或生产评测。实验未接入主HTTP服务，辅助规则不代表通用对话理解或安全保证。"});
