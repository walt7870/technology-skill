import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, copyFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const AUDIO = path.join(ROOT, "assets/audio");
const DATA = path.join(ROOT, "assets/data");
const PARTS = path.join(AUDIO, "parts");

const CHINESE_VOICE = "zh-CN-YunjianNeural";
const ENGLISH_VOICE = "zh-CN-YunjianNeural";
const RATE = "-8%";
const ZH_PITCH = "-10Hz";
const EN_PITCH = "-10Hz";
const TERMS = [];
const TTS_REPLACEMENTS = [];
const CAPTION_REPLACEMENTS = [];

const scenes = [
  {
    id: "opening",
    nav: "开场",
    title: "本期先建立 Python 地图",
    kicker: "不是先背语法",
    visual: "map",
    text: `如果你准备学 Python，第一件事不应该是马上背语法。
更重要的问题是：Python 到底是什么？它为什么被这么多人用？以及在 AI 时代，它为什么反而更重要？
这一期我们先建立一张地图。本集只回答三件事：Python 是一门什么样的语言；它为什么适合入门，也适合真实项目；以及它为什么能连接自动化、数据分析、Web 后端和 AI 应用。`
  },
  {
    id: "what",
    nav: "定位",
    title: "Python 是一门通用编程语言",
    kicker: "不是单一工具",
    visual: "general",
    text: `Python 首先是一门通用编程语言。
通用的意思是，它不是只为某一种任务设计的。你可以用它写一个小脚本，批量整理文件；也可以用它读取表格，做数据统计；可以用它搭建 Web 接口；也可以用它调用大模型，做一个 AI 应用。
所以学习 Python，不只是学习一套语法，而是在学习一种把问题拆成步骤，再交给计算机执行的表达方式。`
  },
  {
    id: "runtime",
    nav: "运行",
    title: "代码文件、解释器、运行环境",
    kicker: "Python 怎么跑起来",
    visual: "runtime",
    text: `从运行方式看，Python 通常由解释器执行。
你写的文件叫源代码，常见后缀是点 py。当你在终端输入 python app.py，真正工作的不是这个文件自己，而是电脑里的 Python 解释器。
解释器读取代码，理解里面的变量、条件、循环和函数，再一步一步执行。
所以学 Python，一开始就要记住三个东西：代码文件、解释器、运行环境。`
  },
  {
    id: "easy",
    nav: "上手",
    title: "语法简单，但不是浅",
    kicker: "基础是公共地基",
    visual: "basics",
    text: `Python 容易上手，是因为它的表达接近人的思考顺序。
比如一句规则：“如果分数大于等于六十，就输出通过。”在 Python 里可以写成 if score 大于等于六十，然后 print 通过。你能很快看出代码在表达什么。
但简单不等于浅。变量、字符串、列表、字典、条件、循环、函数，这些基础概念会反复出现在所有方向里。
自动化脚本会用它们，数据分析会用它们，Web 接口会用它们，AI 应用也会用它们。`
  },
  {
    id: "ecosystem",
    nav: "生态",
    title: "标准库、第三方库和框架",
    kicker: "语言背后的工具系统",
    visual: "ecosystem",
    text: `Python 的强大，不只来自语言本身，也来自生态。
第一层是标准库。安装 Python 后，你就能使用 pathlib 处理路径，datetime 处理日期，json 处理接口数据，csv 处理表格文本，logging 记录程序运行过程。
第二层是第三方库。你想请求网络接口，可以用 requests；想分析数据，可以用 pandas；想画图，可以用 matplotlib；想做机器学习，可以用 scikit-learn。
第三层是框架。库像零件，框架像脚手架。Flask、Django、FastAPI 这些 Web 框架，会帮你组织一个服务从请求进入到结果返回的完整结构。
初学时不用急着学所有框架，但要知道：当一个脚本变成项目，生态会帮你管理复杂度。`
  },
  {
    id: "ai",
    nav: "AI",
    title: "为什么 AI 领域大量使用 Python",
    kicker: "连接数据、模型和应用",
    visual: "ai",
    text: `现在很多人学 Python，是因为 AI。
这不是巧合。AI 领域大量使用 Python，主要有三个原因。
第一，Python 写实验很快，适合把想法变成可以运行的代码。第二，数据生态成熟，NumPy、pandas、Jupyter 让数据整理和实验过程更顺。第三，很多深度学习框架把 Python 作为主要接口，比如 PyTorch 和 Transformers。
注意，底层计算可能由 C++、CUDA 或专门硬件完成，但开发者最常接触的入口，往往还是 Python。
所以 Python 在 AI 里的角色，不只是“训练模型的语言”，更像连接数据、模型、工具和应用的胶水。`
  },
  {
    id: "llm",
    nav: "大模型",
    title: "大模型时代，Python 变成连接器",
    kicker: "AI 应用的最小结构",
    visual: "llm",
    text: `到了大模型时代，普通开发者更常做的是 AI 应用，而不是从零训练模型。
一个最小的 AI 应用，大致有五步：接收用户输入，整理上下文，调用模型 API，解析模型返回，最后把结果输出给用户或写回系统。
这里面仍然离不开 Python 基础。用户输入是字符串；上下文常用列表和字典；模型调用通常封装成函数；接口异常需要 try except；项目变大以后，还需要模块、配置、日志和测试。
所以 AI 不是跳过基础，而是让基础更有用。`
  },
  {
    id: "summary",
    nav: "总结",
    title: "从语言基础到 AI 应用",
    kicker: "下一集：代码怎么运行",
    visual: "summary",
    text: `这一集我们先建立了 Python 的全景。
Python 是一门通用编程语言，表达清晰，上手快，生态强。它可以从小脚本开始，也可以进入 Web、数据分析、自动化和 AI 应用。
标准库提供基础工具，第三方库扩展能力，框架帮助组织项目。在 AI 时代，Python 更像一个连接器，连接数据、模型、工具和真实问题。
下一集，我们进入第一个真正的基础问题：当你敲下 python app.py 的时候，代码到底是怎么运行起来的？`
  }
];

function run(cmd, args, options = {}) {
  execFileSync(cmd, args, { stdio: options.stdio ?? "pipe", cwd: options.cwd ?? ROOT });
}

function duration(file) {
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
  const cues = [];
  for (const block of text.split(/\n\s*\n/)) {
    const lines = block.split(/\n/).map((line) => line.trim()).filter(Boolean);
    if (lines.length < 3) continue;
    const match = lines[1].match(/(.+) --> (.+)/);
    if (!match) continue;
    cues.push({ start: parseTime(match[1]), end: parseTime(match[2]), text: lines.slice(2).join(" ") });
  }
  return cues;
}

function tokenizedSplit(text, max = 28) {
  const tokens = [];
  let buffer = "";
  let ascii = false;
  for (const char of text.trim()) {
    const isAscii = /[A-Za-z0-9_./+#-]/.test(char);
    if (isAscii) {
      if (!ascii && buffer) {
        tokens.push(buffer);
        buffer = "";
      }
      buffer += char;
      ascii = true;
    } else {
      if (ascii && buffer) {
        tokens.push(buffer);
        buffer = "";
      }
      tokens.push(char);
      ascii = false;
    }
  }
  if (buffer) tokens.push(buffer);
  const lines = [];
  let current = "";
  for (const token of tokens) {
    if ((current + token).length > max) {
      if (current.trim()) lines.push(current.trim());
      current = token.trimStart();
    } else {
      current += token;
    }
  }
  if (current.trim()) lines.push(current.trim());
  return lines;
}

function splitCue(cue, max = 24) {
  const pieces = tokenizedSplit(cue.text, max);
  if (pieces.length <= 1) return [{ ...cue, text: cue.text.trim() }];
  const result = [];
  const total = pieces.reduce((sum, piece) => sum + Math.max(1, piece.length), 0);
  const duration = cue.end - cue.start;
  let cursor = cue.start;
  pieces.forEach((piece, index) => {
    const pieceDuration = index === pieces.length - 1 ? cue.end - cursor : duration * Math.max(1, piece.length) / total;
    result.push({ start: Number(cursor.toFixed(3)), end: Number((cursor + pieceDuration).toFixed(3)), text: piece });
    cursor += pieceDuration;
  });
  return result;
}

function splitByTerms(text) {
  if (!TERMS.length) return [{ type: "zh", text }];
  const sorted = [...TERMS].sort((a, b) => b.length - a.length).map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${sorted.join("|")})`, "g");
  const segments = [];
  let last = 0;
  for (const match of text.matchAll(regex)) {
    if (match.index > last) segments.push({ type: "zh", text: text.slice(last, match.index) });
    segments.push({ type: "en", text: match[0] });
    last = match.index + match[0].length;
  }
  if (last < text.length) segments.push({ type: "zh", text: text.slice(last) });
  return segments.filter((segment) => /[A-Za-z0-9\u4e00-\u9fff]/.test(segment.text));
}

function applyReplacements(text, replacements) {
  return replacements.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), text);
}

mkdirSync(PARTS, { recursive: true });

let partIndex = 0;
let offset = 0;
const concatLines = [];
const captions = [];
const builtScenes = [];

for (const scene of scenes) {
  const sceneStart = offset;
  const parts = splitByTerms(scene.text);
  for (const part of parts) {
    partIndex += 1;
    const base = path.join(PARTS, `part-${String(partIndex).padStart(3, "0")}`);
    const txt = `${base}.txt`;
    const mp3 = `${base}.mp3`;
    const wav = `${base}.wav`;
    const srt = `${base}.srt`;
    writeFileSync(txt, applyReplacements(part.text, TTS_REPLACEMENTS), "utf8");
    const voice = part.type === "en" ? ENGLISH_VOICE : CHINESE_VOICE;
    const pitch = part.type === "en" ? EN_PITCH : ZH_PITCH;
    run("edge-tts", ["--voice", voice, `--rate=${RATE}`, `--pitch=${pitch}`, "--file", txt, "--write-media", mp3, "--write-subtitles", srt], { stdio: "pipe" });
    run("ffmpeg", ["-y", "-v", "error", "-i", mp3, "-ar", "48000", "-ac", "2", wav], { stdio: "pipe" });
    const dur = duration(wav);
    const rawCues = parseSrt(srt);
    for (const cue of rawCues) {
      for (const split of splitCue(cue, 24)) {
        captions.push({ start: Number((offset + split.start).toFixed(3)), end: Number((offset + split.end).toFixed(3)), text: applyReplacements(split.text, CAPTION_REPLACEMENTS) });
      }
    }
    concatLines.push(`file '${wav.replaceAll("'", "'\\''")}'`);
    offset += dur;
  }
  builtScenes.push({ ...scene, start: Number(sceneStart.toFixed(3)), end: Number(offset.toFixed(3)) });
}

writeFileSync(path.join(AUDIO, "concat.txt"), concatLines.join("\n") + "\n", "utf8");
run("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", path.join(AUDIO, "concat.txt"), "-c", "copy", path.join(AUDIO, "narration.wav")], { stdio: "pipe" });

const totalDuration = duration(path.join(AUDIO, "narration.wav"));
const data = {
  title: "Python 是什么：为什么它成了 AI 时代的通用语言",
  duration: Number(totalDuration.toFixed(3)),
  voice: {
    chinese: CHINESE_VOICE,
    pronunciation: "Follows python-concurrency-practice-series voice settings: zh-CN-YunjianNeural, rate -8%, pitch -10Hz, with Python kept as literal text."
  },
  scenes: builtScenes,
  captions
};

writeFileSync(path.join(DATA, "episode-data.js"), `window.PYTHON_V2_EP01 = ${JSON.stringify(data, null, 2)};\n`, "utf8");
writeFileSync(path.join(DATA, "timeline.json"), JSON.stringify(data, null, 2), "utf8");
console.log(JSON.stringify({ duration: data.duration, scenes: data.scenes.length, captions: data.captions.length, maxCaption: Math.max(...captions.map((cue) => cue.text.length)) }, null, 2));
