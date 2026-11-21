import assert from "node:assert/strict";
import fs from "node:fs";
import beats from "../episode.mjs";
const t = JSON.parse(fs.readFileSync("assets/data/timeline.json", "utf8"));
const normal = s => s.replace(/[\s，。！？；：、,.!?;:'"()（）【】\[\]—-]/g, "").toLowerCase();
assert.equal(beats.length, 8);
assert.equal(t.scenes.length, 8);
assert.equal(t.cues.length, 64);
for (const c of t.cues) {
  const captions = t.captions.filter(x => x.id.startsWith(c.id + "-"));
  assert.ok(captions.length);
  assert.equal(normal(captions.map(x => x.text).join("")), normal(c.narration), c.id);
  for (const x of captions) {
    assert.ok(x.start >= c.start - .001 && x.end <= c.end + .001 && x.end > x.start);
    assert.equal(x.lines.join(""), x.text);
    assert.ok(x.lines.every(line => line.length <= 38));
  }
}
for (let i = 1; i < t.captions.length; i++) assert.ok(t.captions[i].start >= t.captions[i - 1].end - .001);
const html = fs.readFileSync("index.html", "utf8");
assert.ok(html.includes("0.888496") && html.includes("return-v2#chunk-0-0"));
assert.ok(!/arxiv|huggingface|karpathy|参考资料|参考文献/.test(html));
assert.equal((html.match(/id="visual-s\d+-c\d+"/g) || []).length, 64);
assert.equal((html.match(/id="caption-s\d+-c\d+-\d+"/g) || []).length, t.captions.length);
assert.ok(html.includes("system 规则概要"));
console.log("PASS: 8 scenes, 64 cues, real caption parity, bounds, overlap, frozen evidence and public-source guard");
