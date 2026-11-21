export const normalizeTitle=s=>String(s).normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase();
export function matchesFor(episode,archives,attempt){
 const title=normalizeTitle(episode.title);
 return archives.filter(a=>normalizeTitle(a.title)===title || (attempt?.aid&&Number(a.aid)===Number(attempt.aid)) || (attempt?.bvid&&a.bvid===attempt.bvid));
}
export function allowSubmission(episode,scan,attempt){
 if(!scan.complete)throw Error('Incomplete platform scan');
 const matches=matchesFor(episode,scan.archives,attempt);
 if(matches.length)throw Error(`Existing archive(s) for ${episode.ep}: ${matches.map(a=>a.bvid||a.aid).join(',')}`);
 if(attempt)throw Error(`Previous attempt for ${episode.ep} is ${attempt.state}; reconcile it before any further submission`);
 return true;
}
export function validateSchedule(episodes,now=Date.now()/1000){
 let previous;
 for(const e of episodes){
  if(!Number.isInteger(e.dtime)||e.dtime<now+4*3600+600||e.dtime>now+15*86400-600)throw Error(`Schedule outside conservative 4-hour/15-day window: ${e.ep}`);
  const local=new Date(e.dtime*1000+8*3600000).toISOString();
  if(local.slice(11,16)!=='20:30')throw Error('Expected Asia/Shanghai 20:30 slot');
  if(previous!==undefined&&e.dtime-previous!==86400)throw Error('Expected exactly one episode per consecutive day');
  previous=e.dtime;
 }
 return true;
}
export function verifyRemote(episode,details){
 const a=details.archive;
 if(!a||normalizeTitle(a.title)!==normalizeTitle(episode.title))throw Error('Remote archive title mismatch');
 const state=Number(a.state),timestamp=state===0?Number(a.ptime):Number(a.dtime);
 if(/未通过|不通过|退回|删除|封禁|锁定/.test(a.state_desc||'')||[-100,-16,-4,-2].includes(state))throw Error(`Archive is rejected or unavailable: ${a.state_desc||state}`);
 if(timestamp!==episode.dtime)throw Error(`Platform publication time mismatch for ${episode.ep}`);
 if(!a.bvid||!a.aid)throw Error('Missing platform IDs');
 const cid=Number(details.videos?.[0]?.cid||a.videos?.[0]?.cid);
 if(!cid)throw Error('Missing video CID');
 return {ep:episode.ep,title:a.title,aid:Number(a.aid),bvid:a.bvid,cid,state,stateDescription:a.state_desc,dtime:Number(a.dtime),ptime:Number(a.ptime),publishAt:episode.publishAt,status:state===0?'published':'scheduled',url:`https://www.bilibili.com/video/${a.bvid}`,scheduleVerified:true};
}
