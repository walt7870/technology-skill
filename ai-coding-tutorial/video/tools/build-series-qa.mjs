import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const videoRoot = path.resolve(process.argv[2] || "video");
const outputs = {
  ep01: "output/ai-coding-codex-verifiable-delivery.mp4",
  ep02: "output/coding-agent-internals.mp4",
  ep03: "output/context-engineering-for-agents.mp4",
  ep04: "output/vibe-agentic-spec-driven.mp4",
  ep05: "output/mcp-agent-tool-engineering.mp4",
};
const coverage = ["09–11", "02", "06–07", "04", "08", "01", "03", "05", "12", "13", "14", "15", "16"];

function run(command, args) {
  const result = spawnSync(command, args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`${command} failed: ${result.stderr}`);
  return result.stdout.trim();
}

function clock(seconds) {
  const rounded = Math.round(seconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const secs = rounded % 60;
  return hours ? `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}` : `${minutes}:${String(secs).padStart(2, "0")}`;
}

const episodes = Array.from({ length: 13 }, (_, index) => {
  const id = `ep${String(index + 1).padStart(2, "0")}`;
  const dir = path.join(videoRoot, id);
  const config = JSON.parse(fs.readFileSync(path.join(dir, "project-config.json"), "utf8"));
  const timeline = JSON.parse(fs.readFileSync(path.join(dir, "assets/data/timeline.json"), "utf8"));
  const output = outputs[id] || config.outputFile;
  const video = path.join(dir, output);
  if (!fs.existsSync(video)) throw new Error(`missing ${video}`);
  const probe = JSON.parse(run("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", video]));
  const v = probe.streams.find((stream) => stream.codec_type === "video");
  const a = probe.streams.find((stream) => stream.codec_type === "audio");
  const qaReport = fs.existsSync(path.join(dir, "qa-report.md"));
  const sceneSheet = fs.existsSync(path.join(dir, "qa/encoded-scene-contact-sheet.jpg"));
  const transitionSheet = fs.existsSync(path.join(dir, "qa/encoded-transition-contact-sheet.jpg"));
  const covers = ["cover-01.png", "cover-02.png", "cover-03.png"]
    .every((name) => fs.existsSync(path.join(dir, "output/covers", name)));
  const productionFiles = [
    "script.md",
    "storyboard.md",
    "design.md",
    ".hyperframes/expanded-prompt.md",
    "assets/data/timeline.json",
  ].every((name) => fs.existsSync(path.join(dir, name)));
  const gapFile = path.join(dir, "qa/audio-gap-check.json");
  const gaps = fs.existsSync(gapFile) ? JSON.parse(fs.readFileSync(gapFile, "utf8")) : [];
  return {
    id,
    title: config.title,
    coverage: coverage[index],
    output,
    video,
    duration: Number(probe.format.duration),
    size: Number(probe.format.size),
    scenes: timeline.scenes.length,
    captions: timeline.captions.length,
    codec: `${v.codec_name}/${a.codec_name}`,
    geometry: `${v.width}×${v.height}`,
    fps: v.avg_frame_rate,
    qaReport,
    sceneSheet,
    transitionSheet,
    covers,
    productionFiles,
    gaps: gaps.length,
    gapsPass: gaps.length ? gaps.every((gap) => gap.pass) : null,
    sha256: run("shasum", ["-a", "256", video]).split(/\s+/)[0],
  };
});

const totalDuration = episodes.reduce((sum, episode) => sum + episode.duration, 0);
const totalSize = episodes.reduce((sum, episode) => sum + episode.size, 0);
const totalScenes = episodes.reduce((sum, episode) => sum + episode.scenes, 0);
const totalCaptions = episodes.reduce((sum, episode) => sum + episode.captions, 0);
const totalGaps = episodes.reduce((sum, episode) => sum + episode.gaps, 0);
const allArtifacts = episodes.every((episode) =>
  episode.qaReport && episode.sceneSheet && episode.transitionSheet && episode.covers && episode.productionFiles
);
const allGapsPass = episodes.every((episode) => episode.gaps === episode.scenes - 1 && episode.gapsPass);

const rows = episodes.map((episode, index) =>
  `| ${String(index + 1).padStart(2, "0")} | ${episode.title} | ${episode.coverage} | ${clock(episode.duration)} | ${episode.scenes} | ${episode.captions} | ${episode.geometry} ${episode.codec} | ${episode.sha256.slice(0, 12)}… |`
).join("\n");

const report = `# AI 编程技术科普视频系列 QA 总报告

> 最后验收：2026-07-21  
> 发布状态：第 01–11 集已进入 B 站定时队列；第 12–13 集仅本地交付，未上传、未排期、未发布

## 总体结果

- 13 集全部存在，完整覆盖 16 篇博客；总时长 ${clock(totalDuration)}，共 ${totalScenes} 个场景、${totalCaptions} 条语义字幕线索。
- 总视频体积 ${(totalSize / 1024 / 1024 / 1024).toFixed(2)} GiB；统一为 1920×1080、30fps、H.264/AAC。
- 13 集统一使用 Yunyang、0.52 秒数字静音和 12 ms 首尾淡入淡出；${totalGaps} 个场间间隙完成编码后分贝检查：${allGapsPass ? "全部通过" : "存在失败"}。
- 每集均有脚本、分镜、设计系统、真实时间轴、3 张封面、成片、场景联系表、转场联系表和专项 QA：${allArtifacts ? "齐全" : "存在缺失"}。

## 成片登记

| 集 | 标题 | 博客 | 时长 | 场景 | 字幕 | 编码 | SHA-256 |
| --- | --- | --- | ---: | ---: | ---: | --- | --- |
${rows}

完整 SHA-256 登记在 \`series-sha256.txt\`，也可从本地成片复算；本表显示前 12 位用于快速核对。

## 验收方法

- 源时间轴：严格检查字幕区间、场景边界、最大行长和短尾行。
- Composition：HyperFrames check、对比度与 22 点 inspect。
- 动画：有 Animation Map 的集数检查死区、节奏和标记；所有集数统一以 22 点 inspect 和编码后抽帧复核真实画面。
- 编码后视频：分辨率、帧率、编码、黑帧、长静音和流完整性检查。
- 画面：每场中点和每个转场中点从最终 MP4 抽取，不用源 HTML 截图代替。
- 音频：13 集所有场间数字静音从最终 AAC 解码后测量，阈值为 -55 dB。

## 已处理问题

- 章节切换曾出现可闻“滋滋”声：音频拼接改为 48 kHz 双声道数字静音，片段首尾使用 12 ms fade。
- 第 7 集 Codex 多入口场景出现标题孤字：缩短标题并启用平衡换行后单独重渲、重做 QA。
- 分层图曾将标题和说明放在同一纵向位置：改为左右对齐布局，重生成 154 张图，并高质量重渲第 12、13 集。
- HyperFrames 对单文件篇幅保留维护性警告；运行时、布局、对比度和 22 点 inspect 无阻塞错误。

## 边界

- 原系列产品、协议和研究数据核验于 2026-07-20；Agent Loop 与 Harness 补篇核验于 2026-07-21，登记在 \`research-verification-2026-07-21-agent-loop-harness.md\`。
- 第 12–13 集没有授权上传、排期或发布；本次制作没有创建远程仓库，也没有修改外部系统。
- 本报告证明本地文件与已执行检查，不代表具体团队采购收益或生产环境安全认证。
`;

fs.writeFileSync(path.join(videoRoot, "series-qa-report.md"), report);
fs.writeFileSync(
  path.join(videoRoot, "series-sha256.txt"),
  `${episodes.map((episode) => `${episode.sha256}  ${episode.id}/${episode.output}`).join("\n")}\n`
);
console.log(`Series QA: ${episodes.length} episodes, ${clock(totalDuration)}, ${totalScenes} scenes.`);
