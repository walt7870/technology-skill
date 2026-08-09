import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const seriesRoot = resolve(projectRoot, "series");
const outDir = resolve(projectRoot, "publishing/bilibili");
const coverDir = resolve(outDir, "covers");

mkdirSync(coverDir, { recursive: true });

const pad = (value) => String(value).padStart(2, "0");
const collectionName = "前端全链路：从浏览器基础到现代生态";
const tid = 231;
const uploadSpacingSeconds = 60;
const publishStart = new Date("2026-08-10T09:30:00+08:00");
const publishSlots = [
  { hour: 9, minute: 30 },
  { hour: 14, minute: 30 },
  { hour: 20, minute: 30 },
];
const tags = [
  "前端",
  "Web",
  "JavaScript",
  "HTML",
  "CSS",
  "TypeScript",
  "React",
  "Vue",
  "Angular",
  "程序员",
];
const blogBaseUrl = "https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series";

const fallbackArticleFiles = {
  ep03: "03-html-css-javascript-responsibilities.md",
  ep04: "04-devtools-evidence-chain.md",
};

const fallbackTitles = {
  ep03: "Web 平台的三门语言：HTML、CSS 与 JavaScript",
  ep04: "浏览器 DevTools 技术体系：DOM、网络、运行时与性能",
};

const fallbackShortTitles = {
  ep03: "HTML/CSS/JavaScript 分工",
  ep04: "DevTools 证据链",
};

const fallbackIntros = {
  ep03: "把 HTML、CSS 与 JavaScript 的结构、表现和行为边界拆清楚。",
  ep04: "把 Elements、Console、Sources、Network 和 Performance 放进同一条排查证据链。",
};

function shellQuote(value) {
  return `'${String(value).replaceAll("'", "'\\''")}'`;
}

function formatLocal(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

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
  const rounded = Math.round(seconds);
  return `${Math.floor(rounded / 60)}:${pad(rounded % 60)}`;
}

function publishDateFor(index) {
  const dayOffset = Math.floor(index / publishSlots.length);
  const slot = publishSlots[index % publishSlots.length];
  const date = new Date(publishStart);
  date.setDate(publishStart.getDate() + dayOffset);
  date.setHours(slot.hour, slot.minute, 0, 0);
  return date;
}

function csvEscape(value) {
  return `"${String(value).replaceAll('"', '""')}"`;
}

async function loadEpisodeData(ep) {
  const sourcePath = resolve(seriesRoot, ep, "episode-source.mjs");
  if (existsSync(sourcePath)) {
    return (await import(pathToFileURL(sourcePath).href)).default;
  }
  const articleFile = fallbackArticleFiles[ep];
  const articlePath = resolve(projectRoot, "articles", articleFile);
  const article = existsSync(articlePath) ? readFileSync(articlePath, "utf8") : "";
  return {
    ep,
    title: fallbackTitles[ep],
    shortTitle: fallbackShortTitles[ep],
    articleFile,
    articleIntro: fallbackIntros[ep],
    articleSummary: article.match(/## 总结\s*\n([\s\S]+)$/)?.[1]?.trim().split(/\n{2,}/)[0] || "",
  };
}

function makeCover(videoPath, coverPath) {
  const result = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-ss",
      "00:00:02",
      "-i",
      videoPath,
      "-frames:v",
      "1",
      "-vf",
      "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2",
      "-q:v",
      "2",
      coverPath,
    ],
    { encoding: "utf8" },
  );
  if (result.status !== 0) {
    throw new Error(result.stderr || `ffmpeg cover failed: ${videoPath}`);
  }
}

const episodes = [];

for (let i = 1; i <= 33; i += 1) {
  const ep = `ep${pad(i)}`;
  const data = await loadEpisodeData(ep);
  const videoPath = resolve(seriesRoot, ep, "output", `${ep}-draft.mp4`);
  if (!existsSync(videoPath)) throw new Error(`Missing video: ${videoPath}`);
  const coverPath = resolve(coverDir, `${ep}.jpg`);
  makeCover(videoPath, coverPath);
  const duration = ffprobeDuration(videoPath);
  const publishAt = publishDateFor(i - 1);
  const articlePath = resolve(projectRoot, "articles", data.articleFile);
  const articleOnlineUrl = `${blogBaseUrl}/${data.articleFile.replace(/\.md$/, ".html")}`;
  const title = `${ep.toUpperCase()} ${data.title}`;
  const desc = [
    `${collectionName}｜${ep.toUpperCase()}`,
    "",
    data.articleIntro || data.articleSummary || `这一期讲 ${data.title}。`,
    "",
    "视频负责把主线讲清楚；配套博客会展开更多机制细节、流程图、框架图、排查清单和练习。",
    "",
    `配套博客：${articleOnlineUrl}`,
    `合集：${collectionName}`,
  ].join("\n");
  const dynamic = `${ep.toUpperCase()} ${data.shortTitle || data.title}：把前端知识放回浏览器、工程化和真实交付链路里理解。`;
  episodes.push({
    ep,
    order: i,
    title,
    duration,
    durationText: formatDuration(duration),
    videoPath,
    coverPath,
    articlePath,
    articleOnlineUrl,
    publishAt: formatLocal(publishAt),
    dtime: Math.floor(publishAt.getTime() / 1000),
    tid,
    tags: tags.join(","),
    desc,
    dynamic,
  });
}

const metadata = {
  generatedAt: new Date().toISOString(),
  status: "local-prepared-only",
  collectionName,
  tid,
  tags,
  copyright: "自制",
  noReprint: true,
  uploadSpacingSeconds,
  publishRule: "2026-08-10 起每天 3 集，09:30、14:30、20:30（Asia/Shanghai）定时发布；本地上传动作默认间隔 60 秒。",
  episodes,
};

writeFileSync(resolve(outDir, "bilibili-metadata.json"), `${JSON.stringify(metadata, null, 2)}\n`);

const csvLines = [
  [
    "order",
    "ep",
    "title",
    "duration",
    "video_path",
    "cover_path",
    "article_path",
    "publish_at_local_time",
    "dtime",
    "tid",
    "tags",
    "desc",
    "dynamic",
  ].map(csvEscape).join(","),
  ...episodes.map((item) =>
    [
      item.order,
      item.ep,
      item.title,
      item.durationText,
      item.videoPath,
      item.coverPath,
      item.articlePath,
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

const commandLines = [
  "#!/usr/bin/env bash",
  "set -euo pipefail",
  "",
  'COOKIE_FILE="${COOKIE_FILE:-/Users/niu/project/AI/技术科普/git-science/publish_bilibili/cookies.json}"',
  'BILIUP_DIRECT="${BILIUP_DIRECT:-/Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/biliup-direct}"',
  `SLEEP_SECONDS="\${SLEEP_SECONDS:-${uploadSpacingSeconds}}"`,
  'LOG_DIR="${LOG_DIR:-$(cd "$(dirname "$0")" && pwd)/logs}"',
  "",
  'mkdir -p "$LOG_DIR"',
  "",
  'if [[ ! -f "$COOKIE_FILE" ]]; then',
  '  echo "Missing Bilibili cookie file: $COOKIE_FILE" >&2',
  "  exit 1",
  "fi",
  "",
  `echo "Target collection/合集: ${collectionName}"`,
  'echo "Upload interval: ${SLEEP_SECONDS}s. Public schedule: 3 episodes/day at 09:30, 14:30, 20:30 +0800."',
  'echo "This script uploads scheduled drafts only. Collection membership must be verified after upload."',
  "",
];

episodes.forEach((item, index) => {
  commandLines.push(`echo "Uploading ${item.ep.toUpperCase()}: ${item.publishAt} scheduled publish"`);
  commandLines.push(
    `${[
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
      ].join(" ")} 2>&1 | tee "$LOG_DIR/${item.ep}.log"`,
  );
  if (index !== episodes.length - 1) {
    commandLines.push('echo "Sleeping before next upload..."');
    commandLines.push('sleep "$SLEEP_SECONDS"');
  }
  commandLines.push("");
});

const uploadScriptPath = resolve(outDir, "upload-scheduled-drafts.sh");
writeFileSync(uploadScriptPath, `${commandLines.join("\n")}\n`);
spawnSync("chmod", ["0755", uploadScriptPath]);

const tableRows = episodes.map(
  (item) => `| ${item.order} | ${item.ep.toUpperCase()} | ${item.title.replaceAll("|", " ")} | ${item.durationText} | ${item.publishAt} |`,
);

writeFileSync(resolve(outDir, "README.md"), `# B站合集发布准备：${collectionName}

生成时间：2026-08-09（Asia/Shanghai）

状态：仅生成本地发布包，尚未上传、尚未创建或绑定合集。

## 发布策略

- 合集名称：${collectionName}
- 投稿类型：自制
- 分区参数：\`${tid}\`
- 标签：${tags.join("、")}
- 转载设置：禁止转载
- 上传间隔：默认 \`${uploadSpacingSeconds}\` 秒提交一集，用来降低连续投稿触发风控的概率
- 公开排期：2026-08-10 起每天 3 集，分别为 09:30、14:30、20:30（Asia/Shanghai），共 11 天
- 封面：已从每集 2 秒处抽取首屏封面，见 \`covers/epXX.jpg\`
- 简介：已回填逐集 JD 博客 HTTPS 链接

## 本地文件

- 元数据：\`bilibili-metadata.json\`
- 排期表：\`bilibili-publish-schedule.csv\`
- 上传脚本：\`upload-scheduled-drafts.sh\`
- 上传日志：执行后写入 \`logs/epXX.log\`

## 上传前确认项

上传前需要人工确认：标题、简介、标签、分区、封面、合集名和排期。上传成功后，还需要通过 B 站创作中心核验稿件状态、BV 号、定时时间和合集成员顺序，才能把状态从 \`local-only\` 更新为 \`uploaded/scheduled/collection verified\`。

## 排期预览

| 顺序 | 集数 | 标题 | 时长 | 定时发布时间 |
| ---: | --- | --- | ---: | --- |
${tableRows.join("\n")}
`);

console.log(JSON.stringify({
  episodes: episodes.length,
  outDir,
  metadataPath: resolve(outDir, "bilibili-metadata.json"),
  schedulePath: resolve(outDir, "bilibili-publish-schedule.csv"),
  uploadScriptPath,
}, null, 2));
