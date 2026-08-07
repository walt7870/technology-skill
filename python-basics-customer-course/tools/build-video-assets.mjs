import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const episodeArg = process.argv[2];
const EPISODES =
  episodeArg === "all"
    ? Array.from({ length: 24 }, (_, index) => `ep${String(index + 1).padStart(2, "0")}`)
    : [episodeArg || "ep01"];

const GAP = 0.25;
const VOICE = "zh-CN-XiaoxiaoNeural";
const RATE = "-8%";
const PITCH = "-6Hz";

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd || ROOT,
    env: { ...process.env, ...(options.env || {}) },
    stdio: options.capture ? "pipe" : "inherit",
    encoding: options.capture ? "utf8" : undefined,
  });
  if (result.status !== 0) {
    throw new Error(`${command} failed (${result.status})${result.stderr ? `\n${result.stderr}` : ""}`);
  }
  return result.stdout || "";
}

function durationOf(file) {
  return Number(
    run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], {
      capture: true,
    }).trim()
  );
}

function parseClock(value) {
  const [hh, mm, rest] = value.replace(",", ".").split(":");
  return Number(hh) * 3600 + Number(mm) * 60 + Number(rest);
}

function parseSrt(file, offset, sceneIndex) {
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, "utf8").replaceAll("\r", "").trim();
  if (!raw) return [];
  return raw
    .split(/\n\n+/)
    .map((block, cueIndex) => {
      const lines = block.split("\n");
      const timing = lines.findIndex((line) => line.includes(" --> "));
      if (timing < 0) return null;
      const [start, end] = lines[timing].split(" --> ").map(parseClock);
      const text = lines
        .slice(timing + 1)
        .join(" ")
        .replace(/<[^>]+>/g, "")
        .replace(/\s+/g, " ")
        .trim();
      if (!text) return null;
      return {
        id: `s${String(sceneIndex + 1).padStart(2, "0")}_c${String(cueIndex + 1).padStart(2, "0")}`,
        sceneIndex,
        start: Number((offset + start).toFixed(3)),
        end: Number((offset + end).toFixed(3)),
        text,
      };
    })
    .filter(Boolean)
    .flatMap((cue) => splitCaptionCue(cue, 34));
}

function splitCaptionCue(cue, maxChars) {
  if (cue.text.length <= maxChars) return [cue];
  const pieces = [];
  let current = "";
  const tokens = cue.text.match(/[A-Za-z0-9_+./()[\]-]+|./gu) || [];
  for (const token of tokens) {
    const next = current + token;
    if (current && next.length > maxChars) {
      pieces.push(current.trim());
      current = token.trimStart();
    } else {
      current = next;
    }
  }
  if (current.trim()) pieces.push(current.trim());
  const total = pieces.reduce((sum, piece) => sum + piece.length, 0) || 1;
  let cursor = cue.start;
  return pieces.map((piece, index) => {
    const end =
      index === pieces.length - 1
        ? cue.end
        : cursor + ((cue.end - cue.start) * piece.length) / total;
    const item = {
      ...cue,
      id: `${cue.id}_${index + 1}`,
      start: Number(cursor.toFixed(3)),
      end: Number(end.toFixed(3)),
      text: piece,
    };
    cursor = end;
    return item;
  });
}

function escapeConcatPath(file) {
  return file.replaceAll("'", "'\\''");
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function write(file, content) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, content, "utf8");
}

function copyExampleSnippets(epId) {
  const exampleDir = path.join(ROOT, "examples", epId);
  if (!fs.existsSync(exampleDir)) return [];
  return fs
    .readdirSync(exampleDir)
    .filter((name) => /\.(py|csv|json|txt|md)$/.test(name))
    .slice(0, 4)
    .map((name) => {
      const full = path.join(exampleDir, name);
      const text = fs.readFileSync(full, "utf8").split("\n").slice(0, 7).join("\n");
      return { name, text };
    });
}

function htmlEscape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildHtml(episode, timeline, snippets) {
  const compId = `python-basics-${episode.id}`;
  const duration = timeline.duration;
  return `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=1920,height=1080">
    <title>${episode.no} ${htmlEscape(episode.title)}</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <script src="./assets/data/episode-data.js"></script>
    <style>
      * { box-sizing: border-box; }
      @font-face { font-family: "PingFang SC"; src: local("PingFang SC"); }
      @font-face { font-family: "Noto Sans CJK SC"; src: local("Noto Sans CJK SC"); }
      @font-face { font-family: "Microsoft YaHei"; src: local("Microsoft YaHei"); }
      @font-face { font-family: "SF Mono"; src: local("SF Mono"); }
      html, body {
        margin: 0;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background: #f4f0e8;
        color: #1f2a2d;
        font-family: "PingFang SC", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif;
      }
      #root {
        position: relative;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background:
          linear-gradient(90deg, rgba(19, 83, 88, 0.08) 1px, transparent 1px),
          linear-gradient(rgba(19, 83, 88, 0.07) 1px, transparent 1px),
          #f4f0e8;
        background-size: 54px 54px;
      }
      .scene {
        position: absolute;
        inset: 0;
        display: grid;
        grid-template-columns: 380px 1fr;
        opacity: 0;
      }
      .rail {
        height: 1080px;
        padding: 52px 34px;
        background: #183033;
        color: #eff7f5;
        border-right: 6px solid #e0a84f;
      }
      .brand-mark {
        width: 28px;
        height: 28px;
        margin-bottom: 22px;
        border-radius: 5px;
        background: #e05a47;
        transform: rotate(45deg);
      }
      .rail h2 {
        margin: 0;
        font-size: 28px;
        line-height: 1.25;
        letter-spacing: 0;
      }
      .rail .sub {
        margin-top: 12px;
        color: #bad2cf;
        font-size: 18px;
        line-height: 1.35;
      }
      .steps {
        margin: 48px 0 0;
        padding: 0;
        list-style: none;
        display: grid;
        gap: 10px;
      }
      .steps li {
        display: grid;
        grid-template-columns: 54px 1fr;
        align-items: center;
        min-height: 42px;
        padding: 8px 10px;
        border-left: 4px solid transparent;
        color: #d6e4e3;
        font-size: 16px;
        line-height: 1.25;
      }
      .steps li.active {
        background: #254548;
        border-left-color: #e0a84f;
        color: #fff;
      }
      .steps b {
        color: #ffd68b;
        font-family: "SF Mono", ui-monospace, monospace;
        font-size: 13px;
      }
      .stage {
        min-width: 0;
        height: 1080px;
        padding: 58px 82px 172px;
        overflow: hidden;
      }
      .kicker {
        color: #14716b;
        font-size: 24px;
        font-weight: 800;
      }
      h1 {
        margin: 14px 0 18px;
        max-width: 1200px;
        height: 128px;
        color: #1c292c;
        font-size: 58px;
        line-height: 1.14;
        letter-spacing: 0;
      }
      .summary {
        min-height: 86px;
        margin: 0 0 26px;
        padding: 18px 24px;
        border-left: 7px solid #e05a47;
        background: rgba(255,255,255,0.74);
        color: #344447;
        font-size: 25px;
        line-height: 1.45;
      }
      .visual {
        height: 420px;
        padding: 32px;
        border: 2px solid #91aaa6;
        border-radius: 8px;
        background: rgba(255, 253, 248, 0.96);
        box-shadow: 0 18px 42px rgba(44, 60, 56, 0.14);
        overflow: hidden;
      }
      .nodes {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 18px;
        height: 100%;
        align-content: center;
      }
      .node {
        min-height: 78px;
        display: grid;
        place-items: center;
        padding: 18px;
        border: 2px solid #668984;
        border-radius: 7px;
        background: #f8fbf8;
        color: #203638;
        text-align: center;
        font-size: 27px;
        font-weight: 800;
        line-height: 1.25;
      }
      .node.hot {
        border-color: #e05a47;
        background: #fff3ed;
      }
      .code {
        height: 100%;
        margin: 0;
        padding: 26px;
        border-radius: 7px;
        background: #1d2f34;
        color: #eaf6f3;
        font-family: "SF Mono", ui-monospace, monospace;
        font-size: 23px;
        line-height: 1.34;
        white-space: pre-wrap;
      }
      .caption {
        position: absolute;
        left: 430px;
        right: 74px;
        bottom: 52px;
        min-height: 74px;
        display: grid;
        place-items: center;
        padding: 16px 34px;
        border-radius: 8px;
        background: rgba(24, 48, 51, 0.92);
        color: #fff;
        font-size: 31px;
        line-height: 1.28;
        text-align: center;
        opacity: 0;
      }
      .progress {
        position: absolute;
        left: 380px;
        right: 0;
        bottom: 0;
        height: 12px;
        background: rgba(24,48,51,.16);
      }
      .progress i {
        display: block;
        width: 100%;
        height: 100%;
        transform-origin: left center;
        transform: scaleX(0);
        background: #e0a84f;
      }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="${compId}" data-start="0" data-duration="${duration}" data-width="1920" data-height="1080">
      <audio id="narration" src="./assets/audio/narration.wav" data-start="0" data-duration="${duration}" data-track-index="3"></audio>
      <div id="mount"></div>
      <div class="progress"><i></i></div>
    </div>
    <script>
      const episode = window.PY_BASICS_EPISODE;
      const timelineData = window.PY_BASICS_TIMELINE;
      const snippets = ${JSON.stringify(snippets)};
      const mount = document.getElementById("mount");
      const esc = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
      const sceneSummary = (scene, index) => {
        const line = (scene.narration || [])[0] || scene.title;
        return line.length > 88 ? line.slice(0, 86) + "。" : line;
      };
      const codeFor = (index) => snippets[index % Math.max(snippets.length, 1)]?.text || (episode.scenes[index].code || episode.scenes[index].nodes || []).join("\\n");
      const outline = (activeIndex) => episode.scenes.map((scene, index) => '<li class="' + (index === activeIndex ? 'active' : '') + '"><b>' + String(index + 1).padStart(2, '0') + '</b><span>' + esc(scene.chapter || scene.title) + '</span></li>').join("");
      const nodes = (scene, index) => {
        const values = (scene.nodes || scene.left || scene.right || ["输入", "规则", "输出", episode.title]).slice(0, 6);
        if (scene.code || scene.visual === "code" || index % 3 === 2) return '<pre class="code">' + esc(codeFor(index)) + '</pre>';
        return '<div class="nodes">' + values.map((value, i) => '<div class="node ' + (i === 0 ? 'hot' : '') + '">' + esc(value) + '</div>').join("") + '</div>';
      };
      mount.innerHTML = episode.scenes.map((scene, index) => '<section class="scene" id="scene-' + index + '"><aside class="rail"><div class="brand-mark"></div><h2>' + esc(episode.no + " " + episode.title) + '</h2><div class="sub">' + esc(episode.subtitle) + '</div><ul class="steps">' + outline(index) + '</ul></aside><main class="stage"><div class="kicker">' + esc(scene.chapter || "Python 基础") + '</div><h1>' + esc(scene.title) + '</h1><p class="summary">' + esc(sceneSummary(scene, index)) + '</p><div class="visual">' + nodes(scene, index) + '</div></main>' + timelineData.captions.filter(c => c.sceneIndex === index).map(c => '<div class="caption" id="caption-' + c.id + '">' + esc(c.text) + '</div>').join("") + '</section>').join("");
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      gsap.set(".scene", { opacity: 0 });
      gsap.set(".stage h1, .summary, .visual, .node, .code", { opacity: 0 });
      gsap.set(".caption", { opacity: 0, y: 10 });
      episode.scenes.forEach((scene, index) => {
        const info = timelineData.scenes[index];
        const selector = "#scene-" + index;
        tl.set(selector, { opacity: 1 }, info.start);
        tl.fromTo(selector + " h1", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .55, ease: "power2.out" }, info.start + .15);
        tl.fromTo(selector + " .summary", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .55, ease: "power2.out" }, info.start + .5);
        tl.fromTo(selector + " .visual", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .65, ease: "power2.out" }, info.start + .85);
        tl.fromTo(selector + " .node, " + selector + " .code", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .45, stagger: .08, ease: "power2.out" }, info.start + 1.15);
        timelineData.captions.filter(c => c.sceneIndex === index).forEach((caption) => {
          tl.set("#caption-" + caption.id, { opacity: 1, y: 0 }, caption.start);
          tl.set("#caption-" + caption.id, { opacity: 0, y: 0 }, caption.end);
        });
        const next = timelineData.scenes[index + 1];
        if (next) tl.set(selector, { opacity: 0 }, next.start);
      });
      tl.to(".progress i", { scaleX: 1, duration: timelineData.duration, ease: "none" }, 0);
      window.__timelines["${compId}"] = tl;
      if (!window.__hyperframes) {
        gsap.set("#scene-0", { opacity: 1 });
        gsap.set("#scene-0 h1, #scene-0 .summary, #scene-0 .visual, #scene-0 .node, #scene-0 .code", { opacity: 1, y: 0 });
      }
    </script>
  </body>
</html>
`;
}

async function buildEpisode(epId) {
  const epDir = path.join(ROOT, "series", epId);
  const dataFile = path.join(epDir, "video-data.mjs");
  if (!fs.existsSync(dataFile)) throw new Error(`Missing ${dataFile}`);
  const { default: episode } = await import(`${pathToFileURL(dataFile).href}?t=${Date.now()}`);
  const audioDir = path.join(epDir, "assets", "audio");
  const dataDir = path.join(epDir, "assets", "data");
  const outputDir = path.join(epDir, "output");
  ensureDir(audioDir);
  ensureDir(dataDir);
  ensureDir(outputDir);

  const silence = path.join(audioDir, "silence.wav");
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(GAP), silence]);

  const voiceSettings = JSON.stringify({ voice: VOICE, rate: RATE, pitch: PITCH }, null, 2) + "\n";
  const settingsFile = path.join(audioDir, "voice-settings.json");
  const voiceChanged = !fs.existsSync(settingsFile) || fs.readFileSync(settingsFile, "utf8") !== voiceSettings;
  write(settingsFile, voiceSettings);

  const concatLines = [];
  const timeline = { duration: 0, scenes: [], captions: [], voice: { name: VOICE, rate: RATE, pitch: PITCH } };

  for (const [sceneIndex, scene] of episode.scenes.entries()) {
    const safeId = scene.id || `scene-${String(sceneIndex + 1).padStart(2, "0")}`;
    const text = `${scene.narration.join("\n")}\n`;
    const textFile = path.join(audioDir, `${safeId}.txt`);
    const mp3 = path.join(audioDir, `${safeId}.mp3`);
    const wav = path.join(audioDir, `${safeId}.wav`);
    const srt = path.join(audioDir, `${safeId}.srt`);
    const textChanged = !fs.existsSync(textFile) || fs.readFileSync(textFile, "utf8") !== text;
    write(textFile, text);

    if (voiceChanged || textChanged || !fs.existsSync(mp3) || !fs.existsSync(srt)) {
      run("edge-tts", [
        "--file",
        textFile,
        "--voice",
        VOICE,
        `--rate=${RATE}`,
        `--pitch=${PITCH}`,
        "--write-media",
        mp3,
        "--write-subtitles",
        srt,
      ]);
    }

    if (voiceChanged || textChanged || !fs.existsSync(wav)) {
      run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav]);
    }

    const start = timeline.duration;
    const audioDuration = durationOf(wav);
    const sceneDuration = audioDuration + (sceneIndex < episode.scenes.length - 1 ? GAP : 0);
    timeline.scenes.push({
      id: safeId,
      sceneIndex,
      start: Number(start.toFixed(3)),
      end: Number((start + sceneDuration).toFixed(3)),
      duration: Number(sceneDuration.toFixed(3)),
      audioDuration: Number(audioDuration.toFixed(3)),
    });
    timeline.captions.push(...parseSrt(srt, start, sceneIndex));
    concatLines.push(`file '${escapeConcatPath(wav)}'`);
    if (sceneIndex < episode.scenes.length - 1) concatLines.push(`file '${escapeConcatPath(silence)}'`);
    timeline.duration += sceneDuration;
  }

  const concatFile = path.join(audioDir, "concat.txt");
  const narration = path.join(audioDir, "narration.wav");
  write(concatFile, concatLines.join("\n") + "\n");
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", concatFile, "-c", "copy", narration]);
  timeline.duration = Number(durationOf(narration).toFixed(3));

  const snippets = copyExampleSnippets(epId);
  write(path.join(dataDir, "episode-data.js"), `window.PY_BASICS_EPISODE = ${JSON.stringify(episode, null, 2)};\nwindow.PY_BASICS_TIMELINE = ${JSON.stringify(timeline, null, 2)};\n`);
  write(path.join(dataDir, "timeline.json"), JSON.stringify(timeline, null, 2) + "\n");
  write(path.join(epDir, "index.html"), buildHtml(episode, timeline, snippets));
  write(path.join(epDir, "hyperframes.json"), JSON.stringify({
    name: `python-basics-${epId}`,
    version: "1.0.0",
    composition: "index.html",
    width: 1920,
    height: 1080,
    fps: 30,
  }, null, 2) + "\n");
  console.log(`Built ${episode.no}: ${timeline.duration.toFixed(1)}s, captions=${timeline.captions.length}`);
}

for (const epId of EPISODES) {
  await buildEpisode(epId);
}
