import assert from "node:assert/strict";
import fs from "node:fs";
const t=JSON.parse(fs.readFileSync("assets/data/timeline.json","utf8"));
const normal=s=>s.replace(/[\s，。！？；：、,.!?;:'"()（）【】\[\]—-]/g,"").toLowerCase();
assert.equal(t.scenes.length,8);assert.equal(t.cues.length,48);
for(const c of t.cues){const caps=t.captions.filter(x=>x.id.startsWith(c.id+"-"));assert.ok(caps.length);assert.equal(normal(caps.map(x=>x.text).join("")),normal(c.narration),c.id);for(const x of caps){assert.ok(x.start>=c.start-.001&&x.end<=c.end+.001&&x.end>x.start);assert.equal(x.lines.join(""),x.text);assert.ok(x.lines.every(l=>l.length<=38));}}
for(let i=1;i<t.captions.length;i++)assert.ok(t.captions[i].start>=t.captions[i-1].end-.001);
const html=fs.readFileSync("index.html","utf8");
assert.equal((html.match(/id="visual-s\d+-c\d+"/g)||[]).length,48);
assert.equal((html.match(/id="caption-s\d+-c\d+-\d+"/g)||[]).length,t.captions.length);
assert.ok(html.includes("0.8333")&&html.includes("[78,126)")&&html.includes("308 tokens"));
assert.ok(!/arxiv|huggingface|karpathy|参考资料|参考文献/.test(html));
console.log("PASS: 48 cues, real subtitle parity/bounds, stable IDs, actual evidence, public-source guard");
