import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { scenes } from './scene-data.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const audio = path.join(root, 'assets/audio');
const data = path.join(root, 'assets/data');
fs.mkdirSync(audio, {recursive:true});
fs.mkdirSync(data, {recursive:true});
function run(cmd, args) {
  const result = spawnSync(cmd, args, {encoding:'utf8'});
  if (result.status !== 0) throw new Error(`${cmd}: ${result.stderr}`);
  return result.stdout.trim();
}
const probe = file => Number(run('ffprobe', ['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',file]));
const clock = str => str.replace(',', '.').split(':').reduce((sum, n) => sum*60+Number(n),0);
function srt(file, offset) {
  return fs.readFileSync(file,'utf8').replaceAll('\r','').trim().split(/\n\n+/).map(block => {
    const lines=block.split('\n');
    const i=lines.findIndex(l=>l.includes(' --> '));
    if(i<0)return null;
    const [a,b]=lines[i].split(' --> ').map(clock);
    const text=lines.slice(i+1).join(' ').replace(/<[^>]+>/g,'').trim();
    return {start:+(offset+a).toFixed(3),end:+(offset+b).toFixed(3),text,lines:[text]};
  }).filter(Boolean);
}
const captions=[], timed=[], concat=[];
let cursor=0;
run('ffmpeg',['-y','-hide_banner','-loglevel','error','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-t','0.12',path.join(audio,'gap.wav')]);
for (const [i,scene] of scenes.entries()) {
  const start=cursor, beats=[];
  for(const [j,text] of scene.cues.entries()) {
    const base=path.join(audio,`${scene.id}-${j}`);
    const changed=!fs.existsSync(base+'.txt')||fs.readFileSync(base+'.txt','utf8')!==text;
    fs.writeFileSync(base+'.txt',text);
    if(changed||!fs.existsSync(base+'.mp3')||!fs.existsSync(base+'.srt')) {
      let done=false;
      for(let attempt=0;attempt<3;attempt++) {
        const r=spawnSync('edge-tts',['--text',text,'--voice','zh-CN-YunjianNeural','--rate=-14%','--pitch=-12Hz','--write-media',base+'.mp3','--write-subtitles',base+'.srt'],{encoding:'utf8'});
        if(r.status===0){done=true;break;}
        console.error(`TTS retry ${scene.id}-${j}: ${r.stderr.slice(-400)}`);
      }
      if(!done)throw Error('TTS failed');
    }
    run('ffmpeg',['-y','-hide_banner','-loglevel','error','-i',base+'.mp3','-ar','48000','-ac','2',base+'.wav']);
    const duration=probe(base+'.wav');
    const engineCues=srt(base+'.srt',cursor);
    captions.push(...engineCues);
    beats.push({index:j,start:+cursor.toFixed(3),speechStart:engineCues[0]?.start??cursor,end:+(cursor+duration).toFixed(3),text});
    concat.push(`file '${base}.wav'`);
    cursor+=duration;
  }
  timed.push({...scene,index:i,start:+start.toFixed(3),end:+cursor.toFixed(3),duration:+(cursor-start).toFixed(3),beats});
  if(i<scenes.length-1){concat.push(`file '${path.join(audio,'gap.wav')}'`);cursor+=0.12;}
  console.log(`${scene.id}: ${(cursor-start).toFixed(2)}s`);
}
fs.writeFileSync(path.join(audio,'concat.txt'),concat.join('\n')+'\n');
run('ffmpeg',['-y','-hide_banner','-loglevel','error','-f','concat','-safe','0','-i',path.join(audio,'concat.txt'),'-c','copy',path.join(audio,'narration-raw.wav')]);
run('ffmpeg',['-y','-hide_banner','-loglevel','error','-i',path.join(audio,'narration-raw.wav'),'-af','volume=5dB','-ar','48000','-ac','2',path.join(audio,'narration.wav')]);
const timeline={episode:{id:'vad-whiteboard',title:'大白话讲解：声学 VAD'},duration:+probe(path.join(audio,'narration.wav')).toFixed(3),voice:{name:'zh-CN-YunjianNeural',rate:'-14%',pitch:'-12Hz',gainDb:5},scenes:timed,captions,timingSource:'Edge TTS per semantic cue; actual decoded audio duration and engine SRT'};
fs.writeFileSync(path.join(data,'timeline.json'),JSON.stringify(timeline,null,2)+'\n');
fs.writeFileSync(path.join(root,'script.md'),'# 大白话讲解：声学 VAD\n\n'+scenes.map(s=>`## ${s.title}\n\n${s.cues.join('\n\n')}`).join('\n\n')+'\n');
console.log(`TOTAL ${timeline.duration}s; ${captions.length} captions`);
