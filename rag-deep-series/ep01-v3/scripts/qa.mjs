import fs from "node:fs";
import {spawnSync} from "node:child_process";
const t=JSON.parse(fs.readFileSync("assets/data/timeline.json","utf8"));
const video=process.argv[2] || "output/rag-ep01-v3.mp4";
fs.mkdirSync("qa", {recursive:true});
function run(cmd,args){const r=spawnSync(cmd,args,{encoding:"utf8",maxBuffer:20*1024*1024});if(r.status!==0)throw Error(r.stderr);return r.stdout+r.stderr;}
const probe=JSON.parse(run("ffprobe",["-v","error","-show_streams","-show_format","-of","json",video]));
fs.writeFileSync("qa/ffprobe.json",JSON.stringify(probe,null,2));
const v=probe.streams.find(s=>s.codec_type==="video"),a=probe.streams.find(s=>s.codec_type==="audio");
if(v.width!==1920||v.height!==1080||v.codec_name!=="h264"||v.r_frame_rate!=="30/1"||a.codec_name!=="aac")throw Error("Encoding mismatch");
if(Math.abs(Number(probe.format.duration)-t.duration)>.15)throw Error("Duration mismatch");
const detection=run("ffmpeg",["-hide_banner","-i",video,"-vf","blackdetect=d=0.1:pix_th=0.1","-af","silencedetect=noise=-40dB:d=2","-f","null","-"]);
fs.writeFileSync("qa/detection.txt",detection);
const events=detection.split("\n").filter(s=>/black_start|silence_start|silence_end/.test(s));
fs.writeFileSync("qa/detection-events.json",JSON.stringify(events,null,2));
const framePaths=[];
function sheet(times,name,columns){
  const frames=times.map((time,i)=>{
    const p="qa/tmp-"+name+"-"+i+".jpg";framePaths.push(p);
    run("ffmpeg",["-y","-v","error","-ss",String(time),"-i",video,"-frames:v","1","-vf","scale=640:360",p]);return p;
  });
  // A temporary image sequence is removed after the durable contact sheet is built.
  run("ffmpeg",["-y","-v","error","-framerate","1","-i","qa/tmp-"+name+"-%d.jpg","-vf","tile="+columns+"x"+Math.ceil(frames.length/columns),"-frames:v","1","qa/"+name+".jpg"]);
}
sheet(t.scenes.map(s=>(s.start+s.end)/2),"contact-sheet",3);
sheet(t.scenes.slice(1).flatMap(s=>[Math.max(0,s.start-.35),s.start+.45]),"transition-sheet",4);
sheet(t.cues.map(c=>(c.start+c.end)/2),"cue-sheet",4);
for(const p of framePaths)fs.unlinkSync(p);
console.log(JSON.stringify({duration:probe.format.duration,scenes:t.scenes.length,cues:t.cues.length,events},null,2));
if(events.length)throw Error("Black-frame or long-silence detection requires review");
