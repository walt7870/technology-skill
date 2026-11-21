import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {session} from './bilibili-cli-api.mjs';
import {allowSubmission,matchesFor,validateSchedule,verifyRemote} from './upload-guards.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'publishing/bilibili'),attempts=path.join(out,'attempts');
fs.mkdirSync(attempts,{recursive:true});fs.mkdirSync(path.join(out,'logs'),{recursive:true});
const metadata=JSON.parse(fs.readFileSync(path.join(out,'remaining-metadata.json')));
const api=session(),account=api.account();
const execute=process.argv.includes('--execute');
const throughAt=process.argv.indexOf('--through');
const through=throughAt<0?metadata.episodes.length-1:metadata.episodes.findIndex(e=>e.ep===process.argv[throughAt+1]);
if(through<0)throw Error('Invalid --through episode');
const save=(file,data)=>fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n');
const read=file=>fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):null;
const hash=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const attemptFile=e=>path.join(attempts,`${e.ep}.json`);
function qa(e){
 const dir=path.join(root,'series',e.ep),final=read(path.join(dir,'qa/final-media.json')),browser=read(path.join(dir,'qa/browser-layout.json')),review=read(path.join(dir,'qa/manual-review.json')),asr=read(path.join(dir,'qa/audio-asr.json'));
 if(!final?.ok||!browser?.ok||!review?.passed||!asr?.complete||asr.minimumSimilarity<0.90)throw Error(`${e.ep} QA incomplete`);
 if(!fs.existsSync(e.coverPath))throw Error('Cover missing');
 const videoHash=hash(e.videoPath);
 if(final.sha256!==videoHash||review.sha256!==videoHash)throw Error('QA evidence does not match final video');
 return videoHash;
}
validateSchedule(metadata.episodes);
let scan=api.archives();
save(path.join(out,'remaining-preflight.json'),{verifiedAt:new Date().toISOString(),account,pages:scan.pages,complete:scan.complete,episodes:metadata.episodes.map(e=>({ep:e.ep,title:e.title,matches:matchesFor(e,scan.archives,read(attemptFile(e))).map(a=>({aid:Number(a.aid),bvid:a.bvid,title:a.title}))}))});
const reconciled=[];
for(const e of metadata.episodes){
 const attempt=read(attemptFile(e)),matches=matchesFor(e,scan.archives,attempt);
 if(matches.length>1)throw Error(`Duplicate archives for ${e.ep}; stop`);
 if(matches.length===1){
  const verified=verifyRemote(e,api.details(matches[0].aid));
  reconciled.push(verified);
  if(execute)save(attemptFile(e),{...attempt,...verified,state:verified.status,error:null,previousUncertainty:attempt?.error||attempt?.previousUncertainty||null,verifiedAt:new Date().toISOString(),videoSha256:qa(e)});
 }else allowSubmission(e,scan,attempt);
}
console.log(JSON.stringify({account,execute,alreadyVerified:reconciled,plan:metadata.episodes.map(e=>({ep:e.ep,title:e.title,publishAt:e.publishAt}))},null,2));
if(!execute)process.exit(0);
let lastSubmission=Math.max(0,...metadata.episodes.map(e=>{const a=read(attemptFile(e));return a?Date.parse(a.finishedAt||a.startedAt)||0:0;}));
for(const e of metadata.episodes.slice(0,through+1)){
 if(reconciled.some(r=>r.ep===e.ep))continue;
 const videoSha256=qa(e);
 const wait=Math.max(0,90_000-(Date.now()-lastSubmission));
 // Native dtime handles publishing; this delay only paces consecutive uploads.
 if(wait)await new Promise(resolve=>setTimeout(resolve,wait));
 validateSchedule(metadata.episodes.filter(x=>!reconciled.some(r=>r.ep===x.ep)));
 scan=api.archives();
 allowSubmission(e,scan,read(attemptFile(e)));
 const file=attemptFile(e);
 const record={ep:e.ep,title:e.title,dtime:e.dtime,publishAt:e.publishAt,videoSha256,startedAt:new Date().toISOString(),state:'started'};
 fs.writeFileSync(file,JSON.stringify(record,null,2)+'\n',{flag:'wx'});
 const log=fs.createWriteStream(path.join(out,'logs',`${e.ep}-upload.log`));
 const args=['--rust-log','info','-u',process.env.BILI_COOKIE,'upload','--submit','web','--line','tx','--limit','3','--copyright','1','--tid',String(metadata.tid),'--cover',e.coverPath,'--title',e.title,'--desc',e.desc,'--dynamic',e.dynamic,'--tag',metadata.tags.join(','),'--dtime',String(e.dtime),'--no-reprint','1',e.videoPath];
 console.log(`${e.ep}: one submission starting`);
 let receiptBuffer='';
 const code=await new Promise((resolve,reject)=>{
  const child=spawn('/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct',args,{cwd:out,env:{...process.env,RUST_LOG:'info'},stdio:['ignore','pipe','pipe']});
  for(const stream of [child.stdout,child.stderr])stream.on('data',d=>{
   log.write(d);receiptBuffer=(receiptBuffer+d.toString()).slice(-100_000);
   const bv=receiptBuffer.match(/BV[\w]{10}/)?.[0];
   const aid=receiptBuffer.match(/["']?aid["']?\s*[:=]\s*(\d{8,})/)?.[1];
   if(bv||aid){record.bvid=bv||record.bvid;record.aid=aid?Number(aid):record.aid;record.state='cli-received';save(file,record);}
  });
  child.on('error',reject);child.on('close',resolve);
 }).catch(error=>{record.state='uncertain';record.error=error.message;save(file,record);throw error;});
 log.end();lastSubmission=Date.now();
 record.cliExitCode=code;record.finishedAt=new Date().toISOString();record.state='uncertain';save(file,record);
 // A failed CLI is reconciled once, never resubmitted.
 try{
  let matches=[];
  for(let check=0;check<4;check++){
   scan=api.archives();matches=matchesFor(e,scan.archives,record);
   if(matches.length)break;
   if(check<3){console.log(`${e.ep}: archive index pending; read-only reconciliation in 15s`);await new Promise(resolve=>setTimeout(resolve,15000));}
  }
  if(matches.length!==1)throw Error(`Reconciliation found ${matches.length} archives; keep uncertain lock`);
  const verified=verifyRemote(e,api.details(matches[0].aid));
  save(file,{...record,...verified,state:verified.status,error:null,verifiedAt:new Date().toISOString()});
  reconciled.push(verified);
  save(path.join(out,'remaining-platform-verification.json'),{verifiedAt:new Date().toISOString(),account,episodes:reconciled});
  console.log(`${e.ep}: platform verified ${verified.bvid}, ${verified.publishAt}, ${verified.stateDescription}`);
  if(code!==0)throw Error('CLI failed despite remotely verified receipt; stop remaining uploads for inspection');
 }catch(error){
  const latest=read(file);if(!latest.scheduleVerified)save(file,{...latest,state:'uncertain',error:error.message});
  throw error;
 }
}
