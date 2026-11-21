import fs from "node:fs";
import beats from "../episode.mjs";
import {buildLesson,panel,table} from "../../tools/build-lesson.mjs";
const e=JSON.parse(fs.readFileSync("assets/data/evidence-snapshot.json","utf8"));
const variant=n=>e.variants.find(v=>v.name===n);
const caseFor=(n,id)=>variant(n).cases.find(c=>c.id===id);
const docNames=["申请处理","条件引入","条件列表","拆封说明","缺配件处理","保修表格","保修与退货区别","配送","退款"];
const rankTable=(n,id)=>{const c=caseFor(n,id);return table(["排名","索引块","分数"],c.ranking.slice(0,3).map((j,i)=>[i+1,docNames[j],c.scores[j].toFixed(4)]));};
const formula=text=>'<div class="formula">'+text+'</div>';
const panels=new Map([
 ["s00-c1",panel("顾客问题","杯子拆封了还能退吗？")+panel("合成政策","退货申请：签收 7 天内\n未使用且完好\n杯盖、密封圈与配件齐全")],
 ["s01-c0",panel("当前模型","维度 = 384\n每段一个定长向量\n9 个资料块 × 384 个数值",true)+panel("维度不是","384 条规则\n384 个可人工命名的业务字段")],
 ["s01-c1",panel("输入示意","text → tokenizer → input_ids\n                   → attention_mask",true)+panel("有效位置与填充","真实词元：mask = 1\n填充位置：mask = 0",true)],
 ["s01-c2",formula("段落表示 = 有效词元表示之和 / 有效词元数")],
 ["s01-c3",'<div class="coords"><div class="point" style="left:80px;top:60px">问题</div><div class="point" style="left:240px;top:140px">相关正文</div><div class="point" style="left:470px;top:40px">另一正文</div><div class="axis">二维位置仅示意，非真实投影</div></div>'],
 ["s01-c5",panel("索引兼容合同","model revision\ndimensions\npooling / normalization\nprefix / tokenizer",true)+panel("重建时机","模型或表示协议变化\n重新编码正文\n重建索引并跑回归")],
 ["s02-c0",panel("实际查询输入","query: 保温杯拆封了还能退吗？",true)+panel("正文输入格式","passage: 标题路径\n原始正文",true)],
 ["s02-c1",panel("离线资料","正文 → 同一模型 → 资料向量索引")+panel("在线问题","问题 → 同一模型 → 查询向量\n再与资料向量比较")],
 ["s02-c3",table(["前缀配置","Recall@1","Recall@3"],e.variants.map(v=>[v.name,v.mean_recall_1.toFixed(4),v.mean_recall_3.toFixed(4)]))],
 ["s02-c4",panel("英语退货题 · 规范输入","Top-3：条件引入 / 缺配件 / 规则区别\n黄金条件列表未进入前三")+panel("同题 · 两端无前缀","Top-3：条件引入 / 条件列表 / 缺配件\n本题补回列表，非通用改进证明")],
 ["s02-c5",panel("一般退货条件题","规范前缀：黄金列表在第 3 位\n交换前缀：未进入前三")+panel("交换后的英语退货题","黄金列表进入第 3 位\n均值相同，失败对象不同")],
 ["s03-c0",table(["比较方式","表示含义","排序"],[["内积","对应数值乘积求和","越大越前"],["余弦","方向相似","越大越前"],["L2 / L2²","坐标距离 / 平方距离","越小越前"]])],
 ["s03-c1",formula("cosine(q,d) = dot(q,d) / (‖q‖ × ‖d‖)\n‖q‖ = ‖d‖ = 1  ⇒  cosine = dot")],
 ["s03-c2",formula("‖q − d‖² = ‖q‖² + ‖d‖² − 2 × dot\n双方单位长度：L2² = 2 − 2 × dot")],
 ["s03-c3",table(["候选","归一化内积","平方 L2"],[3,4,2].map(j=>[docNames[j],e.distances.normalized_inner_product[j].toFixed(6),e.distances.normalized_squared_l2[j].toFixed(6)]))],
 ["s03-c4",panel("实际模型结构",e.distances.model_modules.map(m=>m.type.split(".").at(-1)).join("\n"),true)+panel("关闭 encode 参数后","向量长度仍约 1\n模型内部 Normalize 没有被删除")],
 ["s03-c5",table(["手工二维算例 q=(1,0)","内积","余弦"],[["A = (1,0)","1","1"],["B = (2,2)","2","约 0.707"]])],
 ["s04-c0",table(["真实拆封题候选","相似度"],[["拆封说明",e.distances.normalized_inner_product[3].toFixed(4)],["完整条件列表",e.distances.normalized_inner_product[2].toFixed(4)],["保修表格",e.distances.normalized_inner_product[5].toFixed(4)]] )],
 ["s04-c1",panel("条件列表实际分数","0.8902\n随意用 0.9 阈值会排除该必要证据")+panel("相似度的边界","不是正确概率\n不能单独判定是否可退货")],
 ["s04-c3",panel("规范配置 · 英语退货", "What conditions are required to return an unused thermos?\n\n条件列表未进 Top-3",true)+panel("规范配置 · 英语退款","When does the refund processing period start?\n\n退款说明在第 1 位",true)],
 ["s04-c4",rankTable("correct","lamp-sku")+panel("本期检查范围","找到保修表格\n没有生成答案或验证商品行绑定")],
 ["s05-c0",panel("实际 tokenizer 计数","完整文本：1219 / 1219 tokens\n实际输入：512 / 512 tokens",true)+panel("不同的尾部事实","蓝鲸甲七 / 红枫乙九\n两种标记均位于截断区外")],
 ["s05-c1",panel("真实预处理核查","effective_input_ids_identical = true\n\n两段输入的有效词元 ID 完全相同",true)+panel("不能据此判断","模型理解了不同尾部\n模型比较尾部后认为相同")],
 ["s05-c3",panel("计时输入","9 段正文 × 4 = 36 段\nbatch_size = 1 / 8\n\n重复数据不扩大质量题集",true)],
 ["s05-c4",table(["批量","本轮三次总时间（秒）","中位数"],e.batch.measurements.map(m=>[m.batch_size,m.repetitions_seconds.map(x=>x.toFixed(3)).join(" / "),m.median_seconds.toFixed(3)]))],
 ["s05-c5",panel("测量范围","CPU / 单模型\n预热 1 次，计时 3 次\n顺序执行，非隔离负载")+panel("进程生命周期峰值 RSS","约 "+(e.memory.process_peak_rss_bytes/1e9).toFixed(2)+" GB\n包含导入与编码，不是模型权重大小")],
 ["s06-c1",table(["需核对","当前 E5-small"],[["维度 / 上限","384 / 512 tokens"],["输入角色","query: / passage:"],["池化","有效位置平均"],["模型内部","Normalize 层"]])],
 ["s06-c3",panel("离线导入","批量正文编码\n构建吞吐 / 索引大小")+panel("在线请求","一次问题编码与搜索\n请求延迟 / 并发 / 权限")],
 ["s07-c0",panel("数值测试",".venv/bin/python -m unittest discover -s experiments/ep04 -p 'test_*.py' -v",true)+panel("真实编码实验",".venv/bin/python experiments/ep04/run.py",true)],
 ["s07-c1",rankTable("correct","en-return")+rankTable("omit-both","en-return")],
]);
buildLesson({episode:"EP04",title:"Embedding：为什么找得到，也会找错｜输入、距离与真实实验｜第4集",beats,panels,description:"从电商顾客问法和售后条款出发，解释词元、池化、向量、任务前缀、归一化与距离。通过同一模型的十二道开发题、批处理和截断实验，检查相关性排序的能力与边界，并形成任务质量和资源兼顾的选型思路。",tags:["RAG","Embedding","向量检索","智能客服","大语言模型","AI教程"],scope:"当前实验只覆盖固定 E5-small、CPU 和合成开发题，不是独立留出评测、生成准确率或跨模型/设备榜单。所有政策为合成教学数据。"});
