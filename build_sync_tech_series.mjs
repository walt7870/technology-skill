import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = "/Users/niu/project/AI/技术科普";

const seriesConfigs = {
  maven: {
    sourceRoot: path.join(root, "maven_deep_series/work"),
    outRoot: path.join(root, "maven_deep_series_sync"),
    brand: "MAVEN",
    displayName: "Maven 深入教程",
    slugPrefix: "maven-sync",
    sourcePrefix: "maven-deep",
    voice: null,
    accent: "#f3bd60",
    second: "#55c2aa",
    fallbackWords: ["POM", "生命周期", "插件", "依赖", "仓库", "排查"],
  },
  springboot: {
    sourceRoot: path.join(root, "technology-series-memory/work/springboot_deep_series"),
    outRoot: path.join(root, "springboot_deep_series_sync"),
    brand: "SPRING BOOT",
    displayName: "Spring Boot 深入原理",
    slugPrefix: "springboot-sync",
    sourcePrefix: "springboot-deep",
    voice: "zh-CN-XiaoxiaoNeural",
    rate: "+15%",
    accent: "#74c04a",
    second: "#d6a64f",
    fallbackWords: ["容器", "Bean", "自动配置", "代理", "事务", "观测"],
  },
  flutter: {
    sourceRoot: path.join(root, "flutter_deep_series/work"),
    outRoot: path.join(root, "flutter_deep_series_sync"),
    brand: "FLUTTER",
    displayName: "Flutter 从新手到高手",
    slugPrefix: "flutter-sync",
    sourcePrefix: "flutter-deep",
    voice: "zh-CN-XiaoxiaoNeural",
    rate: "+5%",
    accent: "#55c2ff",
    second: "#8ee7c4",
    fallbackWords: ["Widget", "Element", "布局", "状态", "路由", "性能"],
  },
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copy(src, dest) {
  if (!fs.existsSync(src)) return false;
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
  return true;
}

function run(cmd, args, options = {}) {
  return execFileSync(cmd, args, { encoding: "utf8", stdio: "pipe", ...options });
}

function parseTime(text) {
  const clean = text.trim().replace(",", ".");
  const parts = clean.split(":");
  if (parts.length === 3) {
    const [h, m, s] = parts;
    return Number(h) * 3600 + Number(m) * 60 + Number(s);
  }
  if (parts.length === 2) {
    const [m, s] = parts;
    return Number(m) * 60 + Number(s);
  }
  return Number(clean);
}

function parseSrt(file) {
  const raw = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").trim();
  return raw
    .replace(/^WEBVTT[^\n]*\n+/i, "")
    .split(/\n\s*\n/)
    .map((block, index) => {
      const lines = block.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      const timeLineIndex = lines.findIndex((line) => line.includes("-->"));
      if (timeLineIndex < 0) return null;
      const [startText, endText] = lines[timeLineIndex].split(/\s+-->\s+/);
      const start = parseTime(startText);
      const end = parseTime(endText.split(/\s+/)[0]);
      const text = lines.slice(timeLineIndex + 1).join("").trim();
      return { sourceId: Number(lines[0]) || index + 1, start, end, text };
    })
    .filter((cue) => cue && Number.isFinite(cue.start) && cue.text);
}

function durationOf(audio) {
  const out = run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", audio]);
  return Math.ceil(Number(out.trim()));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function cleanText(text) {
  return String(text).replace(/[。；;：:]/g, "，").replace(/\s+/g, " ").trim();
}

function shortText(text, max = 34) {
  const value = cleanText(text);
  if (value.length <= max) return value;
  const head = value.slice(0, max + 1);
  for (const mark of ["，", "、", " "]) {
    const idx = head.lastIndexOf(mark);
    if (idx >= Math.floor(max * 0.5)) return value.slice(0, idx).trim();
  }
  return value.slice(0, max).trim();
}

function splitCaptionText(text, maxLen = 22) {
  const pieces = [];
  let rest = String(text).replace(/\s+/g, " ").trim();
  while (rest.length > maxLen) {
    let cut = -1;
    const windowText = rest.slice(0, maxLen + 1);
    for (const mark of ["；", "，", "。", "：", "、", " "]) {
      const idx = windowText.lastIndexOf(mark);
      if (idx >= Math.floor(maxLen * 0.45)) {
        cut = idx + 1;
        break;
      }
    }
    if (cut < 0) cut = maxLen;
    pieces.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) pieces.push(rest);
  return pieces.filter(Boolean);
}

function splitCaptionCues(cues) {
  const result = [];
  cues.forEach((cue) => {
    const chunks = splitCaptionText(cue.text);
    if (chunks.length <= 1) {
      result.push({ ...cue, id: result.length + 1 });
      return;
    }
    const totalChars = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
    let cursor = cue.start;
    chunks.forEach((chunk, index) => {
      const end = index === chunks.length - 1 ? cue.end : cursor + (cue.end - cue.start) * (chunk.length / totalChars);
      result.push({ id: result.length + 1, sourceId: cue.sourceId, start: cursor, end, text: chunk });
      cursor = end;
    });
  });
  return result;
}

function normalizeScene(scene) {
  if (Array.isArray(scene)) {
    return {
      eyebrow: scene[0],
      title: scene[1],
      lead: scene[2],
      kind: scene[3],
      items: scene[4] || [],
      left: scene[5],
      right: scene[6],
    };
  }
  return { ...scene, items: scene.items || [] };
}

function cueGroups(cues, count) {
  const groups = Array.from({ length: count }, () => []);
  const first = cues[0]?.start ?? 0;
  const last = cues.at(-1)?.end ?? 1;
  const span = Math.max(1, last - first);
  cues.forEach((cue) => {
    const mid = (cue.start + cue.end) / 2;
    const idx = Math.min(count - 1, Math.floor(((mid - first) / span) * count));
    groups[idx].push(cue);
  });
  return groups;
}

function makeBullets(cues, scene, fallbackWords) {
  const fallbackItems = scene.items || [];
  const texts = cues.flatMap((cue) => splitCaptionText(cue.text, 26));
  const bullets = [];
  for (const text of texts) {
    const item = shortText(text, 26);
    if (item.length >= 4 && !bullets.includes(item)) bullets.push(item);
    if (bullets.length >= 4) break;
  }
  for (const item of fallbackItems) {
    const normalized = shortText(String(item).replaceAll("::", "："), 26);
    if (normalized && !bullets.includes(normalized)) bullets.push(normalized);
    if (bullets.length >= 4) break;
  }
  while (bullets.length < 4) bullets.push(fallbackWords[bullets.length] || "核心概念");
  return bullets.slice(0, 4);
}

function makeDiagramItems(cues, scene, fallbackWords) {
  const fromScene = (scene.items || []).map((item) => String(item).replaceAll("::", "："));
  const items = [];
  for (const item of [...fromScene, ...fallbackWords]) {
    if (item && !items.includes(item)) items.push(item);
    if (items.length >= 6) break;
  }
  return items;
}

function buildSections(meta, sourceCues, duration, config) {
  const scenes = (meta.scenes || []).map(normalizeScene);
  const sectionCount = 8;
  const groups = cueGroups(sourceCues, sectionCount);
  return groups.map((group, index) => {
    const sceneIndex = Math.min(scenes.length - 1, Math.floor((index / sectionCount) * scenes.length));
    const scene = scenes[sceneIndex] || { eyebrow: "要点", title: meta.title, lead: meta.theme, items: [] };
    const text = group.map((cue) => cue.text).join("");
    const local = index % 4;
    const title = local === 0 ? scene.title : local === 1 ? shortText(text || scene.title, 20) : local === 2 ? scene.lead : `${scene.eyebrow}：关键判断`;
    const start = group.length ? Math.max(0, Math.min(...group.map((cue) => cue.start))) : (index * duration) / sectionCount;
    const end = group.length ? Math.max(...group.map((cue) => cue.end)) : ((index + 1) * duration) / sectionCount;
    return {
      index,
      start,
      end: Math.min(duration, end),
      tag: `${scene.eyebrow || "要点"} / ${String(index + 1).padStart(2, "0")}`,
      title: shortText(title || meta.title, 24),
      lead: shortText(text || scene.lead || meta.theme, 44),
      bullets: makeBullets(group, scene, config.fallbackWords),
      diagram: {
        type: ["cards", "flow", "layers", "checks", "matrix", "pipeline", "repo", "diagnose"][index % 8],
        items: makeDiagramItems(group, scene, config.fallbackWords),
      },
    };
  });
}

function sectionHtml(section) {
  const bulletHtml = section.bullets
    .map((item, i) => `<li class="bullet b${i}"><span data-layout-ignore>${String(i + 1).padStart(2, "0")}</span>${escapeHtml(item)}</li>`)
    .join("\n");
  return `
    <section class="section sec-${section.index}" data-layout-allow-overflow>
      <div class="section-grid">
        <div class="left-pane">
          <div class="eyebrow"><span data-layout-ignore>${String(section.index + 1).padStart(2, "0")}/08</span><em>${escapeHtml(section.tag)}</em></div>
          <h1>${escapeHtml(section.title)}</h1>
          <p class="lead">${escapeHtml(section.lead)}</p>
          <ul class="bullets">${bulletHtml}</ul>
        </div>
        <div class="right-pane">${diagramHtml(section.diagram)}</div>
      </div>
    </section>`;
}

function diagramHtml(diagram) {
  const items = diagram.items.map(escapeHtml);
  if (diagram.type === "flow" || diagram.type === "pipeline") {
    return `<div class="diagram pipeline">${items.slice(0, 6).map((item, i) => `<div class="pipe-step"><span data-layout-ignore>${String(i + 1).padStart(2, "0")}</span><b>${item}</b></div>`).join("")}</div>`;
  }
  if (diagram.type === "layers") {
    return `<div class="diagram layers">${items.slice(0, 5).map((item, i) => `<div class="layer l${i}">${item}</div>`).join("")}</div>`;
  }
  if (diagram.type === "checks" || diagram.type === "diagnose") {
    return `<div class="diagram checks">${items.slice(0, 6).map((item) => `<div class="check">${item}</div>`).join("")}</div>`;
  }
  if (diagram.type === "matrix") {
    return `<div class="diagram matrix">${items.slice(0, 6).map((item, i) => `<div class="matrix-row"><span data-layout-ignore>${String(i + 1).padStart(2, "0")}</span><b>${item}</b></div>`).join("")}</div>`;
  }
  if (diagram.type === "repo") {
    return `<div class="diagram repo">${items.slice(0, 5).map((item, i) => `<div class="repo-item"><span data-layout-ignore>${i + 1}</span>${item}</div>`).join("")}</div>`;
  }
  return `<div class="diagram cards">${items.slice(0, 6).map((item) => {
    const [a, b] = item.split("：");
    return `<div class="model-card"><strong>${a}</strong>${b ? `<span>${b}</span>` : ""}</div>`;
  }).join("")}</div>`;
}

function captionHtml(cues) {
  return cues
    .map((cue, i) => `<div class="cap cap-${i}"><div class="cap-active">${escapeHtml(cue.text)}</div></div>`)
    .join("\n");
}

function compositionHtml(meta, cues, sections, duration, epNo, config) {
  const data = JSON.stringify({ cues, sections, duration });
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(meta.title)}</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; background: #07110d; font-family: sans-serif; color: #f7f5eb; }
    #root { width: 1920px; height: 1080px; position: relative; overflow: hidden; background: radial-gradient(circle at 88% 10%, rgba(86,176,167,0.24), rgba(86,176,167,0) 34%), radial-gradient(circle at 14% 88%, rgba(243,189,96,0.20), rgba(243,189,96,0) 34%), linear-gradient(135deg, #07110d 0%, #0a1713 48%, #15211e 100%); }
    .grid-bg { position: absolute; inset: 0; opacity: 0.24; background-image: linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px); background-size: 78px 78px; }
    .topbar { position: absolute; left: 34px; right: 34px; top: 30px; height: 54px; display: flex; justify-content: space-between; align-items: center; z-index: 20; font-family: monospace; color: #d8d5c6; letter-spacing: 0; font-size: 24px; }
    .topbar b { color: #f7f5eb; }
    .progress { position: absolute; left: 34px; right: 34px; top: 96px; height: 18px; z-index: 20; display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
    .prog-seg { border: 2px solid rgba(247,245,235,0.18); background: rgba(247,245,235,0.06); }
    .prog-fill { height: 100%; width: 0%; background: linear-gradient(90deg, ${config.accent}, ${config.second}); }
    .section { position: absolute; inset: 0; padding: 135px 70px 235px 70px; opacity: 0; z-index: 3; }
    .section-grid { width: 100%; height: 100%; display: grid; grid-template-columns: 47% 53%; gap: 44px; align-items: stretch; }
    .left-pane { padding: 46px 30px 24px 8px; display: flex; flex-direction: column; justify-content: flex-start; min-width: 0; }
    .right-pane { position: relative; min-width: 0; padding: 30px; border: 3px solid rgba(247,245,235,0.18); background: rgba(11,22,18,0.78); border-radius: 8px; overflow: hidden; display: flex; align-items: center; justify-content: center; }
    .right-pane:before { content: ""; position: absolute; inset: 24px; border: 2px solid rgba(85,194,170,0.15); pointer-events: none; }
    .eyebrow { color: ${config.accent}; font-family: monospace; font-weight: 800; font-size: 27px; display: flex; gap: 18px; align-items: center; margin-bottom: 22px; }
    .eyebrow span { color: #07110d; background: ${config.accent}; padding: 8px 14px; border-radius: 4px; font-size: 22px; }
    .eyebrow em { font-style: normal; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    h1 { margin: 0; font-size: 50px; line-height: 1.12; font-weight: 900; max-width: 820px; letter-spacing: 0; }
    .lead { font-size: 22px; line-height: 1.34; color: #d6d1bf; max-width: 820px; margin: 14px 0 16px; }
    .bullets { display: grid; gap: 8px; padding: 0; margin: 0; list-style: none; }
    .bullet { display: grid; grid-template-columns: 50px 1fr; gap: 12px; align-items: start; font-size: 18px; line-height: 1.24; color: #e9e4d4; padding: 9px 14px; border: 2px solid rgba(247,245,235,0.13); background: rgba(247,245,235,0.055); border-radius: 8px; min-height: 48px; }
    .bullet span { font-family: monospace; color: ${config.second}; font-weight: 900; }
    .bullet.hot { border-color: ${config.accent}; color: #fff9ea; background: rgba(243,189,96,0.15); box-shadow: 0 0 34px rgba(243,189,96,0.12); }
    .diagram { width: 100%; height: 100%; position: relative; display: flex; align-items: center; justify-content: center; gap: 22px; font-size: 27px; }
    .pipeline { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-content: center; gap: 22px; }
    .pipe-step { min-height: 145px; padding: 20px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 14px; border: 3px solid rgba(247,245,235,0.22); background: rgba(247,245,235,0.08); border-radius: 8px; overflow: hidden; }
    .pipe-step span { color: #07110d; background: ${config.accent}; border-radius: 50%; width: 48px; height: 48px; display: grid; place-items: center; font-family: monospace; font-weight: 900; }
    .pipe-step b { font-size: 24px; line-height: 1.18; word-break: break-word; }
    .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-content: center; gap: 22px; }
    .model-card { padding: 24px; min-height: 116px; display: flex; flex-direction: column; justify-content: center; gap: 10px; border: 3px solid rgba(247,245,235,0.22); background: rgba(247,245,235,0.08); border-radius: 8px; }
    .model-card strong { color: ${config.accent}; font-size: 30px; line-height: 1.1; }
    .model-card span { color: #d6d1bf; font-size: 23px; }
    .layers { flex-direction: column-reverse; justify-content: center; gap: 0; }
    .layer { width: 74%; padding: 24px; margin-top: -4px; text-align: center; font-weight: 800; border: 3px solid rgba(247,245,235,0.22); background: rgba(247,245,235,0.08); border-radius: 8px; }
    .l0 { background: rgba(243,189,96,0.20); } .l1 { width: 68%; } .l2 { width: 62%; } .l3 { width: 56%; color: #07110d; background: ${config.second}; } .l4 { width: 50%; }
    .checks, .repo, .matrix { flex-direction: column; align-items: stretch; padding: 42px 90px; }
    .check, .repo-item, .matrix-row { padding: 19px 26px; border: 2px solid rgba(247,245,235,0.14); background: rgba(247,245,235,0.08); border-left: 8px solid ${config.accent}; border-radius: 6px; font-weight: 800; min-height: 66px; }
    .repo-item, .matrix-row { display: grid; grid-template-columns: 58px 1fr; gap: 16px; align-items: center; }
    .repo-item span, .matrix-row span { color: #07110d; background: ${config.second}; border-radius: 50%; width: 44px; height: 44px; display: grid; place-items: center; font-weight: 900; font-family: monospace; }
    .caption-band { position: absolute; left: 50px; right: 50px; bottom: 30px; height: 150px; z-index: 30; border: 2px solid rgba(247,245,235,0.14); background: rgba(4,10,8,0.82); border-radius: 8px; box-shadow: 0 -16px 60px rgba(0,0,0,0.22); overflow: hidden; }
    .cap { position: absolute; inset: 0; opacity: 0; visibility: hidden; display: grid; place-items: center; text-align: center; padding: 18px 64px; }
    .cap-active { color: #fff9ea; font-size: 29px; line-height: 1.42; font-weight: 850; text-shadow: 0 0 22px rgba(243,189,96,0.18); white-space: normal; overflow: visible; max-width: 1700px; justify-self: center; }
    .wipe { position: absolute; inset: 0; z-index: 12; pointer-events: none; transform-origin: left center; transform: scaleX(0); background: linear-gradient(90deg, rgba(243,189,96,0), rgba(243,189,96,0.72), rgba(85,194,170,0)); mix-blend-mode: screen; }
  </style>
</head>
<body>
  <div id="root" data-composition-id="main" data-start="0" data-duration="${duration}" data-width="1920" data-height="1080">
    <div class="grid-bg"></div>
    <div class="topbar"><div><b>${escapeHtml(config.brand)}</b> / 深入教程</div><div>第${String(epNo).padStart(2, "0")}集 · ${escapeHtml(meta.title)}</div></div>
    <div class="progress">${sections.map((_, i) => `<div class="prog-seg"><div class="prog-fill p${i}"></div></div>`).join("")}</div>
    ${sections.map(sectionHtml).join("\n")}
    <div class="wipe"></div>
    <div class="caption-band">${captionHtml(cues)}</div>
    <audio id="narration" data-start="0" data-duration="${duration}" data-track-index="1" data-volume="1" src="assets/narration.wav"></audio>
  </div>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
  <script>
    const DATA = ${data};
    window.__timelines = window.__timelines || {};
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(".topbar", { opacity: 0, y: -22 }, { opacity: 1, y: 0, duration: 0.48, ease: "power3.out" }, 0.12);
    tl.fromTo(".progress", { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.42, ease: "sine.out" }, 0.22);
    DATA.sections.forEach((s, si) => {
      const sec = ".sec-" + si;
      const len = Math.max(0.5, s.end - s.start);
      tl.set(sec, { opacity: 1 }, s.start);
      tl.fromTo(sec + " .eyebrow", { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.42, ease: "expo.out" }, s.start + 0.06);
      tl.fromTo(sec + " h1", { opacity: 0, y: 36, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.58, ease: "power4.out" }, s.start + 0.14);
      tl.fromTo(sec + " .lead", { opacity: 0, x: -28 }, { opacity: 1, x: 0, duration: 0.48, ease: "power2.out" }, s.start + 0.28);
      tl.fromTo(sec + " .bullet", { opacity: 0, x: -20 }, { opacity: 1, x: 0, stagger: 0.075, duration: 0.36, ease: "sine.out" }, s.start + 0.42);
      tl.fromTo(sec + " .right-pane", { opacity: 0, x: 42, scale: 0.986 }, { opacity: 1, x: 0, scale: 1, duration: 0.62, ease: "circ.out" }, s.start + 0.2);
      tl.fromTo(sec + " .diagram > *", { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.055, duration: 0.34, ease: "back.out(1.35)" }, s.start + 0.52);
      const bullets = document.querySelectorAll(sec + " .bullet").length;
      for (let bi = 0; bi < bullets; bi++) {
        const at = s.start + 1.0 + (len - 2.2) * (bi / Math.max(1, bullets));
        tl.set(sec + " .bullet", { className: "bullet" }, at);
        tl.set(sec + " .b" + bi, { className: "bullet b" + bi + " hot" }, at + 0.01);
      }
      tl.fromTo(".p" + si, { width: "0%" }, { width: "100%", duration: len, ease: "none" }, s.start);
      if (si < DATA.sections.length - 1) {
        tl.fromTo(".wipe", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 0.82, duration: 0.22, ease: "power3.in" }, s.end - 0.18);
        tl.to(".wipe", { opacity: 0, duration: 0.24, ease: "power2.out" }, s.end + 0.04);
        tl.set(sec, { opacity: 0 }, s.end + 0.02);
      }
    });
    DATA.cues.forEach((cue, i) => {
      const sel = ".cap-" + i;
      tl.set(sel, { visibility: "visible" }, cue.start);
      tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: 0.13, ease: "power2.out" }, cue.start);
      tl.to(sel, { opacity: 0, duration: 0.12, ease: "power2.in" }, Math.max(cue.start + 0.15, cue.end - 0.12));
      tl.set(sel, { opacity: 0, visibility: "hidden" }, cue.end + 0.01);
    });
    tl.to(".section", { opacity: 0, duration: 0.6, ease: "sine.inOut" }, DATA.duration - 0.75);
    window.__timelines.main = tl;
  </script>
</body>
</html>`;
}

function outputName(sourceDir, config) {
  return sourceDir.replace(config.sourcePrefix, config.slugPrefix) + ".mp4";
}

function episodeNo(sourceDir) {
  return Number(sourceDir.match(/ep(\d+)/)?.[1] ?? 0);
}

function prepareSpringAudio(scriptFile, assetsDir, config) {
  const mp3 = path.join(assetsDir, "narration.mp3");
  const rawSrt = path.join(assetsDir, "narration.raw.srt");
  const wav = path.join(assetsDir, "narration.wav");
  const finalSrt = path.join(assetsDir, "narration.srt");
  if (!fs.existsSync(mp3) || !fs.existsSync(rawSrt)) {
    run("edge-tts", ["--file", scriptFile, "--voice", config.voice, "--rate", config.rate, "--write-media", mp3, "--write-subtitles", rawSrt], { stdio: "pipe" });
  }
  if (!fs.existsSync(wav)) {
    run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav]);
  }
  if (!fs.existsSync(finalSrt)) {
    fs.copyFileSync(rawSrt, finalSrt);
  }
}

function buildEpisode(sourceDir, config) {
  const src = path.join(config.sourceRoot, sourceDir);
  const epNo = episodeNo(sourceDir);
  const meta = JSON.parse(fs.readFileSync(path.join(src, "episode.json"), "utf8"));
  const dir = sourceDir.replace(config.sourcePrefix, config.slugPrefix);
  const dest = path.join(config.outRoot, "work", dir);
  const assets = path.join(dest, "assets");
  ensureDir(assets);
  copy(path.join(src, "script.txt"), path.join(dest, "script.txt"));
  copy(path.join(src, "episode.json"), path.join(dest, "episode.source.json"));
  if (config.voice) {
    prepareSpringAudio(path.join(dest, "script.txt"), assets, config);
  } else {
    copy(path.join(src, "assets/narration.wav"), path.join(assets, "narration.wav"));
    copy(path.join(src, "assets/narration.mp3"), path.join(assets, "narration.mp3"));
    copy(path.join(src, "assets/narration.srt"), path.join(assets, "narration.srt"));
  }
  const sourceCues = parseSrt(path.join(assets, "narration.srt"));
  const cues = splitCaptionCues(sourceCues);
  const duration = durationOf(path.join(assets, "narration.wav"));
  const sections = buildSections(meta, sourceCues, duration, config);
  const output = path.join(config.outRoot, "outputs", outputName(sourceDir, config));
  fs.writeFileSync(path.join(dest, "index.html"), compositionHtml(meta, cues, sections, duration, epNo, config));
  fs.writeFileSync(path.join(dest, "sync-plan.json"), JSON.stringify({ meta: { label: meta.label, title: meta.title, theme: meta.theme, duration }, sections, captions: cues }, null, 2));
  fs.writeFileSync(path.join(dest, "text稿.md"), `# ${meta.label} ${meta.title}\n\n${meta.script || fs.readFileSync(path.join(dest, "script.txt"), "utf8")}\n`);
  fs.writeFileSync(path.join(dest, "package.json"), JSON.stringify({
    name: dir,
    private: true,
    type: "module",
    scripts: {
      check: "npx --yes hyperframes@0.6.119 lint && npx --yes hyperframes@0.6.119 inspect --samples 18",
      render: `npx --yes hyperframes@0.6.119 render --output ../../outputs/${path.basename(output)} --quality standard`,
    },
  }, null, 2));
  return { epNo, sourceDir, dir, title: meta.title, theme: meta.theme, duration, captionCount: cues.length, output };
}

function writeSeriesDocs(config, manifest) {
  const out = path.join(config.outRoot, "outputs");
  const scriptsDir = path.join(config.outRoot, "text_scripts");
  ensureDir(out);
  ensureDir(scriptsDir);
  const lines = [`# ${config.displayName}同步版清单`, "", "画面要点、动态字幕和语音节奏重新对齐；每集文本稿已单独保存。", "", "表格中的路径是标准渲染目标输出路径；是否已生成 MP4 以本目录实际文件为准。", "", "| 集数 | 主题 | 时长 | 字幕条数 | 目标输出路径 |", "| --- | --- | ---: | ---: | --- |"];
  const combined = [`# ${config.displayName}文本稿合集`];
  for (const item of manifest) {
    const mm = Math.floor(item.duration / 60);
    const ss = String(item.duration % 60).padStart(2, "0");
    lines.push(`| EP${String(item.epNo).padStart(2, "0")} | ${item.title} | ${mm}:${ss} | ${item.captionCount} | \`${item.output}\` |`);
    const script = fs.readFileSync(path.join(config.outRoot, "work", item.dir, "script.txt"), "utf8");
    const scriptDoc = `# EP${String(item.epNo).padStart(2, "0")} ${item.title}\n\n${script.trim()}\n`;
    fs.writeFileSync(path.join(scriptsDir, `EP${String(item.epNo).padStart(2, "0")}-${item.dir}.md`), scriptDoc);
    combined.push("", scriptDoc);
  }
  lines.push("", "## 验证记录", "", "- 生成后需执行 `outputs/check_summary.json` 对应的布局检查。", "- QA 抽帧总览生成后保存到 `outputs/qa_frames_full/contact_sheet.jpg`。");
  fs.writeFileSync(path.join(out, "video_list.md"), lines.join("\n"));
  fs.writeFileSync(path.join(scriptsDir, "全部文本稿.md"), combined.join("\n"));
  fs.writeFileSync(path.join(out, "build_manifest.json"), JSON.stringify(manifest, null, 2));
}

function buildSeries(name) {
  const config = seriesConfigs[name];
  ensureDir(path.join(config.outRoot, "work"));
  ensureDir(path.join(config.outRoot, "outputs"));
  const sourceDirs = fs.readdirSync(config.sourceRoot).filter((dir) => fs.existsSync(path.join(config.sourceRoot, dir, "episode.json"))).sort();
  const manifest = sourceDirs.map((dir) => buildEpisode(dir, config));
  writeSeriesDocs(config, manifest);
  return { name, outRoot: config.outRoot, count: manifest.length, manifest };
}

const names = process.argv.slice(2);
const targets = names.length ? names : Object.keys(seriesConfigs);
const built = targets.map(buildSeries);
console.log(JSON.stringify(built, null, 2));
