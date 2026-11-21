import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=path.resolve(fileURLToPath(new URL("..",import.meta.url)));
const m=JSON.parse(fs.readFileSync(path.join(root,"publishing/bilibili/bilibili-metadata.draft.json")));
function verifyChapterTimes(description, scenes) {
 const chapters=description.split(/\r?\n/).filter(line=>/^\d{2,}:\d{2}\s+\S/.test(line));
 assert.equal(chapters.length,scenes.length,"one chapter per actual scene");
 for(let i=0;i<scenes.length;i++){
  const [minutes,seconds]=chapters[i].split(/\s+/)[0].split(":").map(Number);
  assert.ok(seconds<60,"valid chapter seconds");
  assert.equal(minutes*60+seconds,Math.floor(scenes[i].start),"chapter follows actual narration timeline");
 }
}
test("draft never implies publication or completed QA",()=>{
 assert.equal(m.episodes.length,12);assert.equal(new Set(m.episodes.map(e=>e.ep)).size,12);
 assert.equal(m.status,"local-draft-not-upload-ready");assert.equal(m.uploadAuthorized,false);
 assert.equal(m.platformVerified,false);assert.equal(m.collectionId,null);assert.equal(m.publishDates,null);
 assert.ok(m.blockers.length>0);assert.ok(m.episodes.every(e=>e.qaAccepted===false&&e.bvid===null));
});
test("titles tags and video existence match current sources",()=>{
 for(const e of m.episodes){
  const source=fs.readFileSync(path.join(root,e.descriptionSource),"utf8");
  assert.ok(source.includes("标题："+e.title));assert.ok(source.includes("标签："+e.tags.join("、")));
  assert.equal(e.videoExists,fs.existsSync(path.join(root,e.videoPath)));
  assert.equal(e.productionStatus,e.videoExists?"rendered / local-only":"built / local-only");
  assert.ok(e.title.length<=80);assert.ok(e.desc.length>100);
  assert.ok(!/arxiv|huggingface|karpathy|参考文献|参考资料/i.test(e.title+e.desc));
 }
});
test("all 12 PNG covers are 1280x720",()=>{
 for(const e of m.episodes){const b=fs.readFileSync(path.join(root,e.coverPath));
  assert.equal(b.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
  assert.equal(b.readUInt32BE(16),1280);assert.equal(b.readUInt32BE(20),720);
 }
});
test("full draft descriptions match current authored descriptions",()=>{
 for(const e of m.episodes){
  const lines=fs.readFileSync(path.join(root,e.descriptionSource),"utf8").split(/\r?\n/);
  const expected=lines.filter((line,index)=>index!==0&&!line.startsWith("标题：")&&!line.startsWith("标签：")&&!line.startsWith("状态：")).join("\n").trim();
  assert.equal(e.desc,expected,e.ep+" stale draft description");
 }
});
test("all draft chapter times match current real scene starts",()=>{
 for(const e of m.episodes){
  const timeline=JSON.parse(fs.readFileSync(path.join(root,path.dirname(e.descriptionSource),"assets/data/timeline.json")));
  verifyChapterTimes(e.desc,timeline.scenes);
 }
});
test("chapter guard rejects stale, missing and malformed chapter times",()=>{
 const scenes=[{start:0},{start:137.952}];
 verifyChapterTimes("00:00 开头\n02:17 机制",scenes);
 assert.throws(()=>verifyChapterTimes("00:00 开头\n02:16 机制",scenes));
 assert.throws(()=>verifyChapterTimes("00:00 开头",scenes));
 assert.throws(()=>verifyChapterTimes("00:00 开头\n01:77 机制",scenes));
});
test("hybrid cover shows parallel inputs before fusion",()=>{
 const html=fs.readFileSync(path.join(root,"publishing/bilibili/covers/ep05.html"),"utf8");
 assert.ok(html.includes('关键词候选</div><span class="arrow">+</span><div class="node">向量候选</div><span class="arrow">→</span><div class="node">排名融合'));
});
