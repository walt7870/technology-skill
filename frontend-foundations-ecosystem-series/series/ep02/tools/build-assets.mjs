import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const AUDIO = path.join(ROOT, "assets/audio");
const PARTS = path.join(AUDIO, "parts");
const DATA = path.join(ROOT, "assets/data");
const VOICE = "zh-CN-YunjianNeural";
const RATE = "-8%";
const PITCH = "-10Hz";

const scenes = [
  { id: "overview", nav: "本期内容", title: "一次页面访问怎样变成画面", kicker: "从 URL 到像素", text: `这一期沿着一次页面访问，把浏览器里的关键步骤串起来：URL 怎样触发导航，文档和其他资源怎样通过网络到达浏览器，HTML 怎样构建 DOM，CSS 怎样形成 CSSOM，JavaScript 会在哪些时点介入，最后浏览器怎样完成样式计算、布局、绘制和合成。
我们还会把两个常用面板放回这条链路：Network 用来确认请求和资源，Performance 用来观察主线程、布局、绘制和交互时间。看完这条流程，遇到“页面为什么慢”或“元素为什么没显示”时，就能先判断问题在哪一段。` },
  { id: "navigation", nav: "URL 导航", title: "URL 先确定一次导航的目标", kicker: "协议、主机与请求", text: `用户在地址栏输入 URL，浏览器先解析协议、主机、端口、路径和查询参数。
协议决定通信方式，主机决定连接到哪台服务，路径和查询参数决定请求的资源与业务输入。浏览器随后查找域名对应的地址，建立连接，并发送 HTTP 请求。HTTPS 还会在传输前完成 TLS 握手，确认加密连接和服务器身份。
服务器返回响应以后，浏览器根据状态码、响应头和响应体决定下一步。重定向会产生新的导航，HTML 文档响应会进入文档解析流程，图片、样式表、脚本和字体则进入各自的资源加载流程。
一次导航从这里开始，但“收到 HTML”只是流水线的第一个可见节点。` },
  { id: "dom", nav: "HTML 与 DOM", title: "HTML 解析器把字节变成 DOM", kicker: "文档结构进入浏览器", text: `浏览器接收 HTML 字节后，会按文档规则逐步解析标签、属性和文本，构建 DOM 树。
DOM 描述当前文档的结构。标题、段落、按钮和列表都会成为树上的节点，节点之间的父子关系来自 HTML 的嵌套关系。
解析是增量进行的，浏览器可以在文档尚未完全下载时继续构建已经读到的部分。遇到脚本时，解析器可能暂停，等待脚本下载或执行；脚本可以读取当前已经构建的 DOM，也可以插入新节点，改变后续解析结果。
样式表和脚本还会触发额外资源请求。Network 面板能看到这些请求的开始时间、依赖关系和响应大小，Elements 面板则能确认最终的 DOM 结构。` },
  { id: "style", nav: "CSS 与样式", title: "CSS 解析和样式计算决定每个节点怎么显示", kicker: "CSSOM 与最终样式", text: `CSS 文件和 style 元素会被解析成浏览器内部的样式规则。这个规则集合通常称为 CSSOM。
浏览器把 DOM 节点和 CSS 规则放到一起，经过选择器匹配、层叠、继承和计算，得到每个节点的最终样式。颜色、字体、尺寸、定位和是否参与布局，都在这个阶段确定。
有些节点不会进入可见的渲染结果。display: none 的元素会被排除在布局之外；伪元素没有对应的 HTML 节点，但可以参与生成内容。理解 DOM、CSSOM 和最终样式之间的关系，才能解释“元素明明在 DOM 里，为什么页面上看不到”。` },
  { id: "render", nav: "渲染三阶段", title: "Layout、Paint、Composite 把样式变成像素", kicker: "几何、绘制与图层", text: `样式确定以后，浏览器要计算元素的几何信息。布局阶段会根据盒模型、正常流、Flexbox、Grid、定位和视口尺寸，计算每个盒子的宽高与位置。
绘制阶段把文字、背景、边框、阴影和图片记录成绘制指令。浏览器再把适合独立处理的内容组织到图层中，在合成阶段按层顺序组合，交给 GPU 或图形系统输出到屏幕。
这三个词可以这样分工：layout 解决“盒子放在哪里”，paint 解决“盒子画什么”，composite 解决“各个图层怎样合在一起”。改变几何尺寸通常会重新触发布局，改变颜色可能只需要重新绘制，合适的 transform 和 opacity 动画有机会只在合成阶段完成。` },
  { id: "timing", nav: "时间与面板", title: "JavaScript、可见时间和面板证据", kicker: "Network 与 Performance", text: `JavaScript 会在解析和渲染过程中参与页面变化。脚本可以修改 DOM、修改样式、发起请求和注册事件；这些操作可能让浏览器重新计算样式、重新布局或重新绘制。
页面有多组时间点。DOMContentLoaded 表示 HTML 文档已经解析完成，load 等待页面依赖的资源完成，First Contentful Paint 表示浏览器首次绘制出文本、图片或非空画布，Largest Contentful Paint 用来观察主要内容何时出现在视口中。
因此，Network 里最后一个请求结束的时间，和用户看到主要内容的时间，回答的是两件事。Network 适合确认请求、响应、缓存和资源体积；Performance 适合观察主线程任务、解析、样式计算、布局、绘制和长任务。` },
  { id: "summary", nav: "整体总结", title: "把一次导航还原成可排查的链路", kicker: "下一期：三门 Web 平台语言", text: `现在把这条链路收回来：URL 确定导航目标，网络返回 HTML 和其他资源，HTML 解析构建 DOM，CSS 解析形成 CSSOM，浏览器结合两者计算样式，再经过布局、绘制和合成输出像素。JavaScript 会在这条过程中修改结构、样式和数据，触发新的计算与绘制。
排查问题时，可以先用 Network 确认资源有没有到达，再用 Elements 和 Computed 确认 DOM 与最终样式，最后用 Performance 查找主线程、布局、绘制和交互延迟。下一期会把 HTML、CSS、JavaScript 三门 Web 平台语言拆开，分别说明它们负责什么，以及它们怎样连接到浏览器。` }
];

function run(command, args) { execFileSync(command, args, { cwd: ROOT, stdio: "pipe" }); }
function probeDuration(file) { return Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nokey=1:noprint_wrappers=1", file], { encoding: "utf8" }).trim()); }
function parseTime(value) { const [h, m, rest] = value.split(":"); const [s, ms] = rest.split(","); return Number(h) * 3600 + Number(m) * 60 + Number(s) + Number(ms) / 1000; }
function parseSrt(file) {
  if (!statSync(file, { throwIfNoEntry: false })) return [];
  const text = readFileSync(file, "utf8").trim(); if (!text) return [];
  return text.split(/\n\s*\n/).flatMap((block) => { const lines = block.split(/\n/).map((line) => line.trim()).filter(Boolean); if (lines.length < 3) return []; const m = lines[1].match(/(.+) --> (.+)/); return m ? [{ start: parseTime(m[1]), end: parseTime(m[2]), text: lines.slice(2).join(" ") }] : []; });
}
function tokenizeCaption(text) {
  const tokens = []; let buffer = ""; let ascii = false;
  for (const char of text.trim()) {
    const isAscii = /[A-Za-z0-9_.+/#-]/.test(char);
    if (isAscii) { if (!ascii && buffer) { tokens.push(buffer); buffer = ""; } buffer += char; ascii = true; continue; }
    if (ascii && buffer) { tokens.push(buffer); buffer = ""; }
    tokens.push(char); ascii = false;
  }
  if (buffer) tokens.push(buffer); return tokens;
}
function splitCue(cue, max = 24) {
  const tokens = tokenizeCaption(cue.text);
  if (tokens.reduce((sum, token) => sum + [...token].length, 0) <= max) return [{ ...cue, text: cue.text.trim() }];
  const pieces = []; let current = "";
  for (const token of tokens) {
    if (/^[，。；！？、,:;!?）】]$/.test(token)) { current += token; if ([...current].length >= max) { pieces.push(current.trim()); current = ""; } continue; }
    if ([...current, ...token].length > max && current.trim()) { pieces.push(current.trim()); current = token; } else current += token;
  }
  if (current.trim()) pieces.push(current.trim());
  while (pieces.length > 1 && [...pieces.at(-1)].length < 3) {
    const previousTokens = tokenizeCaption(pieces.at(-2)); const moved = previousTokens.at(-1);
    if (!moved || /^[，。；！？、,:;!?）】]$/.test(moved)) break;
    previousTokens.pop(); pieces[pieces.length - 2] = previousTokens.join("").trim(); pieces[pieces.length - 1] = `${moved}${pieces.at(-1)}`.trim();
  }
  const total = pieces.reduce((sum, piece) => sum + Math.max(piece.length, 1), 0); const duration = cue.end - cue.start; let cursor = cue.start;
  return pieces.map((text, index) => { const span = index === pieces.length - 1 ? cue.end - cursor : duration * Math.max(text.length, 1) / total; const result = { start: Number(cursor.toFixed(3)), end: Number((cursor + span).toFixed(3)), text }; cursor += span; return result; });
}

mkdirSync(PARTS, { recursive: true }); mkdirSync(DATA, { recursive: true });
const concatLines = []; const captions = []; const builtScenes = []; let offset = 0;
scenes.forEach((scene, index) => {
  const base = path.join(PARTS, `scene-${String(index + 1).padStart(2, "0")}`); const textFile = `${base}.txt`; const mp3File = `${base}.mp3`; const wavFile = `${base}.wav`; const srtFile = `${base}.srt`;
  writeFileSync(textFile, `${scene.text.trim()}\n`, "utf8");
  run("edge-tts", ["--voice", VOICE, `--rate=${RATE}`, `--pitch=${PITCH}`, "--file", textFile, "--write-media", mp3File, "--write-subtitles", srtFile]);
  run("ffmpeg", ["-y", "-v", "error", "-i", mp3File, "-ar", "48000", "-ac", "2", wavFile]);
  const duration = probeDuration(wavFile);
  parseSrt(srtFile).forEach((cue) => splitCue(cue).forEach((part) => captions.push({ sceneId: scene.id, start: Number((offset + part.start).toFixed(3)), end: Number((offset + part.end).toFixed(3)), text: part.text })));
  concatLines.push(`file '${wavFile.replaceAll("'", "'\\''")}'`);
  builtScenes.push({ id: scene.id, title: scene.title, kicker: scene.kicker, nav: scene.nav, start: Number(offset.toFixed(3)), end: Number((offset + duration).toFixed(3)) }); offset += duration;
});
writeFileSync(path.join(AUDIO, "concat.txt"), `${concatLines.join("\n")}\n`, "utf8");
run("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", path.join(AUDIO, "concat.txt"), "-c", "copy", path.join(AUDIO, "narration.wav")]);
const duration = probeDuration(path.join(AUDIO, "narration.wav"));
const timeline = { title: "浏览器导航与渲染流水线：从 URL 到像素", duration: Number(duration.toFixed(3)), voice: { provider: "Edge TTS", voice: VOICE, rate: RATE, pitch: PITCH, pronunciation: "保留 URL、HTTP、TLS、DOM、CSSOM、Network、Performance、Layout、Paint、Composite、FCP、LCP 等术语原始拼写，生成后人工复核。" }, scenes: builtScenes, captions };
writeFileSync(path.join(DATA, "timeline.json"), `${JSON.stringify(timeline, null, 2)}\n`);
writeFileSync(path.join(DATA, "episode-data.js"), `window.FRONTEND_EP02 = ${JSON.stringify(timeline, null, 2)};\n`);
console.log(JSON.stringify({ duration: timeline.duration, scenes: builtScenes.length, captions: captions.length }, null, 2));
