import assert from "node:assert/strict";
import fs from "node:fs";

export const esc=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
export const panel=(label,body,code=false)=>'<div class="panel"><div class="label">'+esc(label)+'</div><'+(code?'pre':'p')+'>'+esc(body)+'</'+(code?'pre':'p')+'></div>';
export const flow=parts=>'<div class="flow">'+parts.map((p,i)=>'<div class="node">'+esc(p)+'</div>'+(i<parts.length-1?'<span class="arrow">→</span>':'')).join("")+'</div>';
export const table=(headers,rows)=>'<table><thead><tr>'+headers.map(h=>'<th>'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
const seconds=value=>{const [h,m,s]=value.replace(",",".").split(":").map(Number);return h*3600+m*60+s;};
const stamp=s=>Math.floor(s/60).toString().padStart(2,"0")+":"+Math.floor(s%60).toString().padStart(2,"0");
function wrap(text){const lines=[];while(text.length>36){let cut=Math.min(36,Math.ceil(text.length/Math.ceil(text.length/36)));while(cut>10&&/[A-Za-z0-9_-]/.test(text[cut-1])&&/[A-Za-z0-9_-]/.test(text[cut]))cut--;while(/[，。！？；：、,.!?;:]/.test(text[cut]||""))cut++;lines.push(text.slice(0,cut));text=text.slice(cut);}if(text)lines.push(text);return lines;}

export function buildLesson({episode,title,beats,panels,description,tags,scope}){
 const t=JSON.parse(fs.readFileSync("assets/data/timeline.json","utf8"));
 assert.equal(t.scenes.length,beats.length);
 t.captions=t.cues.flatMap(c=>fs.readFileSync("assets/audio/cues/"+c.id+".srt","utf8").trim().split(/\r?\n\r?\n/).map((block,i)=>{const rows=block.split(/\r?\n/),[a,b]=rows[1].split(" --> "),text=rows.slice(2).join("");const lines=wrap(text);assert.ok(lines.length<=3,c.id);return{id:c.id+"-"+i,scene:c.scene,start:+(c.start+seconds(a)).toFixed(3),end:Math.min(c.end,+(c.start+seconds(b)).toFixed(3)),text,lines};}));
 fs.writeFileSync("assets/data/timeline.json",JSON.stringify(t,null,2)+"\n");
 function visual(c){if(panels.has(c.id))return '<div class="details">'+panels.get(c.id)+'</div>';const parts=c.visual.main.split(" → ");return parts.length>1?flow(parts):panel("",c.visual.main);}
 const scenes=t.scenes.map((s,i)=>{const end=t.scenes[i+1]?.start??t.duration,cues=t.cues.filter(c=>c.scene===i);return '<section id="scene-'+i+'" class="scene" style="opacity:'+(i?0:1)+'"><header><div class="eyebrow">RAG / '+esc(episode)+' <span>'+String(i+1).padStart(2,"0")+' / '+String(beats.length).padStart(2,"0")+'</span></div><h1>'+esc(beats[i][0])+'</h1><p class="deck">'+esc(beats[i][1])+'</p></header><div class="stage">'+cues.map((c,j)=>'<div id="visual-'+c.id+'" class="clip state" data-start="'+c.start+'" data-duration="'+((cues[j+1]?.start??end)-c.start).toFixed(3)+'" data-track-index="'+(10+i)+'"><div class="visual">'+visual(c)+'</div><p class="note">'+esc(c.visual.note)+'</p><div class="steps">'+cues.map((_,k)=>'<i class="'+(j===k?'active':'')+'"></i>').join("")+'</div></div>').join("")+'</div></section>';}).join("\n");
 const css=`
@font-face{font-family:"PingFang SC";src:local("PingFang SC")}
*{box-sizing:border-box}html,body{margin:0;background:#111820;color:#f4f0e8;font-family:"PingFang SC",sans-serif;letter-spacing:0}#root{position:relative;width:100%;height:100%;overflow:hidden;background:#111820}
.scene{position:absolute;inset:0;padding:62px 112px 200px;background:#111820}header{height:195px}.eyebrow{display:flex;justify-content:space-between;font:24px ui-monospace,monospace;color:#42d6c5}h1{font-size:54px;line-height:1.3;margin:18px 0 10px;font-weight:800}.deck{font-size:28px;color:#b5c1c6;line-height:1.45;margin:0}
.stage{position:relative;height:600px}.state{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:24px}.visual{max-height:480px}.details{display:flex;gap:30px;align-items:stretch}.details>div{flex:1;min-width:0}.panel{border-left:4px solid #42d6c5;padding:24px 28px;background:#18232d}.label{font-size:24px;color:#ffb454;line-height:1.4;margin-bottom:18px}.label:empty{display:none}.panel p{font-size:32px;line-height:1.65;margin:0;white-space:pre-wrap}.panel pre{font:26px/1.5 ui-monospace,"PingFang SC",monospace;white-space:pre-wrap;overflow-wrap:anywhere;margin:0}
.flow{display:flex;align-items:center;gap:16px}.node{flex:1;min-width:0;font-size:32px;line-height:1.5;border-top:4px solid #42d6c5;padding:24px 18px;background:#18232d}.arrow{font-size:34px;color:#ffb454}.note{font-size:28px;line-height:1.5;color:#ffb454;margin:0}.steps{display:flex;gap:14px}.steps i{height:4px;width:64px;background:#3c515c}.steps i.active{background:#42d6c5}
table{border-collapse:collapse;width:100%;font-size:28px;line-height:1.5}.details>table{flex:1;min-width:0;table-layout:fixed;width:0}th,td{padding:16px 20px;text-align:left;border-bottom:1px solid #3c515c;overflow-wrap:anywhere}th{color:#ffb454;font-weight:500;font-size:25px}.formula{font-size:46px;line-height:1.7;padding:30px 34px;border-top:4px solid #42d6c5;white-space:pre-wrap;background:#18232d}.coords{position:relative;min-width:600px;height:350px;background:#18232d;border-left:4px solid #42d6c5;border-bottom:4px solid #ffb454}.coords .point{position:absolute;font-size:28px;line-height:1.6;padding:10px 16px;background:#243840}.coords .axis{position:absolute;bottom:14px;right:24px;font-size:24px;color:#ffb454}
.progress{position:absolute;bottom:188px;left:112px;right:112px;height:3px;background:#3c515c}.progress i{display:block;width:100%;height:100%;background:#ffb454;transform-origin:left center}.caption{position:absolute;bottom:38px;left:112px;right:112px;padding:14px 24px;background:#18232d;border-left:4px solid #42d6c5;font-size:30px;line-height:1.5;z-index:40;max-height:163px}`;
 const motion=t.scenes.slice(1).map((s,j)=>'tl.set("#scene-'+(j+1)+'",{opacity:1},'+s.start+');tl.set("#scene-'+j+'",{opacity:0},'+s.start+');').join("");
 fs.writeFileSync("index.html",'<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><title>'+esc(title)+'</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script><style>'+css+'</style></head><body><div id="root" data-composition-id="root" data-width="1920" data-height="1080" data-start="0" data-duration="'+t.duration+'"><audio id="audio" src="assets/audio/narration.wav" data-start="0" data-duration="'+t.duration+'" data-track-index="0"></audio>'+scenes+'<div class="progress"><i id="progress-fill"></i></div>'+t.captions.map(c=>'<div id="caption-'+c.id+'" class="clip caption" data-start="'+c.start+'" data-duration="'+(c.end-c.start).toFixed(3)+'" data-track-index="3">'+c.lines.map(x=>'<div>'+esc(x)+'</div>').join("")+'</div>').join("\n")+'<script>window.__timelines=window.__timelines||{};const tl=gsap.timeline({paused:true});'+motion+'tl.fromTo("#progress-fill",{scaleX:0},{scaleX:1,duration:'+t.duration+',ease:"none"},0);window.__timelines.root=tl;</script></div></body></html>');
 fs.writeFileSync("video-description.md","# "+episode+" 上传简介\n\n标题："+title+"\n\n"+description+"\n\n## 章节\n\n"+t.scenes.map((s,i)=>stamp(s.start)+" "+beats[i][0]).join("\n")+"\n\n"+scope+"\n\n标签："+tags.join("、")+"\n状态：local-only，未上传。\n");
 console.log(JSON.stringify({duration:t.duration,scenes:t.scenes.length,cues:t.cues.length,captions:t.captions.length,artifactPanels:panels.size}));
 return t;
}

export function verifyLesson({scenes,cues,required=[]}){
 const t=JSON.parse(fs.readFileSync("assets/data/timeline.json","utf8"));
 const normal=s=>s.replace(/[\s，。！？；：、,.!?;:'"()（）【】\[\]—-]/g,"").toLowerCase();
 assert.equal(t.scenes.length,scenes);assert.equal(t.cues.length,cues);
 for(const c of t.cues){const caps=t.captions.filter(x=>x.id.startsWith(c.id+"-"));assert.ok(caps.length,c.id);assert.equal(normal(caps.map(x=>x.text).join("")),normal(c.narration),c.id);for(const x of caps){assert.ok(x.start>=c.start-.001&&x.end<=c.end+.001&&x.end>x.start);assert.equal(x.lines.join(""),x.text);assert.ok(x.lines.every(l=>l.length<=38));}}
 for(let i=1;i<t.captions.length;i++)assert.ok(t.captions[i].start>=t.captions[i-1].end-.001);
 const html=fs.readFileSync("index.html","utf8");
 assert.ok(!/id="visual-[^"]+"[^>]*\bdata-hidden\b/.test(html),"A required narration panel is hidden");
 assert.equal((html.match(/id="visual-s\d+-c\d+"/g)||[]).length,cues);assert.equal((html.match(/id="caption-s\d+-c\d+-\d+"/g)||[]).length,t.captions.length);
 for(const s of required)assert.ok(html.includes(s),s);
 assert.ok(!/arxiv|huggingface|karpathy|参考资料|参考文献/.test(html));
 console.log("PASS: real subtitle parity, bounds, overlap, stable IDs and lesson evidence");
}
