import assert from "node:assert/strict";
import fs from "node:fs";
import beats from "../episode.mjs";

const t = JSON.parse(fs.readFileSync("assets/data/timeline.json", "utf8"));
const e = JSON.parse(fs.readFileSync("assets/data/evidence-snapshot.json", "utf8"));
const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const sec = value => {const [h, m, s] = value.replace(",", ".").split(":").map(Number); return h * 3600 + m * 60 + s;};
function wrap(text) {
  const lines = [];
  while (text.length > 36) {
    let cut = Math.min(36, Math.ceil(text.length / Math.ceil(text.length / 36)));
    while (cut > 10 && /[A-Za-z0-9_-]/.test(text[cut - 1]) && /[A-Za-z0-9_-]/.test(text[cut])) cut--;
    while (/[，。！？；：、,.!?;:]/.test(text[cut] || "")) cut++;
    lines.push(text.slice(0, cut)); text = text.slice(cut);
  }
  if (text) lines.push(text);
  return lines;
}
const captions = t.cues.flatMap(c => fs.readFileSync("assets/audio/cues/" + c.id + ".srt", "utf8").trim().split(/\r?\n\r?\n/).map((block, i) => {
  const rows = block.split(/\r?\n/), [a, b] = rows[1].split(" --> "), text = rows.slice(2).join("");
  const lines = wrap(text);
  assert.ok(lines.length <= 3, "Caption too tall: " + c.id);
  return {id: c.id + "-" + i, scene: c.scene, start: +(c.start + sec(a)).toFixed(3), end: Math.min(c.end, +(c.start + sec(b)).toFixed(3)), text, lines};
}));
t.captions = captions;
fs.writeFileSync("assets/data/timeline.json", JSON.stringify(t, null, 2) + "\n");

const artifact = (label, body) => '<div class="artifact"><div class="label">' + esc(label) + '</div><pre>' + esc(body) + '</pre></div>';
const fact = (label, text) => '<div class="fact"><div class="label">' + esc(label) + '</div><p>' + esc(text) + '</p></div>';
const fmt = value => JSON.stringify(value, null, 2);
const ret = e.returnTrace;
const policy = ret.candidates.find(x => x.metadata.source === "return-v2.md");
const product = ret.candidates.find(x => x.metadata.source === "SKU-THERMOS-001");
const details = new Map([
  ["s01-c2", artifact("安装与检查", ".venv/bin/python -m pip install -r requirements-local.lock.txt\n\n.venv/bin/python -m pip check")],
  ["s01-c6", artifact("启动命令", ".venv/bin/python scripts/server.py --mode local --port 8091\n\ncurl http://127.0.0.1:8091/health") + artifact("本机真实 health 节选", fmt({mode: e.health.mode, embedding: e.health.embedding.backend, dimensions: e.health.embedding.dimensions, generation: e.health.generation.backend, indexed_chunks: e.health.indexed_chunks}))],
  ["s02-c1", artifact("实际商品字段", product.text)],
  ["s02-c2", fact("当前政策正文", policy.text)],
  ["s02-c3", artifact("政策文件头部", "topic: return\nversion: v2\neffective_from: 2026-01-01")],
  ["s03-c3", artifact("实际片段身份", fmt({chunk_id: policy.chunk_id, source: policy.metadata.source, version: policy.metadata.version, source_span: policy.metadata.source_span}))],
  ["s03-c4", artifact("原文位置", "return-v2.md\nstart = 54\nend = 185\nunit = unicode_character\n\n原文[54:185] == Chunk 正文")],
  ["s05-c0", artifact("真实请求格式", 'POST /search\nContent-Type: application/json\n\n{\n  "question": "杯子拆封了还能退吗？",\n  "top_k": 3\n}')],
  ["s05-c2", '<div class="ranking"><div class="rank-head">排名</div><div class="rank-head">片段来源</div><div class="rank-head">分数</div>' + ret.candidates.map((x, i) => '<div>' + (i + 1) + '</div><div>' + esc(x.metadata.source) + '</div><div>' + x.score.toFixed(6) + '</div>').join("") + '</div>'],
  ["s05-c3", fact("第一名实际正文", policy.text)],
  ["s05-c4", artifact("候选列表", ret.candidates.map((x, i) => (i + 1) + ". " + x.chunk_id).join("\n")) + artifact("实际输入中的证据", JSON.parse(ret.prompt).find(x => x.role === "user").content.split("\n").filter(x => x.startsWith("[")).join("\n\n"))],
  ["s06-c0", artifact("system 规则概要", "只能依据证据说明店铺事实。\n输出 status、answer、citations。\n缺个人条件：clarify；缺所需证据：refuse。") + artifact("实际 user 消息中的证据 ID", JSON.parse(ret.prompt).find(x => x.role === "user").content.split("\n").filter(x => x.startsWith("用户问题") || x.startsWith("[")).join("\n\n"))],
  ["s06-c3", fact("本机真实输出 · " + ret.status, ret.answer)],
  ["s06-c4", artifact("真实引用", fmt(ret.citations)) + fact("校验边界", "引用来自输入证据，仍须逐句检查条件、适用范围与事实支持。")],
  ["s06-c6", fact("资料外问题 · " + e.unknownTrace.status, e.unknownTrace.answer) + fact("同合同、无证据对照 · " + e.withoutEvidence.status, e.withoutEvidence.answer)],
  ["s07-c0", artifact("完整 Trace 的字段", fmt({question: ret.question, status: ret.status, citations: ret.citations, candidate_count: ret.candidates.length, model_called: ret.runtime.model_called})) + fact("可回溯", "候选正文、元数据、完整 Prompt、答案与请求耗时均保存在记录中。")],
  ["s07-c4", fact("实际开发验证", "10/10 开发题自动通过；重要断言逐题对照证据。真实 HTTP 请求和 Trace 回读已验证。") + fact("成绩适用范围", "题目参与过 Prompt 调整，不是独立留出集，不是生产正确率。")]
]);
function visual(c) {
  if (details.has(c.id)) return '<div class="detail-grid">' + details.get(c.id) + '</div>';
  const parts = c.visual.main.split(" → ");
  return parts.length > 1
    ? '<div class="flow">' + parts.map((x, i) => '<div class="node">' + esc(x) + '</div>' + (i < parts.length - 1 ? '<span class="arrow">→</span>' : '')).join("") + '</div>'
    : '<div class="statement">' + esc(c.visual.main) + '</div>';
}
const scenes = t.scenes.map((s, i) => {
  const end = t.scenes[i + 1]?.start ?? t.duration;
  const cues = t.cues.filter(c => c.scene === i);
  return '<section id="scene-' + i + '" class="scene" style="opacity:' + (i ? 0 : 1) + '"><header><div class="eyebrow">RAG / EP02 <span>' + String(i + 1).padStart(2, "0") + ' / 08</span></div><h1>' + esc(beats[i][0]) + '</h1><p class="deck">' + esc(beats[i][1]) + '</p></header><div class="stage">' + cues.map((c, j) => '<div id="visual-' + c.id + '" class="clip state" data-start="' + c.start + '" data-duration="' + ((cues[j + 1]?.start ?? end) - c.start).toFixed(3) + '" data-track-index="' + (10 + i) + '"><div class="visual">' + visual(c) + '</div><p class="note">' + esc(c.visual.note) + '</p><div class="steps">' + cues.map((_, k) => '<i class="' + (j === k ? 'active' : '') + '"></i>').join("") + '</div></div>').join("") + '</div></section>';
}).join("\n");
const css = `
@font-face{font-family:"PingFang SC";src:local("PingFang SC")}
*{box-sizing:border-box}html,body{margin:0;background:#111820;color:#f4f0e8;font-family:"PingFang SC",sans-serif;letter-spacing:0}
#root{position:relative;width:100%;height:100%;overflow:hidden;background:#111820}
.scene{position:absolute;inset:0;padding:62px 112px 200px;background:#111820}
header{height:195px}.eyebrow{display:flex;justify-content:space-between;font:24px ui-monospace,monospace;color:#42d6c5}
h1{font-size:58px;line-height:1.3;margin:18px 0 10px;font-weight:800}.deck{font-size:28px;color:#b5c1c6;line-height:1.45;margin:0}
.stage{position:relative;height:600px}.state{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:24px}
.visual{max-height:485px}.detail-grid{display:flex;gap:36px;align-items:stretch}.detail-grid>div{flex:1;min-width:0}
.artifact{border-left:4px solid #42d6c5;padding:22px 28px;background:#18232d}.label{font-size:24px;color:#ffb454;line-height:1.4;margin-bottom:20px}
pre{font:26px/1.55 ui-monospace,"PingFang SC",monospace;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;margin:0}
.fact{border-left:4px solid #42d6c5;padding:22px 28px;background:#18232d}.fact p{font-size:32px;line-height:1.75;margin:0;white-space:pre-wrap}
.statement{font-size:46px;line-height:1.6;white-space:pre-wrap;border-left:5px solid #42d6c5;padding:30px 38px;background:#18232d}
.flow{display:flex;align-items:center;gap:16px}.node{flex:1;min-width:0;font-size:34px;line-height:1.5;border-top:4px solid #42d6c5;padding:22px 16px;background:#18232d}.arrow{font-size:34px;color:#ffb454}
.ranking{display:grid;grid-template-columns:120px 1fr 260px;font-size:34px;line-height:1.5;gap:0}.ranking>div{padding:18px 24px;border-bottom:1px solid #3c515c}.ranking .rank-head{font-size:25px;color:#ffb454}
.note{font-size:28px;line-height:1.5;color:#ffb454;margin:0}.steps{display:flex;gap:14px}.steps i{height:4px;width:64px;background:#3c515c}.steps i.active{background:#42d6c5}
.progress{position:absolute;bottom:188px;left:112px;right:112px;height:3px;background:#3c515c}.progress i{display:block;width:100%;height:100%;background:#ffb454;transform-origin:left center}
.caption{position:absolute;bottom:38px;left:112px;right:112px;padding:14px 24px;background:#18232d;border-left:4px solid #42d6c5;font-size:30px;line-height:1.5;z-index:40;max-height:163px}
`;
const motion = t.scenes.slice(1).map((s, j) => 'tl.set("#scene-' + (j + 1) + '",{opacity:1},' + s.start + ');tl.set("#scene-' + j + '",{opacity:0},' + s.start + ');').join("");
fs.writeFileSync("index.html", '<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><title>RAG 本地客服实战</title><script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script><style>' + css + '</style></head><body><div id="root" data-composition-id="root" data-width="1920" data-height="1080" data-start="0" data-duration="' + t.duration + '"><audio id="audio" src="assets/audio/narration.wav" data-start="0" data-duration="' + t.duration + '" data-track-index="0"></audio>' + scenes + '<div class="progress"><i id="progress-fill"></i></div>' + captions.map(c => '<div id="caption-' + c.id + '" class="clip caption" data-start="' + c.start + '" data-duration="' + (c.end - c.start).toFixed(3) + '" data-track-index="3">' + c.lines.map(x => '<div>' + esc(x) + '</div>').join("") + '</div>').join("\n") + '<script>window.__timelines=window.__timelines||{};const tl=gsap.timeline({paused:true});' + motion + 'tl.fromTo("#progress-fill",{scaleX:0},{scaleX:1,duration:' + t.duration + ',ease:"none"},0);window.__timelines.root=tl;</script></div></body></html>');
const stamp = s => Math.floor(s / 60).toString().padStart(2, "0") + ":" + Math.floor(s % 60).toString().padStart(2, "0");
fs.writeFileSync("video-description.md", "# EP02 上传简介\n\n标题：在电脑上搭建第一个 RAG 客服｜真实模型、检索与完整请求｜第2集\n\n从本机环境和合成店铺资料出发，连接真实 Embedding、精确向量搜索和大语言模型。逐步检查片段来源、政策版本、候选、模型输入、引用与回答，并通过 Trace 定位条件遗漏与适用范围错误。演示采用 Apple Silicon/macOS 本地模型，不接真实订单、不自动退款。\n\n## 章节\n\n" + t.scenes.map((s, i) => stamp(s.start) + " " + beats[i][0]).join("\n") + "\n\n十道开发题参与过 Prompt 调整，不是独立留出评测或生产正确率。所有商品与政策为合成教学数据。配套代码和博客链接在真实地址确认后添加。\n\n标签：RAG、智能客服、大语言模型、Embedding、Python、AI教程\n状态：local-only，未上传。\n");
console.log(JSON.stringify({duration: t.duration, scenes: t.scenes.length, cues: t.cues.length, captions: captions.length, actualEvidencePanels: details.size}));
