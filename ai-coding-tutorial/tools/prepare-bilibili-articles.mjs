import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const articlesDir = path.join(root, "articles");
const outputDir = path.join(root, "publish", "bilibili", "articles");
fs.mkdirSync(outputDir, { recursive: true });

const specs = [
  ["01-ai-coding-agent-era.md", "AI 编程进入 Agent 时代：变化的不是输入框", "2026-07-21 12:18:00", "video/ep06/output/covers/cover-01.png"],
  ["02-coding-agent-internals.md", "Coding Agent 怎样工作：从模型到工具循环", "2026-07-21 21:42:00", "video/ep02/output/covers/cover-01.png"],
  ["03-ai-coding-tool-landscape-2026.md", "2026 AI 编程工具生态与选型：别从榜单开始", "2026-07-22 11:26:00", "video/ep07/output/covers/cover-01.png"],
  ["04-vibe-agentic-spec-driven.md", "Vibe、Agentic 与 Spec-Driven：边界与选择", "2026-07-22 21:17:00", "video/ep04/output/covers/cover-01.png"],
  ["05-executable-task-contract.md", "怎样写 Agent 能执行的任务契约", "2026-07-23 11:53:00", "video/ep08/output/covers/cover-01.png"],
  ["06-context-engineering.md", "Context Engineering：Agent 如何选择事实", "2026-07-23 21:36:00", "video/ep03/output/covers/cover-01.png"],
  ["07-agents-rules-skills-hooks.md", "AGENTS.md、Rules、Skills、Hooks 如何分工", "2026-07-24 11:08:00", "video/ep03/output/covers/cover-02.png"],
  ["08-mcp-agent-tool-engineering.md", "MCP 与 Agent 工具工程：连接不是越多越好", "2026-07-24 21:51:00", "video/ep05/output/covers/cover-01.png"],
  ["09-brownfield-understand-before-edit.md", "Brownfield 实战：让 Agent 先理解再修改", "2026-07-25 11:41:00", "video/ep01/output/covers/cover-01.png"],
  ["10-brownfield-test-driven-agent-change.md", "Brownfield 实战：用失败测试驱动修改", "2026-07-25 21:24:00", "video/ep01/output/covers/cover-02.png"],
  ["11-brownfield-verification-review-delivery.md", "Brownfield 实战：验证、Review 与可追责交付", "2026-07-26 10:57:00", "video/ep01/output/covers/cover-03.png"],
  ["12-cloud-agent-worktree-multi-agent.md", "Cloud Agent 与多 Agent：并行不是复制任务", "2026-07-26 21:46:00", "video/ep09/output/covers/cover-01.png"],
  ["13-ai-coding-security-governance.md", "AI 编程安全治理：从 Prompt 到真实副作用", "2026-07-27 11:32:00", "video/ep10/output/covers/cover-01.png"],
  ["14-does-ai-coding-improve-productivity.md", "AI 编程到底有没有提效：从研究到净收益", "2026-07-27 21:09:00", "video/ep11/output/covers/cover-01.png"]
];

const manifest = [];
for (let index = 0; index < specs.length; index += 1) {
  const [file, title, scheduledAt, coverRelative] = specs[index];
  const sourcePath = path.join(articlesDir, file);
  let markdown = fs.readFileSync(sourcePath, "utf8");
  markdown = markdown.replace(/^# .+\n+/, "");
  markdown = markdown.replace(/(?<!!)\[([^\]]+)\]\((?!https?:\/\/)([^)]+)\)/g, "$1");
  markdown = `> 本文为 AI 编程深度系列长文，含 AI 辅助创作内容。\n\n${markdown}`;

  const converted = spawnSync("pandoc", ["-f", "gfm", "-t", "html5", "--wrap=none"], {
    cwd: articlesDir,
    input: markdown,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024
  });
  if (converted.status !== 0) throw new Error(`pandoc failed for ${file}: ${converted.stderr}`);
  let html = converted.stdout;
  const imageFiles = [];
  html = html.replace(/src="([^"#?]+\.png)"/g, (match, src) => {
    const decoded = decodeURIComponent(src);
    const imagePath = path.resolve(articlesDir, decoded);
    if (!fs.existsSync(imagePath)) throw new Error(`missing image ${imagePath}`);
    imageFiles.push(imagePath);
    const base64 = fs.readFileSync(imagePath).toString("base64");
    return `src="data:image/png;base64,${base64}"`;
  });

  const articleId = `article-${String(index + 1).padStart(2, "0")}`;
  const htmlPath = path.join(outputDir, `${articleId}.html`);
  fs.writeFileSync(htmlPath, html);
  const scheduledEpoch = Math.floor(new Date(scheduledAt.replace(" ", "T") + "+08:00").getTime() / 1000);
  manifest.push({
    article: articleId,
    source: sourcePath,
    title,
    scheduled_at: scheduledAt,
    dtime: scheduledEpoch,
    html: htmlPath,
    cover: path.join(root, coverRelative),
    image_count: imageFiles.length,
    body_characters: markdown.replace(/\s/g, "").length,
    original: true,
    aigc: true,
    visibility: "public",
    collection: "AI 编程深度系列"
  });
}

const manifestPath = path.join(outputDir, "manifest.json");
fs.writeFileSync(manifestPath, `${JSON.stringify({
  name: "AI 编程深度系列",
  timezone: "Asia/Shanghai",
  scheduling_limit: "提交时需在当前+2小时到7天内",
  local_submit_interval_ms: 120000,
  articles: manifest
}, null, 2)}\n`);

const preview = `# B 站专栏发布前精确预览

> 发布范围：14 篇长文、132 张技术图  
> 计划：2026-07-21 至 2026-07-27，每天 2 篇  
> 本地节流：严格串行，每篇提交成功后暂停 2 分钟  
> 设置：所有人可见、原创声明、AI 辅助创作声明、评论开启、加入“AI 编程深度系列”文集

| 篇 | 计划时间 | 标题 | 字符 | 图片 | 封面 |
| --- | --- | --- | ---: | ---: | --- |
${manifest.map((item, index) => `| ${String(index + 1).padStart(2, "0")} | ${item.scheduled_at} | ${item.title} | ${item.body_characters} | ${item.image_count} | \`${item.cover}\` |`).join("\n")}

每篇正文的精确富文本位于同目录的 \`article-XX.html\`，内容由已通过门禁的 Markdown 转换，保留标题层级、列表、表格、代码块、官方外链与技术图。
`;
fs.writeFileSync(path.join(outputDir, "publish-preview.md"), preview);

console.log(`Prepared ${manifest.length} Bilibili articles with ${manifest.reduce((sum, item) => sum + item.image_count, 0)} images.`);
