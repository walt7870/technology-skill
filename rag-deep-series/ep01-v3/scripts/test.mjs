import assert from "node:assert/strict";
import fs from "node:fs";
import beats from "../episode.mjs";
const t=JSON.parse(fs.readFileSync("assets/data/timeline.json","utf8"));
assert.equal(t.scenes.length,12);
assert.equal(t.cues.length,48);
assert.equal(beats.length,12);
const normal=s=>s.replace(/[\s，。！？；：、,.!?;:'"()（）【】\[\]—-]/g,"").toLowerCase();
for(const c of t.cues){
  const captions=t.captions.filter(x=>x.id.startsWith(c.id+"-"));
  assert.ok(captions.length);
  assert.equal(normal(captions.map(x=>x.text).join("")),normal(c.narration),c.id+" subtitle/narration");
  for(const x of captions){assert.ok(x.start>=c.start-.001);assert.ok(x.end<=c.end+.001);assert.ok(x.end>x.start);}
}
for(let i=1;i<t.captions.length;i++)assert.ok(t.captions[i].start>=t.captions[i-1].end-.001);
assert.equal(t.cues[0].scene,0);
assert.ok(!/不从名词表|先跑通再谈优化/.test(t.cues.map(c=>c.narration).join("")));
console.log("PASS: 12 scenes, 48 cues, verbatim subtitle parity, bounds, overlap and public-language guard");
