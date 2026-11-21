import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {session} from './bilibili-cli-api.mjs';
import {matchesFor,verifyRemote,normalizeTitle} from './upload-guards.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'publishing/bilibili');
const api=session(),account=api.account(),scan=api.archives();
const metadata=JSON.parse(fs.readFileSync(path.join(out,'remaining-metadata.json')));
const episodes=[];
for(const expected of [
 {ep:'ep01',aid:117376859244924,bvid:'BV1BXHe6nET2',dtime:1791117000,title:'EP01 RSI 递归自我改进：AI 如何改进自己，又会改变什么？',publishAt:'2026-10-04T20:30:00+08:00'},
 {ep:'ep02',aid:117385868609337,bvid:'BV19cHW6LESC',dtime:1791289800,title:'EP02 AI 系统、Agent 与“自己”改了什么？',publishAt:'2026-10-06T20:30:00+08:00'}
]){
 const verified=verifyRemote(expected,api.details(expected.aid));
 if(verified.bvid!==expected.bvid)throw Error('Canonical archive mismatch');
 const publicData=api.request(`https://api.bilibili.com/x/web-interface/view?bvid=${expected.bvid}`);
 if(publicData.bvid!==expected.bvid||normalizeTitle(publicData.title)!==normalizeTitle(expected.title)||Number(publicData.owner?.mid)!==account.mid)throw Error('Public identity mismatch');
 episodes.push({...verified,publicVerified:true});
}
for(const e of metadata.episodes){
 const matches=matchesFor(e,scan.archives);
 if(matches.length>1)throw Error(`${e.ep} duplicate archives`);
 if(matches.length===1)episodes.push(verifyRemote(e,api.details(matches[0].aid)));
}
const cleanup=[];
for(const aid of [117385868613464,117385851833340]){
 const a=api.details(aid).archive;
 cleanup.push({aid:Number(a.aid),bvid:a.bvid,state:Number(a.state),stateDescription:a.state_desc,deleted:Number(a.state)===-100});
}
const membersOf=c=>(c.part_episodes||[]).map(e=>({aid:Number(e.aid),bvid:e.bvid,title:e.title,order:Number(e.order)})).sort((a,b)=>a.order-b.order);
let collection=api.collection();
if(process.argv.includes('--bind')){
 const members=membersOf(collection);
 if(members.length!==Number(collection.sections?.sections?.[0]?.epCount))throw Error('Collection response incomplete');
 if(members.some((m,i)=>m.aid!==episodes[i]?.aid||m.order!==i+1))throw Error('Existing collection members are not canonical ordered prefix');
 const missing=episodes.filter(e=>!members.some(m=>m.aid===e.aid));
 if(missing.length){api.bind(missing);collection=api.collection();}
}
const members=membersOf(collection);
const verified=episodes.length===8&&members.length===8&&Number(collection.sections?.sections?.[0]?.epCount)===8&&members.every((m,i)=>m.aid===episodes[i].aid&&m.bvid===episodes[i].bvid&&m.order===i+1);
const verifiedCurrentMembers=members.length===episodes.length&&Number(collection.sections?.sections?.[0]?.epCount)===episodes.length&&members.every((m,i)=>m.aid===episodes[i].aid&&m.bvid===episodes[i].bvid&&m.order===i+1);
const report={verifiedAt:new Date().toISOString(),account,pagination:scan.pages,episodes,cleanup:{duplicates:cleanup,pendingDeleteBvids:cleanup.filter(e=>!e.deleted).map(e=>e.bvid),deletionExecutedThisRun:false},collection:{id:9235646,title:collection.season.title,sectionId:10326040,memberCount:Number(collection.sections?.sections?.[0]?.epCount),memberSource:collection.memberSource,members,verifiedCurrentMembers,verified,url:'https://space.bilibili.com/181407346/lists/9235646?type=season'}};
fs.writeFileSync(path.join(out,'series-platform-verification.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
if(process.argv.includes('--bind')&&episodes.length===8&&!verified)throw Error('Full collection membership verification failed');
