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
  {
    id: "map",
    nav: "技术地图",
    title: "现代前端的六个技术域",
    kicker: "先把范围说清楚",
    text: `这一期讲现代前端的六个技术域：运行环境、Web 平台、工程化、UI 架构、渲染架构，以及质量与交付。
具体内容包括：代码主要运行在哪里，浏览器原生提供什么能力，项目怎样管理类型、依赖和构建，复杂界面怎样组织和更新，HTML 在哪里生成、JavaScript 什么时候接管，以及页面怎样经过测试、部署和监控交给用户。
对应到技术上，就是浏览器与网络，HTML、CSS、JavaScript 和 Web API，TypeScript、Node.js、包管理器与构建工具，组件与前端框架，CSR、SSR、SSG、Hydration 与 Islands，以及测试、可访问性、性能、安全和交付。
这六个技术域各有职责，也会在同一个项目里相互连接。后面的内容会沿着这张图逐项展开。`
  },
  {
    id: "runtime",
    nav: "运行边界",
    title: "前端代码主要运行在哪里",
    kicker: "浏览器、网络和服务端",
    text: `Web 前端首先运行在浏览器里。
用户输入一个 URL，浏览器通过网络获取 HTML、CSS、JavaScript、图片和字体。资源到达以后，浏览器解析文档和样式，执行脚本，处理事件，再把结果绘制到屏幕上。
浏览器之外还有服务端。服务端负责数据、身份和业务规则，浏览器通过 HTTP 与它通信。前端技术体系的第一条边界，就是区分浏览器里发生的事情、网络上传输的事情，以及服务端最终决定的事情。
下一期会把这条过程展开成完整的导航与渲染流水线。`
  },
  {
    id: "platform",
    nav: "Web 平台",
    title: "HTML、CSS、JavaScript 与 Web API",
    kicker: "浏览器原生能力",
    text: `浏览器内部最基础的技术集合，是 Web 平台。
HTML 描述文档结构和语义，浏览器把它解析成 DOM。CSS 提供样式规则，浏览器根据层叠、继承和布局算法计算最终画面。JavaScript 负责运行逻辑，可以读取和修改 DOM、响应用户事件，也可以调用浏览器提供的 Web API。
Fetch、Storage、History、Canvas、WebSocket 是浏览器提供的宿主 API。JavaScript 负责调用这些接口，浏览器负责实现具体能力。
HTML、CSS、JavaScript 和 Web API 按照各自职责共同组成浏览器应用的基础。`
  },
  {
    id: "tooling",
    nav: "工程化",
    title: "TypeScript、Node、包管理与构建",
    kicker: "源码怎样变成产物",
    text: `项目变大以后，只靠浏览器直接加载几个脚本文件，很难管理类型、依赖、开发反馈和生产产物。TypeScript、Node.js、包管理器和构建工具，就是用来处理这些问题的。
TypeScript 在执行前检查类型，最后仍然生成 JavaScript。Node.js 让 JavaScript 可以在浏览器外运行，因此开发服务器、命令行工具和构建脚本可以用同一种语言实现。
npm、pnpm 这类包管理器负责解析和安装依赖，lockfile 负责记录确定的依赖结果。Vite 这类构建工具负责开发服务器、模块转换、热更新、打包、代码分割和生产优化。
这些工具工作在开发与构建阶段，负责把源码变成浏览器和其他运行环境可以使用的产物。`
  },
  {
    id: "ui",
    nav: "UI 架构",
    title: "组件、状态与前端框架",
    kicker: "复杂界面怎样更新",
    text: `当页面交互越来越多，开发者需要把界面拆成组件，并让界面随着状态变化自动更新。
React、Vue、Angular 和 Svelte 都在解决组件组织和界面更新问题，但实现方式不同。React 以组件和状态驱动渲染，Vue 提供响应式系统和模板，Angular 提供更完整的应用框架能力，Svelte 则把更多工作放到编译阶段。
框架建立在 HTML、CSS、JavaScript 和浏览器 API 之上。组件更新最终仍然遵循 DOM、事件、网络和可访问性等平台规则。
理解 Web 平台，可以直接看清框架运行时依赖的基础机制。`
  },
  {
    id: "rendering",
    nav: "渲染架构",
    title: "CSR、SSR、SSG、Hydration 与 Islands",
    kicker: "HTML 在哪里生成",
    text: `组件写好以后，还要决定 HTML 在哪里生成、什么时候发送给浏览器，以及 JavaScript 什么时候接管交互。
CSR 主要在浏览器端生成界面；SSR 在请求时由服务端生成 HTML；SSG 在构建时提前生成静态页面。Hydration 让服务端生成的 HTML 在浏览器中恢复交互。Islands 则只让需要交互的局部加载和接管 JavaScript。
渲染方式要根据内容更新频率、首屏需求、交互复杂度、缓存策略和部署环境选择。
现代前端框架越来越多地把多种渲染方式放在同一个应用里，因此渲染架构需要和组件框架分开理解。`
  },
  {
    id: "delivery",
    nav: "质量交付",
    title: "从能运行到能上线",
    kicker: "验证、发布和观察",
    text: `页面在开发机上能打开，说明源码已经可以运行。稳定交付还需要质量检查和线上保障。
测试负责验证逻辑、组件和完整用户流程；可访问性关注语义、键盘、焦点和读屏操作；性能关注资源加载、主线程、布局变化和交互延迟；安全处理 XSS、CSRF、凭据和第三方依赖风险。
构建完成以后，静态资源还要经过 CDN、缓存、版本发布和回滚。Source Map、前端错误监控和真实用户指标帮助团队定位线上问题。
前端工作还包括验证、发布、观察和维护代码。`
  },
  {
    id: "summary",
    nav: "整体总结",
    title: "先分清职责，再选择技术",
    kicker: "下一期：浏览器导航与渲染",
    text: `现在把本期内容收回来。现代前端可以先按六个技术域来理解。
浏览器和网络提供运行边界；HTML、CSS、JavaScript 与 Web API 组成 Web 平台；TypeScript、Node.js、包管理器和构建工具负责工程化；组件和框架组织复杂界面；CSR、SSR、SSG、Hydration 与 Islands 决定渲染路径；测试、可访问性、性能、安全、部署和监控负责真实交付。
这张图按技术职责分类。学习时可以从浏览器和 Web 平台开始，再进入语言和工程化，然后学习框架与渲染架构，最后补齐质量和交付。
下一期从运行环境开始，完整拆解浏览器导航与渲染流水线：输入 URL 以后，资源怎样到达浏览器，又怎样从 HTML 和 CSS 变成屏幕上的像素。`
  }
];

function run(command, args) {
  execFileSync(command, args, { cwd: ROOT, stdio: "pipe" });
}

function probeDuration(file) {
  return Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nokey=1:noprint_wrappers=1", file], { encoding: "utf8" }).trim());
}

function parseTime(value) {
  const [hours, minutes, rest] = value.split(":");
  const [seconds, millis] = rest.split(",");
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds) + Number(millis) / 1000;
}

function parseSrt(file) {
  if (!statSync(file, { throwIfNoEntry: false })) return [];
  const text = readFileSync(file, "utf8").trim();
  if (!text) return [];
  return text.split(/\n\s*\n/).flatMap((block) => {
    const lines = block.split(/\n/).map((line) => line.trim()).filter(Boolean);
    if (lines.length < 3) return [];
    const match = lines[1].match(/(.+) --> (.+)/);
    if (!match) return [];
    return [{ start: parseTime(match[1]), end: parseTime(match[2]), text: lines.slice(2).join(" ") }];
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

function splitCue(cue, max = 24) {
  const tokens = tokenizeCaption(cue.text);
  if (tokens.reduce((sum, token) => sum + [...token].length, 0) <= max) return [{ ...cue, text: cue.text.trim() }];
  const pieces = [];
  let current = "";
  for (const token of tokens) {
    if (/^[，。；！？、,:;!?）】]$/.test(token)) {
      current += token;
      if ([...current].length >= max) {
        pieces.push(current.trim());
        current = "";
      }
      continue;
    }
    if ([...current, ...token].length > max && current.trim()) {
      pieces.push(current.trim());
      current = token;
    } else {
      current += token;
    }
  }
  if (current.trim()) pieces.push(current.trim());
  while (pieces.length > 1 && [...pieces.at(-1)].length < 3) {
    const previousTokens = tokenizeCaption(pieces.at(-2));
    const moved = previousTokens.at(-1);
    if (!moved || /^[，。；！？、,:;!?）】]$/.test(moved)) break;
    previousTokens.pop();
    pieces[pieces.length - 2] = previousTokens.join("").trim();
    pieces[pieces.length - 1] = `${moved}${pieces.at(-1)}`.trim();
  }
  const total = pieces.reduce((sum, piece) => sum + Math.max(piece.length, 1), 0);
  const duration = cue.end - cue.start;
  let cursor = cue.start;
  return pieces.map((text, index) => {
    const span = index === pieces.length - 1 ? cue.end - cursor : duration * Math.max(text.length, 1) / total;
    const result = { start: Number(cursor.toFixed(3)), end: Number((cursor + span).toFixed(3)), text };
    cursor += span;
    return result;
  });
}

mkdirSync(PARTS, { recursive: true });
mkdirSync(DATA, { recursive: true });
const concatLines = [];
const captions = [];
const builtScenes = [];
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
  parseSrt(srtFile).forEach((cue) => splitCue(cue).forEach((part) => captions.push({
    sceneId: scene.id,
    start: Number((offset + part.start).toFixed(3)),
    end: Number((offset + part.end).toFixed(3)),
    text: part.text
  })));
  concatLines.push(`file '${wavFile.replaceAll("'", "'\\''")}'`);
  builtScenes.push({ id: scene.id, title: scene.title, kicker: scene.kicker, nav: scene.nav, start: Number(offset.toFixed(3)), end: Number((offset + duration).toFixed(3)) });
  offset += duration;
});

writeFileSync(path.join(AUDIO, "concat.txt"), `${concatLines.join("\n")}\n`, "utf8");
run("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", path.join(AUDIO, "concat.txt"), "-c", "copy", path.join(AUDIO, "narration.wav")]);
const duration = probeDuration(path.join(AUDIO, "narration.wav"));
const timeline = {
  title: "现代前端技术全景：Web 平台、工程化与框架生态",
  duration: Number(duration.toFixed(3)),
  voice: { provider: "Edge TTS", voice: VOICE, rate: RATE, pitch: PITCH, pronunciation: "中文声线保留 HTML、CSS、JavaScript、TypeScript、Node.js、Vite、CSR、SSR、SSG、Hydration、Islands 等原始字幕拼写，生成后人工复核。" },
  scenes: builtScenes,
  captions
};
writeFileSync(path.join(DATA, "timeline.json"), `${JSON.stringify(timeline, null, 2)}\n`, "utf8");
writeFileSync(path.join(DATA, "episode-data.js"), `window.FRONTEND_EP01 = ${JSON.stringify(timeline, null, 2)};\n`, "utf8");
console.log(JSON.stringify({ duration: timeline.duration, scenes: builtScenes.length, captions: captions.length }, null, 2));
