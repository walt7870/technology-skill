import test from 'node:test';
import assert from 'node:assert/strict';
import {allowSubmission,matchesFor,validateSchedule,verifyRemote} from '../tools/upload-guards.mjs';
const episode={ep:'ep03',title:'EP03 递归反馈如何进入真实软件循环？',dtime:1791462600,publishAt:'2026-10-08T20:30:00+08:00'};
test('remote archive blocks submission despite punctuation changes',()=>{
 assert.throws(()=>allowSubmission(episode,{complete:true,archives:[{title:'EP03递归反馈如何进入真实软件循环?',bvid:'BVexisting'}]},null),/Existing/);
});
test('a failed, interrupted or unresolved attempt blocks resubmission even with zero remote matches',()=>{
 for(const state of ['started','uncertain','cli-received','scheduled'])assert.throws(()=>allowSubmission(episode,{complete:true,archives:[]},{state}),/Previous attempt/);
});
test('an incomplete pagination scan cannot permit submission',()=>assert.throws(()=>allowSubmission(episode,{complete:false,archives:[]},null),/Incomplete/));
test('known receipt identifies renamed archive',()=>assert.equal(matchesFor(episode,[{aid:12,bvid:'BVrenamed',title:'different'}],{aid:12}).length,1));
test('only a new episode after complete reconciliation is eligible',()=>assert.equal(allowSubmission(episode,{complete:true,archives:[]},null),true));
test('consecutive daily native slots validate and past or skipped slots fail',()=>{
 const now=Date.parse('2026-10-07T14:00:00+08:00')/1000;
 assert.equal(validateSchedule([episode,{...episode,ep:'ep04',dtime:episode.dtime+86400}],now),true);
 assert.throws(()=>validateSchedule([episode,{...episode,dtime:episode.dtime+2*86400}],now),/consecutive/);
 assert.throws(()=>validateSchedule([episode],episode.dtime),/window/);
});
test('published archive verifies ptime; scheduled archive verifies dtime',()=>{
 const base={aid:12,bvid:'BVtest',title:episode.title,state_desc:'开放浏览'};
 assert.equal(verifyRemote(episode,{archive:{...base,state:0,dtime:0,ptime:episode.dtime},videos:[{cid:21}]}).status,'published');
 assert.equal(verifyRemote(episode,{archive:{...base,state:-40,dtime:episode.dtime,ptime:0},videos:[{cid:21}]}).status,'scheduled');
 assert.throws(()=>verifyRemote(episode,{archive:{...base,state:-40,dtime:episode.dtime+1},videos:[{cid:21}]}),/mismatch/);
});
test('a rejected archive is not called scheduled even when dtime matches',()=>{
 assert.throws(()=>verifyRemote(episode,{archive:{aid:12,bvid:'BVtest',title:episode.title,state:-4,state_desc:'审核未通过',dtime:episode.dtime},videos:[{cid:21}]}),/rejected/);
});
