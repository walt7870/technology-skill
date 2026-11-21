import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {session} from './bilibili-cli-api.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const file=path.join(root,'publishing/bilibili/series-platform-verification.json');
const report=JSON.parse(fs.readFileSync(file));
const api=session(),account=api.account();
if(account.mid!==report.account.mid||report.episodes.length!==8)throw Error('Complete canonical episode evidence required');
const collection=api.collection();
const members=collection.part_episodes.map(e=>({aid:Number(e.aid),bvid:e.bvid,title:e.title,order:Number(e.order)})).sort((a,b)=>a.order-b.order);
const memberCount=Number(collection.sections?.sections?.[0]?.epCount);
const verified=memberCount===8&&members.length===8&&members.every((m,i)=>m.aid===report.episodes[i].aid&&m.bvid===report.episodes[i].bvid&&m.order===i+1);
const updated={...report,collectionVerifiedAt:new Date().toISOString(),collection:{...report.collection,memberCount,memberSource:collection.memberSource,members,verifiedCurrentMembers:verified,verified}};
fs.writeFileSync(file,JSON.stringify(updated,null,2)+'\n');
console.log(JSON.stringify({episodesVerifiedAt:report.verifiedAt,collectionVerifiedAt:updated.collectionVerifiedAt,collection:updated.collection},null,2));
if(!verified)throw Error('Full collection membership verification failed');
