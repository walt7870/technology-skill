# Agent Loop 与 Harness 双篇 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 新增两篇深度博客、20 张以上技术图和两期完整本地视频，系统介绍 Agent Loop 与 Harness Engineering。

**Architecture:** 保持现有博客、结构图生成器和 HyperFrames 视频流水线不变，以第 15、16 篇和第 12、13 集作为增量。结构化 `project-config.json` 驱动分镜，逐场脚本驱动 Edge TTS，真实 SRT 驱动统一时间轴、字幕和动画。

**Tech Stack:** Markdown、Node.js ESM、SVG/PNG、Sharp、Edge TTS、FFmpeg、HyperFrames 0.7.54、GSAP。

---

### Task 1: 资料登记与概念边界

**Files:**
- Modify: `sources.md`
- Create: `docs/superpowers/specs/2026-07-21-agent-loop-harness-series-design.md`

- [ ] **Step 1:** 登记用户提供的知乎和博客园链接、ReAct 论文、Anthropic 三篇工程文章、OpenAI Agents SDK Running agents 页面。
- [ ] **Step 2:** 为每个来源记录核验日期、可支持结论和不能外推的边界。
- [ ] **Step 3:** 检查正文不把 ReAct、Agent Loop、Harness、Framework 和 Product 写成同义词。

### Task 2: 新增 20 张结构图

**Files:**
- Modify: `visuals/diagram-specs.mjs`
- Generate: `visuals/svg/ep15/*.svg`
- Generate: `visuals/svg/ep16/*.svg`
- Generate: `visuals/output/ep15/*.png`
- Generate: `visuals/output/ep16/*.png`

- [ ] **Step 1:** 在 `diagram-specs.mjs` 增加第 15 篇 11 张图和第 16 篇 11 张图的结构化规格。
- [ ] **Step 2:** 运行 `node visuals/render-diagrams.mjs`，期望输出总图数至少 154，并生成两张新增联系表。
- [ ] **Step 3:** 检查所有 PNG 为 1600x900、无空图、无文本越界和连线穿字。

### Task 3: 编写 Agent Loop 深度博客

**Files:**
- Create: `articles/15-agent-loop-runtime.md`

- [ ] **Step 1:** 写清一次调用、Chat、Workflow、ReAct 与 Agent Loop 的演进和边界。
- [ ] **Step 2:** 给出状态机、Turn 时序、停止条件、恢复分支和最小伪代码。
- [ ] **Step 3:** 用 Coding Agent 修改订单服务的真实轨迹解释 Observe、Act、Verify 和 Stop。
- [ ] **Step 4:** 补齐失败模式、生产边界、实践清单、能力验证和官方参考资料。
- [ ] **Step 5:** 检查非空白字符不少于 6000，图片不少于 11。

### Task 4: 编写 Harness Engineering 深度博客

**Files:**
- Create: `articles/16-harness-engineering.md`

- [ ] **Step 1:** 定义 Harness 的职责和非职责，区分 Model、Framework、SDK、Runtime 与 Product。
- [ ] **Step 2:** 深入解释上下文、工具、权限、状态、预算、恢复、观测和评估八个控制面。
- [ ] **Step 3:** 加入短任务、长任务和多 Agent Harness 的差异，以及跨上下文交接实例。
- [ ] **Step 4:** 补齐失败模式、生产边界、实践清单、能力验证和官方参考资料。
- [ ] **Step 5:** 检查非空白字符不少于 6000，图片不少于 11。

### Task 5: 集成博客系列

**Files:**
- Modify: `README.md`
- Modify: `series-plan.md`
- Modify: `delivery-manifest.md`
- Modify: `tools/check-series.mjs`

- [ ] **Step 1:** 在系列目录加入第 15、16 篇及对应视频入口。
- [ ] **Step 2:** 把系列门禁从 14 篇和 132 图更新为 16 篇和 154 图，保留第 09 至 11 篇 11 图规则。
- [ ] **Step 3:** 运行 `node tools/check-series.mjs`，期望输出 16 篇、深度标记和 154 张以上图片全部通过。

### Task 6: 制作第 12 集 Agent Loop 视频

**Files:**
- Create: `video/ep12/script.md`
- Create: `video/ep12/project-config.json`
- Copy and reuse: `video/ep12/tools/build-video.mjs`
- Copy and reuse: `video/ep12/tools/extract-video-qa.mjs`
- Generate: `video/ep12/index.html`, `assets/`, `output/`, `qa/`

- [ ] **Step 1:** 编写 18 至 22 场旁白和场景配置，开场为全章地图，结尾回收完整机制。
- [ ] **Step 2:** 运行 `node video/tools/prepare-episode.mjs video/ep12` 生成设计、分镜和包配置。
- [ ] **Step 3:** 运行 `node tools/build-video.mjs` 生成云扬音频、SRT、时间轴和 Composition。
- [ ] **Step 4:** 运行严格时间轴、HyperFrames check 和 22 点 inspect。
- [ ] **Step 5:** 运行高质量渲染并执行 `node ../../video/tools/finalize-episode.mjs .`。

### Task 7: 制作第 13 集 Harness 视频

**Files:**
- Create: `video/ep13/script.md`
- Create: `video/ep13/project-config.json`
- Copy and reuse: `video/ep13/tools/build-video.mjs`
- Copy and reuse: `video/ep13/tools/extract-video-qa.mjs`
- Generate: `video/ep13/index.html`, `assets/`, `output/`, `qa/`

- [ ] **Step 1:** 编写 18 至 22 场旁白和场景配置，覆盖八个控制面与长任务交接。
- [ ] **Step 2:** 运行 `node video/tools/prepare-episode.mjs video/ep13`。
- [ ] **Step 3:** 生成音频、SRT、时间轴和 Composition，并通过预渲染检查。
- [ ] **Step 4:** 运行高质量渲染和完整编码后 QA。

### Task 8: 封面、总 QA 与本地预览

**Files:**
- Modify: `video/tools/create-covers.mjs`
- Modify: `video/tools/render-covers.mjs`
- Modify: `video/tools/build-series-qa.mjs`
- Modify: `video/series-manifest.md`
- Modify: `qa-report.md`

- [ ] **Step 1:** 为 ep12、ep13 生成各 3 张 1920x1080 封面候选。
- [ ] **Step 2:** 抽查两期所有场景和转场联系表，记录可读性、字幕安全区和图形完整性。
- [ ] **Step 3:** 更新总 QA 和交付清单，明确状态为 local-only。
- [ ] **Step 4:** 启动本地 HyperFrames 预览服务器，提供 ep12、ep13 Studio URL 和绝对路径目录。
