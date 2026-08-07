import fs from "node:fs";
import path from "node:path";
import { episodes } from "./series-data-full.mjs";

const root = process.cwd();
const rows = episodes.map((episode) => {
  const dir = path.join(root, "series", episode.id);
  const timelineFile = path.join(dir, "assets/data/timeline.json");
  const videoFile = path.join(dir, "output", `kubernetes-advanced-${episode.id}.mp4`);
  const checkFile = path.join(dir, "qa-check.json");
  const inspectFile = path.join(dir, "qa-inspect.json");
  const qaSummaryFile = path.join(dir, "qa", "summary.txt");
  const detectFile = path.join(dir, "qa", "detect.txt");
  const timeline = fs.existsSync(timelineFile) ? JSON.parse(fs.readFileSync(timelineFile, "utf8")) : null;
  const check = fs.existsSync(checkFile) ? JSON.parse(fs.readFileSync(checkFile, "utf8")) : null;
  const inspect = fs.existsSync(inspectFile) ? JSON.parse(fs.readFileSync(inspectFile, "utf8")) : null;
  const video = fs.existsSync(videoFile);
  const videoQa = video && fs.existsSync(qaSummaryFile) && fs.existsSync(detectFile) && fs.statSync(detectFile).size === 0;
  const duration = timeline ? `${Math.floor(timeline.duration / 60)}:${String(Math.round(timeline.duration % 60)).padStart(2, "0")}` : "—";
  return `| ${episode.id.toUpperCase()} | ${episode.title} | ${duration} | ${timeline?.scenes.length ?? "—"} | ${timeline?.captions.length ?? "—"} | ${check?.ok ? "通过" : "—"} | ${inspect?.ok ? "通过" : "—"} | ${video ? "已渲染" : "待渲染"} | ${videoQa ? "通过" : "—"} |`;
});

const report = `# Kubernetes 进阶系列交付报告\n\n> 自动生成；以时间轴、严格检查 JSON、成片探测和 QA 产物为证据。\n\n| 集数 | 标题 | 时长 | 场景 | 字幕 | 严格检查 | 22 点抽样 | 成片 | 成片 QA |\n|---|---|---:|---:|---:|---|---|---|---|\n${rows.join("\n")}\n\n## 统一门禁\n\n- 时长 8–12 分钟，1920×1080，30fps。\n- 每集至少包含真实问题、主机制图、完整流、实验、故障树、证据与选型边界。\n- 字幕使用真实 TTS/SRT 时间，结束时强制隐藏。\n- 严格检查与 22 点抽样必须为 0 问题。\n- 成片检查音视频流、时间轴偏差、黑帧、冻帧和 5 个关键百分位抽帧。\n`;
fs.writeFileSync(path.join(root, "delivery-report.md"), report);
console.log(path.join(root, "delivery-report.md"));
