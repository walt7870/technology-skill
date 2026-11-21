import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const audio = path.join(root, 'assets/audio');
fs.mkdirSync(audio, {recursive:true});
fs.mkdirSync(path.join(root, 'assets/vendor'), {recursive:true});
fs.mkdirSync(path.join(root, 'output'), {recursive:true});
fs.copyFileSync('../../springboot_source_series/series/ep01/assets/vendor/gsap.min.js', 'assets/vendor/gsap.min.js');
const scenes = fs.readFileSync('script.md','utf8').split(/^## /m).slice(1).map((block,i)=>{
  const [heading,...lines] = block.trim().split('\n');
  return {id:i+1, title:heading.replace(/^\d+｜/,''), text:lines.join(' ').trim()};
});
const diagrams = [
  ['任务：修复并测试','模型提出建议','运行系统连接环境'],
  ['用户输入','Agent 循环','模型请求','工具执行','结果与会话日志'],
  ['模型请求读取','工具与策略检查','读取订单代码','结果返回模型'],
  ['修改代码','请求运行测试','结果进入上下文','下一步调整'],
  ['模型适配器','工具注册','会话日志','Agent 循环'],
  ['Cordis 共享上下文','插件注册服务','事件与能力协作','卸载时撤销注册'],
  ['Profile 运行组合','Bundle 插件与配置','配置层依次叠加','Web / Headless / SDK'],
  ['消息与工具事件','持久会话日志','构造模型历史','检查实际环境'],
  ['模型适配器','工具能力','策略与权限','运行环境'],
  ['开发者预览','最小权限','隔离环境','审查插件与命令'],
  ['提出下一步','受控执行工具','记录并返回结果','验证后继续']
];
function run(cmd,args,quiet=false){const x=spawnSync(cmd,args,{encoding:'utf8',stdio:quiet?'pipe':'inherit'});if(x.status!==0)throw Error(`${cmd} failed: ${x.stderr||x.status}`);return x.stdout?.trim()||'';}
function clock(s){const [h,m,sec]=s.replace(',','.').split(':').map(Number);return h*3600+m*60+sec;}
function duration(file){return Number(run('ffprobe',['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',file],true));}
function wrap(text){if(text.length<=36)return [text];const limit=Math.ceil(text.length/2);let best=limit;let dist=Infinity;for(let i=8;i<text.length-8;i++){if(/[，。；、]/u.test(text[i-1])&&i<=36&&text.length-i<=36&&Math.abs(i-limit)<dist){best=i;dist=Math.abs(i-limit);}}return [text.slice(0,best),text.slice(best)];}
let cursor=0; const captions=[]; const concat=[];
for(const s of scenes){
  const name=String(s.id).padStart(2,'0'), mp3=`${audio}/${name}.mp3`, srt=`${audio}/${name}.srt`, wav=`${audio}/${name}.wav`;
  if(!fs.existsSync(mp3)||!fs.existsSync(srt)) run('edge-tts',['--voice','zh-CN-XiaoxiaoNeural','--rate=+2%','--pitch=+0Hz','--text',s.text,'--write-media',mp3,'--write-subtitles',srt]);
  run('ffmpeg',['-y','-hide_banner','-loglevel','error','-i',mp3,'-ar','48000','-ac','2',wav]);
  s.start=+cursor.toFixed(3); s.duration=+duration(wav).toFixed(3); s.end=+(cursor+s.duration).toFixed(3); s.cueStarts=[];
  const blocks=fs.readFileSync(srt,'utf8').trim().replaceAll('\r','').split(/\n\n+/);
  for(const block of blocks){const lines=block.split('\n');const idx=lines.findIndex(x=>x.includes(' --> '));if(idx<0)continue;const [a,b]=lines[idx].split(' --> ').map(clock);const text=lines.slice(idx+1).join(' ').replace(/<[^>]+>/g,'');const start=+(cursor+a).toFixed(3), end=+Math.min(cursor+b,s.end).toFixed(3);captions.push({start,end,text,lines:wrap(text),scene:s.id});s.cueStarts.push(start);}
  concat.push(`file '${wav}'`);cursor=s.end;
}
fs.writeFileSync(`${audio}/concat.txt`,concat.join('\n')+'\n');
run('ffmpeg',['-y','-hide_banner','-loglevel','error','-f','concat','-safe','0','-i',`${audio}/concat.txt`,'-c','copy',`${audio}/narration.wav`]);
const data={title:'DeepSeek Harness：模型之外，谁让 Agent 真正行动？',duration:+duration(`${audio}/narration.wav`).toFixed(3),audio:'assets/audio/narration.wav',scenes,captions};
fs.mkdirSync('assets/data',{recursive:true});fs.writeFileSync('assets/data/timeline.json',JSON.stringify(data,null,2)+'\n');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const sections=scenes.map((s,i)=>`<section class="clip scene" id="scene-${i}" data-start="${s.start}" data-duration="${s.duration}" data-track-index="1"><div class="scene-content"><div class="eyebrow">DEEPSEEK HARNESS <span> / ${String(i+1).padStart(2,'0')}</span></div><h1>${esc(s.title)}</h1><div class="context">${i===0?'模型提出动作，运行系统连接真实环境':i===9?'开发者预览 · 安全边界':i===10?'回到修复并验证项目的示意任务':'示意任务：修复订单代码并验证'}</div><div class="flow">${diagrams[i].map((label,j)=>`<div class="step" id="step-${i}-${j}"><span class="number">${String(j+1).padStart(2,'0')}</span><strong>${esc(label)}</strong></div>${j<diagrams[i].length-1?'<div class="arrow">→</div>':''}`).join('')}</div><div class="footnote">${i===4?'Everything is a plugin':i===7?'日志提供过程证据，验证仍需检查实际环境':i===9?'Sandbox 和审批降低风险，但不保证隔离':i===1?'流程示意，不代表真实任务执行结果':'DEEPSEEK HARNESS · AGENT RUNTIME'}</div></div></section>`).join('\n');
const caps=captions.map((c,i)=>`<div class="clip caption" id="caption-${i}" data-start="${c.start}" data-duration="${(c.end-c.start).toFixed(3)}" data-track-index="3">${c.lines.map(esc).join('\n')}</div>`).join('\n');
const html=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><script src="assets/vendor/gsap.min.js"></script><style>
@font-face{font-family:Chinese;src:local('PingFang SC')}*{box-sizing:border-box;letter-spacing:0}html,body{margin:0;width:100%;height:100%;overflow:hidden;font-family:Chinese,sans-serif}#root{position:relative;width:100%;height:100%;overflow:hidden;background:#f1f2ee;color:#172a29}.scene{position:absolute;inset:0;background:#f1f2ee}.scene-content{position:absolute;inset:0;padding:86px 140px 155px}.eyebrow{font:700 24px/1 monospace;color:#357a72}.eyebrow span{color:#ac6555}h1{font-size:72px;line-height:1.2;margin:46px 0 20px;max-width:1600px}.context{font-size:29px;color:#50645f}.flow{position:absolute;left:140px;right:140px;top:405px;height:270px;display:flex;align-items:center;gap:14px}.step{flex:1;min-width:0;height:210px;border-top:6px solid #337d73;background:#fff;display:flex;flex-direction:column;justify-content:center;padding:25px;opacity:0}.step:nth-of-type(4n+1){border-color:#d37860}.number{font:700 23px monospace;color:#6b817c;margin-bottom:23px}.step strong{font-size:31px;line-height:1.35;overflow-wrap:anywhere}.arrow{flex:none;font-size:38px;color:#a75f4e}.footnote{position:absolute;bottom:205px;left:140px;font-size:24px;color:#58716a}.caption-band{position:absolute;bottom:0;left:0;right:0;height:160px;background:#172a29}.caption{position:absolute;bottom:25px;left:145px;right:145px;color:#fff;font-size:38px;font-weight:600;text-align:center;line-height:1.35;white-space:pre-line}.progress{position:absolute;top:0;left:0;right:0;height:8px;background:#cad3ce}.progress i{display:block;height:100%;background:#d5765e;transform-origin:left;transform:scaleX(0)}
</style></head><body><div id="root" data-composition-id="deepseek-harness" data-width="1920" data-height="1080" data-start="0" data-duration="${data.duration}">${sections}<div class="caption-band"></div>${caps}<div class="progress"><i></i></div><audio class="clip" id="narration" src="assets/audio/narration.wav" data-start="0" data-duration="${data.duration}" data-track-index="4"></audio></div><script>const data=${JSON.stringify(data)};const diagrams=${JSON.stringify(diagrams)};const tl=gsap.timeline({paused:true});data.scenes.forEach((s,i)=>{diagrams[i].forEach((_,j)=>{const k=Math.min(j,s.cueStarts.length-1);const when=s.cueStarts[k]??s.start;tl.fromTo('#step-'+i+'-'+j,{opacity:0,y:18},{opacity:1,y:0,duration:.35,immediateRender:false},when);});});tl.to('.progress i',{scaleX:1,duration:data.duration,ease:'none'},0);window.__timelines=window.__timelines||{};window.__timelines['deepseek-harness']=tl;</script></body></html>`;
const finalHtml=html.replace('</style>', '.arrow{opacity:0}</style>')
  .replace("tl.fromTo('#step-'+i+'-'+j,", "if(j>0)tl.to(document.querySelector('#step-'+i+'-'+j).previousElementSibling,{opacity:1,duration:.2},when);tl.fromTo('#step-'+i+'-'+j,");
fs.writeFileSync('index.html',finalHtml);console.log(`Built ${scenes.length} scenes, ${captions.length} cues, ${data.duration}s`);
