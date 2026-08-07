import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const auditionDir = path.join(root, "voice-auditions");
const outputDir = path.join(auditionDir, "audio");
const scriptFile = path.join(auditionDir, "sample-script.txt");
const manifestFile = path.join(auditionDir, "manifest.json");
const signatureUrl = "https://www.xfyun.cn/herapi/product/speech_sign";

const voices = [
  {
    id: "ifly-lingfeiyi",
    voice: "x6_lingfeiyi_pro",
    name: "聆飞逸",
    gender: "男声",
    profile: "青春温暖、自然松弛",
    rate: "语速 6",
    pitch: "音高 5",
    fit: "讯飞首选：专业度和活泼感最均衡",
    provider: "讯飞超拟人",
  },
  {
    id: "ifly-podcast-male",
    voice: "x6_bokenansheng_pro",
    name: "播客男声",
    gender: "男声",
    profile: "清朗、柔和、耐听",
    rate: "语速 6",
    pitch: "音高 5",
    fit: "适合 20 分钟以上的连续技术讲解",
    provider: "讯飞超拟人",
  },
  {
    id: "ifly-lively-youth",
    voice: "x6_huoposhaonian_pro",
    name: "活泼少年",
    gender: "男声",
    profile: "青春、明亮、节奏鲜明",
    rate: "语速 6",
    pitch: "音高 5",
    fit: "适合图解密集、节奏更快的 B 站科普",
    provider: "讯飞超拟人",
  },
  {
    id: "ifly-lingxiaoshan",
    voice: "x6_lingxiaoshan_pro",
    name: "聆小珊",
    gender: "女声",
    profile: "亲切、自然、克制",
    rate: "语速 6",
    pitch: "音高 5",
    fit: "讯飞女声首选：长视频听感稳、不甜腻",
    provider: "讯飞超拟人",
  },
  {
    id: "ifly-lingxiaozhen",
    voice: "x6_lingxiaozhen_pro",
    name: "聆小瑱",
    gender: "女声",
    profile: "热情、明快、能量感强",
    rate: "语速 6",
    pitch: "音高 5",
    fit: "适合开场、结论和短视频，不建议全片高强度使用",
    provider: "讯飞超拟人",
  },
];

function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit" });
  if (result.status !== 0) throw new Error(`${command} failed (${result.status})`);
}

function normalizePcm(input, output) {
  const inputArgs = ["-f", "s16le", "-ar", "24000", "-ac", "1"];
  const analysis = spawnSync(
    "ffmpeg",
    ["-hide_banner", "-nostats", ...inputArgs, "-i", input, "-af", "loudnorm=I=-16:TP=-1.5:LRA=7:print_format=json", "-f", "null", "-"],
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
    "-y", "-hide_banner", "-loglevel", "error", ...inputArgs, "-i", input,
    "-af", filter, "-ar", "48000", "-ac", "2",
    "-c:a", "libmp3lame", "-b:a", "192k", output,
  ]);
}

function durationOf(file) {
  const result = spawnSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file],
    { encoding: "utf8" },
  );
  if (result.status !== 0) throw new Error(`ffprobe failed (${result.status})`);
  return Number(result.stdout.trim());
}

async function getExperienceSignature(text) {
  const body = new URLSearchParams({
    text: Buffer.from(text, "utf8").toString("base64"),
    channel: "uts",
  });
  const response = await fetch(signatureUrl, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!response.ok) throw new Error(`signature request failed (${response.status})`);
  const result = await response.json();
  if (result.code !== 0 || !result.data?.url || !result.data?.appId) {
    throw new Error(`signature request rejected (${result.code ?? "unknown"}: ${result.desc ?? "no detail"})`);
  }
  return result.data;
}

async function synthesize(text, voice) {
  const signature = await getExperienceSignature(text);
  const websocketUrl = signature.url.replace(/^https:/, "wss:").replace(/^http:/, "ws:");
  const encodedText = Buffer.from(text, "utf8").toString("base64");

  return new Promise((resolve, reject) => {
    const chunks = [];
    const socket = new WebSocket(websocketUrl);
    const timer = setTimeout(() => {
      socket.close();
      reject(new Error(`${voice.name} synthesis timed out`));
    }, 45000);

    socket.addEventListener("open", () => {
      socket.send(JSON.stringify({
        header: { app_id: signature.appId, status: 2 },
        parameter: {
          tts: {
            vcn: voice.voice,
            speed: 60,
            volume: 50,
            pitch: 50,
            bgs: 0,
            reg: 0,
            rdn: 0,
            rhy: 0,
            audio: {
              encoding: "raw",
              sample_rate: 24000,
              channels: 1,
              bit_depth: 16,
              frame_size: 0,
            },
          },
        },
        payload: {
          text: {
            encoding: "utf8",
            compress: "raw",
            format: "plain",
            status: 2,
            seq: 0,
            text: encodedText,
          },
        },
      }));
    });

    socket.addEventListener("message", (event) => {
      const message = JSON.parse(String(event.data));
      if (message.header?.code !== 0) {
        clearTimeout(timer);
        socket.close();
        reject(new Error(`${voice.name} synthesis failed (${message.header?.code}: ${message.header?.message})`));
        return;
      }
      const audio = message.payload?.audio;
      if (audio?.audio) chunks.push(Buffer.from(audio.audio, "base64"));
      if (audio?.status === 2) {
        clearTimeout(timer);
        socket.close();
        resolve(Buffer.concat(chunks));
      }
    });

    socket.addEventListener("error", () => {
      clearTimeout(timer);
      reject(new Error(`${voice.name} websocket connection failed`));
    });
  });
}

fs.mkdirSync(outputDir, { recursive: true });
const text = fs.readFileSync(scriptFile, "utf8").trim();

for (const candidate of voices) {
  const pcmFile = path.join(outputDir, `${candidate.id}.pcm`);
  const mp3File = path.join(outputDir, `${candidate.id}.mp3`);
  const pcm = await synthesize(text, candidate);
  fs.writeFileSync(pcmFile, pcm);
  normalizePcm(pcmFile, mp3File);
  fs.rmSync(pcmFile);
  candidate.file = `audio/${candidate.id}.mp3`;
  candidate.duration = Number(durationOf(mp3File).toFixed(2));
  console.log(`Generated ${candidate.name}: ${candidate.duration}s`);
}

const previous = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, "utf8")) : { voices: [] };
const edgeVoices = previous.voices.filter((candidate) => candidate.provider !== "讯飞超拟人");
const rankedIflytek = voices.map((candidate, index) => ({ ...candidate, rank: index + 1 }));
const rankedEdge = edgeVoices.map((candidate, index) => ({ ...candidate, rank: rankedIflytek.length + index + 1 }));
fs.writeFileSync(
  manifestFile,
  `${JSON.stringify({ generatedAt: new Date().toISOString(), loudness: "-16 LUFS", voices: [...rankedIflytek, ...rankedEdge] }, null, 2)}\n`,
);

console.log(`Generated ${voices.length} iFLYTEK Super TTS auditions in ${outputDir}`);
