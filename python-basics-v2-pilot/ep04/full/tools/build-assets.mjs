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
    title: "只改一个名字，为什么结果变了",
    kicker: "变量不像盒子",
    visual: "problem",
    text: `同样一段代码，只是把一个名字改了一下，程序的结果就变了。
很多人第一次看这类代码，会以为变量像盒子，值被装进去以后就固定了。
但 Python 里的真实情况更像是：你先给对象起了一个名字，之后这个名字可以换指向别的对象。
这一集就把这件事拆清楚。`
  },
  {
    id: "name",
    nav: "名字",
    title: "变量不是盒子，是名字",
    kicker: "先分清角色",
    visual: "name",
    text: `在 Python 里，变量更准确地说是名字。
名字本身不保存内容，它只是指向某个对象。
所以看到 name = "Python"，不要把它理解成“把 Python 塞进 name 盒子里”，而要理解成“把名字 name 绑定到这个字符串对象上”。
这就是为什么同一个名字后来还能重新指向别的对象。
一旦你把它看成名字，后面“变量为什么会变”“为什么两个名字会同时变化”就好理解了。`
  },
  {
    id: "object",
    nav: "对象",
    title: "对象才真正保存数据",
    kicker: "值属于对象",
    visual: "object",
    text: `真正保存数据的是对象。
字符串是对象，数字是对象，列表也是对象，字典也是对象。
对象有自己的类型，也有自己的值。
变量名只是入口，类型和行为都属于对象本身。
学 Python 时，先把“名字”和“对象”分开，是理解后面很多机制的起点。
比如同样是 1、"1"、[1]，看起来都像一个东西，但其实是不同类型的对象。`
  },
  {
    id: "bind",
    nav: "赋值",
    title: "赋值做的事，是绑定",
    kicker: "左边指向右边",
    visual: "bind",
    text: `赋值语句的作用，是建立绑定关系。
左边的名字，指向右边的对象。
如果后面再写一次赋值，名字就会重新绑定到新的对象上。
所以赋值不是一次性的“存储动作”，而是一次明确的指向。
这也是为什么你改了右边的值，再去看左边时，看到的结果不一定还是原来的那个对象。`
  },
  {
    id: "share",
    nav: "共享",
    title: "多个名字可以指向同一个对象",
    kicker: "共享同一个列表",
    visual: "share",
    text: `一个对象可以同时被多个名字指向。
如果 a 和 b 指向的是同一个列表对象，那么你通过其中一个名字看到的变化，另一个名字也能看到。
因为对象没变，变的是你从哪个名字去看它。
这就是很多人第一次碰到引用时会疑惑的地方。
看名字像是两份数据，实际可能只是同一个对象开了两个入口。`
  },
  {
    id: "mutable",
    nav: "可变",
    title: "可变对象会原地变化",
    kicker: "列表会变内容",
    visual: "mutable",
    text: `列表、字典、集合这类对象是可变的。
可变的意思是：对象本身的内容可以被原地修改。
比如一个列表被 append 以后，原来的对象还是那个对象，但里面的数据多了一项。
如果多个名字都指向它，大家看到的都会是更新后的内容。
所以可变对象要特别小心共享场景，尤其是函数里传来传去的时候。`
  },
  {
    id: "immutable",
    nav: "不可变",
    title: "不可变对象更像换指向",
    kicker: "数字和字符串常见",
    visual: "immutable",
    text: `字符串、整数、元组这类对象通常是不可变的。
不可变对象不能在原地改内容。
当你“改”一个整数或字符串时，实际发生的往往是名字重新绑定到了一个新对象。
所以看起来像是变量变了，本质上是对象换了，名字继续指向新的那个。
你看到的不是旧对象被改写，而是名字换了方向。`
  },
  {
    id: "function",
    nav: "函数",
    title: "函数里传进去的，也是对象的名字",
    kicker: "传的是对象引用",
    visual: "function",
    text: `函数参数不是魔法。
把对象传给函数时，函数里拿到的也是一个名字，它指向外面的那个对象。
如果函数在内部修改的是可变对象，外面也能看到变化。
如果函数只是给局部名字重新绑定，外面的对象不会跟着变。
这就是很多人第一次遇到函数副作用时觉得“怎么又变了”的原因。
所以看函数时，要同时问：它改的是对象内容，还是只改了局部名字。`
  },
  {
    id: "tools",
    nav: "排查",
    title: "排查时最常用的三个问题",
    kicker: "type、id、is 和 ==",
    visual: "tools",
    text: `遇到变量相关问题时，最常用的三个问题是：
它是什么类型，type；
是不是同一个对象，is；
值是否相等，==。
这三个问题分开看，很多“看起来一样其实不一样”的情况就会清楚。
调试时先看这三个，再去猜代码错在哪，通常比直接盯着输出更快。`
  },
  {
    id: "conclusion",
    nav: "结论",
    title: "这一集要记住的三句话",
    kicker: "名字、对象、绑定",
    visual: "conclusion",
    text: `这一集只记住三句话。
第一，变量更像名字，不像盒子。
第二，对象才保存真正的数据。
第三，赋值是在建立绑定，不是在搬运实体。
把这三句话记牢，后面讲容器、函数、类和模块时，你都会更容易看懂。
如果以后你看到“变量变了”“列表被改了”“函数把外面也改了”，先别急着怪 Python。
先问它改的是名字，还是对象。下一集我们就进入 Python 的基础数据类型。`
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
  return ["# EP04 正式试播配音稿", ...scenes.flatMap((scene, index) => [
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
  title: "变量和对象：名字、值和引用",
  duration: Number(totalDuration.toFixed(3)),
  voice: {
    chinese: CHINESE_VOICE,
    pronunciation: "Follows python-concurrency-practice-series voice settings: zh-CN-YunjianNeural, rate -8%, pitch -10Hz, with Python kept as literal text."
  },
  scenes: builtScenes,
  captions
};

writeFileSync(path.join(DATA, "episode-data.js"), `window.PYTHON_V2_EP04 = ${JSON.stringify(data, null, 2)};\n`, "utf8");
writeFileSync(path.join(DATA, "timeline.json"), JSON.stringify(data, null, 2), "utf8");
writeFileSync(path.join(AUDIO, "voice-settings.json"), JSON.stringify({
  voice: CHINESE_VOICE,
  rate: RATE,
  pitch: ZH_PITCH
}, null, 2) + "\n", "utf8");
console.log(JSON.stringify({ duration: data.duration, scenes: data.scenes.length, captions: data.captions.length, maxCaption: Math.max(...captions.map((cue) => cue.text.length)) }, null, 2));
