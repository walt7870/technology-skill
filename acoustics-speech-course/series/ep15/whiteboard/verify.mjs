import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
process.chdir(root);
fs.mkdirSync('qa',{recursive:true});
function check(name,cmd,args){
  const r=spawnSync(cmd,args,{encoding:'utf8'});
  fs.writeFileSync(`qa/${name}`,r.stdout);
  if(r.status!==0)throw Error(`${cmd} failed: ${r.stdout}\n${r.stderr}`);
  console.log(`${name}: passed`);
}
if(!process.argv.includes('--video-only')){
  check('timeline-check.json','python3',[path.join(process.env.HOME,'.codex/skills/technical-explainer-video-pipeline/scripts/check_timeline.py'),'assets/data/timeline.json','--strict-short-line']);
  check('hyperframes-check.json','npx',['--yes','hyperframes@0.7.54','check','--json']);
  check('hyperframes-inspect.json','npx',['--yes','hyperframes@0.7.54','inspect','--json','--samples','22']);
}
if(!process.argv.includes('--pre-render')){
  check('video-check.txt','sh',[path.join(process.env.HOME,'.codex/skills/technical-explainer-video-pipeline/scripts/check_video.sh'),'output/vad-whiteboard.mp4']);
  const t=JSON.parse(fs.readFileSync('assets/data/timeline.json'));
  fs.mkdirSync('qa/frames',{recursive:true});
  const samples=t.scenes.map((s,i)=>({name:`scene-${i}`,at:(s.start+s.end)/2}));
  samples.push(...t.scenes.slice(1).flatMap((s,i)=>[{name:`before-${i}`,at:s.start-.05},{name:`after-${i}`,at:s.start+.8}]));
  samples.push({name:'opening',at:.8},{name:'ending',at:t.duration-.5});
  for(const s of samples){const r=spawnSync('ffmpeg',['-y','-hide_banner','-loglevel','error','-ss',String(s.at),'-i','output/vad-whiteboard.mp4','-frames:v','1',`qa/frames/${s.name}.png`],{encoding:'utf8'});if(r.status!==0)throw Error(r.stderr);}
  const inputs=t.scenes.map((_,i)=>['-i',`qa/frames/scene-${i}.png`]).flat();
  const filter=t.scenes.map((_,i)=>`[${i}:v]scale=640:360[s${i}]`).join(';')+';'+t.scenes.map((_,i)=>`[s${i}]`).join('')+'xstack=inputs=6:layout=0_0|640_0|1280_0|0_360|640_360|1280_360[out]';
  const r=spawnSync('ffmpeg',['-y','-hide_banner','-loglevel','error',...inputs,'-filter_complex',filter,'-map','[out]','-frames:v','1','qa/contact-sheet.jpg'],{encoding:'utf8'});if(r.status!==0)throw Error(r.stderr);
  fs.writeFileSync('qa/sampling.json',JSON.stringify(samples,null,2)+'\n');
  console.log('Final video midpoint/transition frames extracted; visual review required.');
}
