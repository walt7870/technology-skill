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
  { id: "overview", nav: "本期内容", title: "一个网页由哪三类责任组成", kicker: "HTML / CSS / JavaScript", text: `这一期把一个网页拆成三类技术责任：HTML 组织内容结构和语义，CSS 计算样式并完成布局，JavaScript 处理事件、数据和运行逻辑。三者进入浏览器以后，会通过 DOM、样式模型和 Web API 连在一起，最后变成可见、可操作的页面。
我们会看同一个页面的三个结果：关闭 CSS 后，文档结构还在，但视觉排版回到浏览器默认样式；关闭 JavaScript 后，内容和原生控件还在，但脚本增强的交互停止；把原生 button 换成普通 div 后，外观可以模仿，键盘焦点、默认激活和语义信息会明显变化。上一期追完了 URL 到像素的流程，这一期把解析流程里的三门平台语言拆开看清楚。` },
  { id: "html", nav: "HTML 语义", title: "HTML 把内容组织成有语义的文档", kicker: "文档结构进入 DOM", text: `HTML 写下的是文档结构。标题、段落、列表、链接、表单和按钮这些元素，会被浏览器解析成 DOM 节点，并带着各自的默认语义和原生行为。
例如 button type button 加入购物车，浏览器看到的不是一段带样式的文字，而是一个可以聚焦、可以用键盘触发、可以被辅助技术识别为按钮的控件。h1 表示页面主标题，nav 表示导航区域，form 表示一组可提交的数据输入。它们让页面不只“看起来有结构”，也让浏览器、搜索引擎和辅助技术能读懂结构。
所以 HTML 的关键结果，是一棵有含义的文档树。后面的样式和脚本都围绕这棵树工作。` },
  { id: "css", nav: "CSS 样式", title: "CSS 把规则计算成最终样式和布局", kicker: "selector / cascade / computed", text: `CSS 写下的是呈现规则。选择器先找到目标元素，层叠、继承和优先级决定哪条声明生效，浏览器再得到每个节点的最终样式。
同一个按钮，可以用 CSS 调整颜色、圆角、间距、字号和布局位置。页面也可以用 Flexbox 或 Grid 把内容排成一行、两列或者响应式网格。Computed 面板里看到的 color、display、font-size、margin，就是这些规则计算后的结果。
关闭 CSS 时，HTML 仍然会解析成 DOM，链接仍然可以点击，按钮仍然是按钮；只是颜色、间距、布局和品牌视觉都消失，页面回到浏览器的默认呈现。这个现象说明，CSS 的主要结果是表现和布局，它改变页面怎么显示，也影响元素是否参与布局。` },
  { id: "javascript", nav: "JavaScript 运行", title: "JavaScript 让页面在运行时响应变化", kicker: "events / DOM API / Web API", text: `JavaScript 写下的是运行逻辑。它可以监听用户事件，读取或修改 DOM，调用 fetch 发起网络请求，使用 Storage 保存数据，也可以通过计时器、Promise 和其他 Web API 安排异步任务。
比如用户点击“加入购物车”，脚本可以在 click 事件里把数量从 0 改成 1，向服务器发送请求，再把按钮文字改成“已加入”。这个变化发生在页面已经加载以后，属于运行时行为。
关闭 JavaScript 时，HTML 内容仍然显示，链接和表单这些原生能力仍然能工作；依赖脚本增强的计数、弹窗、动态校验、局部刷新和埋点会停止。这个现象说明，JavaScript 的主要结果是行为、数据流和运行时状态。` },
  { id: "browser", nav: "浏览器模型", title: "DOM、样式模型和 Web API 把三者接在一起", kicker: "DOM / CSSOM / Web API", text: `浏览器会把 HTML 解析成 DOM，把 CSS 解析成样式规则，并根据选择器、层叠和继承计算最终样式。JavaScript 运行时可以通过 DOM API 读取节点、创建节点、改属性和绑定事件，也可以通过 Web API 使用网络、存储、历史记录、剪贴板等浏览器能力。
DOM 和 CSSOM 这类模型，是浏览器暴露出来的数据结构和接口。开发时常说“操作 DOM”，意思是脚本在操作浏览器里的文档模型；看 Computed Style，看到的是浏览器计算后的样式结果。
框架最终也会落到这些平台能力上。组件会生成或更新 DOM，样式方案会产出 CSS 规则，事件处理和数据请求仍然通过 JavaScript 与 Web API 完成。理解这条连接关系，后面看 React、Vue、构建工具和渲染架构时，才知道它们包住了哪一层能力。` },
  { id: "experiments", nav: "三个实验", title: "三个实验能快速定位责任边界", kicker: "Disable CSS / Disable JavaScript / button vs div", text: `遇到页面问题，可以先做三个很小的实验。
第一个实验是禁用 CSS。页面如果内容还在、控件还能操作，但排版和视觉崩掉，说明结构来自 HTML，呈现主要来自 CSS。
第二个实验是禁用 JavaScript。页面如果首屏内容还在，普通链接还能跳转，但点击后的计数、弹窗或局部刷新停止，说明这些交互依赖脚本运行。
第三个实验是把 button 换成带 click 事件的 div。视觉上可以继续用 CSS 做得很像，但默认键盘焦点、Enter 或 Space 激活、按钮角色和表单关系都会变化。这个实验最适合说明：语义不是装饰，它会影响浏览器行为和可访问性。` },
  { id: "summary", nav: "整体总结", title: "结构、表现和行为要分清", kicker: "下一期：DevTools 证据链", text: `现在把三门语言收回来：HTML 负责内容结构和语义，产物是浏览器可以理解的文档树；CSS 负责样式计算和布局，产物是每个节点最终怎么显示、怎么占据空间；JavaScript 负责事件、数据和运行逻辑，产物是加载后的动态行为和状态变化。
DOM、样式模型和 Web API 是它们与浏览器连接的位置。这个判断适用于原生页面，也适用于后面的框架页面，因为框架最终仍然要让浏览器理解结构、计算样式、执行脚本。下一期进入 DevTools：我们会把 Elements、Computed、Console、Network 和 Performance 放到同一条证据链里，看看一个页面问题应该从哪个面板开始查。` }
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
  title: "Web 平台的三门语言：HTML、CSS 与 JavaScript",
  duration: Number(duration.toFixed(3)),
  voice: {
    provider: "Edge TTS",
    voice: VOICE,
    rate: RATE,
    pitch: PITCH,
    pronunciation: "保留 HTML、CSS、JavaScript、DOM、CSSOM、Web API、DOM API、button、div、click、fetch、Storage、Promise、Flexbox、Grid、Computed Style 等术语原始拼写，生成后人工复核。"
  },
  scenes: builtScenes,
  captions
};

const report = buildConsistencyReport(scenes, rawSrtByScene, captions);
writeFileSync(path.join(DATA, "timeline.json"), `${JSON.stringify(timeline, null, 2)}\n`);
writeFileSync(path.join(DATA, "episode-data.js"), `window.FRONTEND_EP03 = ${JSON.stringify(timeline, null, 2)};\n`);
writeFileSync(path.join(DATA, "narration-caption-consistency.json"), `${JSON.stringify(report, null, 2)}\n`);

if (!report.ok) {
  throw new Error("Narration and caption consistency check failed. See assets/data/narration-caption-consistency.json");
}

console.log(JSON.stringify({ duration: timeline.duration, scenes: builtScenes.length, captions: captions.length, consistency: report.ok }, null, 2));
