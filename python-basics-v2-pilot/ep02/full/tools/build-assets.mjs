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
    title: "本期先看一个真实现象",
    kicker: "不是先背语法",
    visual: "map",
    text: `同一份 Python 代码，在这台电脑上能跑，在那台电脑上却报错。
很多人第一反应是代码写错了，但问题常常不在代码本身，而在“它是怎么被运行的”。
程序文件、启动命令、当前目录、依赖包都可能在不同电脑上不一样。
这一期我们先不谈复杂语法，只回答一个问题：当你输入 python app.py 的时候，电脑到底做了什么？
顺着这条链路往下看，你会先分清文件和解释器，再看终端，最后看环境。`
  },
  {
    id: "what",
    nav: "文件",
    title: "代码文件不是执行者",
    kicker: "先分清角色",
    visual: "general",
    text: `你写的 .py 文件只是文本文件。
它记录了代码内容，但不会自己运行自己。
真正执行它的，是 Python 解释器。
如果把文件当执行者，后面排查路径、库和版本时就很容易绕远路。`
  },
  {
    id: "runtime",
    nav: "解释器",
    title: "解释器负责理解和执行",
    kicker: "它才是执行者",
    visual: "runtime",
    text: `解释器的任务，是读取代码，理解里面的变量、条件、循环和函数，然后一步一步执行。
所以同样是 print("hello")，真正发出输出的是解释器，不是 .py 文件。
学 Python 时，先记住：文件负责保存，解释器负责运行。
这也是解释型语言的核心：你写的是文本，运行的是解释器的理解结果。`
  },
  {
    id: "easy",
    nav: "终端",
    title: "终端负责发起运行",
    kicker: "把命令交给系统",
    visual: "easy",
    text: `终端不是 Python，本身也不认识你的业务逻辑。
它只是一个入口，让你把命令传给操作系统，再交给解释器运行。
所以 python app.py 这条命令，本质上是在告诉系统：请用 Python 解释器执行这个文件。`
  },
  {
    id: "ecosystem",
    nav: "环境",
    title: "运行环境决定你能找到什么",
    kicker: "版本、库、路径都算",
    visual: "ecosystem",
    text: `代码能不能跑，不只看代码本身，还看运行环境。
环境里包括 Python 版本、安装的第三方库、当前工作目录、系统路径。
这也是为什么“我电脑能跑，你电脑不能跑”特别常见。
排查这类问题时，先问版本对不对、库装没装、目录是不是当前目录。
很多时候，报错并不是代码坏了，而是依赖没有装到当前环境。`
  },
  {
    id: "basics",
    nav: "目录",
    title: "工作目录决定相对路径",
    kicker: "路径问题很常见",
    visual: "basics",
    text: `如果脚本要读取同目录下的 data.csv，但你从别的目录启动程序，程序可能就找不到文件。
很多初学者以为是 Python 不稳定，其实只是当前工作目录没对上。
看似是路径错了，本质上是你启动程序的位置变了。
这也是为什么同一个脚本，在一个目录能跑，换个地方就报错。`
  },
  {
    id: "ai",
    nav: "版本",
    title: "版本差异会改变行为",
    kicker: "环境一变，结果就变",
    visual: "general",
    text: `不同 Python 版本、不同依赖版本，可能让同一段代码出现不同表现。
这不是偶然，而是软件环境本来就会变化。
所以学 Python 不能只会写代码，还要知道代码运行在哪个环境里。
版本不一致时，最常见的不是语法报错，就是库行为差异。`
  },
  {
    id: "llm",
    nav: "例子",
    title: "从文件到结果",
    kicker: "一个最小闭环",
    visual: "easy",
    text: `看一个最小例子。
name = "Python"
print("Hello,", name)
这段代码本身不做复杂运算，但它已经说明了一整条路径：文件里写代码，解释器读取代码，终端发起执行，最后在屏幕上看到结果。`
  },
  {
    id: "summary",
    nav: "重点",
    title: "为什么这个流程重要",
    kicker: "把链条记牢",
    visual: "summary",
    text: `只要你理解了这条路径，后面学变量、条件、函数、文件和库，就都知道它们放在流程里的哪个位置。
下一集开始，我们会进入 Python 的基础语法地基。
如果你记住了这一集，以后看到报错信息，第一反应就不会只盯着代码那一行。
后面讲标准库、文件、异常和模块，也都会一直复用这条链路。`
  },
  {
    id: "why",
    nav: "结论",
    title: "这一集的结论",
    kicker: "记住四个词",
    visual: "map",
    text: `这一集只记住一件事：.py 文件不是执行者，解释器才是执行者。
你通过终端把命令发给解释器，而环境决定程序能找到什么、读到什么、跑出什么结果。
这就是 Python 运行的基本逻辑。
以后你再碰到“同样代码，别人的机器能跑，我的不能跑”，就知道先查执行链条。
先看运行环境，再看代码，这个顺序会省很多时间。`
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
  title: "Python 怎么运行：解释器、脚本和运行环境",
  duration: Number(totalDuration.toFixed(3)),
  voice: {
    chinese: CHINESE_VOICE,
    pronunciation: "Follows python-concurrency-practice-series voice settings: zh-CN-YunjianNeural, rate -8%, pitch -10Hz, with Python kept as literal text."
  },
  scenes: builtScenes,
  captions
};

writeFileSync(path.join(DATA, "episode-data.js"), `window.PYTHON_V2_EP02 = ${JSON.stringify(data, null, 2)};\n`, "utf8");
writeFileSync(path.join(DATA, "timeline.json"), JSON.stringify(data, null, 2), "utf8");
writeFileSync(path.join(AUDIO, "voice-settings.json"), JSON.stringify({
  voice: CHINESE_VOICE,
  rate: RATE,
  pitch: ZH_PITCH
}, null, 2) + "\n", "utf8");
console.log(JSON.stringify({ duration: data.duration, scenes: data.scenes.length, captions: data.captions.length, maxCaption: Math.max(...captions.map((cue) => cue.text.length)) }, null, 2));
