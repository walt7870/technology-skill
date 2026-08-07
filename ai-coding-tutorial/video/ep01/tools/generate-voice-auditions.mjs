import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const auditionDir = path.join(root, "voice-auditions");
const outputDir = path.join(auditionDir, "audio");
const scriptFile = path.join(auditionDir, "sample-script.txt");

const voices = [
  {
    id: "yunxi",
    voice: "zh-CN-YunxiNeural",
    name: "云希",
    gender: "男声",
    profile: "明亮、活泼、少年感",
    rate: "+2%",
    pitch: "+0Hz",
    fit: "首选：节奏快、图解密集的技术科普",
    provider: "Edge TTS",
    rank: 1,
  },
  {
    id: "xiaoxiao",
    voice: "zh-CN-XiaoxiaoNeural",
    name: "晓晓",
    gender: "女声",
    profile: "温暖、灵动、讲解感强",
    rate: "+2%",
    pitch: "+0Hz",
    fit: "首选女声：长视频与概念解释",
    provider: "Edge TTS",
    rank: 2,
  },
  {
    id: "yunyang",
    voice: "zh-CN-YunyangNeural",
    name: "云扬",
    gender: "男声",
    profile: "正式、清晰、沉稳",
    rate: "+2%",
    pitch: "+0Hz",
    fit: "当前正式成片选用：清晰、专业、节奏适中",
    provider: "Edge TTS",
    selected: true,
    rank: 3,
  },
  {
    id: "xiaoyi",
    voice: "zh-CN-XiaoyiNeural",
    name: "晓伊",
    gender: "女声",
    profile: "明快、有感染力、偏年轻",
    rate: "+0%",
    pitch: "-2Hz",
    fit: "适合入门向和快节奏短视频",
    provider: "Edge TTS",
    rank: 4,
  },
  {
    id: "yunjian-baseline",
    voice: "zh-CN-YunjianNeural",
    name: "云健（上一版）",
    gender: "男声",
    profile: "低沉、从容、信息感强",
    rate: "-8%",
    pitch: "-12Hz",
    fit: "上一版成片配置，保留用于回听比较",
    provider: "Edge TTS",
    rank: 5,
  },
];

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

function normalizeAudio(input, output) {
  const analysis = spawnSync(
    "ffmpeg",
    ["-hide_banner", "-nostats", "-i", input, "-af", "loudnorm=I=-16:TP=-1.5:LRA=7:print_format=json", "-f", "null", "-"],
    { stdio: "pipe", encoding: "utf8" },
  );
  if (analysis.status !== 0) throw new Error(`ffmpeg loudness analysis failed (${analysis.status})`);
  const match = analysis.stderr.match(/\{\s*"input_i"[\s\S]*?\}/u);
  if (!match) throw new Error("ffmpeg did not return loudness measurements");
  const measured = JSON.parse(match[0]);
  const filter = [
    "loudnorm=I=-16:TP=-1.5:LRA=7",
    `measured_I=${measured.input_i}`,
    `measured_TP=${measured.input_tp}`,
    `measured_LRA=${measured.input_lra}`,
    `measured_thresh=${measured.input_thresh}`,
    `offset=${measured.target_offset}`,
    "linear=true",
  ].join(":");
  run("ffmpeg", [
    "-y", "-hide_banner", "-loglevel", "error", "-i", input,
    "-af", filter, "-ar", "48000", "-ac", "2",
    "-c:a", "libmp3lame", "-b:a", "192k", output,
  ]);
}

function wait(milliseconds) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, milliseconds);
}

function runWithRetries(command, args, attempts = 5) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return run(command, args);
    } catch (error) {
      if (attempt === attempts) throw error;
      console.warn(`${command} attempt ${attempt} failed; retrying`);
      wait(attempt * 1200);
    }
  }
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

fs.mkdirSync(outputDir, { recursive: true });
const force = process.argv.includes("--force");

for (const candidate of voices) {
  const raw = path.join(outputDir, `${candidate.id}.raw.mp3`);
  const normalized = path.join(outputDir, `${candidate.id}.mp3`);

  if (!force && fs.existsSync(normalized)) {
    candidate.file = `audio/${candidate.id}.mp3`;
    candidate.duration = Number(durationOf(normalized).toFixed(2));
    console.log(`Using cached ${candidate.name}: ${candidate.duration}s`);
    continue;
  }

  console.log(`Generating ${candidate.name} (${candidate.voice}, ${candidate.rate}, ${candidate.pitch})`);
  runWithRetries("edge-tts", [
    "--file",
    scriptFile,
    "--voice",
    candidate.voice,
    `--rate=${candidate.rate}`,
    `--pitch=${candidate.pitch}`,
    "--write-media",
    raw,
  ]);
  normalizeAudio(raw, normalized);
  fs.rmSync(raw);
  candidate.file = `audio/${candidate.id}.mp3`;
  candidate.duration = Number(durationOf(normalized).toFixed(2));
  wait(900);
}

const manifestFile = path.join(auditionDir, "manifest.json");
const previous = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : { voices: [] };
const iflytekVoices = previous.voices.filter((candidate) => candidate.provider === "讯飞超拟人");
const rankedEdgeVoices = voices.map((candidate, index) => ({ ...candidate, rank: iflytekVoices.length + index + 1 }));
fs.writeFileSync(
  manifestFile,
  `${JSON.stringify({ generatedAt: new Date().toISOString(), loudness: "-16 LUFS", voices: [...iflytekVoices, ...rankedEdgeVoices] }, null, 2)}\n`,
);

console.log(`Generated ${voices.length} normalized auditions in ${outputDir}`);
