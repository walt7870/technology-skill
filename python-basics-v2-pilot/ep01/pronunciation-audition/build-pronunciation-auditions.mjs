import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const OUT = path.join(ROOT, "output");
mkdirSync(OUT, { recursive: true });

const voice = "zh-CN-YunyangNeural";
const rate = "-8%";
const pitch = "-4Hz";

const variants = [
  { id: "01-pai-sen", label: "派森", text: "派森" },
  { id: "02-pai-then", label: "派then", text: "派then" },
  { id: "03-pai-sen-light", label: "拍森", text: "拍森" },
  { id: "04-pai-se-en", label: "派瑟恩", text: "派瑟恩" },
  { id: "05-pai-si-en", label: "派思恩", text: "派思恩" },
  { id: "06-pai-san", label: "派桑", text: "派桑" },
  { id: "07-pai-sen-er", label: "派森儿", text: "派森儿" },
  { id: "08-pai-thon", label: "派thon", text: "派thon" }
];

const rows = [];

function run(command, args) {
  execFileSync(command, args, { stdio: "pipe" });
}

for (const variant of variants) {
  const wordText = `${variant.text}。`;
  const sentenceText = `如果你准备学 ${variant.text}，第一件事不应该是马上背语法。`;
  const wordTxt = path.join(OUT, `${variant.id}-word.txt`);
  const sentenceTxt = path.join(OUT, `${variant.id}-sentence.txt`);
  const wordMp3 = path.join(OUT, `${variant.id}-word.mp3`);
  const sentenceMp3 = path.join(OUT, `${variant.id}-sentence.mp3`);
  const wordWav = path.join(OUT, `${variant.id}-word.wav`);
  const sentenceWav = path.join(OUT, `${variant.id}-sentence.wav`);

  writeFileSync(wordTxt, wordText, "utf8");
  writeFileSync(sentenceTxt, sentenceText, "utf8");

  run("edge-tts", ["--voice", voice, `--rate=${rate}`, `--pitch=${pitch}`, "--file", wordTxt, "--write-media", wordMp3]);
  run("edge-tts", ["--voice", voice, `--rate=${rate}`, `--pitch=${pitch}`, "--file", sentenceTxt, "--write-media", sentenceMp3]);
  run("ffmpeg", ["-y", "-v", "error", "-i", wordMp3, "-ar", "48000", "-ac", "2", wordWav]);
  run("ffmpeg", ["-y", "-v", "error", "-i", sentenceMp3, "-ar", "48000", "-ac", "2", sentenceWav]);

  rows.push({ ...variant, word: path.relative(ROOT, wordWav), sentence: path.relative(ROOT, sentenceWav) });
}

const concat = rows
  .map((row) => `file '${path.join(OUT, `${row.id}-sentence.wav`).replaceAll("'", "'\\''")}'`)
  .join("\n");
writeFileSync(path.join(OUT, "sentence-concat.txt"), concat + "\n", "utf8");
run("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", path.join(OUT, "sentence-concat.txt"), "-c", "copy", path.join(OUT, "all-sentence-auditions.wav")]);

const manifest = [
  "# Python 读音小样",
  "",
  `发音人：${voice}`,
  `语速：${rate}`,
  "",
  "| 编号 | 字幕显示 | TTS 朗读文本 | 单词试听 | 句子试听 |",
  "| --- | --- | --- | --- | --- |",
  ...rows.map((row, index) => `| ${index + 1} | Python | ${row.label} | \`${row.word}\` | \`${row.sentence}\` |`),
  "",
  "合集试听：`output/all-sentence-auditions.wav`",
  "",
  "说明：正式视频里字幕和画面仍显示 `Python`，这里只改变送给 TTS 的朗读文本。"
].join("\n");

writeFileSync(path.join(ROOT, "manifest.md"), manifest + "\n", "utf8");
console.log(JSON.stringify({ count: rows.length, combined: "output/all-sentence-auditions.wav" }, null, 2));
