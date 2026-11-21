import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
const data=JSON.parse(fs.readFileSync('assets/data/timeline.json','utf8'));
fs.mkdirSync('qa/frames',{recursive:true});
for(const [i,s] of data.scenes.entries()){
  const at=(s.start+s.end)/2;
  const out=`qa/frames/${String(i+1).padStart(2,'0')}.jpg`;
  const p=spawnSync('ffmpeg',['-y','-v','error','-ss',String(at),'-i','output/deepseek-harness.mp4','-frames:v','1','-vf','scale=640:-1',out]);
  if(p.status!==0)throw Error(`Frame ${i+1} failed`);
}
const p=spawnSync('ffmpeg',['-y','-v','error','-framerate','1','-i','qa/frames/%02d.jpg','-vf','tile=3x4','-frames:v','1','qa/contact-sheet.jpg']);
if(p.status!==0)throw Error('Contact sheet failed');
