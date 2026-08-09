import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const AUDIO = path.join(ROOT, "assets/audio");
const PARTS = path.join(AUDIO, "parts");
const DATA = path.join(ROOT, "assets/data");
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-8%";
const PITCH = "-10Hz";
const CAPTION_MAX = 28;

const scenes = [
  { id: "overview", nav: "本期内容", title: "DevTools 怎么把页面问题拆成证据", kicker: "Elements / Console / Sources / Network / Performance", text: `这一期看 DevTools 怎么把一个页面问题拆成证据。我们会盯住同一个加载更多页面，依次看 Elements、Console、Sources、Network 和 Performance，判断按钮为什么不见、点击为什么没反应、请求为什么慢、卡顿来自哪里。上一期把 HTML、CSS、JavaScript 的职责分清了，这一期就看浏览器把这些结果放在哪些面板里。` },
  { id: "elements", nav: "Elements / Computed", title: "Elements 和 Computed 看结构与最终样式", kicker: "DOM / style / layout", text: `页面里按钮还在 DOM 里，屏幕上却像没了。Elements 面板先看节点是否存在，再到 Computed 看最终样式。只要 display:none、visibility:hidden、opacity:0，或者布局位置出界，DOM 和视觉结果就会不一样。
把 DOM 和 Computed 放一起看，才能区分“节点没了”和“只是被样式藏住了”。如果按钮还在，事件监听也挂着，但页面看不见它，通常先查样式和布局，而不是先怀疑脚本没运行。` },
  { id: "console", nav: "Console", title: "Console 先暴露运行时错误", kicker: "runtime / expression / error", text: `点击没反应时，先看 Console。一个 Cannot read properties of null (reading 'textContent')，往往说明脚本拿到的是空值；有时也只是节点选择器写错了，页面上的元素和代码里要找的元素不是同一个。
Console 还适合直接试表达式。你可以在里面输入 document.querySelector(".load-more")，看当前页面到底有没有那个节点；也可以直接打印数据，确认接口返回值是不是你想的那个结构。这里看到的是运行时结果，不是源码文件。` },
  { id: "sources", nav: "Sources", title: "Sources 追到代码和变量", kicker: "breakpoint / call stack / scope", text: `要追到代码哪一行，就去 Sources。断点停住后，看 call stack、scope 和当前变量，知道 click 事件到底跑到了哪一步。如果有 source map，压缩后的 bundle 也能映射回源文件。
这个面板回答的是“代码怎么走到这里”。同样的异常，Console 只告诉你报错了，Sources 才能把报错拉回到具体函数、具体分支和具体输入值。排查复杂交互时，这一步最容易把“感觉”变成“位置”。` },
  { id: "network", nav: "Network", title: "Network 看请求、响应和缓存", kicker: "fetch / 200 / 404 / 304", text: `Network 负责请求证据。页面加载慢、接口没回来、资源反复拉取，先看状态码、响应头、缓存命中和时间线。Network 能告诉你请求有没有发出去、服务器回了什么、等在了哪一段。
如果 fetch 返回 404，Console 只会看到一个失败结果；Network 才能看到真正的响应码、响应体、耗时和缓存情况。页面卡住有时不是脚本写错，而是请求慢、资源大，或者重复请求把浏览器拖慢了。` },
  { id: "performance", nav: "Performance", title: "Performance 看主线程和渲染", kicker: "long task / flame chart / layout shift", text: `Performance 负责主线程和渲染证据。一次点击可能不是网络慢，而是脚本跑太久、布局反复计算、绘制堆得太多。Performance 里的 long task、flame chart、layout shift 和 paint 记录，会告诉你时间花在了哪一步。
它和 Network 不是同一类问题。Network 看的是资源和响应，Performance 看的是浏览器怎样消耗时间。如果接口已经回来，但页面还是很卡，先去看主线程上发生了什么。` },
  { id: "summary", nav: "整体总结", title: "按证据层级选面板", kicker: "下一期：HTML 语义", text: `把顺序收回来：先 Elements 和 Computed 看结构和样式，再 Console 看运行时错误，然后 Sources 找代码和变量，接着 Network 看请求，最后 Performance 看卡顿和渲染。DevTools 不是五个散开的盒子，而是一条从现象走到证据的链。
如果页面不对，先确认它是不是被样式藏住；如果交互不对，先看 Console 有没有红错；如果请求有问题，去 Network；如果卡顿明显，去 Performance。下一期回到 HTML，先把语义和原生行为讲透。` }
];

function run(command, args) {
  execFileSync(command, args, { cwd: ROOT, stdio: "pipe" });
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

function buildConsistencyReport(sceneSources, rawSrtByScene, timelineCaptions) {
  const sceneReports = sceneSources.map((scene) => {
    const source = scene.text;
    const rawSrt = (rawSrtByScene.get(scene.id) || []).map((cue) => cue.text).join("");
    const finalCaptions = timelineCaptions.filter((cue) => cue.sceneId === scene.id).map((cue) => cue.text).join("");
    const tokens = asciiTokens(source);
    const captionTexts = timelineCaptions.filter((cue) => cue.sceneId === scene.id).map((cue) => cue.text);
    const splitTokens = [...new Set(captionTexts.flatMap((text) => asciiTokens(text)).filter((token) => !tokens.includes(token)))];
    const missingWholeTokens = [...new Set(tokens.filter((token) => !captionTexts.some((caption) => caption.includes(token))))];
    const sourceRawSrtMatch = normalize(source) === normalize(rawSrt);
    const sourceTimelineMatch = normalize(source) === normalize(finalCaptions);
    const asciiTokensAtomic = splitTokens.length === 0 && missingWholeTokens.length === 0;
    return {
      sceneId: scene.id,
      sourceRawSrtMatch,
      sourceTimelineMatch,
      asciiTokensAtomic,
      sourceHash: digest(source),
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
    method: "Each scene text file is sent to Edge TTS with --write-subtitles. The report compares normalized scene text, raw TTS SRT text, and final timeline captions. It also verifies ASCII technical tokens remain whole in final caption cues.",
    limitation: "This checks text/timeline identity and subtitle token boundaries. Human listening is still required for pronunciation and cadence.",
    scenes: sceneReports
  };
}

mkdirSync(PARTS, { recursive: true });
mkdirSync(DATA, { recursive: true });

const concatLines = [];
const captions = [];
const builtScenes = [];
const rawSrtByScene = new Map();
let offset = 0;

scenes.forEach((scene, index) => {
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
  rawCues.forEach((cue) => {
    splitCue(cue).forEach((part) => {
      captions.push({ sceneId: scene.id, start: Number((offset + part.start).toFixed(3)), end: Number((offset + part.end).toFixed(3)), text: part.text });
    });
  });
  concatLines.push(`file '${wavFile.replaceAll("'", "'\\''")}'`);
  builtScenes.push({ id: scene.id, title: scene.title, kicker: scene.kicker, nav: scene.nav, start: Number(offset.toFixed(3)), end: Number((offset + duration).toFixed(3)) });
  offset += duration;
});

writeFileSync(path.join(AUDIO, "concat.txt"), `${concatLines.join("\n")}\n`, "utf8");
run("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", path.join(AUDIO, "concat.txt"), "-c", "copy", path.join(AUDIO, "narration.wav")]);

const duration = probeDuration(path.join(AUDIO, "narration.wav"));
const timeline = {
  title: "浏览器 DevTools 技术体系：DOM、网络、运行时与性能",
  duration: Number(duration.toFixed(3)),
  voice: {
    provider: "Edge TTS",
    voice: VOICE,
    rate: RATE,
    pitch: PITCH,
    pronunciation: "保留 Elements、Console、Sources、Network、Performance、DOM、Computed、breakpoint、call stack、scope、source map、fetch、flame chart、layout shift、paint 等术语原始拼写，生成后人工复核。"
  },
  scenes: builtScenes,
  captions
};

const report = buildConsistencyReport(scenes, rawSrtByScene, captions);
writeFileSync(path.join(DATA, "timeline.json"), `${JSON.stringify(timeline, null, 2)}\n`);
writeFileSync(path.join(DATA, "episode-data.js"), `window.FRONTEND_EP04 = ${JSON.stringify(timeline, null, 2)};\n`);
writeFileSync(path.join(DATA, "narration-caption-consistency.json"), `${JSON.stringify(report, null, 2)}\n`);

if (!report.ok) {
  throw new Error("Narration and caption consistency check failed. See assets/data/narration-caption-consistency.json");
}

console.log(JSON.stringify({ duration: timeline.duration, scenes: builtScenes.length, captions: captions.length, consistency: report.ok }, null, 2));
