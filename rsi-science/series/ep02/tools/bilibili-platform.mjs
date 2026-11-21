import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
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
  const args = ['--config', '-', '--noproxy', '*', '-sS', '--max-time', '30', '--compressed', '-X', options.method || 'GET'];
  const config = `header = ${JSON.stringify(`Cookie: ${headers.cookie}`)}\n`;
  args.push('-H', `User-Agent: ${headers['user-agent']}`);
  args.push('-H', `Origin: ${headers.origin}`);
  args.push('-H', `Referer: ${headers.referer}`);
  for (const [name, value] of Object.entries(options.headers || {})) {
    const lower = name.toLowerCase();
    if (lower === 'cookie' || lower === 'user-agent' || lower === 'origin' || lower === 'referer') continue;
    args.push('-H', `${name}: ${value}`);
  }
  if (options.body != null) {
    const body = options.body instanceof URLSearchParams ? options.body.toString() : String(options.body);
    args.push('--data-raw', body);
  }
  const result = spawnSync('curl', [...args, url], {input: config, encoding: 'utf8', maxBuffer: 20 * 1024 * 1024});
  if (result.status !== 0) throw Error(`curl request failed: ${result.stderr || `exit ${result.status}`}`);
  let payload;
  try {
    payload = JSON.parse(result.stdout);
  } catch {
    throw Error('Platform returned a non-JSON response.');
  }
  if (payload.code !== 0) throw Error(`Platform request failed: ${payload.code} ${payload.message || ''}`);
  return payload.data;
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
const matches=archives.filter(a=>a.title===expected.title);
const unique=[...new Map(matches.map(a=>[a.aid,a])).values()];
if(process.argv.includes('--audit')) {
  const episodes=[];
  const seriesArchives=[...new Map(archives.filter(a=>a.title===expected.title || a.bvid==='BV1BXHe6nET2').map(a=>[a.aid,a])).values()];
  for(const item of seriesArchives) {
    const details=await request(`https://member.bilibili.com/x/vupre/web/archive/view?aid=${item.aid}`);
    const a=details.archive;
    const publicView=await request(`https://api.bilibili.com/x/web-interface/view?bvid=${item.bvid}`);
    episodes.push({aid:Number(a.aid),bvid:a.bvid,title:a.title,url:`https://www.bilibili.com/video/${a.bvid}`,state:Number(a.state),stateDescription:a.state_desc,dtime:Number(a.dtime),ptime:Number(a.ptime),publishedAt:new Date(Number(a.ptime)*1000).toISOString(),publicVerified:publicView.bvid===a.bvid && publicView.title===a.title && Number(publicView.owner?.mid)===nav.mid,publishStatus:Number(a.state)===0?'published':'uploaded',plannedTimestampMatches:a.title===expected.title?Number(a.ptime || a.dtime)===Number(expected.dtime):null});
  }
  const entry=(await seasons()).find(s=>Number(s.season.id)===9235646);
  const members=(entry?.part_episodes||[]).map(e=>({aid:Number(e.aid),bvid:e.bvid,title:e.title,order:e.order}));
  const attemptPath=path.join(out,'duplicate-cleanup-attempt-2026-10-07.json');
  const lastDeletionAttempt=fs.existsSync(attemptPath)?JSON.parse(fs.readFileSync(attemptPath)):null;
  const report={verifiedAt:new Date().toISOString(),account:{mid:nav.mid,name:nav.uname},episodes,ep02Unique:unique.length===1,ep02Count:unique.length,retainedBvid:'BV19cHW6LESC',collection:{id:entry?.season.id,title:entry?.season.title,memberCount:Number(entry?.sections?.sections?.[0]?.epCount),members,ep01MembershipVerified:members.length===1&&members[0].bvid==='BV1BXHe6nET2'&&Number(members[0].order)===1,ep02MembershipVerified:members.some(e=>e.bvid==='BV19cHW6LESC')},cleanup:{required:unique.length>1,pendingDeleteBvids:unique.filter(a=>['BV1dcHW6LEck','BV1XwHW6yE13'].includes(a.bvid)).map(a=>a.bvid),lastDeletionAttempt}};
  const stamp=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  fs.writeFileSync(path.join(out,`platform-audit-${stamp}.json`),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report,null,2));
} else if(process.argv.includes('--preflight')) {
  const list=await seasons();
  console.log(JSON.stringify({account:{mid:nav.mid,name:nav.uname},duplicateCandidates:unique.map(a=>({aid:a.aid,bvid:a.bvid,title:a.title})),collection:list.filter(s=>s.season.title===plan.collectionName).map(s=>({id:s.season.id,title:s.season.title}))},null,2));
  if(unique.length) process.exitCode=2;
} else {
  if(unique.length!==1 || unique[0].title!==expected.title) throw Error(`Expected exactly one matching archive, got ${unique.length}.`);
  const archive=unique[0];
  const details=await request(`https://member.bilibili.com/x/vupre/web/archive/view?aid=${archive.aid}`);
  const platformArchive=details.archive || archive;
  const actualTimestamp=Number(platformArchive.state)===0?Number(platformArchive.ptime):Number(platformArchive.dtime);
  if(actualTimestamp!==Number(expected.dtime)) throw Error('Platform publication time does not match the plan.');
  const videos=details.videos || details.archive?.videos || [];
  const cid=Number(videos[0]?.cid);
  let entry=(await seasons()).find(s=>s.season.title===plan.collectionName);
  if(Number(entry?.season.id)!==9235646) throw Error('Expected existing collection 9235646.');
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
      const previous=entry.part_episodes||[];
      if(Number(section.epCount)!==1 || previous.length!==1 || previous[0].bvid!=='BV1BXHe6nET2' || Number(previous[0].order)!==1) throw Error('Expected EP01 as the only previous collection member.');
      await request(`https://member.bilibili.com/x2/creative/web/season/section/episodes/add?csrf=${encodeURIComponent(csrf)}`,{method:'POST',headers:{...headers,'content-type':'application/json'},body:JSON.stringify({sectionId:section.id,episodes:[{title:archive.title,aid:Number(archive.aid),cid,charging_pay:0}]})});
    }
    entry=(await seasons()).find(s=>s.season.title===plan.collectionName);
  }
  const members=(entry?.part_episodes||[]).map(e=>({aid:Number(e.aid),bvid:e.bvid,title:e.title,order:e.order}));
  const ordered=[...members].sort((a,b)=>Number(a.order)-Number(b.order));
  const collectionVerified=Number(entry?.sections?.sections?.[0]?.epCount)===2 && ordered.length===2 && ordered[0].bvid==='BV1BXHe6nET2' && ordered[1].aid===Number(archive.aid) && Number(ordered[0].order)===1 && Number(ordered[1].order)===2;
  const report={verifiedAt:new Date().toISOString(),account:{mid:nav.mid,name:nav.uname},episode:{title:archive.title,aid:Number(archive.aid),bvid:archive.bvid,url:`https://www.bilibili.com/video/${archive.bvid}`,state:Number(platformArchive.state),stateDescription:platformArchive.state_desc,dtime:Number(platformArchive.dtime),ptime:Number(platformArchive.ptime),publishAt:expected.publishAt,scheduleMatches:true,cid},collection:entry?{id:entry.season.id,title:entry.season.title,url:`https://space.bilibili.com/${nav.mid}/lists/${entry.season.id}?type=season`,memberCount:Number(entry.sections?.sections?.[0]?.epCount),members:ordered,verified:collectionVerified}:null};
  fs.writeFileSync(path.join(out,'platform-verification.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report,null,2));
  if(process.argv.includes('--bind') && !collectionVerified) throw Error('Collection membership verification incomplete.');
}
