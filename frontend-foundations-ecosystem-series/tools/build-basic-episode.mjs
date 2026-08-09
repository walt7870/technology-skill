import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(".");
const AUDIO = path.join(ROOT, "assets/audio");
const PARTS = path.join(AUDIO, "parts");
const DATA = path.join(ROOT, "assets/data");
const QA = path.join(ROOT, "qa");
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-8%";
const PITCH = "-10Hz";
const CAPTION_MAX = 28;

const source = (await import(pathToFileURL(path.join(ROOT, "episode-source.mjs")))).default;

function run(command, args, options = {}) {
  execFileSync(command, args, { cwd: ROOT, stdio: options.stdio || "pipe", encoding: options.encoding });
}

function probeDuration(file) {
  return Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nokey=1:noprint_wrappers=1", file], { encoding: "utf8" }).trim());
}

function parseTime(value) {
  const [h, m, rest] = value.split(":");
  const [s, ms] = rest.split(",");
  return Number(h) * 3600 + Number(m) * 60 + Number(s) + Number(ms) / 1000;
}

function parseSrt(file) {
  if (!statSync(file, { throwIfNoEntry: false })) return [];
  const text = readFileSync(file, "utf8").trim();
  if (!text) return [];
  return text.split(/\n\s*\n/).flatMap((block) => {
    const lines = block.split(/\n/).map((line) => line.trim()).filter(Boolean);
    if (lines.length < 3) return [];
    const match = lines[1].match(/(.+) --> (.+)/);
    return match ? [{ start: parseTime(match[1]), end: parseTime(match[2]), text: lines.slice(2).join(" ") }] : [];
  });
}

function tokenizeCaption(text) {
  const tokens = [];
  let buffer = "";
  let ascii = false;
  for (const char of text.trim()) {
    const isAscii = /[A-Za-z0-9_.+/#-]/.test(char);
    if (isAscii) {
      if (!ascii && buffer) {
        tokens.push(buffer);
        buffer = "";
      }
      buffer += char;
      ascii = true;
      continue;
    }
    if (ascii && buffer) {
      tokens.push(buffer);
      buffer = "";
    }
    tokens.push(char);
    ascii = false;
  }
  if (buffer) tokens.push(buffer);
  return tokens;
}

function textLength(text) {
  return [...text].length;
}

function splitCue(cue, max = CAPTION_MAX) {
  const tokens = tokenizeCaption(cue.text);
  if (tokens.reduce((sum, token) => sum + textLength(token), 0) <= max) return [{ ...cue, text: cue.text.trim() }];
  const pieces = [];
  let current = "";
  for (const token of tokens) {
    const punctuation = /^[，。；！？、,:;!?）】]$/.test(token);
    if (!punctuation && textLength(current + token) > max && current.trim()) {
      pieces.push(current.trim());
      current = token;
      continue;
    }
    current += token;
    if (punctuation && textLength(current) >= Math.floor(max * 0.72)) {
      pieces.push(current.trim());
      current = "";
    }
  }
  if (current.trim()) pieces.push(current.trim());
  while (pieces.length > 1 && textLength(pieces.at(-1)) < 4) {
    const previousTokens = tokenizeCaption(pieces.at(-2));
    const moved = previousTokens.at(-1);
    if (!moved || /^[，。；！？、,:;!?）】]$/.test(moved)) break;
    previousTokens.pop();
    pieces[pieces.length - 2] = previousTokens.join("").trim();
    pieces[pieces.length - 1] = `${moved}${pieces.at(-1)}`.trim();
  }
  const total = pieces.reduce((sum, piece) => sum + Math.max(textLength(piece), 1), 0);
  const duration = cue.end - cue.start;
  let cursor = cue.start;
  return pieces.map((text, index) => {
    const span = index === pieces.length - 1 ? cue.end - cursor : duration * Math.max(textLength(text), 1) / total;
    const result = { start: Number(cursor.toFixed(3)), end: Number((cursor + span).toFixed(3)), text };
    cursor += span;
    return result;
  });
}

function normalize(text) {
  return text.normalize("NFKC").replace(/\s+/g, "");
}

function digest(text) {
  return createHash("sha256").update(normalize(text)).digest("hex");
}

function asciiTokens(text) {
  return [...text.matchAll(/[A-Za-z][A-Za-z0-9_.+/#-]*/g)].map((match) => match[0]);
}

function consistencyReport(scenes, rawSrtByScene, timelineCaptions) {
  const sceneReports = scenes.map((scene) => {
    const sourceText = scene.text;
    const rawSrt = (rawSrtByScene.get(scene.id) || []).map((cue) => cue.text).join("");
    const finalCaptions = timelineCaptions.filter((cue) => cue.sceneId === scene.id).map((cue) => cue.text).join("");
    const tokens = asciiTokens(sourceText);
    const captionTexts = timelineCaptions.filter((cue) => cue.sceneId === scene.id).map((cue) => cue.text);
    const splitTokens = [...new Set(captionTexts.flatMap((text) => asciiTokens(text)).filter((token) => !tokens.includes(token)))];
    const missingWholeTokens = [...new Set(tokens.filter((token) => !captionTexts.some((caption) => caption.includes(token))))];
    return {
      sceneId: scene.id,
      sourceRawSrtMatch: normalize(sourceText) === normalize(rawSrt),
      sourceTimelineMatch: normalize(sourceText) === normalize(finalCaptions),
      asciiTokensAtomic: splitTokens.length === 0 && missingWholeTokens.length === 0,
      sourceHash: digest(sourceText),
      rawSrtHash: digest(rawSrt),
      timelineHash: digest(finalCaptions),
      asciiTokens: [...new Set(tokens)],
      splitTokens,
      missingWholeTokens
    };
  });
  const ok = sceneReports.every((scene) => scene.sourceRawSrtMatch && scene.sourceTimelineMatch && scene.asciiTokensAtomic);
  return {
    ok,
    generatedAt: new Date().toISOString(),
    method: "Scene text is sent to Edge TTS with --write-subtitles. This report compares normalized scene text, raw TTS SRT text, and final timeline captions, and verifies ASCII technical tokens remain whole in caption cues.",
    limitation: "This checks text/timeline identity and subtitle token boundaries. Human listening is still required for pronunciation and cadence.",
    scenes: sceneReports
  };
}

function markdownList(items) {
  return items.map((item) => `- ${item}`).join("\n");
}

function writeSourceDocs() {
  const script = [`# ${source.ep.toUpperCase()} ${source.title}`, "", "当前阶段：脚本、博客、真实配音、时间轴、工程和 QA 本地生成", ""];
  for (const [index, scene] of source.scenes.entries()) {
    script.push(`## ${String(index + 1).padStart(2, "0")}｜${scene.title}`, "", scene.text.trim(), "");
  }
  writeFileSync(path.join(ROOT, "script.md"), `${script.join("\n").trim()}\n`, "utf8");

  const storyboard = [
    `# ${source.ep.toUpperCase()} Storyboard：${source.title}`,
    "",
    "状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）",
    "",
    "## 视频规格",
    "",
    `- 标题：《${source.title}》`,
    "- 画布：1920×1080，30fps。",
    "- 主视觉：代码、浏览器结果、证据卡片和机制流程图。",
    "- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。",
    "",
    "## 场景表",
    "",
    "| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |",
    "| --- | --- | --- | --- |",
    ...source.scenes.map((scene, index) => `| S${String(index + 1).padStart(2, "0")} ${scene.nav} | ${scene.title} | ${scene.visual?.type || "cards"} | ${(scene.keywords || []).join("、")} |`)
  ];
  writeFileSync(path.join(ROOT, "storyboard.md"), `${storyboard.join("\n")}\n`, "utf8");

  const research = [
    `# ${source.ep.toUpperCase()} 研究卡：${source.title}`,
    "",
    "状态：`planned`",
    "",
    "## 中心问题",
    "",
    source.research.center,
    "",
    "## 本集回答",
    "",
    markdownList(source.research.answers),
    "",
    "## 本集不展开",
    "",
    markdownList(source.research.outOfScope),
    "",
    "## 来源分层",
    "",
    "| 层级 | 来源 | 用途 |",
    "| --- | --- | --- |",
    ...source.research.sources.map((row) => `| ${row[0]} | ${row[1]} | ${row[2]} |`),
    "",
    "## 内容风险",
    "",
    markdownList(source.research.risks)
  ];
  writeFileSync(path.join(ROOT, "research-card.md"), `${research.join("\n")}\n`, "utf8");

  const article = [
    `# ${source.title}`,
    "",
    `这一篇对应视频 ${source.ep.toUpperCase()}。${source.articleIntro}`,
    "",
    ...source.articleSections.flatMap((section, index) => [`## ${index + 1}. ${section.title}`, "", section.body.trim(), ""]),
    "## 总结",
    "",
    source.articleSummary
  ];
  writeFileSync(path.resolve(ROOT, "../../articles", source.articleFile), `${article.join("\n").trim()}\n`, "utf8");
}

function renderVisual(visual = {}) {
  if (visual.type === "code") {
    return `<div class="split2"><pre class="code">${escapeHtml(visual.code || "")}</pre><div class="panel"><h3>${escapeHtml(visual.title || "浏览器结果")}</h3>${(visual.points || []).map((point) => `<p>${escapeHtml(point)}</p>`).join("")}</div></div>`;
  }
  if (visual.type === "flow") {
    return `<div class="flow">${(visual.steps || []).map((step) => `<div class="node"><strong>${escapeHtml(step.title)}</strong><span>${escapeHtml(step.text)}</span></div>`).join('<div class="arrow">→</div>')}</div>`;
  }
  if (visual.type === "compare") {
    return `<div class="compare">${(visual.items || []).map((item) => `<div class="panel"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p><small>${escapeHtml(item.tag || "")}</small></div>`).join("")}</div>`;
  }
  return `<div class="cards">${(visual.cards || []).map((card) => `<div class="panel"><h3>${escapeHtml(card.title)}</h3><p>${escapeHtml(card.text)}</p><small>${escapeHtml(card.tag || "")}</small></div>`).join("")}</div>`;
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function writeIndex() {
  const nav = source.scenes.map((scene, index) => `<li data-nav="${scene.id}"${index === 0 ? ' class="active"' : ""}><b>${String(index + 1).padStart(2, "0")}</b><span>${escapeHtml(scene.nav)}</span></li>`).join("");
  const sections = source.scenes.map((scene) => `
          <section class="scene ${scene.id}" id="scene-${scene.id}">
            <div class="kicker">${escapeHtml(scene.kicker)}</div>
            <h1>${escapeHtml(scene.title)}</h1>
            <div class="lead">${escapeHtml(scene.lead || "")}</div>
            <div class="visual">${renderVisual(scene.visual)}</div>
          </section>`).join("\n");
  const html = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=1920,height=1080">
    <title>${escapeHtml(source.title)}</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <script src="./assets/data/episode-data.js"></script>
    <style>
      * { box-sizing:border-box; }
      :root { --bg:#0b1220; --rail:#0e182a; --panel:#121d2f; --panel2:#17243a; --line:#263754; --text:#f3f7ff; --muted:#a9b8d0; --cyan:#4dd4ff; --amber:#ffc66d; --green:#72e0bd; --purple:#c58cff; --red:#ff7f86; --blue:#8da7ff; }
      @font-face { font-family:"PingFang SC"; src:local("PingFang SC"); }
      @font-face { font-family:"Noto Sans CJK SC"; src:local("Noto Sans CJK SC"); }
      @font-face { font-family:"Microsoft YaHei"; src:local("Microsoft YaHei"); }
      @font-face { font-family:"SF Mono"; src:local("SF Mono"); }
      html, body { margin:0; width:1920px; height:1080px; overflow:hidden; background:var(--bg); color:var(--text); font-family:"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif; }
      #root { position:relative; width:1920px; height:1080px; overflow:hidden; background:linear-gradient(rgba(77,212,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(77,212,255,.045) 1px,transparent 1px),var(--bg); background-size:56px 56px; }
      .layout { position:absolute; inset:0; display:grid; grid-template-columns:350px 1fr; }
      .rail { padding:42px 26px; background:var(--rail); border-right:1px solid var(--line); }
      .eyebrow { color:var(--cyan); font:700 16px/1.2 "SF Mono",ui-monospace,monospace; letter-spacing:1.4px; }
      .rail h2 { margin:16px 0 10px; max-width:278px; font-size:29px; line-height:1.2; }
      .rail .meta { color:var(--muted); font-size:15px; line-height:1.5; }
      .nav { margin:34px 0 0; padding:0; list-style:none; display:grid; gap:6px; }
      .nav li { display:grid; grid-template-columns:38px 1fr; align-items:center; min-height:42px; padding:7px 10px; border-left:3px solid transparent; border-radius:0 8px 8px 0; color:var(--muted); font-size:15px; line-height:1.18; }
      .nav li.active { color:var(--text); background:rgba(77,212,255,.1); border-left-color:var(--cyan); }
      .nav b, code, pre, .mono { font-family:"SF Mono",ui-monospace,monospace; }
      .nav b { color:var(--cyan); font-size:14px; }
      .stage { position:relative; padding:42px 58px 210px; overflow:hidden; }
      .stage-header { display:flex; justify-content:space-between; align-items:center; color:var(--muted); font-size:16px; }
      .scene { position:absolute; inset:94px 58px 226px; display:grid; grid-template-rows:auto auto minmax(0,1fr); gap:16px; opacity:0; overflow:hidden; }
      .kicker { color:var(--cyan); font-size:20px; font-weight:700; }
      h1 { margin:0; max-width:1320px; color:var(--text); font-size:48px; line-height:1.1; }
      .lead { max-width:1250px; color:var(--muted); font-size:22px; line-height:1.36; }
      .visual { min-height:0; padding:20px; border:1px solid var(--line); border-radius:16px; background:rgba(18,29,47,.92); box-shadow:0 24px 60px rgba(0,0,0,.24); overflow:hidden; }
      .cards, .compare { height:100%; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:18px; align-items:stretch; }
      .compare { grid-template-columns:repeat(2,minmax(0,1fr)); }
      .panel { display:grid; align-content:center; gap:10px; padding:20px; border:1px solid var(--line); border-radius:12px; background:var(--panel2); min-height:0; }
      .panel h3 { margin:0; font-size:27px; }
      .panel p { margin:0; color:var(--muted); font-size:19px; line-height:1.38; }
      .panel small { color:var(--cyan); font:700 15px "SF Mono",ui-monospace,monospace; }
      .split2 { height:100%; display:grid; grid-template-columns:1fr 1fr; gap:20px; }
      .code { margin:0; padding:20px; border:1px solid var(--line); border-radius:12px; background:#0a1020; color:#dbe7ff; font-size:17px; line-height:1.55; white-space:pre-wrap; overflow:hidden; }
      .flow { height:100%; display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:10px; align-items:center; }
      .node { min-height:120px; display:grid; align-content:center; gap:8px; padding:16px; border:1px solid var(--line); border-radius:12px; background:var(--panel2); }
      .node strong { font-size:23px; }
      .node span { color:var(--muted); font-size:16px; line-height:1.32; }
      .arrow { display:grid; place-items:center; color:var(--cyan); font:700 24px "SF Mono",ui-monospace,monospace; }
      .caption { position:absolute; left:408px; right:58px; bottom:52px; min-height:78px; display:grid; place-items:center; padding:14px 28px; border:1px solid rgba(77,212,255,.32); border-radius:10px; background:rgba(8,15,28,.94); color:var(--text); font-size:29px; line-height:1.28; text-align:center; opacity:0; z-index:4; }
      .progress { position:absolute; left:350px; right:0; bottom:0; height:10px; background:#1c2a42; }
      .progress i { display:block; width:100%; height:100%; transform:scaleX(0); transform-origin:left center; background:var(--cyan); }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="frontend-foundations-${source.ep}" data-start="0" data-duration="__DURATION__" data-width="1920" data-height="1080">
      <audio id="narration" src="./assets/audio/narration.wav" data-start="0" data-duration="__DURATION__" data-track-index="3"></audio>
      <div class="layout">
        <aside class="rail"><div class="eyebrow">FRONTEND FOUNDATIONS / ${source.ep.toUpperCase()}</div><h2>${escapeHtml(source.shortTitle)}</h2><div class="meta">${escapeHtml(source.subtitle)}</div><ul class="nav">${nav}</ul></aside>
        <main class="stage"><div class="stage-header"><span>${escapeHtml(source.stageLabel)}</span><span>${source.ep.toUpperCase()} · 30fps</span></div>${sections}
        </main>
      </div>
      <div class="caption" id="caption"></div><div class="progress"><i></i></div>
    </div>
    <script>
      const data = window.FRONTEND_EPISODE;
      const tl = gsap.timeline({ paused: true });
      const sceneElements = new Map(data.scenes.map((scene) => [scene.id, document.getElementById("scene-" + scene.id)]));
      const navItems = [...document.querySelectorAll(".nav li")];
      const showScene = (id) => navItems.forEach((item) => item.classList.toggle("active", item.dataset.nav === id));
      data.scenes.forEach((scene) => {
        const element = sceneElements.get(scene.id);
        tl.set(element, { opacity: 1 }, scene.start);
        tl.call(() => showScene(scene.id), [], scene.start);
        tl.from("#" + element.id + " .kicker", { y:20, opacity:0, duration:.45, ease:"power3.out" }, scene.start+.08);
        tl.from("#" + element.id + " h1", { y:26, opacity:0, duration:.58, ease:"power3.out" }, scene.start+.16);
        tl.from("#" + element.id + " .lead", { y:18, opacity:0, duration:.48, ease:"power3.out" }, scene.start+.34);
        tl.from("#" + element.id + " .visual", { y:24, opacity:0, duration:.62, ease:"power3.out" }, scene.start+.5);
        tl.to(element, { opacity:0, duration:.32, ease:"power1.inOut" }, Math.max(scene.start, scene.end-.32));
      });
      const caption = document.getElementById("caption");
      data.captions.forEach((cue) => { tl.call(() => { caption.textContent = cue.text; }, [], cue.start); tl.set(caption, { opacity:1 }, cue.start); tl.set(caption, { opacity:0 }, cue.end); });
      tl.to(".progress i", { scaleX:1, duration:data.duration, ease:"none" }, 0);
      window.__timelines = window.__timelines || {};
      window.__timelines["frontend-foundations-${source.ep}"] = tl;
    </script>
  </body>
</html>`;
  writeFileSync(path.join(ROOT, "index.html"), html, "utf8");
  writeFileSync(path.join(ROOT, "project-config.json"), `${JSON.stringify({ name: `frontend-foundations-${source.ep}`, entry: "index.html", width: 1920, height: 1080, fps: 30 }, null, 2)}\n`, "utf8");
  writeFileSync(path.join(ROOT, "hyperframes.json"), `${JSON.stringify({ name: `frontend-foundations-${source.ep}`, entry: "index.html", width: 1920, height: 1080, fps: 30 }, null, 2)}\n`, "utf8");
  writeFileSync(path.join(ROOT, ".gitignore"), "assets/audio/\noutput/\nqa/frames/\nqa/*.mp4\nqa/*.mov\nqa/*.wav\nqa/*.mp3\n", "utf8");
}

mkdirSync(PARTS, { recursive: true });
mkdirSync(DATA, { recursive: true });
mkdirSync(QA, { recursive: true });
writeSourceDocs();
writeIndex();

const concatLines = [];
const captions = [];
const builtScenes = [];
const rawSrtByScene = new Map();
let offset = 0;

source.scenes.forEach((scene, index) => {
  const base = path.join(PARTS, `scene-${String(index + 1).padStart(2, "0")}`);
  const textFile = `${base}.txt`;
  const mp3File = `${base}.mp3`;
  const wavFile = `${base}.wav`;
  const srtFile = `${base}.srt`;
  writeFileSync(textFile, `${scene.text.trim()}\n`, "utf8");
  run("edge-tts", ["--voice", VOICE, `--rate=${RATE}`, `--pitch=${PITCH}`, "--file", textFile, "--write-media", mp3File, "--write-subtitles", srtFile]);
  run("ffmpeg", ["-y", "-v", "error", "-i", mp3File, "-ar", "48000", "-ac", "2", wavFile]);
  const duration = probeDuration(wavFile);
  const rawCues = parseSrt(srtFile);
  rawSrtByScene.set(scene.id, rawCues);
  rawCues.forEach((cue) => splitCue(cue).forEach((part) => captions.push({ sceneId: scene.id, start: Number((offset + part.start).toFixed(3)), end: Number((offset + part.end).toFixed(3)), text: part.text })));
  concatLines.push(`file '${wavFile.replaceAll("'", "'\\''")}'`);
  builtScenes.push({ id: scene.id, title: scene.title, kicker: scene.kicker, nav: scene.nav, start: Number(offset.toFixed(3)), end: Number((offset + duration).toFixed(3)), visual: scene.visual || {} });
  offset += duration;
});

writeFileSync(path.join(AUDIO, "concat.txt"), `${concatLines.join("\n")}\n`, "utf8");
run("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", path.join(AUDIO, "concat.txt"), "-c", "copy", path.join(AUDIO, "narration.wav")]);

const duration = Number(probeDuration(path.join(AUDIO, "narration.wav")).toFixed(3));
const timeline = {
  title: source.title,
  duration,
  voice: { provider: "Edge TTS", voice: VOICE, rate: RATE, pitch: PITCH, pronunciation: source.pronunciation || "" },
  scenes: builtScenes,
  captions
};
const report = consistencyReport(source.scenes, rawSrtByScene, captions);
writeFileSync(path.join(DATA, "timeline.json"), `${JSON.stringify(timeline, null, 2)}\n`, "utf8");
writeFileSync(path.join(DATA, "episode-data.js"), `window.FRONTEND_EPISODE = ${JSON.stringify(timeline, null, 2).replaceAll("</script", "<\\/script")};\n`, "utf8");
writeFileSync(path.join(DATA, "narration-caption-consistency.json"), `${JSON.stringify(report, null, 2)}\n`, "utf8");
writeFileSync(path.join(ROOT, "index.html"), readFileSync(path.join(ROOT, "index.html"), "utf8").replaceAll("__DURATION__", String(duration)), "utf8");

if (!report.ok) throw new Error("Narration and caption consistency check failed.");
console.log(JSON.stringify({ ep: source.ep, duration, scenes: builtScenes.length, captions: captions.length, consistency: report.ok }, null, 2));
