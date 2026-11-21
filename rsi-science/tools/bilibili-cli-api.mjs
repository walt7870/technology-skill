import fs from 'node:fs';
import {spawnSync} from 'node:child_process';

export function session(){
 if(!process.env.BILI_COOKIE)throw Error('BILI_COOKIE must identify external credentials');
 const raw=JSON.parse(fs.readFileSync(process.env.BILI_COOKIE));
 const cookies=Array.isArray(raw)?raw:(raw.cookie_info?.cookies||raw.cookies||[]);
 const csrf=cookies.find(c=>c.name==='bili_jct')?.value;
 const cookie=cookies.map(c=>`${c.name}=${c.value}`).join('; ');
 let lastRequestAt=0;
 function request(url,{method='GET',body,contentType='application/json'}={}){
  const waitMs=Math.max(0,1500-(Date.now()-lastRequestAt));
  if(waitMs)Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,waitMs);
  lastRequestAt=Date.now();
  // Credentials and CSRF-bearing bodies go through stdin, never process argv.
  const config=[`url = ${JSON.stringify(url)}`,`header = ${JSON.stringify(`Cookie: ${cookie}`)}`,`header = "User-Agent: Mozilla/5.0"`,`header = "Origin: https://member.bilibili.com"`,`header = "Referer: https://member.bilibili.com/platform/upload-manager/season"`];
  if(body!==undefined){config.push(`header = ${JSON.stringify(`Content-Type: ${contentType}`)}`,`data = ${JSON.stringify(typeof body==='string'?body:JSON.stringify(body))}`);}
  const result=spawnSync('curl',['--config','-','--noproxy','*','-sS','--max-time','30','--compressed','-X',method],{input:config.join('\n')+'\n',encoding:'utf8',maxBuffer:24*1024*1024});
  if(result.status!==0)throw Error(`Platform request transport failed (${result.status}); response is uncertain`);
  let payload;try{payload=JSON.parse(result.stdout);}catch{throw Error('Platform returned non-JSON response');}
  if(payload.code!==0)throw Error(`Platform rejected request: ${payload.code} ${payload.message||''}`);
  return payload.data;
 }
 function account(){
  const nav=request('https://api.bilibili.com/x/web-interface/nav');
  if(!nav.isLogin||Number(nav.mid)!==181407346)throw Error('Expected account 181407346 is not logged in');
  return {mid:Number(nav.mid),name:nav.uname};
 }
 function archives(){
  const found=new Map(),pages=[];
  // These are Creator Center's pending, public and unpublished filters.
  for(const status of ['is_pubing','pubed','not_pubed']){
   let complete=false,seen=0;
   for(let pn=1;pn<=100;pn++){
    const data=request(`https://member.bilibili.com/x/web/archives?status=${status}&pn=${pn}&ps=30&coop=1&interactive=1`);
    const total=Number(data?.page?.count);
    if(!Number.isInteger(total)||total<0)throw Error('Archive response missing total; refusing incomplete scan');
    if(!Array.isArray(data?.arc_audits)&&!(data?.arc_audits===null&&total===0))throw Error('Archive response missing rows; refusing incomplete scan');
    const rows=data.arc_audits||[];
    seen+=rows.length;
    pages.push({status,page:pn,count:rows.length,total:data.page?.count??null});
    for(const row of rows){if(!row.Archive?.aid)throw Error('Archive row missing ID');found.set(Number(row.Archive.aid),row.Archive);}
    if(rows.length<30){if(seen!==total)throw Error('Archive row count changed or is incomplete');complete=true;break;}
   }
   if(!complete)throw Error('Archive pagination limit reached; refusing incomplete scan');
  }
  return {archives:[...found.values()],pages,complete:true};
 }
 function details(aid){return request(`https://member.bilibili.com/x/vupre/web/archive/view?aid=${Number(aid)}`);}
 function collection(){
  for(let pn=1;pn<=100;pn++){
   const data=request(`https://member.bilibili.com/x2/creative/web/seasons?pn=${pn}&ps=30&order=ctime&sort=desc`);
   if(!Array.isArray(data?.seasons))throw Error('Missing collection rows');
   const entry=data.seasons.find(e=>Number(e.season?.id)===9235646);
   if(entry){
    const detail=request('https://member.bilibili.com/x2/creative/web/season/section?id=10326040');
    if(Number(detail.section?.id)!==10326040||Number(detail.section?.seasonId)!==9235646||!Array.isArray(detail.episodes)||detail.episodes.length!==Number(detail.section?.epCount))throw Error('Collection section membership is incomplete');
    if(detail.episodes.some(e=>Number(e.seasonId)!==9235646||Number(e.sectionId)!==10326040))throw Error('Unexpected collection member destination');
    // The seasons list only includes a four-episode preview.
    return {...entry,part_episodes:detail.episodes,memberSource:'season/section?id=10326040'};
   }
   if(data.seasons.length<30)throw Error('Expected collection 9235646 missing');
  }
  throw Error('Collection pagination incomplete');
 }
 function bind(episodes){
  if(!csrf)throw Error('CSRF missing');
  const data=collection(),section=data.sections?.sections?.find(s=>Number(s.id)===10326040);
  if(!section)throw Error('Expected section 10326040 missing');
  return request(`https://member.bilibili.com/x2/creative/web/season/section/episodes/add?csrf=${encodeURIComponent(csrf)}`, {method:'POST',body:{sectionId:10326040,episodes:episodes.map(e=>({title:e.title,aid:Number(e.aid),cid:Number(e.cid),charging_pay:0}))}});
 }
 return {request,account,archives,details,collection,bind};
}
