import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const timeline = JSON.parse(fs.readFileSync(path.join(projectDir, "assets/data/timeline.json"), "utf8"));
const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const sceneCopy = [
  {
    kicker: "EP01 / FIELD GUIDE",
    title: "从问题开始，不从名词开始",
    body: "电商智能客服 · 本期学习路线",
    visual: `<div class="hero-stack"><div class="question">随行保温杯多久能到？</div><div class="goal-grid"><span>找证据</span><span>组上下文</span><span>给出处</span></div></div>`,
  },
  {
    kicker: "01 / BASELINE",
    title: "没有知识库，模型看不到店铺规则",
    body: "RAG 改变的是这一次请求能看到的上下文。",
    visual: `<div class="split"><div class="mini-card muted"><small>MODEL ONLY</small><strong>听起来像答案</strong><p>没有商品说明<br>没有配送政策<br>没有可核查来源</p></div><div class="arrow">→</div><div class="mini-card accent"><small>RAG</small><strong>先找证据</strong><p>外部资料<br>当前上下文<br>带引用回答</p></div></div>`,
  },
  {
    kicker: "02 / INGESTION",
    title: "文档先变成可检索的证据",
    body: "来源、版本和生效日期会跟着 Chunk 一起进入索引。",
    visual: `<div class="pipeline"><div class="node">商品 / 政策</div><div class="line"></div><div class="node">Chunks</div><div class="line"></div><div class="node accent">Embedding + Metadata</div><div class="line"></div><div class="node strong">INDEX</div></div>`,
  },
  {
    kicker: "03 / RETRIEVE",
    title: "Top-K 是候选，不是真相",
    body: "相似度负责排序；适用性还要看版本、地区和权限。",
    visual: `<div class="results"><div class="result winner"><b>01</b><span>SKU-THERMOS-001</span><em>0.43</em></div><div class="result"><b>02</b><span>配送政策 / 2026</span><em>0.38</em></div><div class="result stale"><b>03</b><span>退货政策 / 旧版</span><em>0.25</em></div><div class="filter">Metadata filter → 只保留适用证据</div></div>`,
  },
  {
    kicker: "04 / FAILURE TRACE",
    title: "找错时，沿 Trace 一层层回放",
    body: "语料、切块、召回、过滤、上下文和生成，分别检查。",
    visual: `<div class="trace"><div class="trace-row"><span>QUERY</span><span>RETRIEVE</span><span>FILTER</span><span>CONTEXT</span><span>GENERATE</span></div><div class="trace-path"><i></i><i></i><i class="hot"></i><i></i><i></i></div><div class="trace-note">旧版排在前面 → 先修过滤，再比较混合检索和 Reranker</div></div>`,
  },
  {
    kicker: "05 / TAKEAWAY",
    title: "本期先跑通，再谈优化",
    body: "下一期用同一个失败问题做实验，用指标判断改动是否有效。",
    visual: `<div class="summary"><div class="summary-line"><b>DOCUMENT</b><span>→</span><b>CHUNK</b><span>→</span><b>INDEX</b></div><div class="summary-line"><b>QUERY</b><span>→</span><b>EVIDENCE</b><span>→</span><b>ANSWER + CITE</b></div><div class="next">NEXT / Metadata · Hybrid Search · Reranker · Evaluation</div></div>`,
  },
];

const scenes = timeline.scenes.map((scene) => {
  const copy = sceneCopy[scene.index];
  return `<section id="scene-${scene.index}" class="clip scene scene-${scene.index}" data-start="${scene.start}" data-duration="${scene.duration}" data-track-index="1"><div class="scene-inner"><div class="kicker">${copy.kicker}</div><h1>${copy.title}</h1><p class="scene-body">${copy.body}</p><div class="visual">${copy.visual}</div></div></section>`;
}).join("\n");
const captions = timeline.captions.map((caption) => `<div id="caption-${caption.id}" class="clip caption" data-start="${caption.start}" data-duration="${Number((caption.end - caption.start).toFixed(3))}" data-track-index="3" data-cue-id="${caption.id}"><span>${esc(caption.text).replaceAll("\n", "<br>")}</span></div>`).join("\n");

const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>RAG EP01 v2 Preview</title>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
  <style>
    :root{--bg:#111820;--panel:#18232d;--panel-2:#22323d;--ink:#f4f0e8;--muted:#aab7bd;--teal:#42d6c5;--orange:#ffb454;--red:#ff7c6b;--line:#38505d}
    @font-face{font-family:"PingFang SC";src:local("PingFang SC")}
    @font-face{font-family:"Microsoft YaHei";src:local("Microsoft YaHei")}
    *{box-sizing:border-box} html,body{margin:0;width:100%;height:100%;overflow:hidden;background:var(--bg);font-family:Inter,"PingFang SC","Microsoft YaHei",sans-serif;color:var(--ink)}
    #root{width:1920px;height:1080px;position:relative;background:radial-gradient(circle at 78% 18%,#233943 0,#111820 45%)}
    .scene{position:absolute;inset:0}.scene-inner{width:100%;height:100%;padding:92px 142px 172px;display:flex;flex-direction:column;gap:18px}.kicker{font:600 22px/1.2 ui-monospace,SFMono-Regular,monospace;letter-spacing:2px;color:var(--teal)}h1{margin:0;max-width:1320px;font-size:70px;line-height:1.12;letter-spacing:0;font-weight:750}.scene-body{margin:0;color:var(--muted);font-size:30px;line-height:1.35;max-width:1120px}.visual{margin-top:32px;flex:1;min-height:0;display:flex;align-items:center;justify-content:center}.hero-stack{width:1200px}.question{font-size:48px;line-height:1.3;border:2px solid var(--teal);background:#142a31;padding:34px 42px;box-shadow:14px 14px 0 #0c1217}.goal-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:34px}.goal-grid span{border:1px solid var(--line);padding:24px 28px;color:var(--orange);font-size:27px}.split{display:flex;align-items:center;gap:34px;width:1320px}.mini-card{width:470px;min-height:270px;padding:30px;border:1px solid var(--line);background:var(--panel)}.mini-card.accent{border-color:var(--teal);background:#173038}.mini-card small{font:600 18px ui-monospace,monospace;color:var(--teal)}.mini-card strong{display:block;font-size:42px;margin:24px 0 16px}.mini-card p{font-size:25px;line-height:1.55;color:var(--muted);margin:0}.arrow{font-size:58px;color:var(--orange)}.pipeline{width:1300px;display:flex;align-items:center;justify-content:center;gap:20px}.node{padding:28px 34px;border:1px solid var(--line);background:var(--panel);font-size:27px;white-space:nowrap}.node.accent{border-color:var(--teal);color:var(--teal)}.node.strong{border-color:var(--orange);color:var(--orange);font-weight:700}.line{width:70px;height:2px;background:var(--line)}.results{width:1260px}.result{height:86px;display:grid;grid-template-columns:80px 1fr 120px;align-items:center;border-bottom:1px solid var(--line);font-size:30px;color:var(--muted)}.result b{color:var(--muted);font:600 22px ui-monospace,monospace}.result em{font:24px ui-monospace,monospace;color:var(--muted);font-style:normal;text-align:right}.result.winner{color:var(--ink);border-top:2px solid var(--teal)}.result.winner em{color:var(--teal)}.result.stale{color:#dfaaa2}.filter{margin-top:28px;padding:18px 22px;border-left:5px solid var(--orange);color:var(--orange);font-size:26px}.trace{width:1370px}.trace-row{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;color:var(--muted);font:600 18px ui-monospace,monospace}.trace-path{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin:26px 0 34px}.trace-path i{height:14px;background:var(--line);display:block}.trace-path i.hot{background:var(--red);box-shadow:0 0 22px #ff7c6b}.trace-note{padding:22px 26px;border:1px solid var(--red);color:#ffd0c9;font-size:27px}.summary{width:1320px}.summary-line{display:flex;align-items:center;gap:24px;border-bottom:1px solid var(--line);padding:28px 0;font:600 30px ui-monospace,monospace}.summary-line b{color:var(--teal)}.summary-line span{color:var(--muted)}.next{margin-top:40px;color:var(--orange);font:600 24px ui-monospace,monospace}.caption{position:absolute;left:142px;right:142px;bottom:52px;min-height:74px;padding:17px 28px;background:rgba(9,14,18,.94);border-left:5px solid var(--teal);color:var(--ink);font-size:31px;line-height:1.25;z-index:30}.caption span{display:block}.clip{will-change:opacity,transform}
  </style>
</head>
<body>
  <div id="root" data-composition-id="root" data-start="0" data-duration="${timeline.duration}" data-width="1920" data-height="1080">
    <audio id="narration" class="clip" data-start="0" data-duration="${timeline.duration}" data-track-index="0" src="assets/audio/narration.wav" data-volume="1"></audio>
    ${scenes}
    ${captions}
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });
      tl.fromTo(".scene-inner", { opacity: 0.35, y: 18 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", stagger: 0.02 }, 0);
      tl.fromTo(".caption", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out", stagger: 0.01 }, 0);
      window.__timelines.root = tl;
    </script>
  </div>
</body>
</html>`;
fs.writeFileSync(path.join(projectDir, "index.html"), html);
console.log(`wrote index.html duration=${timeline.duration}s scenes=${timeline.scenes.length}`);
