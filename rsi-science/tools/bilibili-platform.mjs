import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'publishing/bilibili');
const plan = JSON.parse(fs.readFileSync(path.join(out, 'bilibili-upload-plan.json')));
const metadata = JSON.parse(fs.readFileSync(path.join(out, 'bilibili-metadata.json')));
if (!process.env.BILI_COOKIE) throw Error('BILI_COOKIE must identify the external credential file.');
const raw = JSON.parse(fs.readFileSync(process.env.BILI_COOKIE));
const cookies = Array.isArray(raw) ? raw : (raw.cookie_info?.cookies || raw.cookies || []);
const csrf = cookies.find(c => c.name === 'bili_jct')?.value;
const headers = {cookie:cookies.map(c => `${c.name}=${c.value}`).join('; '), 'user-agent':'Mozilla/5.0', origin:'https://member.bilibili.com', referer:'https://member.bilibili.com/platform/upload-manager/season'};

async function request(url, options = {}) {
  const response = await fetch(url, {headers, signal:AbortSignal.timeout(30000), ...options});
  const result = await response.json();
  if (result.code !== 0) throw Error(`Platform request failed: ${result.code} ${result.message || ''}`);
  return result.data;
}

async function seasons() {
  const result=[];
  for(let page=1;page<=20;page++) {
    const data=await request(`https://member.bilibili.com/x2/creative/web/seasons?pn=${page}&ps=30&order=ctime&sort=desc`);
    const rows=data?.seasons||[];
    result.push(...rows);
    if(rows.length<30) break;
  }
  return result;
}

const nav=await request('https://api.bilibili.com/x/web-interface/nav');
if(!nav.isLogin || nav.mid!==181407346) throw Error('Expected account is not logged in.');
const archives=[];
for(const status of ['is_pubing','is_pubed']) {
  for(let page=1;page<=20;page++) {
    const data=await request(`https://member.bilibili.com/x/web/archives?status=${status}&pn=${page}&ps=30&coop=1&interactive=1`);
    const rows=data?.arc_audits||[];
    for(const row of rows) if(row.Archive) archives.push(row.Archive);
    if(rows.length<30) break;
  }
}
const expected=plan.episodes[0];
const matches=archives.filter(a=>a.title===expected.title || /RSI.*递归自我改进/.test(a.title));
const unique=[...new Map(matches.map(a=>[a.aid,a])).values()];
if(process.argv.includes('--preflight')) {
  const list=await seasons();
  console.log(JSON.stringify({account:{mid:nav.mid,name:nav.uname},duplicateCandidates:unique.map(a=>({aid:a.aid,bvid:a.bvid,title:a.title})),collection:list.filter(s=>s.season.title===plan.collectionName).map(s=>({id:s.season.id,title:s.season.title}))},null,2));
  if(unique.length) process.exitCode=2;
} else {
  if(unique.length!==1 || unique[0].title!==expected.title) throw Error(`Expected exactly one matching archive, got ${unique.length}.`);
  const archive=unique[0];
  if(Number(archive.dtime)!==expected.dtime) throw Error('Platform schedule does not match the plan.');
  const details=await request(`https://member.bilibili.com/x/vupre/web/archive/view?aid=${archive.aid}`);
  const videos=details.videos || details.archive?.videos || [];
  const cid=Number(videos[0]?.cid);
  let entry=(await seasons()).find(s=>s.season.title===plan.collectionName);
  if(process.argv.includes('--bind')) {
    if(!csrf || !cid) throw Error('CSRF or video CID unavailable.');
    if(!entry) {
      await request('https://member.bilibili.com/x2/creative/web/season/add', {method:'POST',headers:{...headers,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({title:plan.collectionName,desc:metadata.collectionDescription,cover:archive.cover,season_price:'0',csrf})});
      entry=(await seasons()).find(s=>s.season.title===plan.collectionName);
    }
    const section=entry?.sections?.sections?.[0];
    if(!section?.id) throw Error('Collection section unavailable.');
    const present=(entry.part_episodes||[]).some(e=>Number(e.aid)===Number(archive.aid));
    if(!present) {
      if(Number(section.epCount)>0) throw Error('Existing collection has unexpected members; refusing an uncertain insertion.');
      await request(`https://member.bilibili.com/x2/creative/web/season/section/episodes/add?csrf=${encodeURIComponent(csrf)}`,{method:'POST',headers:{...headers,'content-type':'application/json'},body:JSON.stringify({sectionId:section.id,episodes:[{title:archive.title,aid:Number(archive.aid),cid,charging_pay:0}]})});
    }
    entry=(await seasons()).find(s=>s.season.title===plan.collectionName);
  }
  const members=(entry?.part_episodes||[]).map(e=>({aid:Number(e.aid),bvid:e.bvid,title:e.title,order:e.order}));
  const collectionVerified=Number(entry?.sections?.sections?.[0]?.epCount)===1 && members.length===1 && members[0].aid===Number(archive.aid);
  const report={verifiedAt:new Date().toISOString(),account:{mid:nav.mid,name:nav.uname},episode:{title:archive.title,aid:Number(archive.aid),bvid:archive.bvid,url:`https://www.bilibili.com/video/${archive.bvid}`,state:Number(archive.state),stateDescription:archive.state_desc,dtime:Number(archive.dtime),publishAt:expected.publishAt,scheduleMatches:true,cid},collection:entry?{id:entry.season.id,title:entry.season.title,url:`https://space.bilibili.com/${nav.mid}/lists/${entry.season.id}?type=season`,memberCount:Number(entry.sections?.sections?.[0]?.epCount),members,verified:collectionVerified}:null};
  fs.writeFileSync(path.join(out,'platform-verification.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report,null,2));
  if(process.argv.includes('--bind') && !collectionVerified) throw Error('Collection membership verification incomplete.');
}
