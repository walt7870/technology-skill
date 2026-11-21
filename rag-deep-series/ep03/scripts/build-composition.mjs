import assert from "node:assert/strict";
import fs from "node:fs";
import beats from "../episode.mjs";
const t = JSON.parse(fs.readFileSync("assets/data/timeline.json", "utf8"));
const e = JSON.parse(fs.readFileSync("assets/data/evidence-snapshot.json", "utf8"));
const esc = v => String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const seconds = v => {const [h,m,s] = v.replace(",", ".").split(":").map(Number); return h*3600+m*60+s;};
function wrap(text) {
  const lines = [];
  while (text.length > 36) {
    let cut = Math.min(36, Math.ceil(text.length / Math.ceil(text.length / 36)));
    while (cut > 10 && /[A-Za-z0-9_-]/.test(text[cut-1]) && /[A-Za-z0-9_-]/.test(text[cut])) cut--;
    while (/[，。！？；：、,.!?;:]/.test(text[cut] || "")) cut++;
    lines.push(text.slice(0,cut)); text = text.slice(cut);
  }
  if (text) lines.push(text);
  return lines;
}
t.captions = t.cues.flatMap(c => fs.readFileSync("assets/audio/cues/"+c.id+".srt","utf8").trim().split(/\r?\n\r?\n/).map((block,i) => {
  const rows=block.split(/\r?\n/),[a,b]=rows[1].split(" --> "),text=rows.slice(2).join("");
  const lines=wrap(text);assert.ok(lines.length<=3);
  return {id:c.id+"-"+i,scene:c.scene,start:+(c.start+seconds(a)).toFixed(3),end:Math.min(c.end,+(c.start+seconds(b)).toFixed(3)),text,lines};
}));
fs.writeFileSync("assets/data/timeline.json",JSON.stringify(t,null,2)+"\n");
const panel=(label,body,code=false)=>'<div class="panel"><div class="label">'+esc(label)+'</div><'+(code?'pre':'p')+'>'+esc(body)+'</'+(code?'pre':'p')+'></div>';
const flow=parts=>'<div class="flow">'+parts.map((p,i)=>'<div class="node">'+esc(p)+'</div>'+(i<parts.length-1?'<span class="arrow">→</span>':'')).join("")+'</div>';
const variant=name=>e.variants.find(x=>x.name===name);
const run=(name,id="opened")=>variant(name).cases.find(x=>x.id===id);
const raw=e.fixture;
const list=raw.slice(78,126).trim();
assert.ok(list.includes("未使用"));
assert.equal(raw.slice(97,103), "品未使用，保");
const table='<table><thead><tr><th>商品</th><th>非人为损坏保修</th><th>必要条件</th></tr></thead><tbody><tr><td>随行保温杯</td><td>6 个月</td><td>购买记录</td></tr><tr class="selected"><td>桌面护眼灯</td><td>1 年</td><td>购买记录 + 完整配件</td></tr></tbody></table>';
const rankings=name=>'<div class="rows">'+run(name).candidates.map((c,i)=>'<div class="row"><b>'+String(i+1).padStart(2,"0")+'</b><span>['+c.start+','+c.end+')</span><span>'+esc(c.kind)+'</span><span>'+c.score.toFixed(4)+'</span></div>').join("")+'</div>';
const map=new Map([
  ["s00-c3",panel("合成政策 · 条件列表",list)+panel("同一规则的解释",raw.slice(126,166).trim())],
  ["s00-c4",panel("只读到这一段",raw.slice(126,166).trim())+panel("仍缺哪些证据？","签收 7 天\n未使用且完好\n杯盖、密封圈与配件齐全")],
  ["s01-c1",panel("实际标题层级","# 澄杯店铺售后规则\n## 保温杯退货\n### 缺配件如何处理",true)+flow(["店铺规则","保温杯退货","缺配件处理"])],
  ["s01-c2",panel("完整结构块 · bullet_list_open",list,true)],
  ["s01-c3",table],
  ["s01-c4",panel("实际原文坐标","start = 78\nend = 126\nunit = unicode_character\n\nraw[78:126] == 列表正文",true)+panel("原文切片",list,true)],
  ["s02-c0",'<div class="windows">'+[0,100,200,300,400,500].map(n=>'<div>['+n+','+Math.min(n+100,raw.length)+')</div>').join("")+'</div>'],
  ["s02-c1",'<div class="split"><div class="panel"><div class="label">窗口 [0,100) 尾部 · 原文</div><p>'+esc(raw.slice(78,98))+'<mark>'+esc(raw.slice(98,100))+'</mark></p></div><div class="panel"><div class="label">窗口 [100,200) 开头 · 原文</div><p><mark>'+esc(raw.slice(100,101))+'</mark>'+esc(raw.slice(101,126))+'</p></div></div>'],
  ["s02-c3",rankings("fixed-100")],
  ["s02-c4",panel("固定窗口 · 缺密封圈题","黄金跨度覆盖：1 / 2\n上下文正文：220 tokens\n完整条件列表未覆盖")],
  ["s03-c0",'<div class="overlap">'+[0,70,140].map((n,i)=>'<div class="window" style="margin-left:'+i*180+'px"><span>['+n+','+(n+100)+')</span><i></i><em>30 字符重叠</em></div>').join("")+'</div>'],
  ["s03-c2",panel("实际窗口 [70,170)",raw.slice(70,170).trim(),true)],
  ["s03-c4",panel("六题平均原文跨度覆盖","固定窗口  0.9167\n30 字符重叠  1.0000",true)+panel("不等于","答案正确率\n标准 Recall@K\n通用最优参数")],
  ["s04-c0",panel("实际结构类型","paragraph_open / bullet_list_open\ntable_open\n\n共 9 个块；长度不一致",true)+panel("编码输入最长块","无标题：107 tokens\n有标题：119 tokens\n本次未超过 512 上限")],
  ["s04-c2",rankings("markdown-blocks")+panel("未进入 Top-3","条件列表 [78,126)\n拆封题黄金跨度覆盖：0.5")],
  ["s04-c3",panel("派生标题路径","澄杯店铺售后规则 / 保温杯退货 / 缺配件如何处理")+panel("原文正文",raw.slice(180,217))],
  ["s04-c4",panel("来源坐标","raw_span = [180,217)\nraw[180:217] == 正文",true)+panel("用于检索的派生文本","retrieval_text = 标题路径 + 正文\n\n标题不是该连续切片的一部分",true)],
  ["s05-c0",flow(["拆封说明 [126,166)","parent_id","退货父节 [12,218)"])],
  ["s05-c1",panel("父节中的完整条件",list)+panel("父节中的解释与例外",raw.slice(126,166).trim()+"\n\n"+raw.slice(180,217))],
  ["s05-c2",panel("拆封题实际父节归属","子块 [126,166) → [12,218)\n子块 [180,217) → [166,218)\n子块 [22,62) → [12,218)",true)+panel("包含关系去重","[166,218) ⊂ [12,218)\n\n最后仅保留 [12,218)",true)],
  ["s05-c3",panel("相同拆封题 · 父节正文计数","包含关系去重前：212 tokens\n包含关系去重后：158 tokens",true)+panel("未测量的内容","全 Prompt 词元数\n端到端加速比例")],
  ["s05-c4",panel("护眼灯保修题 · 实际上下文","标题小块：207 tokens\n父节回填：308 tokens",true)+panel("带回的章节","商品保修\n保温杯退货（额外内容）")],
  ["s06-c0",'<table><thead><tr><th>策略</th><th>片段数</th><th>平均跨度覆盖</th><th>拆封题正文 tokens</th></tr></thead><tbody>'+e.variants.map(v=>'<tr><td>'+esc(v.name)+'</td><td>'+v.indexed_chunks+'</td><td>'+v.mean_gold_span_coverage.toFixed(4)+'</td><td>'+v.cases[0].context_tokens+'</td></tr>').join("")+'</tbody></table>'],
  ["s06-c1",panel("拆封题黄金证据","条件列表 [78,126)\n拆封说明 [126,166)",true)+panel("标题小块实际覆盖","条件列表：未覆盖\n拆封说明：完整覆盖\n\n1 / 2 = 0.5")],
  ["s06-c3",panel("模型原始引用字段",'citations: ["context-0", "context-1", "context-2"]',true)+panel("输入中的合法 ID 示例","markdown-headings#context-0\n\n校验：ModelOutputError",true)],
  ["s06-c4",panel("父块方案 · 真实答复片段","如果已盛放饮品，则属于已使用，不能退货。")+panel("断言范围核查","证据支持：不满足本条未使用条件\n不能据此禁止所有退货途径")],
  ["s06-c5",panel("固定窗口 · 真实追问片段","是否已使用（如盛放饮品）？\n是否完好无损？\n杯盖、密封圈及配件是否齐全？\n签收时间是否在 7 天内？")],
  ["s07-c0",panel("结构测试", ".venv/bin/python -m unittest discover -s experiments/ep03 -p 'test_*.py' -v",true)+panel("真实模型实验", ".venv/bin/python experiments/ep03/run.py --generate --output reports/my-ep03.json",true)],
  ["s07-c2",'<table><thead><tr><th>丢失位置</th><th>首先检查</th></tr></thead><tbody><tr><td>原文抽取错误</td><td>解析与原文映射</td></tr><tr><td>片段割裂条件</td><td>语义边界与关联回填</td></tr><tr><td>完整块未入选</td><td>表示与检索排序</td></tr><tr><td>证据齐全仍过宽</td><td>生成约束与输出验收</td></tr></tbody></table>'],
]);
function visual(c) {if(map.has(c.id))return '<div class="details">'+map.get(c.id)+'</div>';const parts=c.visual.main.split(" → ");return parts.length>1?flow(parts):panel("",c.visual.main);}
const scenes=t.scenes.map((s,i)=>{
 const end=t.scenes[i+1]?.start??t.duration,cues=t.cues.filter(c=>c.scene===i);
 return '<section id="scene-'+i+'" class="scene" style="opacity:'+(i?0:1)+'"><header><div class="eyebrow">RAG / EP03 <span>'+String(i+1).padStart(2,"0")+' / 08</span></div><h1>'+esc(beats[i][0])+'</h1><p class="deck">'+esc(beats[i][1])+'</p></header><div class="stage">'+cues.map((c,j)=>'<div id="visual-'+c.id+'" class="clip state" data-start="'+c.start+'" data-duration="'+((cues[j+1]?.start??end)-c.start).toFixed(3)+'" data-track-index="'+(10+i)+'"><div class="visual">'+visual(c)+'</div><p class="note">'+esc(c.visual.note)+'</p><div class="steps">'+cues.map((_,k)=>'<i class="'+(j===k?'active':'')+'"></i>').join("")+'</div></div>').join("")+'</div></section>';
}).join("\n");
const css=`
@font-face{font-family:"PingFang SC";src:local("PingFang SC")}
*{box-sizing:border-box}html,body{margin:0;background:#111820;color:#f4f0e8;font-family:"PingFang SC",sans-serif;letter-spacing:0}#root{position:relative;width:100%;height:100%;overflow:hidden;background:#111820}
.scene{position:absolute;inset:0;padding:62px 112px 200px;background:#111820}header{height:195px}.eyebrow{display:flex;justify-content:space-between;font:24px ui-monospace,monospace;color:#42d6c5}h1{font-size:54px;line-height:1.3;margin:18px 0 10px;font-weight:800}.deck{font-size:28px;color:#b5c1c6;line-height:1.45;margin:0}
.stage{position:relative;height:600px}.state{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:24px}.visual{max-height:480px}.details{display:flex;gap:30px;align-items:stretch}.details>div{flex:1;min-width:0}.panel{border-left:4px solid #42d6c5;padding:24px 28px;background:#18232d}.label{font-size:24px;color:#ffb454;line-height:1.4;margin-bottom:18px}.label:empty{display:none}.panel p{font-size:32px;line-height:1.65;margin:0;white-space:pre-wrap}.panel pre{font:26px/1.5 ui-monospace,"PingFang SC",monospace;white-space:pre-wrap;overflow-wrap:anywhere;margin:0}
.flow{display:flex;align-items:center;gap:16px}.node{flex:1;min-width:0;font-size:32px;line-height:1.5;border-top:4px solid #42d6c5;padding:24px 18px;background:#18232d}.arrow{font-size:34px;color:#ffb454}.note{font-size:28px;line-height:1.5;color:#ffb454;margin:0}.steps{display:flex;gap:14px}.steps i{height:4px;width:64px;background:#3c515c}.steps i.active{background:#42d6c5}
table{border-collapse:collapse;width:100%;font-size:28px;line-height:1.5}th,td{padding:16px 20px;text-align:left;border-bottom:1px solid #3c515c}th{color:#ffb454;font-weight:500;font-size:25px}.selected{background:#203b3c}.rows{min-width:0}.row{display:grid;grid-template-columns:70px 210px 1fr 130px;font-size:26px;line-height:1.5;gap:16px;padding:20px 10px;border-bottom:1px solid #3c515c}.row span{overflow-wrap:anywhere}.row b{color:#ffb454}
.windows{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}.windows div{border-top:4px solid #42d6c5;background:#18232d;padding:22px;font:32px/1.6 ui-monospace,monospace}.split{display:flex;gap:32px}.split>div{flex:1}.split mark{background:#ffb454;color:#111820;padding:0 4px}.overlap{height:300px;position:relative}.window{height:90px;width:950px;border-top:4px solid #42d6c5;background:#18232d;padding:14px 24px;display:flex;gap:30px;align-items:center;font:28px/1.5 ui-monospace,"PingFang SC",monospace}.window i{width:250px;height:12px;background:#42d6c5}.window em{font-size:23px;font-style:normal;color:#ffb454}
.progress{position:absolute;bottom:188px;left:112px;right:112px;height:3px;background:#3c515c}.progress i{display:block;width:100%;height:100%;background:#ffb454;transform-origin:left center}.caption{position:absolute;bottom:38px;left:112px;right:112px;padding:14px 24px;background:#18232d;border-left:4px solid #42d6c5;font-size:30px;line-height:1.5;z-index:40;max-height:163px}`;
const motion=t.scenes.slice(1).map((s,j)=>'tl.set("#scene-'+(j+1)+'",{opacity:1},'+s.start+');tl.set("#scene-'+j+'",{opacity:0},'+s.start+');').join("");
fs.writeFileSync("index.html",'<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><title>RAG 文档解析与切块</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script><style>'+css+'</style></head><body><div id="root" data-composition-id="root" data-width="1920" data-height="1080" data-start="0" data-duration="'+t.duration+'"><audio id="audio" src="assets/audio/narration.wav" data-start="0" data-duration="'+t.duration+'" data-track-index="0"></audio>'+scenes+'<div class="progress"><i id="progress-fill"></i></div>'+t.captions.map(c=>'<div id="caption-'+c.id+'" class="clip caption" data-start="'+c.start+'" data-duration="'+(c.end-c.start).toFixed(3)+'" data-track-index="3">'+c.lines.map(x=>'<div>'+esc(x)+'</div>').join("")+'</div>').join("\n")+'<script>window.__timelines=window.__timelines||{};const tl=gsap.timeline({paused:true});'+motion+'tl.fromTo("#progress-fill",{scaleX:0},{scaleX:1,duration:'+t.duration+',ease:"none"},0);window.__timelines.root=tl;</script></div></body></html>');
const stamp=s=>Math.floor(s/60).toString().padStart(2,"0")+":"+Math.floor(s%60).toString().padStart(2,"0");
fs.writeFileSync("video-description.md","# EP03 上传简介\n\n标题：文档怎样变成可靠的检索片段｜解析、切块与父子块实战｜第3集\n\n从保温杯拆封退货问题出发，拆解文档解析、原文位置、固定窗口、重叠、结构块、标题路径与父块回填。通过同一份合成售后资料、六道开发问题与真实本地模型，对照条件覆盖、上下文长度和生成错误，说明为什么找到片段不等于答对。\n\n## 章节\n\n"+t.scenes.map((s,i)=>stamp(s.start)+" "+beats[i][0]).join("\n")+"\n\n实验是独立 Markdown 教学案例，非 PDF/OCR 实现、留出评测或生产正确率；只对拆封题做真实生成对照，所有政策为合成数据。\n\n标签：RAG、智能客服、文档解析、切块、Embedding、AI教程\n状态：local-only，未上传。\n");
console.log(JSON.stringify({duration:t.duration,captions:t.captions.length,artifactPanels:map.size}));
