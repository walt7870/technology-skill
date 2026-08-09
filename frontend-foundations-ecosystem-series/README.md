# 前端全链路：从浏览器基础到现代生态

状态：EP01–EP33 视频 `rendered` + `QA passed` + `local-only`；JD 博客已发布并核验；B 站本地发布包已准备，待元数据确认后执行上传

更新时间：2026-08-09（Asia/Shanghai）

## 系列定位

这是一套面向前端初学者、转岗开发者和需要补齐 Web 心智模型的中文技术科普系列。系列沿着一条真实的前端工作链路展开：

`用户操作 -> 浏览器与网络 -> HTML / CSS / JavaScript -> Web API -> TypeScript 与工程化 -> UI 框架与渲染架构 -> 测试、性能、安全和交付`

全系列原主线共 30 集横屏视频；根据框架讲解深度反馈，已追加 EP31–EP33 三集框架专项长视频，分别深讲 React、Vue 和 Angular。当前 EP01–EP33 已完成本地基础处理：研究卡、公开脚本、storyboard、深度博客、真实配音、真实语音时间轴、HyperFrames 工程、draft 成片、字幕与语音一致性检查、自动 QA 和抽帧复核记录均已生成。B 站本地发布包、封面、排期表和上传脚本已准备；JD 博客已发布系列导读、33 篇正文和 33 张 SVG 技术流程图，并完成 HTTPS 代表性页面核验。实际视频上传、排期和合集绑定仍需在确认元数据后执行，并以平台侧证据更新远程状态。

## 权威入口

- 系列范围与分集：`series-plan.md`
- 覆盖完整性：`coverage-matrix.md`
- 当前事实状态：`production-status.md`
- 调研依据：`research/source-matrix.md`
- 视频制作路线：`video-production-roadmap.md`
- 试片与创作蓝图：`production-cards/pilot-ep01-ep04.md`、`production-cards/ep01-blueprint.md`
- 分集内容入口：`series/ep01/` 至 `series/ep33/`
- 博客草稿入口：`articles/01-*.md` 至 `articles/33-*.md`
- JD 博客发布报告：`publishing/blog-jd/publish-report-2026-08-09.md`
- JD 博客线上入口：`https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/`
- B 站本地发布包：`publishing/bilibili/README.md`、`bilibili-metadata.json`、`bilibili-publish-schedule.csv`、`upload-scheduled-drafts.sh`
- 分集成片入口：`series/epXX/output/epXX-draft.mp4`
- 分集 QA 入口：`series/epXX/qa/qa-report.md`
- 分集字幕一致性入口：`series/epXX/assets/data/narration-caption-consistency.json`
- 批量抽帧总览：`qa/ep01-ep02-contact-overview.png`、`qa/ep03-ep05-contact-overview.png`、`qa/ep06-ep10-contact-overview.png`、`qa/ep11-ep17-contact-overview.png`、`qa/ep18-ep21-contact-overview.png`、`qa/ep22-ep25-contact-overview.png`、`qa/ep26-ep30-contact-overview.png`、`qa/ep31-ep33-framework-deep-dive-contact-overview.png`

## 当前生产基线

- 每集开头直接说明本期技术内容，再进入具体机制。
- 每集结尾做整体总结，并自然连接下一集或后续学习位置。
- 标题保持技术相关，不用情绪化或泛知识标题。
- 旁白语气按正常科普视频处理，避免制作语言和模板腔。
- 字幕来自真实 TTS SRT 与统一时间轴，英文技术词按完整 token 保留，不拆成碎片。
- 场景、字幕、高亮和音频共享真实语音时间轴。
- 架构、流程和责任边界类内容优先使用流程图、卡片组和对比视图辅助表达。
- 博客版比视频版更深：每篇 canonical 正文包含视频主线、SVG 技术流程图、Mermaid 流程/架构图、深入展开、误区边界、排查清单和动手练习；两个历史重复文章入口仅保留合并说明，避免发布时拿错稿。

## 状态边界

- EP01–EP30：`rendered`（draft，QA passed，local-only）
- EP31–EP33：`rendered`（框架专项长视频，draft，QA passed，local-only）
- 远程发布：无；按 `local-only` 边界管理
- 上传、排期、合集：本地发布包已准备；平台执行待元数据确认
- JD 博客：已发布并完成 HTTPS 代表性页面核验
- 发布状态只能以后续平台侧证据更新，不能由本地成片、文件名或计划文档推断
