import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
const root=path.resolve(fileURLToPath(new URL("..",import.meta.url)));
const articles=["ep01-rag-overview.md","ep02-local-customer-service.md","ep03-document-chunking.md","ep04-embedding.md","ep05-hybrid-retrieval.md","ep06-rerank-context.md","ep07-evaluation.md","ep08-embedding-training.md","ep09-security-lifecycle.md","ep10-graph-multistep.md","ep11-llm-wiki.md","ep12-reproducible-delivery.md"];
const result={checked_at:new Date().toISOString(),scope:"Artifact existence, fresh episode tests and encoded-stream probes; not full listening, independent semantic review, ASR, black/silence or motion acceptance",episodes:[],pending:["All-episode complete listening and independent motion/semantic review; ASR diagnostics separately verified, not listening acceptance","Bilibili cover/metadata confirmation, category/collection and future scheduling after QA","GitHub target and publication authorization"]};
for(let i=1;i<=12;i++){
 const name=i===1?"ep01-v3":"ep"+String(i).padStart(2,"0"),dir=path.join(root,name);
 const files=["script.md","assets/audio/narration.wav","assets/data/timeline.json","index.html","qa-report.md","video-description.md"];
 for(const f of files)assert.ok(fs.statSync(path.join(dir,f)).size>0,name+"/"+f);
 assert.ok(fs.statSync(path.join(root,"articles",articles[i-1])).size>0,articles[i-1]);
 const test=spawnSync(process.execPath,["scripts/test.mjs"],{cwd:dir,encoding:"utf8"});
 assert.equal(test.status,0,name+" "+test.stdout+test.stderr);
 const timeline=JSON.parse(fs.readFileSync(path.join(dir,"assets/data/timeline.json")));
 const video=i===1?"output/rag-ep01-v3-revised.mp4":"output/rag-ep"+String(i).padStart(2,"0")+"-final.mp4";
 const rendered=fs.existsSync(path.join(dir,video));
 if(i<=9)assert.ok(rendered,name+" previously rendered file missing");
 const episode={episode:i,dir:name,timeline_seconds:timeline.duration,scenes:timeline.scenes.length,cues:timeline.cues.length,captions:timeline.captions.length,article:"articles/"+articles[i-1],test_output:test.stdout.trim(),status:rendered?"rendered / local-only":"built / local-only"};
 if(rendered){
  assert.ok(fs.statSync(path.join(dir,video)).size>0);
  const probe=spawnSync("ffprobe",["-v","error","-show_format","-show_streams","-of","json",video],{cwd:dir,encoding:"utf8"});
  assert.equal(probe.status,0,probe.stderr);
  const p=JSON.parse(probe.stdout),v=p.streams.find(x=>x.codec_type==="video"),a=p.streams.find(x=>x.codec_type==="audio");
  assert.equal(v.width,1920);assert.equal(v.height,1080);assert.equal(v.codec_name,"h264");assert.equal(v.avg_frame_rate,"30/1");assert.equal(a.codec_name,"aac");
  assert.ok(Math.abs(Number(p.format.duration)-timeline.duration)<.1);
  episode.video=video;episode.encoded_seconds=Number(p.format.duration);episode.encoded_stream_probe="passed";
 }else{
  result.pending.push(name+" final MP4 render and final QA");
 }
 result.episodes.push(episode);console.log(name,episode.status,rendered?"test and encoded probe passed":"test passed; no final MP4");
}
result.timeline_total_seconds=result.episodes.reduce((s,e)=>s+e.timeline_seconds,0);
const publishingTest=spawnSync(process.execPath,["--test","tools/test-local-publishing.test.mjs"],{cwd:root,encoding:"utf8"});
assert.equal(publishingTest.status,0,publishingTest.stdout+publishingTest.stderr);
result.publishing={status:"local-draft-not-upload-ready",metadata:"publishing/bilibili/bilibili-metadata.draft.json",covers:12,local_asset_tests:publishingTest.stdout.trim(),upload_authorized:false};
result.complete=false;
fs.mkdirSync(path.join(root,"qa"),{recursive:true});
fs.writeFileSync(path.join(root,"qa/course-artifact-audit.json"),JSON.stringify(result,null,2)+"\n");
const renderedCount=result.episodes.filter(e=>e.video).length;
console.log(JSON.stringify({episodes:12,rendered:renderedCount,built_only:12-renderedCount,articles:12,timeline_total_seconds:result.timeline_total_seconds,complete:false}));
