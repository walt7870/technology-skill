import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = resolve(root, "publishing/bilibili");
const coverDir = resolve(outDir, "covers");
mkdirSync(coverDir, { recursive: true });

const pad = (n) => String(n).padStart(2, "0");

const shellQuote = (value) => `'${String(value).replaceAll("'", "'\\''")}'`;

function ffprobeDuration(videoPath) {
  const result = spawnSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", videoPath],
    { encoding: "utf8" },
  );
  if (result.status !== 0) {
    throw new Error(result.stderr || `ffprobe failed: ${videoPath}`);
  }
  return Number(result.stdout.trim());
}

function formatDuration(seconds) {
  const total = Math.round(seconds);
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${minutes}:${pad(rest)}`;
}

function formatLocal(date) {
  const y = date.getFullYear();
  const m = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  const hh = pad(date.getHours());
  const mm = pad(date.getMinutes());
  return `${y}-${m}-${d} ${hh}:${mm}`;
}

function csvEscape(value) {
  return `"${String(value).replaceAll('"', '""')}"`;
}

const tags = [
  "Python",
  "并发编程",
  "asyncio",
  "线程池",
  "进程池",
  "性能优化",
  "音频处理",
  "工程实践",
  "编程教学",
  "后端开发",
];

const collectionName = "Python 并发实战：从基础模型到语音工程";
const publishSlots = [
  "2026-08-09T13:06:00+08:00",
  "2026-08-09T20:18:00+08:00",
  "2026-08-10T11:08:00+08:00",
  "2026-08-10T19:42:00+08:00",
  "2026-08-11T09:54:00+08:00",
  "2026-08-11T16:27:00+08:00",
  "2026-08-12T10:21:00+08:00",
  "2026-08-12T20:56:00+08:00",
  "2026-08-13T11:34:00+08:00",
  "2026-08-13T18:49:00+08:00",
  "2026-08-14T09:47:00+08:00",
  "2026-08-14T21:12:00+08:00",
  "2026-08-15T10:58:00+08:00",
  "2026-08-15T17:36:00+08:00",
  "2026-08-16T11:19:00+08:00",
  "2026-08-16T20:23:00+08:00",
  "2026-08-17T10:14:00+08:00",
  "2026-08-17T19:08:00+08:00",
  "2026-08-18T11:06:00+08:00",
].map((value) => new Date(value));
const uploadStart = new Date("2026-08-09T07:45:00+08:00");
const uploadSpacingSeconds = 90;
const tid = 231;

const episodes = [];

for (let i = 0; i <= 18; i += 1) {
  const ep = `ep${pad(i)}`;
  const data = (await import(`../${ep}/video-data.mjs`)).default;
  const videoPath = resolve(root, `output/${ep}.mp4`);
  const duration = ffprobeDuration(videoPath);
  const publishAt = publishSlots[i];
  const uploadAfter = new Date(uploadStart.getTime() + i * uploadSpacingSeconds * 1000);
  const title = `${data.no} ${data.title}：${data.subtitle}`;
  const coverSource = resolve(root, `generated/${ep}/midpoints/01-${data.scenes[0].id}.jpg`);
  const coverPath = resolve(coverDir, `${ep}.jpg`);
  copyFileSync(coverSource, coverPath);

  const desc = [
    `Python 并发实战系列第 ${pad(i)} 集：${data.title}`,
    "",
    data.subtitle,
    "",
    "这套系列面向有一定 Python 基础、想深入并发实战的读者和观众。视频负责建立直观判断，配套博客会补充更完整的代码模板、排查链路、状态字段和检查清单。",
    "",
    "本集会把问题、诊断指标、解决方式和常用工具放在一起讲，避免只停留在抽象概念。",
    "",
    `合集：${collectionName}`,
  ].join("\n");

  const dynamic = `${data.no} ${data.title}。先看问题和资源边界，再看并发工具怎么落到工程里。`;

  episodes.push({
    ep,
    no: data.no,
    title,
    subtitle: data.subtitle,
    duration,
    durationText: formatDuration(duration),
    videoPath,
    coverPath,
    uploadAfter: formatLocal(uploadAfter),
    publishAt: formatLocal(publishAt),
    dtime: Math.floor(publishAt.getTime() / 1000),
    tid,
    tags: tags.join(","),
    desc,
    dynamic,
  });
}

const csvLines = [
  [
    "ep",
    "title",
    "duration",
    "video_path",
    "cover_path",
    "upload_after_local_time",
    "publish_at_local_time",
    "dtime",
    "tid",
    "tags",
    "desc",
    "dynamic",
  ].map(csvEscape).join(","),
  ...episodes.map((item) =>
    [
      item.ep,
      item.title,
      item.durationText,
      item.videoPath,
      item.coverPath,
      item.uploadAfter,
      item.publishAt,
      item.dtime,
      item.tid,
      item.tags,
      item.desc,
      item.dynamic,
    ].map(csvEscape).join(","),
  ),
];
writeFileSync(resolve(outDir, "bilibili-publish-schedule.csv"), `${csvLines.join("\n")}\n`);

writeFileSync(resolve(outDir, "bilibili-metadata.json"), `${JSON.stringify({
  collectionName,
  cadence: "本地脚本默认按 90 秒间隔提交稿件；本次建议执行时设置 SLEEP_SECONDS=120，B站定时发布为每天 2 集，时间随机分散在 09:47-21:12，避开凌晨睡觉时间。",
  tid,
  tags,
  uploadSpacingSeconds,
  episodes,
}, null, 2)}\n`);

const commandLines = [
  "#!/usr/bin/env bash",
  "set -euo pipefail",
  "",
  'COOKIE_FILE="${COOKIE_FILE:-cookies.json}"',
  'BILIUP_DIRECT="${BILIUP_DIRECT:-/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct}"',
  'SLEEP_SECONDS="${SLEEP_SECONDS:-90}"',
  "",
  'if [[ ! -f "$COOKIE_FILE" ]]; then',
  '  echo "Missing Bilibili cookie file: $COOKIE_FILE" >&2',
  '  echo "Run: biliup login -u $COOKIE_FILE" >&2',
  "  exit 1",
  "fi",
  "",
  'echo "Target collection/合集: Python 并发实战：从基础模型到语音工程"',
  'echo "Upload interval: ${SLEEP_SECONDS}s. Public schedule: two episodes per day at random non-sleep hours +0800."',
  "",
];

episodes.forEach((item, index) => {
  commandLines.push(`echo "Uploading ${item.no}: ${item.publishAt} scheduled publish"`);
  commandLines.push(
    [
      '"$BILIUP_DIRECT"',
      "-u",
      '"$COOKIE_FILE"',
      "upload",
      "--submit",
      "web",
      "--copyright",
      "1",
      "--tid",
      String(item.tid),
      "--no-reprint",
      "1",
      "--cover",
      shellQuote(item.coverPath),
      "--title",
      shellQuote(item.title),
      "--desc",
      shellQuote(item.desc),
      "--dynamic",
      shellQuote(item.dynamic),
      "--tag",
      shellQuote(item.tags),
      "--dtime",
      String(item.dtime),
      shellQuote(item.videoPath),
    ].join(" "),
  );
  if (index !== episodes.length - 1) {
    commandLines.push('echo "Sleeping before next upload..."');
    commandLines.push('sleep "$SLEEP_SECONDS"');
  }
  commandLines.push("");
});

writeFileSync(resolve(outDir, "upload-scheduled-drafts.sh"), `${commandLines.join("\n")}\n`);

const tableRows = episodes.map(
  (item) => `| ${item.no} | ${item.title.replaceAll("|", " ")} | ${item.durationText} | ${item.uploadAfter} | ${item.publishAt} | \`${item.dtime}\` |`,
);

writeFileSync(resolve(outDir, "README.md"), `# B站合集发布准备

> 生成时间：2026-08-09
> 发布状态：仅生成本地投放包，尚未上传。
> 合集名称：${collectionName}

## 发布策略

- 上传节奏：本地脚本从 EP00 开始顺序提交，默认每 90 秒提交一集；本次建议设置 \`SLEEP_SECONDS=120\`，即约每 2 分钟提交一集。
- 公开节奏：从 2026-08-09 起，每天 2 集；发布时间随机分散在 09:47-21:12，避开凌晨睡觉时间。
- 投稿类型：自制。
- 分区参数：\`${tid}\`。
- 标签：${tags.join("、")}。
- 转载设置：禁止转载。
- 封面：每集使用本集开场画面，见 \`covers/epXX.jpg\`。
- 合集：上传/审核后在 B站创作中心加入「${collectionName}」合集；当前命令行工具没有在帮助信息中暴露合集绑定参数。

## 文件

- 排期表：\`bilibili-publish-schedule.csv\`
- 结构化元数据：\`bilibili-metadata.json\`
- 上传命令：\`upload-scheduled-drafts.sh\`
- 封面目录：\`covers/\`

## 执行前检查

1. 确认 B站账号登录态：\`biliup login -u cookies.json\`
2. 确认排期表里的标题、简介、标签和封面。
3. 确认第一集定时时间距离提交时间大于 4 小时。
4. 执行：\`COOKIE_FILE=/path/to/cookies.json SLEEP_SECONDS=90 bash publishing/bilibili/upload-scheduled-drafts.sh\`
5. 上传后到 B站创作中心确认稿件状态、合集归档、封面裁剪和定时发布时间。

## 排期

| 集数 | 标题 | 时长 | 建议提交时间 | 定时发布时间 | dtime |
| --- | --- | --- | --- | --- | --- |
${tableRows.join("\n")}
`);

console.log(`Prepared ${episodes.length} Bilibili publishing entries in ${outDir}`);
