import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import episodes from './remaining-episodes.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
async function run(dir,cmd,args,log){
 const stream=fs.createWriteStream(path.join(dir,'qa',log));
 await new Promise((resolve,reject)=>{
  const child=spawn(cmd,args,{cwd:dir,env:process.env,stdio:['ignore','pipe','pipe']});
  for(const output of [child.stdout,child.stderr])output.on('data',d=>{stream.write(d);if(!log.endsWith('.json'))process.stdout.write(d);});
  child.on('error',reject);child.on('close',code=>{stream.end();code===0?resolve():reject(Error(`${path.basename(dir)} ${cmd} failed (${code})`));});
 });
}
const phase=process.argv[2]||'build';
for(const episode of episodes.filter(e=>process.argv.length<4||process.argv.slice(3).includes(e.ep))){
 const dir=path.join(root,'series',episode.ep);
 console.log(`\n${episode.ep.toUpperCase()} ${phase}`);
 if(phase==='build'){
  await run(dir,'.venv/bin/python',['tools/build_audio.py'],'audio-build.log');
  await run(dir,'.venv/bin/python',['tools/master-audio.py'],'mastering.log');
  await run(dir,'node',['tools/build.mjs'],'build.log');
  await run(dir,'.venv/bin/python',['/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/check_timeline.py','assets/data/timeline.json','--strict-short-line'],'timeline-check.log');
  fs.writeFileSync(path.join(dir,'production-status.md'),`# ${episode.ep.toUpperCase()} 制作状态\n\n${new Date().toISOString()}：built / local-only。脚本、真实配音、语义时间线和 18 个画面状态已生成；成片和 QA 待完成。\n`);
 }else if(phase==='check'){
  await run(dir,'npx',['--yes','hyperframes@0.7.54','check','--json'],'hyperframes-check.json');
  await run(dir,'npx',['--yes','hyperframes@0.7.54','inspect','--json','--samples','24'],'hyperframes-inspect.json');
 }else if(phase==='render'){
  await run(dir,'npx',['--yes','hyperframes@0.7.54','render','--output',`output/rsi-${episode.ep}.mp4`,'--quality','high','--fps','30','--workers','3'],'render.log');
  fs.writeFileSync(path.join(dir,'production-status.md'),`# ${episode.ep.toUpperCase()} 制作状态\n\n${new Date().toISOString()}：rendered / local-only。成片已生成，最终媒体 QA 和抽帧复核待完成。\n`);
 }else if(phase==='final-qa'){
  await run(dir,'.venv/bin/python',['tools/final-qa.py'],'final-qa.log');
 }else if(phase==='asr'){
  await run(dir,'.venv/bin/python',['tools/audio-qa.py'],'audio-asr.log');
 }else throw Error(`Unknown phase ${phase}`);
}
