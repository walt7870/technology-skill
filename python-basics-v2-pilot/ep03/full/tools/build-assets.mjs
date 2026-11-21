import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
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
    title: "装好了，为什么还是跑不起来",
    kicker: "先把运行链条接上",
    visual: "problem",
    text: `很多人第一次学 Python，会卡在一个很奇怪的地方。
明明已经安装成功，教程里也写着输入 python app.py，自己的终端却提示找不到命令，或者找不到文件。
这不是你不适合写代码，而是少了一张地图。
安装只是把解释器放进电脑；终端决定你从哪里发起命令；项目目录决定代码、数据和依赖放在哪里。
这一集把这三件事连起来，最后跑通一个最小项目。`
  },
  {
    id: "install",
    nav: "安装",
    title: "安装 Python，不等于已经会运行项目",
    kicker: "先确认解释器入口",
    visual: "install",
    text: `安装 Python，核心是把解释器安装到系统里。
解释器负责执行 .py 文件，标准库提供很多内置能力，命令入口让你能在终端里启动它。
所以安装完成后，第一件事不是马上写一大段代码，而是确认终端能不能找到解释器。
常见的检查命令是 python --version 或 python3 --version。
不同系统和安装方式下，命令名字可能不完全一样，但目标只有一个：确认当前终端能启动正确的 Python。`
  },
  {
    id: "terminal",
    nav: "终端",
    title: "终端是运行程序的入口",
    kicker: "命令先到系统",
    visual: "terminal",
    text: `终端不是为了显得专业，它只是一个直接告诉电脑做什么的入口。
你输入命令，系统解析命令，再找到对应程序去执行。
输入 python --version，是在问当前能启动哪个 Python。
输入 python app.py，是在要求 Python 解释器执行 app.py 这个文件。
理解终端以后，很多报错会变清楚：不是 Python 坏了，而是命令、目录或环境没对上。`
  },
  {
    id: "cwd",
    nav: "目录",
    title: "运行命令时，你总是在某个目录里",
    kicker: "当前位置会影响结果",
    visual: "cwd",
    text: `终端里每一条命令，都是从某个当前目录发出去的。
这个目录就是程序理解相对路径的起点。
你可以把它想成电脑里的当前位置。
在 macOS 和 Linux 里，常用 pwd 看当前目录，用 ls 看目录内容。
在 Windows 里，常用 cd 看当前位置，用 dir 看目录内容。`
  },
  {
    id: "project",
    nav: "项目",
    title: "项目目录是一块工作台",
    kicker: "别把代码散着放",
    visual: "project",
    text: `写代码时，不要把文件散在桌面或下载目录里。
一个项目最好有自己的文件夹。
这个文件夹里放代码文件、数据文件、配置文件，后面还会放虚拟环境和依赖记录。
这样做不是为了形式好看，而是为了让程序运行时知道去哪里找东西，也方便以后迁移到另一台电脑。`
  },
  {
    id: "app",
    nav: "文件",
    title: "第一个文件只需要很小",
    kicker: "先建立闭环",
    visual: "app",
    text: `第一个可运行项目可以非常小。
在项目目录里创建一个 app.py 文件，写入两行代码。
name = "Python"
print("Hello,", name)
这两行代码不重要，重要的是你建立了一个闭环：文件存在，终端站在正确目录，解释器能执行它。`
  },
  {
    id: "venv",
    nav: "虚拟环境",
    title: "先认识虚拟环境，不急着深入",
    kicker: "项目之间要隔离",
    visual: "venv",
    text: `虚拟环境的名字听起来复杂，但它解决的问题很朴素。
不同项目可能需要不同版本的第三方库。
如果所有库都装到全局环境里，项目多了以后很容易互相影响。
虚拟环境就是给当前项目准备一个相对独立的小环境。
这节课不要求立刻掌握所有命令，只要先知道：正式项目不要什么都装到全局里。`
  },
  {
    id: "pip",
    nav: "pip",
    title: "pip 是安装第三方库的入口",
    kicker: "装到哪里很关键",
    visual: "pip",
    text: `安装 Python 之后，自带能力来自标准库。
如果你要请求网页、处理表格、做图表、调用 AI 接口，很多时候会用第三方库。
pip 就是常见的库安装工具。
但 pip install 装到哪里，取决于你当前使用的是哪个 Python 环境。
所以以后看到“库已经安装却导入失败”，要先怀疑是不是装错环境。`
  },
  {
    id: "shape",
    nav: "结构",
    title: "一个最小项目长什么样",
    kicker: "让项目可重复",
    visual: "shape",
    text: `一个最小但清楚的项目，大概长这样。
hello_project 下面有 app.py、.venv 和 requirements.txt。
app.py 是入口代码，.venv 是项目自己的环境，requirements.txt 记录依赖。
刚开始可以只写 app.py，但你要知道后面为什么会出现这些文件。
它们不是额外负担，而是在帮项目变得可重复。`
  },
  {
    id: "conclusion",
    nav: "结论",
    title: "跑通程序靠的是一条链",
    kicker: "先跑通，再学语法",
    visual: "conclusion",
    text: `到这里，Python 的第一步就不再是“装一个软件”这么简单。
真正要跑通程序，需要一条链：安装解释器，打开终端，进入项目目录，选择环境，执行入口文件。
链条上的任何一环不对，都可能出现找不到命令、找不到文件、找不到库。
下一集开始进入变量和对象。
但在写语法之前，先把这条运行链条跑通，会让后面的学习轻很多。`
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

function narrationSource() {
  return ["# EP03 正式试播配音稿", ...scenes.flatMap((scene, index) => [
    "",
    `## ${String(index + 1).padStart(2, "0")} ${scene.title}`,
    "",
    scene.text
  ])].join("\n") + "\n";
}

mkdirSync(PARTS, { recursive: true });
mkdirSync(DATA, { recursive: true });
writeFileSync(path.join(AUDIO, "narration-source.md"), narrationSource(), "utf8");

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
  title: "安装、终端和项目目录：跑通第一个程序",
  duration: Number(totalDuration.toFixed(3)),
  voice: {
    chinese: CHINESE_VOICE,
    pronunciation: "Follows python-concurrency-practice-series voice settings: zh-CN-YunjianNeural, rate -8%, pitch -10Hz, with Python kept as literal text."
  },
  scenes: builtScenes,
  captions
};

writeFileSync(path.join(DATA, "episode-data.js"), `window.PYTHON_V2_EP03 = ${JSON.stringify(data, null, 2)};\n`, "utf8");
writeFileSync(path.join(DATA, "timeline.json"), JSON.stringify(data, null, 2), "utf8");
writeFileSync(path.join(AUDIO, "voice-settings.json"), JSON.stringify({
  voice: CHINESE_VOICE,
  rate: RATE,
  pitch: ZH_PITCH
}, null, 2) + "\n", "utf8");
console.log(JSON.stringify({ duration: data.duration, scenes: data.scenes.length, captions: data.captions.length, maxCaption: Math.max(...captions.map((cue) => cue.text.length)) }, null, 2));
