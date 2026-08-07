import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import episodes from "./series-data.mjs";

const ROOT = process.cwd();
const CHROME = "/Users/niu/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-152.0.7928.2/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-12%";
const PITCH = "-12Hz";
const GAP = 0.22;
const requested = process.argv.slice(2).map(Number).filter(Boolean);
const selected = requested.length ? episodes.filter((episode) => requested.includes(episode.number)) : episodes;

const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const pad = (value) => String(value).padStart(2, "0");

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { stdio: options.capture ? "pipe" : "inherit", encoding: options.capture ? "utf8" : undefined });
  if (result.status !== 0) throw new Error(`${command} failed (${result.status})${result.stderr ? `\n${result.stderr}` : ""}`);
  return result.stdout;
}

function durationOf(file) {
  return Number(run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], { capture: true }).trim());
}

function parseClock(value) {
  const [hh, mm, rest] = value.replace(",", ".").split(":");
  return Number(hh) * 3600 + Number(mm) * 60 + Number(rest);
}

function parseSrt(file, offset) {
  const raw = fs.readFileSync(file, "utf8").replaceAll("\r", "").trim();
  if (!raw) return [];
  return raw.split(/\n\n+/).map((block) => {
    const lines = block.split("\n");
    const timing = lines.findIndex((line) => line.includes(" --> "));
    if (timing < 0) return null;
    const [start, end] = lines[timing].split(" --> ").map(parseClock);
    return { start: offset + start, end: offset + end, text: lines.slice(timing + 1).join(" ").replace(/<[^>]+>/g, "").trim() };
  }).filter(Boolean);
}

function splitCaptions(captions, maxChars = 24) {
  const result = [];
  for (const cue of captions) {
    const pieces = cue.text.split(/(?<=[，。；！？：])/).flatMap((piece) => {
      if (piece.length <= maxChars) return [piece];
      const chunks = [];
      for (let i = 0; i < piece.length; i += maxChars) chunks.push(piece.slice(i, i + maxChars));
      return chunks;
    }).map((piece) => piece.trim()).filter(Boolean);
    const weight = pieces.reduce((sum, piece) => sum + piece.length, 0);
    let cursor = cue.start;
    pieces.forEach((piece, index) => {
      const end = index === pieces.length - 1 ? cue.end : cursor + (cue.end - cue.start) * piece.length / weight;
      result.push({ start: Number(cursor.toFixed(3)), end: Number(end.toFixed(3)), text: piece });
      cursor = end;
    });
  }
  return result;
}

function assTime(seconds) {
  const value = Math.max(0, seconds);
  const h = Math.floor(value / 3600);
  const m = Math.floor((value % 3600) / 60);
  const s = (value % 60).toFixed(2).padStart(5, "0");
  return `${h}:${String(m).padStart(2, "0")}:${s}`;
}

function assText(text) {
  return text.replaceAll("\\", "\\\\").replaceAll("{", "\\{").replaceAll("}", "\\}").replaceAll("\n", "\\N");
}

function assFile(captions) {
  const header = `[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\nWrapStyle: 0\nScaledBorderAndShadow: yes\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Default,PingFang SC,34,&H00FFFFFF,&H00FFFFFF,&H00202A2D,&HCC172126,-1,0,0,0,100,100,0,0,3,1,0,2,360,360,92,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n`;
  return header + captions.map((cue) => `Dialogue: 0,${assTime(cue.start)},${assTime(cue.end)},Default,,0,0,0,,${assText(cue.text)}`).join("\n") + "\n";
}

function visualHtml(scene) {
  const items = scene.items.map((item, index) => `<div class="v-item ${index === 0 ? "first" : ""} ${item.length > 20 ? "small" : ""}"><span>${esc(item)}</span></div>`).join("");
  const arrowKinds = new Set(["flow", "cycle", "timeline", "funnel"]);
  return `<div class="visual-kind kind-${esc(scene.kind)} ${arrowKinds.has(scene.kind) ? "with-arrows" : ""}">${items}</div>`;
}

const endingTemplates = [
  (a, b) => `这一部分有两个判断标准：${a}；${b}。`,
  (a, b) => `完成操作后，需要分别核对${a}和${b}，不能只看命令是否返回成功。`,
  (a, b) => `判断结果是否可靠，要同时检查${a}与${b}。`,
  (a, b) => `工程上需要把${a}和${b}放在同一条检查链里。`,
  (a, b) => `后续排查时，应围绕${a}与${b}收集证据。`,
  (a, b) => `选择方案时，需要同时评估${a}和${b}。`,
  (a, b) => `不能只处理表面状态，还要确认${a}与${b}。`,
  (a, b) => `稳定流程应明确${a}，并记录${b}。`,
  (a, b) => `出现偏差时，优先检查${a}，再核对${b}。`,
  (a, b) => `最终交付必须让${a}和${b}都能被复核。`,
];

function narrationFor(scene, index) {
  return `${scene.text}${endingTemplates[index % endingTemplates.length](scene.points[0], scene.points[1])}`;
}

function slideHtml(episode, scene, index) {
  const chapter = Math.min(episode.chapters.length - 1, Math.floor(index * episode.chapters.length / episode.scenes.length));
  const nav = episode.chapters.map((item, navIndex) => `<li class="${navIndex === chapter ? "active" : ""}"><span>0${navIndex + 1}</span>${esc(item)}</li>`).join("");
  const titleClass = scene.title.length > 25 ? "long-title" : "";
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=1920,height=1080"><style>
  @font-face{font-family:PF;src:local("PingFang SC")}@font-face{font-family:Mono;src:local("SF Mono")}*{box-sizing:border-box}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;font-family:PF,sans-serif;color:#172126;background:#f2f0ea}.page{display:grid;grid-template-columns:330px 1fr;width:1920px;height:1080px}.rail{position:relative;padding:58px 38px;background:#172126;color:#f7f4ed}.brand{display:flex;gap:16px;align-items:center;margin-bottom:68px}.brand i{width:19px;height:19px;background:#e35d3f;transform:rotate(45deg);border-radius:2px}.brand b{font-size:23px}.brand small{display:block;margin-top:7px;color:#98b8b6;font-size:15px}.rail ol{list-style:none;margin:0;padding:0;display:grid;gap:18px}.rail li{display:flex;align-items:center;gap:18px;min-height:64px;padding:0 16px;border-left:4px solid transparent;color:#aab5b6;font-size:23px}.rail li span{font:17px Mono,monospace;color:#79999a}.rail li.active{background:#263b3e;border-left-color:#e7b64d;color:#fff}.rail li.active span{color:#e7b64d}.count{position:absolute;left:50px;bottom:70px;font:700 54px Mono,monospace;color:#e7b64d}.count span{font-size:19px;color:#aab5b6}.stage{position:relative;padding:52px 78px 210px;background-color:#f2f0ea;background-image:linear-gradient(#ddd9d1 1px,transparent 1px),linear-gradient(90deg,#ddd9d1 1px,transparent 1px);background-size:54px 54px}.kicker{font-size:22px;font-weight:700;color:#287e79}.stage h1{height:120px;margin:14px 0 0;font-size:48px;line-height:1.18;letter-spacing:0}.stage h1.long-title{font-size:42px}.visual{height:500px;padding:42px 46px;border:2px solid #91a39f;border-radius:7px;background:rgba(249,248,243,.97);overflow:hidden}.visual-kind{display:grid;width:100%;height:100%;gap:24px;align-items:stretch}.v-item{position:relative;display:grid;place-items:center;min-width:0;padding:20px;border:2px solid #688580;border-radius:6px;background:#eef3ef;text-align:center;font-size:27px;font-weight:700;line-height:1.3}.v-item.first{border-color:#e35d3f;background:#fff0e9}.v-item.small{font-size:22px}.kind-flow,.kind-timeline,.kind-cycle,.kind-funnel{grid-auto-flow:column;grid-auto-columns:1fr;align-items:center}.with-arrows .v-item:not(:last-child):after{content:"→";position:absolute;right:-36px;z-index:3;color:#e35d3f;font-size:30px}.kind-stack,.kind-layers,.kind-tree{grid-template-columns:1fr;align-content:center;padding:0 180px}.kind-stack .v-item,.kind-layers .v-item,.kind-tree .v-item{min-height:64px}.kind-compare{grid-template-columns:repeat(2,1fr)}.kind-matrix,.kind-checklist,.kind-dashboard,.kind-shield,.kind-warning{grid-template-columns:repeat(2,1fr)}.kind-graph,.kind-distributed{grid-template-columns:repeat(3,1fr);align-items:center}.kind-command{grid-template-columns:1fr;padding:18px 100px;background:#18272b}.kind-command .v-item{justify-items:start;min-height:58px;background:#22383b;border-color:#52716d;color:#fff;font:700 23px Mono,monospace}.points{position:absolute;left:78px;right:78px;bottom:174px;display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:0;padding:0;list-style:none}.points li{min-height:66px;padding:17px 22px 17px 48px;background:#1d3033;border-left:5px solid #e7b64d;color:#fff;font-size:22px;line-height:1.4}.points li:before{content:"";position:absolute;margin:11px 0 0 -25px;width:9px;height:9px;border-radius:50%;background:#e7b64d}.caption-safe{position:absolute;left:330px;right:0;bottom:0;height:142px;background:#172126;border-top:3px solid #385653}.progress{position:absolute;left:330px;right:0;top:0;height:8px;background:#c7ccc8}.progress i{display:block;height:100%;width:${((index + 1) / episode.scenes.length * 100).toFixed(2)}%;background:linear-gradient(90deg,#e35d3f,#e7b64d,#287e79)}
  </style></head><body><div class="page"><aside class="rail"><div class="brand"><i></i><div><b>GIT / 从原理到协作</b><small>第 ${pad(episode.number)} 集 · ${esc(episode.title)}</small></div></div><ol>${nav}</ol><div class="count">${pad(index + 1)}<span>/ ${episode.scenes.length}</span></div></aside><main class="stage"><div class="kicker">${esc(scene.kicker)}</div><h1 class="${titleClass}">${esc(scene.title)}</h1><div class="visual">${visualHtml(scene)}</div><ul class="points"><li>${esc(scene.points[0])}</li><li>${esc(scene.points[1])}</li></ul></main><div class="progress"><i></i></div><div class="caption-safe"></div></div></body></html>`;
}

function scriptMarkdown(episode) {
  return `# 第 ${pad(episode.number)} 集：${episode.title}\n\n` + episode.scenes.map((scene, index) => `## ${pad(index)}｜${scene.title}\n\n${narrationFor(scene, index)}\n`).join("\n");
}

function buildEpisode(episode) {
  const id = `ep${pad(episode.number)}`;
  const dir = path.join(ROOT, "series", id);
  const audio = path.join(dir, "assets", "audio");
  const slides = path.join(dir, "slides");
  const frames = path.join(dir, "frames");
  const output = path.join(dir, "output");
  const qa = path.join(dir, "qa");
  [audio, slides, frames, output, qa].forEach((item) => fs.mkdirSync(item, { recursive: true }));
  fs.writeFileSync(path.join(dir, "script.md"), scriptMarkdown(episode));
  fs.writeFileSync(path.join(dir, "episode.json"), JSON.stringify(episode, null, 2) + "\n");
  const settingsFile = path.join(audio, "voice-settings.json");
  const nextSettings = JSON.stringify({ voice: VOICE, rate: RATE, pitch: PITCH }, null, 2) + "\n";
  const voiceChanged = !fs.existsSync(settingsFile) || fs.readFileSync(settingsFile, "utf8") !== nextSettings;
  fs.writeFileSync(settingsFile, nextSettings);

  const silence = path.join(audio, "silence.wav");
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", String(GAP), silence]);
  let cursor = 0;
  const concatAudio = [];
  const concatSlides = [];
  const captions = [];
  const timeline = [];

  episode.scenes.forEach((scene, index) => {
    const sid = pad(index);
    const textFile = path.join(audio, `scene-${sid}.txt`);
    const mp3 = path.join(audio, `scene-${sid}.mp3`);
    const wav = path.join(audio, `scene-${sid}.wav`);
    const srt = path.join(audio, `scene-${sid}.srt`);
    const html = path.join(slides, `scene-${sid}.html`);
    const png = path.join(frames, `scene-${sid}.png`);
    const nextText = narrationFor(scene, index) + "\n";
    const textChanged = !fs.existsSync(textFile) || fs.readFileSync(textFile, "utf8") !== nextText;
    fs.writeFileSync(textFile, nextText);
    if (voiceChanged || textChanged || !fs.existsSync(mp3) || !fs.existsSync(srt)) run("edge-tts", ["--file", textFile, "--voice", VOICE, `--rate=${RATE}`, `--pitch=${PITCH}`, "--write-media", mp3, "--write-subtitles", srt]);
    if (voiceChanged || textChanged || !fs.existsSync(wav)) run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav]);
    fs.writeFileSync(html, slideHtml(episode, scene, index));
    run(CHROME, ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars", "--run-all-compositor-stages-before-draw", "--window-size=1920,1080", "--force-device-scale-factor=1", `--screenshot=${png}`, `file://${html}`]);
    const duration = durationOf(wav);
    const sceneDuration = duration + (index < episode.scenes.length - 1 ? GAP : 0);
    timeline.push({ index, title: scene.title, start: cursor, end: cursor + duration, duration });
    captions.push(...splitCaptions(parseSrt(srt, cursor)));
    concatAudio.push(`file '${wav.replaceAll("'", "'\\''")}'`);
    if (index < episode.scenes.length - 1) concatAudio.push(`file '${silence.replaceAll("'", "'\\''")}'`);
    concatSlides.push(`file '${png.replaceAll("'", "'\\''")}'`, `duration ${sceneDuration.toFixed(3)}`);
    cursor += sceneDuration;
  });

  const lastPng = path.join(frames, `scene-${pad(episode.scenes.length - 1)}.png`);
  concatSlides.push(`file '${lastPng.replaceAll("'", "'\\''")}'`);
  const audioList = path.join(audio, "concat.txt");
  const slideList = path.join(frames, "concat.txt");
  const narration = path.join(audio, "narration.wav");
  const ass = path.join(dir, "captions.ass");
  fs.writeFileSync(audioList, concatAudio.join("\n") + "\n");
  fs.writeFileSync(slideList, concatSlides.join("\n") + "\n");
  fs.writeFileSync(ass, assFile(captions));
  fs.writeFileSync(path.join(dir, "timeline.json"), JSON.stringify({ duration: cursor, scenes: timeline, captions }, null, 2) + "\n");
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", audioList, "-c", "copy", narration]);
  const video = path.join(output, `第${pad(episode.number)}集-${episode.title.replaceAll("/", "-")}.mp4`);
  run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", slideList, "-i", narration, "-vf", `fps=30,ass='${ass.replaceAll("'", "'\\''")}',format=yuv420p`, "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-t", cursor.toFixed(3), "-movflags", "+faststart", video]);
  const actual = durationOf(video);
  fs.writeFileSync(path.join(qa, "result.json"), JSON.stringify({ episode: episode.number, title: episode.title, scenes: episode.scenes.length, captions: captions.length, plannedDuration: cursor, actualDuration: actual, video }, null, 2) + "\n");
  console.log(`EP${pad(episode.number)} complete: ${actual.toFixed(1)}s, ${captions.length} captions`);
}

for (const episode of selected) buildEpisode(episode);
