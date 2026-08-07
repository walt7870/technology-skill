import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();
const AUDIO = path.join(ROOT, "assets", "audio");
const DATA = path.join(ROOT, "assets", "data");
const FIGURES = path.join(ROOT, "assets", "figures");
const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, "project-config.json"), "utf8"));
const VOICE = "zh-CN-YunyangNeural";
const RATE = "+2%";
const PITCH = "+0Hz";
const GAP = 0.52;
const AUDIO_PIPELINE_VERSION = "silence-gap-fade-v2";

for (const dir of [AUDIO, DATA, FIGURES, path.join(ROOT, "output")]) {
  fs.mkdirSync(dir, { recursive: true });
}

function run(command, args, capture = false) {
  const result = spawnSync(command, args, {
    stdio: capture ? "pipe" : "inherit",
    encoding: capture ? "utf8" : undefined,
  });
  if (result.status !== 0) {
    throw new Error(`${command} failed (${result.status})${result.stderr ? `\n${result.stderr}` : ""}`);
  }
  return result.stdout || "";
}

function durationOf(file) {
  return Number(
    run(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file],
      true,
    ).trim(),
  );
}

function parseClock(value) {
  const [hours, minutes, seconds] = value.replace(",", ".").split(":");
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}

function splitText(text, maxLength = 28) {
  const clauses = text
    .split(/(?<=[，。！？；：])/u)
    .map((item) => item.trim())
    .filter(Boolean);
  const parts = [];
  let current = "";
  for (const clause of clauses.length ? clauses : [text]) {
    if ((current + clause).length <= maxLength) {
      current += clause;
      continue;
    }
    if (current) parts.push(current);
    if (clause.length <= maxLength) {
      current = clause;
      continue;
    }
    for (let index = 0; index < clause.length; index += maxLength) {
      const chunk = clause.slice(index, index + maxLength);
      if (chunk.length === maxLength) parts.push(chunk);
      else current = chunk;
    }
  }
  if (current) parts.push(current);
  return parts.length ? parts : [text];
}

function parseSrt(file, offset, sceneEnd) {
  const raw = fs.readFileSync(file, "utf8").replaceAll("\r", "").trim();
  if (!raw) return [];
  const cues = [];
  for (const block of raw.split(/\n\n+/)) {
    const lines = block.split("\n");
    const timingIndex = lines.findIndex((line) => line.includes(" --> "));
    if (timingIndex < 0) continue;
    const [relativeStart, relativeEnd] = lines[timingIndex].split(" --> ").map(parseClock);
    const text = lines.slice(timingIndex + 1).join(" ").replace(/<[^>]+>/g, "").trim();
    if (!text) continue;
    const parts = splitText(text);
    const cueDuration = Math.max(0.18, relativeEnd - relativeStart);
    const totalWeight = parts.reduce((sum, part) => sum + part.length, 0);
    let cursor = relativeStart;
    parts.forEach((part, index) => {
      const ratio = part.length / totalWeight;
      const end = index === parts.length - 1 ? relativeEnd : cursor + cueDuration * ratio;
      cues.push({
        start: Number((offset + cursor).toFixed(3)),
        end: Number(Math.min(sceneEnd, offset + end).toFixed(3)),
        text: part,
      });
      cursor = end;
    });
  }
  return cues;
}

function parseScript() {
  const markdown = fs.readFileSync(path.join(ROOT, "script.md"), "utf8");
  return markdown
    .split(/^##\s+/m)
    .slice(1)
    .map((block, index) => {
      const [heading, ...body] = block.split("\n");
      return {
        index,
        heading: heading.replace(/^\d{2}｜/, "").trim(),
        narration: body.join("\n").trim(),
        ...CONFIG.scenes[index],
      };
    });
}

function copyFigureAssets(scenes) {
  scenes.forEach((scene, index) => {
    if (scene.type !== "figure") return;
    const source = path.resolve(ROOT, "../..", "visuals", "output", scene.asset);
    const targetName = `scene-${String(index + 1).padStart(2, "0")}.png`;
    const target = path.join(FIGURES, targetName);
    if (!fs.existsSync(source)) throw new Error(`missing figure: ${source}`);
    fs.copyFileSync(source, target);
    scene.assetFile = `assets/figures/${targetName}`;
  });
}

function prepareAudio(scenes) {
  const settings = JSON.stringify({ voice: VOICE, rate: RATE, pitch: PITCH }, null, 2) + "\n";
  const settingsFile = path.join(AUDIO, "voice-settings.json");
  const voiceChanged = !fs.existsSync(settingsFile) || fs.readFileSync(settingsFile, "utf8") !== settings;
  fs.writeFileSync(settingsFile, settings);
  const pipelineFile = path.join(AUDIO, "audio-pipeline-version.txt");
  const pipelineChanged = !fs.existsSync(pipelineFile)
    || fs.readFileSync(pipelineFile, "utf8").trim() !== AUDIO_PIPELINE_VERSION;

  const silence = path.join(AUDIO, "silence-gap.wav");
  run("ffmpeg", [
    "-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i",
    "anullsrc=r=48000:cl=stereo", "-t", String(GAP),
    "-ar", "48000", "-ac", "2", silence,
  ]);

  let cursor = 0;
  const timedScenes = [];
  const captions = [];
  const concat = [];

  scenes.forEach((scene, index) => {
    const id = String(index + 1).padStart(2, "0");
    const textFile = path.join(AUDIO, `scene-${id}.txt`);
    const mediaFile = path.join(AUDIO, `scene-${id}.mp3`);
    const wavFile = path.join(AUDIO, `scene-${id}.wav`);
    const srtFile = path.join(AUDIO, `scene-${id}.srt`);
    const nextText = scene.narration + "\n";
    const textChanged = !fs.existsSync(textFile) || fs.readFileSync(textFile, "utf8") !== nextText;
    fs.writeFileSync(textFile, nextText);

    if (voiceChanged || textChanged || !fs.existsSync(mediaFile) || !fs.existsSync(srtFile)) {
      run("edge-tts", [
        "--file", textFile, "--voice", VOICE, `--rate=${RATE}`, `--pitch=${PITCH}`,
        "--write-media", mediaFile, "--write-subtitles", srtFile,
      ]);
    }
    if (voiceChanged || textChanged || pipelineChanged || !fs.existsSync(wavFile)) {
      run("ffmpeg", [
        "-y", "-hide_banner", "-loglevel", "error", "-i", mediaFile,
        "-af", "afade=t=in:st=0:d=0.012,areverse,afade=t=in:st=0:d=0.012,areverse",
        "-ar", "48000", "-ac", "2", wavFile,
      ]);
    }

    const duration = durationOf(wavFile);
    const end = cursor + duration;
    timedScenes.push({
      ...scene,
      start: Number(cursor.toFixed(3)),
      end: Number(end.toFixed(3)),
      duration: Number(duration.toFixed(3)),
    });
    captions.push(...parseSrt(srtFile, cursor, end));
    concat.push(`file '${wavFile.replaceAll("'", "'\\''")}'`);
    if (index < scenes.length - 1) {
      concat.push(`file '${silence.replaceAll("'", "'\\''")}'`);
      cursor = end + GAP;
    } else {
      cursor = end;
    }
  });
  fs.writeFileSync(pipelineFile, `${AUDIO_PIPELINE_VERSION}\n`);

  const concatFile = path.join(AUDIO, "concat.txt");
  const narrationFile = path.join(AUDIO, "narration.wav");
  fs.writeFileSync(concatFile, concat.join("\n") + "\n");
  run("ffmpeg", [
    "-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0",
    "-i", concatFile, "-c", "copy", narrationFile,
  ]);

  return {
    title: CONFIG.title,
    scenes: timedScenes,
    captions,
    duration: Number(durationOf(narrationFile).toFixed(3)),
    audio: "assets/audio/narration.wav",
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderPrompt() {
  const scene = arguments[0];
  const questions = (scene.questions || []).map((item) => `<div>${escapeHtml(item)}</div>`).join("");
  return `<div class="prompt-world">
    <div class="bad-prompt anim"><span>${escapeHtml(scene.promptLabel || "USER PROMPT")}</span><b>${escapeHtml(scene.prompt)}</b><i>${escapeHtml(scene.promptNote || "")}</i></div>
    <div class="false-done anim"><span>${escapeHtml(scene.responseLabel || "AGENT")}</span><strong>${escapeHtml(scene.response || "Done")}</strong>${questions}<em>${escapeHtml(scene.responseNote || "")}</em></div>
    <div class="warning-stamp anim">${escapeHtml(scene.stamp || "文本 ≠ 行动")}</div>
  </div>`;
}

function renderTerminal(scene) {
  const lines = scene.lines
    .map((line, index) => {
      const danger = /ERROR|FAILURE|10 errors/.test(line);
      const success = /SUCCESS|Tests run: 8/.test(line);
      return `<div class="terminal-line anim ${danger ? "danger" : ""} ${success ? "success" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><code>${escapeHtml(line || " ")}</code></div>`;
    })
    .join("");
  return `<div class="terminal-window ${scene.tone === "danger" ? "danger-window" : ""}">
    <div class="window-bar anim"><b>${escapeHtml(scene.label)}</b><span>LOCAL EVIDENCE</span></div>
    <div class="terminal-body">${lines}</div>
  </div>`;
}

function renderCode(scene) {
  const focus = new Set(scene.focus || []);
  const lines = scene.code
    .map((line, index) => `<div class="code-line anim ${focus.has(index + 1) ? "focus" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><code>${escapeHtml(line || " ")}</code></div>`)
    .join("");
  return `<div class="code-window"><div class="window-bar anim"><b>${escapeHtml(scene.label)}</b><span>TECHNICAL TRACE</span></div><div class="code-body">${lines}</div></div>`;
}

function renderMetrics(scene) {
  const metrics = scene.metrics
    .map(([value, label]) => `<div class="metric anim"><b>${escapeHtml(value)}</b><span>${escapeHtml(label)}</span></div>`)
    .join("");
  const lines = scene.lines.map((line) => `<span class="anim">${escapeHtml(line)}</span>`).join("");
  return `<div class="metric-world"><div class="metric-label anim">${escapeHtml(scene.label)}</div><div class="metric-grid">${metrics}</div><div class="metric-proof">${lines}</div></div>`;
}

function renderHttp(scene) {
  const rows = scene.requests
    .map(([request, status, result]) => `<div class="http-row anim"><code>${escapeHtml(request)}</code><b class="status-${status}">${status}</b><span>${escapeHtml(result)}</span></div>`)
    .join("");
  return `<div class="http-world"><div class="window-bar anim"><b>${escapeHtml(scene.label)}</b><span>REAL PROCESS / REAL REQUESTS</span></div>${rows}<div class="http-footer anim">process stopped after verification · no remote deployment</div></div>`;
}

function renderVisual(scene) {
  if (scene.type === "prompt") return renderPrompt(scene);
  if (scene.type === "terminal") return renderTerminal(scene);
  if (scene.type === "code") return renderCode(scene);
  if (scene.type === "metric") return renderMetrics(scene);
  if (scene.type === "http") return renderHttp(scene);
  return `<div class="figure-wrap anim"><img class="figure-image" data-layout-allow-overflow src="${escapeHtml(scene.assetFile)}" alt="${escapeHtml(scene.title)}"></div>`;
}

function renderScene(scene, totalScenes) {
  const chapters = CONFIG.chapters
    .map((chapter, index) => `<li class="anim ${index === scene.chapter ? "active" : ""}"><span>0${index + 1}</span>${escapeHtml(chapter)}</li>`)
    .join("");
  return `<section class="scene" data-layout-allow-overflow id="scene-${scene.index}">
    <div class="grid-field" data-layout-ignore data-layout-allow-overflow></div>
    <div class="watermark" data-layout-ignore data-layout-allow-overflow>${escapeHtml(scene.kicker.toUpperCase())}</div>
    <div class="register register-left anim">${escapeHtml(CONFIG.registerLeft)} ${String(scene.index + 1).padStart(2, "0")}</div>
    <div class="register register-right anim">${escapeHtml(CONFIG.registerRight)}</div>
    <aside class="rail">
      <div class="brand anim"><i></i><div><b>${escapeHtml(CONFIG.brand)}</b><small>${escapeHtml(CONFIG.subbrand)}</small></div></div>
      <ol>${chapters}</ol>
      <div class="scene-count anim">${String(scene.index + 1).padStart(2, "0")}<span>/ ${totalScenes}</span></div>
    </aside>
    <main class="stage">
      <header class="scene-header anim"><div class="kicker">${escapeHtml(scene.kicker)}</div><h2>${escapeHtml(scene.title)}</h2></header>
      <div class="visual-shell ${scene.type}">${renderVisual(scene)}</div>
      <div class="conclusions"><div class="anim">${escapeHtml(scene.points[0])}</div><div class="anim">${escapeHtml(scene.points[1])}</div></div>
    </main>
  </section>`;
}

function buildHtml(timeline) {
  const scenes = timeline.scenes.map((scene) => renderScene(scene, timeline.scenes.length)).join("\n");
  const captions = timeline.captions
    .map((cue, index) => `<div class="caption" id="caption-${index}">${escapeHtml(cue.text)}</div>`)
    .join("\n");

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=1920,height=1080">
  <title>${escapeHtml(CONFIG.title)}</title>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
  <style>
    @font-face{font-family:PF;src:url("assets/fonts/HiraginoSansGB.ttc") format("truetype")}@font-face{font-family:Mono;src:url("assets/fonts/SFNSMono.ttf") format("truetype")}
    *{box-sizing:border-box;letter-spacing:0}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#172126;font-family:PF,sans-serif;color:#172126}
    #ai-coding-video{position:relative;width:1920px;height:1080px;overflow:hidden;background:#F2F0EA}
    .scene{position:absolute;inset:0;display:grid;grid-template-columns:300px 1fr;overflow:hidden;background-color:#F2F0EA;opacity:0}
    #scene-0{opacity:1}.grid-field{position:absolute;inset:-90px;background-image:linear-gradient(rgba(40,126,121,.12) 2px,rgba(242,240,234,0) 2px),linear-gradient(90deg,rgba(40,126,121,.12) 2px,rgba(242,240,234,0) 2px);background-size:58px 58px;opacity:.55}
    .watermark{position:absolute;z-index:0;right:30px;top:112px;width:1540px;color:#287E79;font:900 132px/1 Mono,monospace;text-align:right;opacity:.10;white-space:nowrap}
    .register{position:absolute;z-index:4;top:26px;color:#1D625E;font:800 18px/1 Mono,monospace}.register-left{left:340px}.register-right{right:70px}
    .rail{position:relative;z-index:6;padding:54px 32px;background:#172126;color:#F2F0EA;border-right:2px solid #365056}.brand{display:flex;gap:14px;align-items:center;margin-bottom:66px}.brand i{width:18px;height:18px;background:#B84A3A;transform:rotate(45deg)}
    .brand b{font-size:22px}.brand small{display:block;margin-top:8px;color:#9EC8C4;font:15px/1.2 Mono,monospace}.rail ol{list-style:none;margin:0;padding:0;display:grid;gap:18px}.rail li{display:flex;align-items:center;gap:14px;min-height:64px;padding:0 14px;border-left:4px solid rgba(0,0,0,0);color:#B7C3C4;font-size:22px}.rail li span{color:#7FA2A2;font:17px Mono,monospace}.rail li.active{background:#263B3E;border-left-color:#E7B64D;color:#F2F0EA}.rail li.active span{color:#E7B64D}
    .scene-count{position:absolute;left:42px;bottom:54px;color:#E7B64D;font:900 50px Mono,monospace;font-variant-numeric:tabular-nums}.scene-count span{font-size:18px;color:#AAB8B9}
    .stage{position:relative;z-index:3;padding:62px 70px 150px;overflow:hidden}.scene-header{height:152px}.kicker{color:#287E79;font-size:22px;font-weight:800}.scene-header h2{max-width:1440px;margin:13px 0 0;font-size:50px;line-height:1.18;font-weight:900;text-wrap:balance}
    .visual-shell{position:relative;height:610px;border:2px solid #8EA19D;border-radius:7px;background:#F8F7F2;overflow:hidden;box-shadow:0 16px 0 rgba(23,33,38,.08)}
    .figure-wrap{position:absolute;inset:24px;overflow:hidden;border:2px solid #49645F;background:#FFF;box-shadow:0 18px 34px rgba(23,33,38,.18);transform-origin:center}.figure-image{width:100%;height:100%;object-fit:contain;display:block;background:#F2F0EA}
    .conclusions{position:absolute;left:70px;right:70px;bottom:145px;display:grid;grid-template-columns:1fr 1fr;gap:18px}.conclusions div{min-height:64px;padding:16px 20px 16px 48px;background:#1D3033;border-left:5px solid #E7B64D;color:#F2F0EA;font-size:21px;line-height:1.4}.conclusions div:before{content:"";position:absolute;margin-left:-27px;margin-top:10px;width:9px;height:9px;background:#E7B64D}
    .window-bar{height:58px;display:flex;align-items:center;justify-content:space-between;padding:0 24px;background:#263B3E;color:#FFF;border-bottom:2px solid #49645F}.window-bar b,.window-bar span{font:800 17px Mono,monospace}.window-bar span{color:#9EC8C4}
    .terminal-window,.code-window,.http-world{position:absolute;inset:32px 42px;background:#172126;border:2px solid #49645F;box-shadow:12px 14px 0 rgba(40,126,121,.18)}.danger-window{border-color:#B84A3A;box-shadow:12px 14px 0 rgba(184,74,58,.18)}
    .terminal-body,.code-body{padding:24px 28px}.terminal-line,.code-line{display:grid;grid-template-columns:54px 1fr;min-height:52px;align-items:center;border-bottom:1px solid #355154;color:#D9E5E1}.terminal-line span,.code-line span{color:#ACC5C2;font:16px Mono,monospace}.terminal-line code,.code-line code{font:20px/1.5 Mono,monospace;white-space:pre-wrap}.terminal-line.danger{color:#FF9A8D;background:#3B2626}.terminal-line.success{color:#8FE0C5;background:#1E3833}
    .code-line{min-height:46px;padding:0 14px}.code-line.focus{background:#3C3924;border-left:4px solid #E7B64D}.code-line code{font-size:19px}
    .prompt-world{position:absolute;inset:46px;display:grid;grid-template-columns:1.3fr .9fr;gap:42px;align-items:center}.bad-prompt{position:relative;padding:44px;border:4px solid #B84A3A;background:#FFF0EA;box-shadow:14px 16px 0 #B84A3A}.bad-prompt span,.false-done span{font:800 17px Mono,monospace}.bad-prompt span{color:#B84A3A}.false-done span{color:#E7B64D}.bad-prompt b{display:block;margin:34px 0;font-size:39px;line-height:1.35}.bad-prompt i{font-size:22px;color:#6D4A43}.false-done{padding:38px;background:#172126;color:#FFF;border:3px solid #4D72A8}.false-done strong{display:block;margin:22px 0;color:#8FE0C5;font:900 62px Mono,monospace}.false-done div{padding:12px 0;border-bottom:1px solid #476267;font:19px Mono,monospace}.false-done em{display:block;margin-top:26px;color:#FF9A8D;font-size:22px}.warning-stamp{position:absolute;right:50%;bottom:26px;padding:16px 28px;border:5px double #B84A3A;background:#F2F0EA;color:#B84A3A;font-size:28px;font-weight:900;transform:rotate(-3deg)}
    .metric-world{position:absolute;inset:42px}.metric-label{font:800 18px Mono,monospace;color:#1D625E}.metric-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:30px}.metric{min-height:280px;display:grid;place-items:center;align-content:center;border:3px solid #287E79;background:#E8F0ED}.metric:nth-child(2),.metric:nth-child(3),.metric:nth-child(4){border-color:#4D72A8;background:#EAF0F8}.metric b{font:900 92px Mono,monospace;color:#172126}.metric span{margin-top:26px;font:800 18px Mono,monospace;color:#45625D}.metric-proof{display:flex;justify-content:space-between;margin-top:28px;padding:20px 26px;background:#172126;color:#FFF}.metric-proof span{color:#C8D8D5;font:800 18px Mono,monospace}.metric-proof span:first-child{color:#8FE0C5}
    .http-world{background:#F8F7F2}.http-row{display:grid;grid-template-columns:1.45fr 150px 1fr;align-items:center;margin:18px 28px 0;border:2px solid #78908C;background:#FFF}.http-row code,.http-row b,.http-row span{padding:19px 22px}.http-row code{font:19px Mono,monospace}.http-row b{color:#FFF;text-align:center;font:900 25px Mono,monospace;background:#287E79}.http-row .status-404{background:#B84A3A}.http-row span{font-size:21px;font-weight:800}.http-footer{margin:20px 28px 0;padding:17px;background:#263B3E;color:#D9E5E1;text-align:center;font:17px Mono,monospace}
    .caption-band{position:absolute;z-index:30;left:300px;right:0;bottom:0;height:124px;background:#172126;border-top:3px solid #385653}.caption-stage{position:absolute;z-index:31;left:360px;right:60px;bottom:15px;height:94px;display:grid;place-items:center}.caption{position:absolute;width:100%;max-width:1420px;padding:14px 28px;border:2px solid #52706E;border-radius:6px;background:#223338;color:#F7F4ED;text-align:center;font-size:34px;line-height:1.35;font-weight:650;opacity:0;visibility:hidden;white-space:normal;overflow:visible}
    .progress{position:absolute;z-index:40;left:300px;right:0;top:0;height:8px;background:#C7CCC8}.progress i{display:block;width:100%;height:100%;background:#287E79;transform-origin:left;transform:scaleX(0)}
  </style>
</head>
<body>
  <div id="ai-coding-video" data-composition-id="${CONFIG.compositionId}" data-width="1920" data-height="1080" data-start="0" data-duration="${timeline.duration.toFixed(3)}">
    ${scenes}
    <div class="progress"><i></i></div>
    <div class="caption-band"></div>
    <div class="caption-stage">${captions}</div>
    <audio class="clip" id="narration" data-start="0" data-duration="${timeline.duration.toFixed(3)}" data-track-index="4" src="assets/audio/narration.wav"></audio>
  </div>
  <script>
    const data=${JSON.stringify(timeline)};
    const tl=gsap.timeline({paused:true});
    const entrancePatterns=[
      {x:-32,y:0,scale:1,opacity:0,ease:"power3.out",duration:.62},
      {x:28,y:0,scale:1,opacity:0,ease:"expo.out",duration:.48},
      {x:0,y:24,scale:.985,opacity:0,ease:"back.out(1.18)",duration:.68},
      {x:0,y:-18,scale:1,opacity:0,ease:"sine.out",duration:.54},
      {x:0,y:0,scale:.94,opacity:0,ease:"power4.out",duration:.42}
    ];
    const hardIncoming=new Set([]);
    data.scenes.forEach((scene,index)=>{
      const sceneEl=document.querySelector("#scene-"+index);
      const entranceStart=scene.start+.12;
      const anims=[...sceneEl.querySelectorAll(".anim")];
      anims.forEach((el,itemIndex)=>{
        const pattern=entrancePatterns[itemIndex%entrancePatterns.length];
        tl.fromTo(el,{x:pattern.x,y:pattern.y,scale:pattern.scale,opacity:0},{x:0,y:0,scale:1,opacity:1,duration:pattern.duration,ease:pattern.ease,immediateRender:false},entranceStart+Math.min(itemIndex*.028,.44));
      });
      const grid=sceneEl.querySelector(".grid-field");
      const visibleDuration=(data.scenes[index+1]?.start??data.duration)-scene.start;
      tl.fromTo(grid,{x:0,y:0},{x:24,y:14,duration:visibleDuration,ease:"none",immediateRender:false},scene.start);
      const image=sceneEl.querySelector(".figure-image");
      if(image){
        tl.fromTo(image,{scale:1},{scale:1.035,duration:visibleDuration,ease:"none",immediateRender:false},scene.start);
      }
      if(index>=data.scenes.length-1) return;
      const next=data.scenes[index+1];
      const nextEl=document.querySelector("#scene-"+(index+1));
      if(hardIncoming.has(index+1)){
        tl.set(sceneEl,{opacity:0,visibility:"hidden"},next.start);
        tl.set(nextEl,{opacity:1,visibility:"visible",x:0,y:0,filter:"blur(0px)",scale:1},next.start);
      }else if(next.chapter!==scene.chapter){
        const T=next.start-.52;
        tl.to(sceneEl,{filter:"blur(14px)",scale:1.04,opacity:0,duration:.42,ease:"power2.in",overwrite:"auto"},T);
        tl.fromTo(nextEl,{filter:"blur(14px)",scale:.96,opacity:0,visibility:"visible"},{filter:"blur(0px)",scale:1,opacity:1,duration:.42,ease:"power2.out",immediateRender:false,overwrite:"auto"},T+.10);
        tl.set(sceneEl,{opacity:0,visibility:"hidden"},next.start);
      }else{
        const T=next.start-.42;
        tl.to(sceneEl,{x:-1920,duration:.42,ease:"power3.inOut",overwrite:"auto"},T);
        tl.fromTo(nextEl,{x:1920,opacity:1,visibility:"visible"},{x:0,opacity:1,duration:.42,ease:"power3.inOut",immediateRender:false,overwrite:"auto"},T);
        tl.set(sceneEl,{opacity:0,visibility:"hidden"},next.start);
      }
    });
    data.captions.forEach((cue,index)=>{
      const selector="#caption-"+index;
      tl.fromTo(selector,{autoAlpha:0,y:9},{autoAlpha:1,y:0,duration:.13,ease:"power3.out",immediateRender:false},cue.start);
      tl.to(selector,{autoAlpha:0,y:-4,duration:.11,ease:"power2.in"},Math.max(cue.start,cue.end-.11));
      tl.set(selector,{autoAlpha:0,visibility:"hidden"},cue.end);
    });
    tl.to(".progress i",{scaleX:1,duration:data.duration,ease:"none"},0);
    const finalScene=document.querySelector("#scene-"+(data.scenes.length-1));
    tl.to(finalScene,{opacity:0,duration:.85,ease:"power1.in",overwrite:"auto"},Math.max(0,data.duration-.85));
    tl.set(finalScene,{opacity:0,visibility:"hidden"},data.duration);
    window.__timelines=window.__timelines||{};
    window.__timelines["${CONFIG.compositionId}"]=tl;
  </script>
</body>
</html>`;
}

const scenes = parseScript();
if (scenes.length !== CONFIG.scenes.length) {
  throw new Error(`script scenes ${scenes.length} != metadata ${CONFIG.scenes.length}`);
}
copyFigureAssets(scenes);
const timeline = prepareAudio(scenes);
fs.writeFileSync(path.join(DATA, "timeline.json"), JSON.stringify(timeline, null, 2) + "\n");
fs.writeFileSync(path.join(ROOT, "index.html"), buildHtml(timeline));
console.log(`Built ${timeline.scenes.length} scenes, ${timeline.captions.length} captions, ${timeline.duration.toFixed(2)}s`);
