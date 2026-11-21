import fs from "node:fs";
import beats from "../episode.mjs";
const t = JSON.parse(fs.readFileSync("assets/data/timeline.json","utf8"));
const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const seconds = s => {const [h,m,v]=s.replace(",",".").split(":").map(Number);return h*3600+m*60+v;};
// Use the voice engine's subtitle boundaries, offset by each measured audio clip.
const captions = t.cues.flatMap(c => {
  const srt=fs.readFileSync("assets/audio/cues/"+c.id+".srt","utf8");
  return srt.trim().split(/\r?\n\r?\n/).map((block,i)=>{
    const lines=block.split(/\r?\n/);
    const [a,b]=lines[1].split(" --> ");
    return {id:c.id+"-"+i,scene:c.scene,start:+(c.start+seconds(a)).toFixed(3),end:Math.min(c.end,+(c.start+seconds(b)).toFixed(3)),text:lines.slice(2).join(""),lines:[lines.slice(2).join("")]};
  });
});
for (const c of captions) {
  if (c.text.length > 44) {
    const middle = Math.ceil(c.text.length/2);
    c.lines = [c.text.slice(0,middle),c.text.slice(middle)];
  }
}
t.captions=captions;
fs.writeFileSync("assets/data/timeline.json",JSON.stringify(t,null,2)+"\n");
const sceneHtml=t.scenes.map((s,i)=>{
  const end=i===t.scenes.length-1?t.duration:t.scenes[i+1].start;
  const cues=t.cues.filter(c=>c.scene===i);
  return '<section id="scene-'+i+'" class="scene" data-layout-allow-overlap style="z-index:'+(i+1)+';opacity:'+(i?0:1)+'"><div class="inner"><div class="eyebrow">RAG / EP01 <span>'+String(i+1).padStart(2,"0")+' / 12</span></div><h1>'+esc(beats[i][0])+'</h1><p class="deck">'+esc(beats[i][1])+'</p><div class="stage">'+cues.map((c,j)=>{
    const next=cues[j+1]?.start??end;
    const parts=c.visual.main.split(" → ");
    const visibleStart=j===0&&i>0?c.start-.3:c.start;
    return '<div id="visual-'+c.id+'" class="clip state" data-start="'+visibleStart.toFixed(3)+'" data-duration="'+(next-visibleStart).toFixed(3)+'" data-track-index="'+(10+i)+'"><div class="'+(parts.length>1?"flow":"statement")+'">'+parts.map((v,k)=>'<div class="node">'+esc(v)+'</div>'+(k<parts.length-1?'<div class="arrow">→</div>':'')).join("")+'</div><p class="note">'+esc(c.visual.note)+'</p><div class="steps">'+cues.map((_,k)=>'<i class="'+(k===j?"active":"")+'"></i>').join("")+'</div></div>';
  }).join("")+'</div><div class="rule"><i style="width:'+((i+1)/12*100)+'%"></i></div></div></section>';
}).join("\n");
const html='<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><title>RAG 电商智能客服：全景导读</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script><style>'+
'@font-face{font-family:"PingFang SC";src:local("PingFang SC")}*{box-sizing:border-box}html,body{margin:0;background:#111820;color:#f4f0e8;font-family:"PingFang SC",sans-serif;letter-spacing:0}#root{position:relative;width:1920px;height:1080px;overflow:hidden;background:#111820}.scene{position:absolute;inset:0;background:#111820}.inner{width:100%;height:100%;padding:82px 130px 185px;display:flex;flex-direction:column;gap:24px}.eyebrow{font:24px ui-monospace,monospace;color:#42d6c5;display:flex;justify-content:space-between}h1{font-size:66px;font-weight:800;line-height:1.25;margin:0;max-width:1620px}.deck{font-size:30px;color:#aab7bd;margin:0;line-height:1.45}.stage{position:relative;flex:1;min-height:0;margin-top:20px}.state{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:42px}.flow{display:flex;align-items:center;gap:20px;width:100%}.flow .node{flex:1;min-width:0;font-size:40px;line-height:1.45;border-top:4px solid #42d6c5;padding:28px 18px;background:#18232d}.arrow{font-size:40px;color:#ffb454;flex:0 0 38px}.statement{border-left:6px solid #42d6c5;padding:34px 40px;background:#18232d}.statement .node{font-size:49px;line-height:1.5;max-width:1470px}.note{font-size:32px;line-height:1.5;color:#ffb454;margin:0;max-width:1600px}.steps{display:flex;gap:16px}.steps i{display:block;width:72px;height:5px;background:#38505d}.steps .active{background:#42d6c5}.rule{height:3px;background:#38505d}.rule i{display:block;height:3px;background:#ffb454}.caption{position:absolute;left:130px;right:130px;bottom:48px;padding:18px 26px;background:#18232d;border-left:4px solid #42d6c5;color:#f4f0e8;font-size:32px;line-height:1.5;z-index:40;max-height:132px}'+
'</style></head><body><div id="root" data-composition-id="root" data-width="1920" data-height="1080" data-start="0" data-duration="'+t.duration+'"><audio id="audio" src="assets/audio/narration.wav" data-start="0" data-duration="'+t.duration+'" data-track-index="0"></audio>'+sceneHtml+
captions.map(c=>'<div id="caption-'+c.id+'" class="clip caption" data-start="'+c.start+'" data-duration="'+(c.end-c.start).toFixed(3)+'" data-track-index="3">'+c.lines.map(l=>'<div>'+esc(l)+'</div>').join("")+'</div>').join("\n")+
'<script>window.__timelines=window.__timelines||{};const tl=gsap.timeline({paused:true});'+t.scenes.map((s,i)=>
  (i?'tl.to("#scene-'+i+'",{opacity:1,duration:0.3,ease:"sine.out"},'+(s.start-.3).toFixed(3)+');tl.set("#scene-'+(i-1)+'",{opacity:0},'+s.start+');':'')+
  'tl.from("#scene-'+i+' .eyebrow",{opacity:0,x:-14,duration:0.3,ease:"sine.out"},'+(s.start+(i?-.26:.1)).toFixed(3)+');'+
  'tl.from("#scene-'+i+' h1",{opacity:0,y:12,duration:0.35,ease:"power2.out"},'+(s.start+(i?-.25:.1)).toFixed(3)+');'+
  'tl.from("#scene-'+i+' .deck",{opacity:0,x:12,duration:0.35,ease:"power3.out"},'+(s.start+(i?-.22:.15)).toFixed(3)+');'
).join("")+t.cues.map(c=>{
  const early=c.scene>0&&t.scenes[c.scene].start===c.start;
  return 'tl.from("#visual-'+c.id+' .node",{opacity:0,x:14,duration:0.3,ease:"power3.out"},'+(c.start+(early?-.25:.1)).toFixed(3)+');tl.from("#visual-'+c.id+' .note",{opacity:0,y:8,duration:0.3,ease:"power2.out"},'+(c.start+(early?-.22:.15)).toFixed(3)+');';
}).join("")+'window.__timelines.root=tl;</script></div></body></html>';
fs.writeFileSync("index.html",html);
const stamp=s=>Math.floor(s/60).toString().padStart(2,"0")+":"+Math.floor(s%60).toString().padStart(2,"0");
fs.writeFileSync("video-description.md","# 上传简介\n\n标题：RAG 到底怎样工作？用电商客服看懂检索增强生成｜第1集\n\n从拆封保温杯的退货问题出发，介绍 RAG 系列学习路线，解释大模型上下文、离线建库、Embedding、在线检索、引用回答、失败定位、优化评测与订单权限边界。下一集进入本地真实模型实践。本集不包含安装培训，不宣称已完成生产系统。\n\n## 章节\n\n"+t.scenes.map((s,i)=>stamp(s.start)+" "+beats[i][0]).join("\n")+"\n\n所有商品和政策为合成教学数据，不代表真实店铺规则或法律。配套代码仍为教学原型；GitHub 链接待目标仓库确认后提供。\n\n标签：RAG、检索增强生成、大语言模型、Embedding、智能客服、AI教程\n状态：local-only，未上传。\n");
console.log({duration:t.duration,scenes:t.scenes.length,cues:t.cues.length,captions:captions.length});
