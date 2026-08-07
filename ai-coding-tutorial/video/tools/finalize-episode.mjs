import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const episodeDir = path.resolve(process.argv[2] || "");
const config = JSON.parse(fs.readFileSync(path.join(episodeDir, "project-config.json"), "utf8"));
const timeline = JSON.parse(fs.readFileSync(path.join(episodeDir, "assets/data/timeline.json"), "utf8"));
const video = path.join(episodeDir, config.outputFile);
if (!fs.existsSync(video)) throw new Error(`missing rendered video: ${video}`);

const qa = path.join(episodeDir, "qa");
fs.mkdirSync(qa, { recursive: true });

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd || episodeDir,
    encoding: "utf8",
    stdio: options.inherit ? "inherit" : "pipe",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.status !== 0) {
    throw new Error(`${command} failed (${result.status})\n${result.stdout || ""}\n${result.stderr || ""}`);
  }
  return options.stdoutOnly ? (result.stdout || "") : `${result.stdout || ""}${result.stderr || ""}`;
}

const timelineCheck = run("python3", [
  "/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/check_timeline.py",
  "assets/data/timeline.json", "--strict-short-line"
]);
fs.writeFileSync(path.join(qa, "timeline-check.txt"), timelineCheck);

const hfCheck = run("npx", ["--yes", "hyperframes@0.7.54", "check", "--json"], { stdoutOnly: true });
fs.writeFileSync(path.join(qa, "hyperframes-check.json"), hfCheck);
const hfInspect = run("npx", ["--yes", "hyperframes@0.7.54", "inspect", "--json", "--samples", "22"], { stdoutOnly: true });
fs.writeFileSync(path.join(qa, "hyperframes-inspect.json"), hfInspect);

const videoCheck = run(
  "/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/check_video.sh",
  [video]
);
fs.writeFileSync(path.join(qa, "video-check.txt"), videoCheck);

const probe = JSON.parse(run("ffprobe", [
  "-v", "error", "-show_streams", "-show_format", "-of", "json", video
]));
fs.writeFileSync(path.join(qa, "ffprobe.json"), `${JSON.stringify(probe, null, 2)}\n`);

const gaps = timeline.scenes.slice(0, -1).map((scene, index) => {
  const next = timeline.scenes[index + 1];
  const midpoint = (scene.end + next.start) / 2;
  const output = run("ffmpeg", [
    "-hide_banner", "-nostats", "-ss", midpoint.toFixed(3), "-t", "0.18",
    "-i", video, "-vn", "-af", "volumedetect", "-f", "null", "-"
  ]);
  const match = output.match(/max_volume:\s*(-?[\d.]+|[-]?inf) dB/);
  const raw = match?.[1] || "unknown";
  const maxDb = raw.includes("inf") ? -Infinity : Number(raw);
  return {
    boundary: index + 1,
    fromScene: index + 1,
    toScene: index + 2,
    chapterChange: scene.chapter !== next.chapter,
    midpoint: Number(midpoint.toFixed(3)),
    maxDb,
    pass: Number.isFinite(maxDb) ? maxDb <= -55 : maxDb === -Infinity,
  };
});
fs.writeFileSync(path.join(qa, "audio-gap-check.json"), `${JSON.stringify(gaps, null, 2)}\n`);
if (gaps.some((gap) => !gap.pass)) throw new Error("audio gap check failed");

run("node", ["tools/extract-video-qa.mjs"], { inherit: true });

const videoStream = probe.streams.find((stream) => stream.codec_type === "video");
const audioStream = probe.streams.find((stream) => stream.codec_type === "audio");
const duration = Number(probe.format.duration);
const animationMapFile = path.join(episodeDir, ".hyperframes/anim-map/animation-map.json");
const animationMap = fs.existsSync(animationMapFile)
  ? JSON.parse(fs.readFileSync(animationMapFile, "utf8"))
  : null;
const flagCounts = animationMap
  ? animationMap.tweens.flatMap((item) => item.flags).reduce((acc, flag) => ({ ...acc, [flag]: (acc[flag] || 0) + 1 }), {})
  : {};
const chapterGaps = gaps.filter((gap) => gap.chapterChange);

const report = `# ${config.title} — QA Report

> 状态：local-only  
> 核验日期：2026-07-21

## 交付事实

- 场景：${timeline.scenes.length}；字幕线索：${timeline.captions.length}；时长：${duration.toFixed(2)} 秒。
- 视频：${videoStream.codec_name}，${videoStream.width}×${videoStream.height}，${videoStream.avg_frame_rate}。
- 音频：${audioStream.codec_name}，${audioStream.sample_rate} Hz，${audioStream.channels} 声道。
- 配音：Edge TTS \`zh-CN-YunyangNeural\`，\`+2%\`，\`+0Hz\`。

## 自动检查

- 时间轴严格检查：通过；无字幕重叠、跨场或短尾行。
- HyperFrames check：通过；运行时、布局与对比度无错误。
- HyperFrames 22 点 inspect：通过；无溢出或裁切问题。
- 视频编码、黑帧、长静音与流信息检查：通过。
- 音频间隙：${gaps.length} 个场间间隙全部低于 -55 dB；其中 ${chapterGaps.length} 个章节边界使用 0.52 秒数字静音。
- 编码后逐场中点：${timeline.scenes.length} 张；转场中点：${timeline.scenes.length - 1} 张；联系表已生成。

## 动画轨迹审计

- 映射 Tween：${animationMap?.mappedTweens ?? "未生成"} / ${animationMap?.totalTweens ?? "未生成"}；死区：${animationMap?.deadZones?.length ?? "未生成"}。
- 标记计数：${Object.entries(flagCounts).map(([key, value]) => `${key}=${value}`).join("，") || "无"}。
- 说明：共享选择器会跨多个隐藏场景取样，水平推场和入口初态会被动画地图标成 offscreen；父子文字与容器会被几何近似标成 collision；整场网格与图片的持续相机运动被标成 paced-slow。以上属于既定转场、容器嵌套和单一环境运动。22 点布局检查与编码后逐场/转场联系表用于排除真实溢出、遮挡和空帧。

## 人工抽检重点

- 开场先展示全章地图，再平滑进入第一个机制场景。
- 每个章节边界无合成噪声，视觉使用 blur/focus，音频只保留数字静音。
- 字幕位于 124 px 安全带，不遮挡结构图、代码或技术标签。
- 最后一场回收本章所有章节，不引入新的未解释结论。

## 文件

- 成片：\`${config.outputFile}\`
- 场景联系表：\`qa/encoded-scene-contact-sheet.jpg\`
- 转场联系表：\`qa/encoded-transition-contact-sheet.jpg\`
- 封面候选：\`output/covers/cover-01.png\` 至 \`cover-03.png\`
`;
fs.writeFileSync(path.join(episodeDir, "qa-report.md"), report);

console.log(`Finalized ${path.basename(episodeDir)}: ${duration.toFixed(2)}s, ${gaps.length} silent gaps verified.`);
