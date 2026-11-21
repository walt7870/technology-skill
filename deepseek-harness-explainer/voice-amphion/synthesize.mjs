import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
const base='assets/audio';fs.mkdirSync(`${base}/segments`,{recursive:true});
const scenes=fs.readFileSync('script.md','utf8').split(/^## /m).slice(1).map(b=>b.trim().split('\n').slice(1).join(' ').trim());
const voice='preset_ts-050-cn-neutral-17000001';
const stamp=n=>{const ms=Math.round(n*1000),h=Math.floor(ms/3600000),m=Math.floor(ms/60000)%60,s=Math.floor(ms/1000)%60;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')},${String(ms%1000).padStart(3,'0')}`};
function run(cmd,args){const p=spawnSync(cmd,args,{encoding:'utf8'});if(p.status!==0)throw Error(`${cmd}: ${p.stderr}`);return p.stdout.trim();}
for(const [i,scene] of scenes.entries()){
 const id=String(i+1).padStart(2,'0');const parts=scene.match(/[^。！？]+[。！？]?/gu).map(x=>x.trim()).filter(Boolean);let cursor=0;const cues=[];const files=[];
 for(const [j,text] of parts.entries()){
  const key=`${id}-${String(j+1).padStart(2,'0')}`,wav=`${base}/segments/${key}.wav`,meta=`${base}/segments/${key}.json`;
  if(!fs.existsSync(wav)||!fs.existsSync(meta)){
   const res=await fetch('https://test-playground.amphion.top/tts-api/v1/audio/speech',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({input:text,voice,language:'Chinese',response_format:'wav',max_new_tokens:1024}),signal:AbortSignal.timeout(180000)});
   const type=res.headers.get('content-type')||'';if(!res.ok||!type.startsWith('audio/'))throw Error(`Amphion ${key}: HTTP ${res.status}, ${type}`);
   const bytes=Buffer.from(await res.arrayBuffer());if(bytes.subarray(0,4).toString()!=='RIFF')throw Error(`Amphion ${key}: invalid WAV`);
   fs.writeFileSync(wav,bytes);fs.writeFileSync(meta,JSON.stringify({text,voice,model:res.headers.get('x-amphion-model'),requestId:res.headers.get('x-request-id'),durationMs:res.headers.get('x-audio-duration-ms'),contentType:type},null,2)+'\n');
  }
  const duration=Number(run('ffprobe',['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',wav]));if(!Number.isFinite(duration)||duration<=0)throw Error(`Invalid duration ${key}`);
  cues.push(`${j+1}\n${stamp(cursor)} --> ${stamp(cursor+duration)}\n${text}`);cursor+=duration;files.push(`file '${process.cwd()}/${wav}'`);console.log(`${key}: ${duration.toFixed(2)}s`);
 }
 const list=`${base}/segments/${id}-concat.txt`;fs.writeFileSync(list,files.join('\n')+'\n');
 run('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',list,'-ar','48000','-ac','2',`${base}/${id}.wav`]);fs.writeFileSync(`${base}/${id}.srt`,cues.join('\n\n')+'\n');
}
