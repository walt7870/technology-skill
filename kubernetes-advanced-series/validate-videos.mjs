import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { episodes } from "./series-data-full.mjs";

const root = process.cwd();
const failures = [];

function fail(id, message) {
  failures.push(`${id.toUpperCase()}: ${message}`);
}

for (const episode of episodes) {
  const dir = path.join(root, "series", episode.id);
  const videoFile = path.join(dir, "output", `kubernetes-advanced-${episode.id}.mp4`);
  const timelineFile = path.join(dir, "assets", "data", "timeline.json");
  const qaDir = path.join(dir, "qa");

  if (!fs.existsSync(videoFile)) {
    fail(episode.id, "缺少成片");
    continue;
  }
  if (!fs.existsSync(timelineFile)) {
    fail(episode.id, "缺少时间轴");
    continue;
  }

  const probe = spawnSync(
    "ffprobe",
    ["-v", "error", "-show_streams", "-show_format", "-of", "json", videoFile],
    { encoding: "utf8" },
  );
  if (probe.status !== 0) {
    fail(episode.id, `ffprobe 失败：${probe.stderr.trim()}`);
    continue;
  }

  const media = JSON.parse(probe.stdout);
  const video = media.streams.find((stream) => stream.codec_type === "video");
  const audio = media.streams.find((stream) => stream.codec_type === "audio");
  const timeline = JSON.parse(fs.readFileSync(timelineFile, "utf8"));
  const actualDuration = Number(media.format.duration);
  const durationDelta = Math.abs(actualDuration - Number(timeline.duration));

  if (!video) fail(episode.id, "缺少视频流");
  if (!audio) fail(episode.id, "缺少音频流");
  if (video && (video.width !== 1920 || video.height !== 1080)) {
    fail(episode.id, `分辨率为 ${video.width}×${video.height}，应为 1920×1080`);
  }
  if (video && video.r_frame_rate !== "30/1") {
    fail(episode.id, `帧率为 ${video.r_frame_rate}，应为 30/1`);
  }
  if (!Number.isFinite(actualDuration) || durationDelta > 0.25) {
    fail(episode.id, `成片与时间轴相差 ${durationDelta.toFixed(3)} 秒`);
  }

  for (const artifact of ["ffprobe.txt", "detect.txt", "contact-sheet.jpg", "summary.txt"]) {
    if (!fs.existsSync(path.join(qaDir, artifact))) fail(episode.id, `缺少 QA 产物 ${artifact}`);
  }
  const detectFile = path.join(qaDir, "detect.txt");
  if (fs.existsSync(detectFile) && fs.statSync(detectFile).size > 0) {
    fail(episode.id, "黑帧/冻结检测产生告警，请人工复核 detect.txt");
  }
  for (const frame of ["008.png", "025.png", "050.png", "075.png", "092.png"]) {
    if (!fs.existsSync(path.join(qaDir, "frames", frame))) fail(episode.id, `缺少抽帧 ${frame}`);
  }

  console.log(
    `${episode.id.toUpperCase()}  ${actualDuration.toFixed(2)}s  ${video?.width ?? "?"}×${video?.height ?? "?"}  ${video?.r_frame_rate ?? "?"}  A/V=${audio && video ? "OK" : "FAIL"}`,
  );
}

if (failures.length) {
  console.error(`\n成片验收失败（${failures.length} 项）：`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`\n24 集成片规格、时长、音视频流与 QA 产物全部通过。`);
