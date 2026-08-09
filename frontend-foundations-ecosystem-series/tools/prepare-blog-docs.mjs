import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const blogRoot = "/Users/niu/project/blog/docs";
const sourceArticleDir = join(projectRoot, "articles");
const targetDir = join(blogRoot, "docs/devlanguage/front/frontend-foundations-series");
const publicFigureDir = join(blogRoot, "public/front/frontend-foundations-series");
const sidebarPath = join(blogRoot, ".vitepress/sidebar.ts");
const frontIndexPath = join(blogRoot, "docs/devlanguage/front/index.md");
const reportDir = join(projectRoot, "publishing/blog-jd");

const canonicalFiles = [
  "01-modern-frontend-overview.md",
  "02-browser-navigation-pipeline.md",
  "03-html-css-javascript-responsibilities.md",
  "04-devtools-evidence-chain.md",
  "05-semantic-html-dom-structure.md",
  "06-html-form-model.md",
  "07-css-cascade-specificity.md",
  "08-css-layout-flex-grid.md",
  "09-responsive-design.md",
  "10-web-accessibility-basics.md",
  "11-javascript-language-model.md",
  "12-dom-programming.md",
  "13-browser-event-system.md",
  "14-javascript-event-loop.md",
  "15-fetch-network-requests.md",
  "16-browser-storage.md",
  "17-javascript-modules.md",
  "18-typescript-static-types.md",
  "19-node-package-management.md",
  "20-vite-build-pipeline.md",
  "21-frontend-quality-toolchain.md",
  "22-component-reactive-ui.md",
  "23-framework-architecture-comparison.md",
  "24-web-rendering-architecture.md",
  "25-frontend-application-architecture.md",
  "26-frontend-testing-layers.md",
  "27-web-performance-engineering.md",
  "28-web-frontend-security.md",
  "29-frontend-delivery-observability.md",
  "30-ai-assisted-frontend-learning-path.md",
  "31-react-components-hooks-state.md",
  "32-vue-sfc-reactivity-composition.md",
  "33-angular-di-signals-application-structure.md",
];

mkdirSync(targetDir, { recursive: true });
mkdirSync(publicFigureDir, { recursive: true });
mkdirSync(reportDir, { recursive: true });

function titleOf(markdown) {
  return markdown.split(/\r?\n/).find((line) => line.startsWith("# "))?.replace(/^#\s+/, "").trim() || "";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function extractSectionTitles(markdown) {
  const titles = [];
  for (const line of markdown.split(/\r?\n/)) {
    const match = line.match(/^###\s+\d+\.\s+(.+)/);
    if (match) {
      const title = match[1].trim();
      if (!titles.includes(title) && !/完整内容已经迁移/.test(title)) titles.push(title);
    }
  }
  return titles.slice(0, 8);
}

function figureSvg({ ep, title, sectionTitles }) {
  const width = 1440;
  const rowHeight = 92;
  const top = 168;
  const height = Math.max(760, top + sectionTitles.length * rowHeight + 96);
  const accent = "#22d3ee";
  const purple = "#a78bfa";
  const lines = sectionTitles.length ? sectionTitles : ["技术问题", "浏览器或工具处理", "可观察结果", "排查入口"];
  const boxes = lines.map((line, index) => {
    const y = top + index * rowHeight;
    const color = index % 2 === 0 ? accent : purple;
    const next = index < lines.length - 1
      ? `<path d="M720 ${y + 62} L720 ${y + 86}" stroke="${color}" stroke-width="3" stroke-linecap="round" opacity="0.75"/><path d="M712 ${y + 78} L720 ${y + 88} L728 ${y + 78}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>`
      : "";
    return `
      <g>
        <rect x="250" y="${y}" width="940" height="64" rx="18" fill="#111827" stroke="${color}" stroke-width="2" opacity="0.96"/>
        <text x="296" y="${y + 40}" fill="#e5e7eb" font-size="24" font-family="PingFang SC, Microsoft YaHei, Arial, sans-serif">${String(index + 1).padStart(2, "0")}｜${escapeHtml(line).slice(0, 48)}</text>
        ${next}
      </g>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#020617"/>
      <stop offset="52%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#111827"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="0%" r="70%">
      <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.24"/>
      <stop offset="55%" stop-color="#1d4ed8" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <rect width="${width}" height="${height}" fill="url(#glow)"/>
  <text x="80" y="82" fill="#67e8f9" font-size="24" font-family="Inter, Arial, sans-serif" letter-spacing="3">${ep.toUpperCase()} · FRONTEND FOUNDATIONS</text>
  <text x="80" y="126" fill="#f8fafc" font-size="36" font-weight="700" font-family="PingFang SC, Microsoft YaHei, Arial, sans-serif">${escapeHtml(title).slice(0, 42)}</text>
  <text x="80" y="${height - 54}" fill="#94a3b8" font-size="22" font-family="PingFang SC, Microsoft YaHei, Arial, sans-serif">视频主线 + 博客深讲：机制、证据、边界、排查</text>
  ${boxes}
</svg>
`;
}

function rewriteForPublicArticle({ file, source }) {
  const ep = `ep${file.slice(0, 2)}`;
  const title = titleOf(source);
  const sectionTitles = extractSectionTitles(source);
  const figureName = `${ep}-flow.svg`;
  const figurePath = join(publicFigureDir, figureName);
  writeFileSync(figurePath, figureSvg({ ep, title, sectionTitles }));

  const introNote = [
    `> 视频入口：B站合集《前端全链路：从浏览器基础到现代生态》上传并核验后回填正式链接。`,
    `> 本文是 ${ep.toUpperCase()} 的博客深讲版，包含视频主线，但比视频补充更多机制、流程图、边界判断和排查清单。`,
    "",
    `![${title} 技术流程图](/front/frontend-foundations-series/${figureName})`,
  ].join("\n");

  const rewritten = source
    .replace(/^> 对应视频：[^\n]+\n?/m, `${introNote}\n`)
    .replace(/本地[^\n`]*`\/Users\/[^`]+`/g, "本地归档路径已在项目仓库保留")
    .replace(/\/Users\/niu\/project\/AI\/技术科普\/frontend-foundations-ecosystem-series\/[^\s)`]+/g, "本地项目归档");
  return escapeRawAnglesForVue(rewritten);
}

function escapeRawAnglesForVue(markdown) {
  const lines = markdown.split(/\r?\n/);
  let inFence = false;
  return lines.map((line) => {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      return line;
    }
    if (inFence) return line;
    return line
      .split(/(`[^`]*`)/g)
      .map((part) => {
        if (part.startsWith("`") && part.endsWith("`")) return part;
        return part.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
      })
      .join("");
  }).join("\n");
}

const rows = [];

for (const file of canonicalFiles) {
  const sourcePath = join(sourceArticleDir, file);
  if (!existsSync(sourcePath)) throw new Error(`Missing source article: ${sourcePath}`);
  const source = readFileSync(sourcePath, "utf8");
  const body = rewriteForPublicArticle({ file, source });
  const targetPath = join(targetDir, file);
  writeFileSync(targetPath, body);
  rows.push({
    no: file.slice(0, 2),
    file,
    title: titleOf(source),
    link: `/docs/devlanguage/front/frontend-foundations-series/${file.replace(/\.md$/, "")}`,
  });
}

const indexTable = rows.map((row) => `| EP${row.no} | [${row.title}](./${row.file}) |`).join("\n");

writeFileSync(join(targetDir, "index.md"), `# 前端全链路：从浏览器基础到现代生态

这是一套从浏览器基础走到现代前端生态的系列文章。视频负责先把主线讲清楚，博客版在同一条线上继续展开：浏览器如何导航和渲染，HTML、CSS、JavaScript 各自负责什么，TypeScript、Node、Vite、测试、性能、安全、部署和框架生态怎样组成真实前端工程。

> 对应视频合集：B站《前端全链路：从浏览器基础到现代生态》上传、定时与合集核验后回填正式链接。
> 当前博客状态：本地生成并接入站点；线上发布需要单独执行部署并完成 HTTPS 页面核验。

![前端全链路系列技术地图](/front/frontend-foundations-series/ep01-flow.svg)

## 阅读路线

如果基础比较薄，建议按 EP01 到 EP30 顺序阅读，再看 EP31 到 EP33 的 React、Vue、Angular 专项。前三十篇会先把浏览器、Web 平台和工程化链路讲清楚；后三篇再单独下钻框架心智模型，避免一开始就陷进 API 列表。

| 篇目 | 主题 |
| --- | --- |
${indexTable}

## 这套文章怎么读

- 遇到页面显示问题，优先看 EP02、EP03、EP04、EP07、EP08。
- 遇到交互、异步、请求和状态问题，优先看 EP11 到 EP17。
- 遇到工程化、依赖、构建和质量问题，优先看 EP18 到 EP21。
- 做框架选型或理解渲染架构，优先看 EP22 到 EP25，再看 EP31 到 EP33。
- 准备上线和排查线上问题，优先看 EP26 到 EP29。

## 核心判断

现代前端不是一组工具名，而是一条运行链路：浏览器加载资源，Web 平台提供结构、样式和行为，工程化工具保证代码可检查、可构建、可协作，框架负责组织复杂 UI，测试、性能、安全和监控让功能能够稳定交付。
`);

function buildSidebarBlock() {
  const items = rows.map((row) => `                { text: '${row.no}. ${row.title.replaceAll("'", "\\'").slice(0, 26)}', link: '${row.link}' },`).join("\n");
  return `            {
              text: '前端全链路系列',
              collapsed: true,
              items: [
                { text: '系列导读', link: '/docs/devlanguage/front/frontend-foundations-series/' },
${items}
              ],
            },`;
}

function updateSidebar() {
  let sidebar = readFileSync(sidebarPath, "utf8");
  const block = buildSidebarBlock();
  const markerStart = "            {\n              text: '前端全链路系列',";
  const existingStart = sidebar.indexOf(markerStart);
  if (existingStart !== -1) {
    const nextBlockStart = sidebar.indexOf("\n            {\n              text: 'Electron 深度科普'", existingStart);
    if (nextBlockStart === -1) throw new Error("Could not locate sidebar replacement boundary.");
    sidebar = `${sidebar.slice(0, existingStart)}${block}${sidebar.slice(nextBlockStart)}`;
  } else {
    const anchor = "            { text: '前端概览', link: '/docs/devlanguage/front/' },";
    if (!sidebar.includes(anchor)) throw new Error("Could not locate front overview sidebar anchor.");
    sidebar = sidebar.replace(anchor, `${anchor}\n${block}`);
  }
  writeFileSync(sidebarPath, sidebar);
}

function updateFrontIndex() {
  let frontIndex = readFileSync(frontIndexPath, "utf8");
  const row = "| 系列课程 | 从浏览器基础到现代前端生态的 33 篇深度图文 | [前端全链路系列](./frontend-foundations-series/) |";
  if (!frontIndex.includes(row)) {
    const anchor = "| 基础能力 | HTML 语义、CSS 布局、JavaScript/TypeScript、浏览器模型 | 本页 |";
    frontIndex = frontIndex.replace(anchor, `${anchor}\n${row}`);
  }

  const note = [
    "## 系列课程",
    "",
    "[前端全链路：从浏览器基础到现代生态](./frontend-foundations-series/) 是这个专区的系统化学习路线。它把浏览器导航、HTML/CSS/JavaScript、TypeScript、Node、Vite、框架、渲染架构、测试、性能、安全和部署监控放到一条链路里讲，适合从基础补到现代前端工程。",
  ].join("\n");
  if (!frontIndex.includes("## 系列课程")) {
    frontIndex = frontIndex.replace("## 基础边界", `${note}\n\n## 基础边界`);
  }
  writeFileSync(frontIndexPath, frontIndex);
}

updateSidebar();
updateFrontIndex();

const report = {
  generatedAt: new Date().toISOString(),
  status: "local-blog-docs-prepared",
  blogRoot,
  targetDir,
  publicFigureDir,
  localRoute: "/docs/devlanguage/front/frontend-foundations-series/",
  expectedOnlineUrl: "https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/",
  articles: rows,
};

writeFileSync(join(reportDir, "blog-jd-prep-2026-08-09.json"), `${JSON.stringify(report, null, 2)}\n`);
writeFileSync(join(reportDir, "blog-jd-prep-2026-08-09.md"), `# 前端全链路博客本地发布准备

生成时间：2026-08-09（Asia/Shanghai）

## 范围

- 博客仓库：\`${blogRoot}\`
- 站内目录：\`docs/devlanguage/front/frontend-foundations-series/\`
- 静态图目录：\`public/front/frontend-foundations-series/\`
- 预期线上入口：<${report.expectedOnlineUrl}>

## 已完成

- 已写入系列导读页和 33 篇正文。
- 已生成 33 张 SVG 技术流程图，并插入对应正文顶部。
- 已更新前端专区首页，加入系列课程入口。
- 已更新 VitePress 侧边栏，加入 33 篇目录。
- B 站链接当前保留占位，等待视频上传、定时和合集核验后回填。

## 文章列表

| 篇目 | 标题 |
| --- | --- |
${rows.map((row) => `| EP${row.no} | ${row.title} |`).join("\n")}

## 状态边界

当前只是本地博客仓库准备结果，不代表线上已发布。线上发布需要执行博客仓库部署脚本并核验 HTTPS 页面。
`);

console.log(JSON.stringify({ articles: rows.length, targetDir, publicFigureDir, report: join(reportDir, "blog-jd-prep-2026-08-09.md") }, null, 2));
