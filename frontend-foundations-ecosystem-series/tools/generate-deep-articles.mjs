import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const seriesRoot = resolve(projectRoot, "series");
const articlesRoot = resolve(projectRoot, "articles");

mkdirSync(articlesRoot, { recursive: true });

const pad = (value) => String(value).padStart(2, "0");

const fallbackArticleFiles = {
  ep03: "03-html-css-javascript-responsibilities.md",
  ep04: "04-devtools-evidence-chain.md",
};

const fallbackTitles = {
  ep03: "Web 平台的三门语言：HTML、CSS 与 JavaScript",
  ep04: "浏览器 DevTools 技术体系：DOM、网络、运行时与性能",
};

const canonicalArticleFiles = {
  ep01: "01-modern-frontend-overview.md",
  ep02: "02-browser-navigation-pipeline.md",
};

const fallbackIntros = {
  ep03:
    "这一篇把一个网页拆成三类技术责任：HTML 组织结构和语义，CSS 计算样式和布局，JavaScript 处理事件、数据和运行逻辑。博客版会进一步补上三者在浏览器内部如何连接，以及遇到页面问题时怎么判断责任边界。",
  ep04:
    "这一篇把同一个页面问题放进 Elements、Console、Sources、Network 和 Performance 这些 DevTools 面板里看。博客版会进一步补上排查顺序、证据边界和常见误判。",
};

const specialBlocks = {
  ep01: {
    title: "现代前端技术地图",
    mermaid: `flowchart LR
    user["用户访问页面"] --> browser["浏览器导航与渲染"]
    browser --> platform["Web 平台：HTML / CSS / JavaScript / Web API"]
    platform --> runtime["运行时能力：DOM / Event / Fetch / Storage / Module"]
    runtime --> tooling["工程化：TypeScript / Node / Vite / Lint / Test"]
    tooling --> framework["框架与渲染：React / Vue / Angular / CSR / SSR"]
    framework --> delivery["交付：性能 / 安全 / 部署 / 监控"]
    delivery --> learn{"问题是否被证据解释？"}
    learn -->|是| next["进入下一层机制"]
    learn -.->|否| browser`,
  },
  ep20: {
    title: "Vite 开发与生产两条路径",
    mermaid: `flowchart TD
    source["源码入口"] --> mode{"运行模式"}
    mode -->|开发| dev["Dev Server"]
    dev --> prebundle["依赖预构建"]
    dev --> esm["按需 ESM 请求"]
    esm --> hmr["HMR 局部更新"]
    mode -->|生产| build["生产构建"]
    build --> transform["转换与插件管线"]
    transform --> bundle["Rollup 打包"]
    bundle --> assets["带 hash 的静态资源"]
    hmr --> feedback["快速反馈"]
    assets --> deploy["部署到 CDN / 静态服务"]`,
  },
  ep23: {
    title: "四类框架的比较维度",
    mermaid: `flowchart LR
    question{"比较框架时先问什么？"}
    question --> model["更新模型：运行时 / 编译期 / 响应式"]
    question --> constraint["约束程度：库 / 渐进式 / 完整框架"]
    question --> ecosystem["生态边界：路由 / 数据 / SSR / 工具链"]
    question --> team["团队规模与维护成本"]
    model --> choice["形成选型判断"]
    constraint --> choice
    ecosystem --> choice
    team --> choice`,
  },
  ep24: {
    title: "HTML 生成位置与客户端接管",
    mermaid: `flowchart TD
    request["用户请求页面"] --> where{"HTML 在哪里生成？"}
    where -->|浏览器| csr["CSR：下载 JS 后生成界面"]
    where -->|服务器请求时| ssr["SSR：请求时生成 HTML"]
    where -->|构建时| ssg["SSG：提前生成静态 HTML"]
    ssr --> hydration["Hydration：客户端接管交互"]
    ssg --> hydration
    where -->|按岛屿| islands["Islands：只激活需要交互的区域"]
    csr --> tradeoff["权衡：首屏、交互、缓存、复杂度"]
    hydration --> tradeoff
    islands --> tradeoff`,
  },
  ep31: {
    title: "React 状态更新链路",
    mermaid: `flowchart TD
    event["用户事件或数据返回"] --> update["调用 setState / dispatch"]
    update --> queue["React 记录更新"]
    queue --> render["组件函数重新执行"]
    render --> diff["比较前后 UI 描述"]
    diff --> commit["提交必要 DOM 变化"]
    commit --> effect{"是否需要同步外部系统？"}
    effect -->|需要| runEffect["运行 useEffect / cleanup"]
    effect -.->|不需要| done["更新结束"]`,
  },
  ep32: {
    title: "Vue 响应式与组件更新",
    mermaid: `flowchart TD
    state["ref / reactive 状态"] --> track["模板渲染时收集依赖"]
    track --> view["生成当前 UI"]
    state --> change{"状态是否变化？"}
    change -->|是| trigger["触发依赖更新"]
    trigger --> scheduler["调度组件重新渲染"]
    scheduler --> patch["patch 到 DOM"]
    change -.->|否| view
    computed["computed"] --> track
    watch["watch"] --> side["同步外部副作用"]`,
  },
  ep33: {
    title: "Angular 大型应用组织方式",
    mermaid: `flowchart LR
    route["Router 路由"] --> component["Component 组件"]
    component --> template["Template 模板绑定"]
    component --> signal["Signals / 状态"]
    component --> service["Service"]
    injector["DI 注入器"] --> service
    service --> http["HTTP / 数据源"]
    form["Forms"] --> component
    rxjs["RxJS 流"] --> service
    component --> change{"状态变化？"}
    change -->|是| render["更新视图"]
    change -.->|否| stable["保持稳定"]`,
  },
};

function stripTitle(markdown) {
  return markdown.replace(/^# .+\n+/, "").trim();
}

function loadEpisodeData(ep) {
  const sourcePath = resolve(seriesRoot, ep, "episode-source.mjs");
  if (existsSync(sourcePath)) {
    return import(pathToFileURL(sourcePath).href).then((module) => module.default);
  }

  const articleFile = fallbackArticleFiles[ep];
  const scriptPath = resolve(seriesRoot, ep, "script.md");
  const timelinePath = resolve(seriesRoot, ep, "assets/data/timeline.json");
  const timeline = existsSync(timelinePath)
    ? JSON.parse(readFileSync(timelinePath, "utf8"))
    : { scenes: [] };
  const script = existsSync(scriptPath) ? readFileSync(scriptPath, "utf8") : "";

  return Promise.resolve({
    ep,
    title: fallbackTitles[ep],
    shortTitle: fallbackTitles[ep],
    articleFile,
    articleIntro: fallbackIntros[ep],
    scenes: timeline.scenes.map((scene) => ({
      id: scene.id,
      nav: scene.nav,
      title: scene.title,
      kicker: scene.kicker,
      text: extractSection(script, scene.title),
      keywords: scene.kicker ? scene.kicker.split(/\s*\/\s*|\s+/).filter(Boolean).slice(0, 4) : [],
    })),
    research: {
      center: fallbackTitles[ep],
      answers: [],
      risks: [],
      outOfScope: [],
      sources: [],
    },
    articleSections: extractScriptSections(script),
    articleSummary: extractSummary(script),
  });
}

function extractSection(markdown, title) {
  const lines = markdown.split(/\r?\n/);
  const index = lines.findIndex((line) => line.includes(title));
  if (index === -1) return "";
  const body = [];
  for (let i = index + 1; i < lines.length; i += 1) {
    if (/^##\s+/.test(lines[i])) break;
    body.push(lines[i]);
  }
  return body.join("\n").trim();
}

function extractSummary(markdown) {
  const match = markdown.match(/##\s+\d*\.?\s*总结\s*\n([\s\S]+)$/);
  if (match) return match[1].trim().split(/\n{2,}/)[0];
  return "把视频里的主线收回来，再用博客版补上更多排查入口、边界判断和实践练习。";
}

function extractScriptSections(markdown) {
  const sections = [];
  const matches = [...markdown.matchAll(/^##\s+\d+｜(.+)\n([\s\S]*?)(?=^##\s+\d+｜|\n*$)/gm)];
  for (const match of matches) {
    const title = match[1].trim().replace(/^本期内容：/, "").replace(/^整体总结：/, "");
    const body = match[2].trim().split(/\n{2,}/).slice(0, 2).join("\n\n");
    if (title && body) sections.push({ title, body });
  }
  return sections.slice(0, 8);
}

function sceneFlowMermaid(data) {
  const scenes = (data.scenes || []).slice(0, 10);
  const nodes = scenes
    .map((scene, index) => {
      const id = `s${index + 1}`;
      const label = sanitizeLabel(`${scene.nav || `步骤 ${index + 1}`}：${scene.title || scene.id}`);
      return `    ${id}["${label}"]`;
    })
    .join("\n");
  const edges = scenes
    .slice(0, -1)
    .map((_, index) => `    s${index + 1} --> s${index + 2}`)
    .join("\n");
  const last = scenes.length ? `s${scenes.length}` : "s1";
  return `flowchart TD
${nodes}
${edges}
    ${last} --> check{"能否解释当前页面现象？"}
    check -->|能| action["记录证据并进入下一步"]
    check -.->|不能| back["回到上一层重新定位"]
    back -.-> s1`;
}

function visualToMermaid(scene) {
  const visual = scene.visual;
  if (!visual || visual.type !== "flow" || !Array.isArray(visual.steps) || visual.steps.length < 2) {
    return "";
  }
  const nodes = visual.steps
    .slice(0, 8)
    .map((step, index) => `    v${index + 1}["${sanitizeLabel(`${step.title}：${step.text || ""}`)}"]`)
    .join("\n");
  const edges = visual.steps
    .slice(0, -1)
    .map((_, index) => `    v${index + 1} --> v${index + 2}`)
    .join("\n");
  return `flowchart LR
${nodes}
${edges}`;
}

function visualToTable(scene) {
  const visual = scene.visual;
  if (!visual) return "";
  if (visual.type === "code") return "";
  const rows = [];
  const items = visual.cards || visual.items || visual.points?.map((point) => ({ title: point, text: "" })) || [];
  if (!items.length) return "";
  rows.push("| 维度 | 含义 |");
  rows.push("| --- | --- |");
  for (const item of items.slice(0, 8)) {
    rows.push(`| ${escapePipe(item.title || item.tag || "要点")} | ${escapePipe(item.text || item.tag || "")} |`);
  }
  return rows.join("\n");
}

function renderCodeBlock(scene) {
  if (scene.visual?.type !== "code" || !scene.visual.code) return "";
  return [
    "```js",
    scene.visual.code.trim(),
    "```",
    "",
    ...(scene.visual.points || []).map((point) => `- ${point}`),
  ].join("\n");
}

function sanitizeLabel(value) {
  return String(value)
    .replaceAll('"', "'")
    .replaceAll("\n", " ")
    .replace(/\s+/g, " ")
    .slice(0, 72);
}

function escapePipe(value) {
  return String(value).replaceAll("|", "\\|").replace(/\s+/g, " ").trim();
}

function sourceList(data) {
  const sources = data.research?.sources || [];
  if (!sources.length) return "- 本文主要依据本系列已完成的视频脚本、时间线和本地 QA 结果整理。";
  return sources
    .map((source) => {
      if (Array.isArray(source)) return `- ${source.filter(Boolean).join("：")}`;
      return `- ${source}`;
    })
    .join("\n");
}

function renderVideoRecap(data) {
  const sections = data.articleSections || [];
  if (sections.length) {
    return sections
      .map((section, index) => [`### ${index + 1}. ${section.title}`, "", section.body.trim()].join("\n"))
      .join("\n\n");
  }
  return (data.scenes || [])
    .filter((scene) => scene.title)
    .slice(0, 8)
    .map((scene, index) => [`### ${index + 1}. ${scene.title}`, "", scene.text || scene.kicker || "这一段说明本期技术链路中的一个关键位置。"].join("\n"))
    .join("\n\n");
}

function renderArticle(data) {
  const epNo = data.ep.replace("ep", "").toUpperCase();
  const intro = data.articleIntro || `这一篇对应视频 EP${epNo}，围绕 ${data.title} 展开。`;
  const scenes = data.scenes || [];
  const special = specialBlocks[data.ep];
  const mainFlow = sceneFlowMermaid(data);
  const keywordSet = new Set();
  scenes.forEach((scene) => (scene.keywords || []).forEach((keyword) => keywordSet.add(keyword)));
  const keywords = [...keywordSet].slice(0, 10);

  const sceneSections = scenes
    .filter((scene) => scene.title && !/整体总结|总结/.test(scene.nav || ""))
    .map((scene, index) => {
      const localFlow = visualToMermaid(scene);
      const localTable = visualToTable(scene);
      const code = renderCodeBlock(scene);
      const expansion = [
        "这里可以多看一层：先找输入，再看处理过程，最后确认输出。前端很多问题之所以绕，是因为现象出现在页面上，原因却可能藏在网络、样式计算、运行时或构建结果里。",
        "把这段机制放到工程里看，最实用的切口是证据。不要急着猜是哪一行代码错了，先确认浏览器或工具实际拿到了什么、计算了什么、丢出了什么结果。",
        "这个点在真实项目里常常不是孤立问题。它会和状态、缓存、布局、依赖或团队约束连在一起，所以博客版更强调边界：什么归它管，什么应该交给下一层机制判断。",
        "如果要把它讲给别人听，可以按“现象—证据—机制—边界”的顺序。先让对方看到问题，再解释浏览器或工具为什么会给出这样的结果。",
      ][index % 4];
      const parts = [
        `### ${index + 1}. ${scene.title}`,
        "",
        scene.text || "这一段承接视频主线，博客版保留这个机制的位置，并补上后续排查时需要关注的输入、输出和边界。",
        "",
        expansion,
        "",
      ];
      if (code) parts.push(code, "");
      if (localFlow) parts.push("```mermaid", localFlow, "```", "");
      if (localTable) parts.push(localTable, "");
      parts.push(
        "排查时可以顺着这条线问：当前现象是输入不对、处理过程不对，还是最终结果不对。只要能把问题归到其中一格，后面的工具选择就会轻很多。",
      );
      return parts.join("\n");
    })
    .join("\n\n");

  const risks = [
    ...(data.research?.risks || []),
    ...(data.research?.outOfScope || []).map((item) => `这一篇不展开：${item}`),
  ];
  const riskList = risks.length
    ? risks.map((risk) => `- ${risk}`).join("\n")
    : [
        "- 不要把工具名当成机制本身；先确认它解决的是运行、开发、架构还是交付问题。",
        "- 不要只看最终界面；很多前端问题需要同时看 DOM、样式、网络、运行时和构建产物。",
        "- 不要把框架能力和浏览器原生能力混在一起；框架最终仍然要落回 Web 平台。",
      ].join("\n");

  const article = [
    `# ${data.title}`,
    "",
    `> 对应视频：${data.ep.toUpperCase()}。视频负责建立直观主线；这篇文章在同一条主线上补充机制细节、图解、边界判断和动手验证方法。`,
    "",
    "## 这篇文章解决什么问题",
    "",
    intro,
    "",
    data.research?.center ? `这一篇的中心问题可以概括成：${data.research.center}` : "",
    "",
    keywords.length ? `关键词：${keywords.join("、")}` : "",
    "",
    "## 视频主线回顾",
    "",
    renderVideoRecap(data),
    "",
    "## 技术流程图",
    "",
    "先用一张图把本期内容串起来。它不是背诵路线，而是排查问题时可以顺着走的证据路线。",
    "",
    "```mermaid",
    mainFlow,
    "```",
    "",
    special
      ? [
          `## ${special.title}`,
          "",
          "这张图把本期最关键的结构单独拎出来，适合在复习或做笔记时当作索引。",
          "",
          "```mermaid",
          special.mermaid,
          "```",
        ].join("\n")
      : "",
    "",
    "## 深入展开",
    "",
    sceneSections,
    "",
    "## 常见误区与边界",
    "",
    riskList,
    "",
    "## 排查和验证清单",
    "",
    "- 先确认问题发生在哪一层：页面结构、样式计算、JavaScript 运行、网络请求、构建产物还是线上交付。",
    "- 用浏览器或工具拿到证据，不只凭肉眼判断。能截图、能看到日志、能看到请求和产物，结论才稳。",
    "- 把最小例子缩到只剩一个变量。变量越少，越容易看清机制。",
    "- 记录输入、处理过程和输出。前端问题往往不是“某个 API 错了”，而是链路中某一步的假设不成立。",
    "- 如果准备把结论放到项目里，再补一层测试、类型检查、可访问性或性能验证。",
    "",
    "## 动手练习",
    "",
    `1. 用一个最小 HTML 页面复现 ${data.shortTitle || data.title} 里的核心现象。`,
    "2. 打开 DevTools，分别记录结构、样式、控制台、网络或性能面板里的一个证据点。",
    "3. 改一个变量，再观察结果是否符合这篇文章里的流程图；如果不符合，把差异写下来。",
    "",
    "## 参考来源与本系列依据",
    "",
    sourceList(data),
    "",
    "## 总结",
    "",
    data.articleSummary || "理解这一期的关键，是把视频里的现象还原成可观察、可验证、可复用的技术判断。",
    "",
    "博客版到这里就把视频主线扩成了可复习的技术笔记：先知道它在链路里的位置，再知道它怎么运行，最后知道遇到问题该从哪里查。",
    "",
  ].join("\n");

  return `${article.replace(/\n{4,}/g, "\n\n\n").trim()}\n`;
}

const results = [];

for (let index = 1; index <= 33; index += 1) {
  const ep = `ep${pad(index)}`;
  const data = await loadEpisodeData(ep);
  const articleFile = canonicalArticleFiles[ep] || data.articleFile || fallbackArticleFiles[ep];
  if (!articleFile) throw new Error(`Missing article file for ${ep}`);
  const articlePath = resolve(articlesRoot, articleFile);
  const nextArticle = renderArticle(data);
  writeFileSync(articlePath, nextArticle);
  results.push({ ep, articleFile, bytes: Buffer.byteLength(nextArticle) });
}

for (const [ep, alternateFile] of Object.entries({
  ep01: "01-modern-frontend-technology-map.md",
  ep02: "02-browser-navigation-rendering-pipeline.md",
})) {
  const canonicalFile = canonicalArticleFiles[ep];
  const alternatePath = resolve(articlesRoot, alternateFile);
  const canonicalPath = resolve(articlesRoot, canonicalFile);
  if (!existsSync(canonicalPath)) continue;
  const title = (await loadEpisodeData(ep)).title;
  writeFileSync(alternatePath, `# ${title}

这篇历史稿已经合并到当前正文：

- 当前正文：\`${canonicalFile}\`
- 对应视频：${ep.toUpperCase()}

下面保留一个最小流程图，避免旧入口完全失效。

\`\`\`mermaid
flowchart LR
    old["历史稿：${alternateFile}"] --> merged{"是否继续维护？"}
    merged -->|否| canonical["转到当前正文：${canonicalFile}"]
    merged -.->|需要追溯| git["查看 Git 历史或生成报告"]
\`\`\`

## 说明

后续发布博客、回填视频链接和修订内容，都以 \`${canonicalFile}\` 为准。

## 深入展开

完整内容已经迁移到当前正文，避免同一集出现两个版本。

## 排查和验证清单

- 发布前只选择当前正文。
- 如果外部平台已经引用旧文件名，需要把链接改到当前正文。
- 不要在两个文件里分别改同一集内容。
`);
}

const reportPath = resolve(projectRoot, "qa/deep-articles-generation-report.json");
mkdirSync(dirname(reportPath), { recursive: true });
writeFileSync(reportPath, `${JSON.stringify({
  generatedAt: new Date().toISOString(),
  count: results.length,
  articles: results,
}, null, 2)}\n`);

console.log(JSON.stringify({ count: results.length, reportPath }, null, 2));
