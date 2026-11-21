import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import scenes from '../scene-data.mjs';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const data=JSON.parse(fs.readFileSync(path.join(ROOT,'assets/data/timeline.json'),'utf8'));
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const normal=s=>s.replace(/[^\p{L}\p{N}]/gu,'');
const node=(v,i)=>`<div class="node ${v.tone} anim"><div class="node-index">${String(i+1).padStart(2,'0')}</div><h3>${esc(v.title)}</h3><p>${esc(v.detail)}</p></div>`;

function graphic(v){
  if(v.type==='tree') return `<div class="tree"><div class="tree-level"><div class="version green anim"><b>V0</b><span>初始智能体</span></div></div><div class="branch anim">↙ &nbsp; 分支探索 &nbsp; ↘</div><div class="tree-level"><div class="version teal anim"><b>V1</b><span>工具变化</span></div><div class="version rust anim"><b>V2</b><span>暂时低分</span></div></div><div class="branch anim">↓ &nbsp; 历史版本可作起点 &nbsp; ↓</div><div class="tree-level"><div class="version blue anim"><b>V3</b><span>流程变化</span></div><div class="version green anim"><b>V4</b><span>继续生成候选</span></div></div></div>`;
  if(v.type==='evidence') return `<div class="evidence"><div class="bars anim"><div class="barrow"><span>初始系统</span><div class="bartrack"><i style="width:20%"></i></div><b>20%</b></div><div class="barrow"><span>最佳发现版本</span><div class="bartrack"><i class="improved" style="width:50%"></i></div><b>50%</b></div><p>指标：所选任务的解决比例　·　DGM v3 §4</p></div><div class="conditions anim"><h3>实验边界</h3><p>基础模型冻结</p><p>外部搜索流程固定</p><p>成绩依赖任务与设置</p></div></div>`;
  return `<div class="${v.type==='compare'?'compare':'flow'} count-${v.nodes.length}">${v.nodes.map((a,i)=>node(a,i)+(v.type==='flow'&&i<v.nodes.length-1?'<div class="arrow anim" aria-hidden="true">→</div>':'')).join('')}</div>${v.feedback?`<div class="feedback anim"><span class="return-symbol">↳</span><span>${esc(v.feedback)}</span></div>`:''}`;
}

const beats=[];
data.scenes.forEach((s,i)=>{
  const cues=data.captions.filter(c=>c.scene===s.id);
  const all=cues.map(c=>normal(c.text)).join('');
  scenes[i].beats.forEach((v,j)=>{
    let start=s.start;
    if(v.anchor){
      const at=all.indexOf(normal(v.anchor));
      if(at<0) throw Error(`Missing anchor ${s.id}: ${v.anchor}`);
      let cursor=0;
      const cue=cues.find(c=>{const n=normal(c.text).length; const found=at>=cursor&&at<cursor+n;cursor+=n;return found;});
      start=cue.start;
    }
    beats.push({...v,scene:s.id,sceneIndex:i,index:j,id:`${s.id}-b${j}`,start,chapter:scenes[i].chapter,title:scenes[i].title,kind:scenes[i].kind,source:scenes[i].source});
  });
});
beats.forEach((b,i)=>{b.end=beats[i+1]?.start??data.duration;b.duration=b.end-b.start;});
fs.writeFileSync(path.join(ROOT,'assets/data/visual-timeline.json'),JSON.stringify(beats,null,2)+'\n');
const sceneCount=data.scenes.length;
const sections=beats.map(b=>`<section id="${b.id}" class="scene"><div class="scene-content"><div class="topline anim"><span>RSI / 递归自我改进</span><span>${esc(b.chapter)} · ${String(b.sceneIndex+1).padStart(2,'0')}/${sceneCount}</span></div><header><h1 class="anim">${esc(b.title)}</h1><div class="state-line anim"><span>${esc(b.heading)}</span><span class="kind">${esc(b.kind)}</span></div></header><div class="visual">${graphic(b)}</div><div class="evidence-band anim"><span>${esc(b.note||'')}</span><small>${esc(b.source)}</small></div></div></section>`).join('\n');
const captions=data.captions.map((c,i)=>`<div class="caption" id="c${i}">${esc(c.text)}</div>`).join('\n');

const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=1920,height=1080"><title>RSI 递归自我改进</title><script src="node_modules/gsap/dist/gsap.min.js"></script><style>
@font-face{font-family:"PingFang SC";src:local("PingFang SC")}@font-face{font-family:"SF Mono";src:local("SF Mono")}
*{box-sizing:border-box;margin:0;padding:0;letter-spacing:0}html,body{width:1920px;height:1080px;overflow:hidden;background:#F4F6F5;color:#18241F;font-family:"PingFang SC",sans-serif}#rsi-video{width:1920px;height:1080px;position:relative;overflow:hidden}.scene{position:absolute;inset:0;background:#F4F6F5;opacity:0;visibility:hidden}.scene-content{width:100%;height:100%;padding:62px 96px 178px;display:flex;flex-direction:column;gap:26px}.topline{display:flex;justify-content:space-between;border-bottom:2px solid #CBD5CF;padding-bottom:20px;font-size:25px;color:#52635A}.topline span:first-child{font-weight:700;color:#206C53}header{display:flex;flex-direction:column;gap:20px}h1{font-size:64px;font-weight:800;line-height:1.2;max-width:1728px}.state-line{display:flex;align-items:center;justify-content:space-between;gap:36px;min-height:62px;font-size:36px}.kind{font-size:24px;color:#345F9A;padding:10px 0;border-bottom:3px solid #345F9A;flex-shrink:0}.visual{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:30px}.flow{display:flex;align-items:stretch;gap:14px}.compare{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px}.compare.count-2{grid-template-columns:repeat(2,minmax(0,1fr))}.node{flex:1;min-width:0;border:3px solid #206C53;border-radius:6px;background:#E6F1EA;padding:28px 28px 32px;display:flex;flex-direction:column;justify-content:center;gap:20px;min-height:225px}.node-index{font:600 24px "SF Mono",monospace;color:#52635A}h3{font-size:38px;line-height:1.25;font-weight:750}.node p{font-size:31px;line-height:1.5}.teal{border-color:#246B78;background:#E5F0F2}.blue{border-color:#345F9A;background:#FFFFFF}.rust{border-color:#A34A36;background:#F7E9E6}.red{border-color:#A52E3B;background:#F7E9E6}.arrow{align-self:center;font-size:52px;color:#52635A;width:56px;text-align:center;flex-shrink:0}.feedback{display:flex;gap:24px;align-items:center;border-top:3px solid #206C53;padding:26px 32px;color:#206C53;font-size:34px;min-height:90px}.return-symbol{font-size:44px;flex-shrink:0}.evidence-band{min-height:86px;border-top:2px solid #CBD5CF;padding-top:18px;display:flex;flex-direction:column;gap:12px;flex-shrink:0}.evidence-band>span{font-size:29px;color:#18241F;min-height:36px}.evidence-band small{font-size:24px;color:#52635A}.tree{display:flex;flex-direction:column;gap:10px}.tree-level{display:flex;gap:200px;justify-content:center}.version{min-width:380px;max-width:560px;display:flex;align-items:center;gap:30px;border:3px solid #206C53;padding:18px 28px;border-radius:6px}.version b{font:800 42px "SF Mono",monospace}.version span{font-size:30px}.branch{font-size:28px;text-align:center;color:#52635A;line-height:1.4}.evidence{display:grid;grid-template-columns:1.65fr 1fr;gap:64px}.bars{display:flex;flex-direction:column;gap:30px;justify-content:center}.barrow{display:grid;grid-template-columns:240px 1fr 120px;align-items:center;gap:20px;font-size:30px}.barrow b{font:800 52px "SF Mono",monospace;color:#206C53}.bartrack{height:70px;background:#E5F0F2;position:relative}.bartrack i{height:100%;background:#246B78;display:block}.bartrack i.improved{background:#206C53}.bars>p{font-size:25px;color:#52635A}.conditions{border-left:3px solid #345F9A;padding-left:35px;display:flex;flex-direction:column;gap:24px;justify-content:center}.conditions p{font-size:30px}.caption-band{position:absolute;left:0;right:0;top:920px;height:110px;background:#18241F}.caption{position:absolute;left:110px;right:110px;top:941px;text-align:center;font-size:38px;line-height:1.5;color:#FFFFFF;opacity:0;visibility:hidden;white-space:nowrap}.progress{position:absolute;left:96px;right:96px;bottom:30px;height:5px;background:#CBD5CF}.progress i{display:block;height:5px;width:100%;transform:scaleX(0);transform-origin:left;background:#206C53}
</style></head><body><div id="rsi-video" data-composition-id="rsi-video" data-width="1920" data-height="1080" data-start="0" data-duration="${data.duration}">${sections}<div class="caption-band"></div>${captions}<div class="progress"><i></i></div><audio class="clip" id="narration" data-start="0" data-duration="${data.duration}" data-track-index="3" src="assets/audio/narration.wav"></audio></div><script>
const beats=${JSON.stringify(beats.map(({id,start,end,sceneIndex,index})=>({id,start,end,sceneIndex,index})))};
const cues=${JSON.stringify(data.captions.map(({start,end})=>({start,end})))};
const tl=gsap.timeline({paused:true});
const patterns=[{x:-18,y:0,scale:1,ease:'power3.out',duration:.45},{x:20,y:0,scale:1,ease:'expo.out',duration:.55},{x:0,y:12,scale:.985,ease:'sine.out',duration:.65}];
beats.forEach((b,i)=>{const el=document.getElementById(b.id);const sceneChange=i>0&&b.sceneIndex!==beats[i-1].sceneIndex;const t=i===0?0:sceneChange?b.start-.45:b.start;tl.set(el,{visibility:'visible'},t);tl.fromTo(el,{opacity:0},{opacity:1,duration:i===0?.15:.4,ease:'power2.inOut',immediateRender:false},t);if(i>0){const old=document.getElementById(beats[i-1].id);tl.to(old,{opacity:0,duration:.4,ease:'power2.inOut'},t);tl.set(old,{visibility:'hidden',opacity:0},t+.4);}el.querySelectorAll('.anim').forEach((a,j)=>{const p=patterns[j%3];tl.fromTo(a,{x:p.x,y:p.y,scale:p.scale,opacity:0},{x:0,y:0,scale:1,opacity:1,ease:p.ease,duration:p.duration,immediateRender:false},t+.15+Math.min(j*.025,.22));});});
cues.forEach((c,i)=>{tl.set('#c'+i,{autoAlpha:1},c.start);tl.set('#c'+i,{autoAlpha:0},c.end);});
tl.to('.progress i',{scaleX:1,duration:${data.duration},ease:'none'},0);
window.__timelines={'rsi-video':tl};window.__rsi={beats,cues,duration:${data.duration},seek:t=>tl.seek(t)};
</script></body></html>`;
fs.writeFileSync(path.join(ROOT,'index.html'),html);
console.log(`Built ${beats.length} semantic visual states over ${data.duration}s`);
