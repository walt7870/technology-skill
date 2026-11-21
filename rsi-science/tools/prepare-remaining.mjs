import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import episodes from './remaining-episodes.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const baseline=path.join(root,'series/ep02');
const write=(file,value)=>fs.writeFileSync(file,value);
for(const episode of episodes){
 const dir=path.join(root,'series',episode.ep);
 for(const sub of ['tools','assets/audio','assets/data','output','qa','publishing/bilibili'])fs.mkdirSync(path.join(dir,sub),{recursive:true});
 for(const [name,target] of [['node_modules','../../node_modules'],['.venv','../../.venv'],['.cache','../ep02/.cache']]){
  const file=path.join(dir,name);if(!fs.existsSync(file))fs.symlinkSync(target,file);
 }
 for(const file of ['hyperframes.json','design.md','requirements.txt','.gitignore'])fs.copyFileSync(path.join(baseline,file),path.join(dir,file));
 const packageData=JSON.parse(fs.readFileSync(path.join(baseline,'package.json')));
 packageData.name=`rsi-science-${episode.ep}`;
 packageData.scripts.render=packageData.scripts.render.replaceAll('ep02',episode.ep);
 write(path.join(dir,'package.json'),JSON.stringify(packageData,null,2)+'\n');
 for(const file of ['build.mjs','build_audio.py','master-audio.py','browser-qa.mjs','audio-qa.py','final-qa.py']){
  let text=fs.readFileSync(path.join(baseline,'tools',file),'utf8').replaceAll('rsi-ep02',`rsi-${episode.ep}`);
  if(file==='browser-qa.mjs')text=text.replace("'http://127.0.0.1:4183/'","process.env.QA_URL || 'http://127.0.0.1:4183/'");
  if(file==='audio-qa.py')text=text.replace('len(report["scenes"]) == 16','len(report["scenes"]) == len(timeline["scenes"])');
  if(file==='final-qa.py'){
   text=text.replace('if (i + 1) % 16 == 0:', 'if (i + 1) % 16 == 0 or i == len(beats) - 1:');
   text=text.replace('stable[-16:]','stable[((i // 16) * 16):]');
   text=text.replace('(i + 1) // 16','(i // 16) + 1');
   text=text.replace('i == 47','i == len(beats) - 1');
   text=text.replace('f"Reviewed-frame extraction {i + 1}/48"','f"Reviewed-frame extraction {i + 1}/{len(beats)}"');
   text=text.replace('f"Transition extraction {i}/47"','f"Transition extraction {i}/{len(beats) - 1}"');
  }
  write(path.join(dir,'tools',file),text);
 }
 write(path.join(dir,'script.md'),`# ${episode.ep.toUpperCase()} ${episode.title}\n\n`+episode.scenes.map((s,i)=>`## ${String(i+1).padStart(2,'0')}｜${s.title}\n\n${s.paragraphs.map(p=>p.text).join('\n\n')}\n`).join('\n'));
 const visuals=episode.scenes.map(s=>({title:s.title,chapter:s.chapter,kind:'机制与证据',source:s.source,beats:s.paragraphs.map(p=>({anchor:p.text.slice(0,12),type:p.type,heading:p.heading,nodes:p.nodes,note:p.note||'',feedback:''}))}));
 write(path.join(dir,'scene-data.mjs'),'export default '+JSON.stringify(visuals,null,2)+';\n');
 write(path.join(dir,'README.md'),`# ${episode.ep.toUpperCase()} ${episode.title}\n\n${episode.summary}\n\n状态以 production-status.md、qa-report.md 和系列发布核验为准。继承 EP02 的 HyperFrames 0.7.54、Edge Yunyang 和真实 WordBoundary 时间轴。源码由 ../../tools/remaining-episodes.mjs 与 prepare-remaining.mjs 生成。\n`);
 write(path.join(dir,'production-status.md'),`# ${episode.ep.toUpperCase()} 制作状态\n\n2026-10-07：脚本和语义画面定义已生成，配音、时间线、成片与 QA 待完成；仍为 planned / local-only。\n`);
 console.log(`${episode.ep}: ${episode.scenes.length} scenes, ${episode.scenes.reduce((a,s)=>a+s.paragraphs.reduce((b,p)=>b+p.text.length,0),0)} narration characters`);
}
