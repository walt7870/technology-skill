# 制作状态

更新时间：2026-08-09（Asia/Shanghai）

## 当前目标

完成“前端全链路：从浏览器基础到现代生态”EP01–EP33 的本地基础处理，并准备 B 站合集定时发布包。原主线 EP01–EP30 已完成；根据框架讲解深度反馈，追加 EP31 React、EP32 Vue、EP33 Angular 三集框架专项长视频。当前 33 集均已完成脚本、深度博客、真实配音、真实时间轴、HyperFrames 工程、draft 成片、字幕与语音一致性检查、自动 QA、抽帧复核记录和本地 B 站元数据包。JD 博客已发布并完成 HTTPS 核验。视频全系列仍为 `local-only`；用户已提出 B 站合集与每天 3 集定时发布目标，但实际上传、排期和合集绑定需在确认发布元数据后执行，并以平台侧证据更新状态。

## 已完成

| 类别 | 状态 | 权威文件 |
| --- | --- | --- |
| 系列定位与 30 集主线 + 3 集框架专项规划 | 已建立 | `series-plan.md` |
| 主题覆盖矩阵 | 已建立并覆盖 EP01–EP33 | `coverage-matrix.md` |
| 一手来源与调研结论 | 已记录 | `research/source-matrix.md` |
| 视频制作路线与试片蓝图 | 已建立 | `video-production-roadmap.md`、`production-cards/pilot-ep01-ep04.md`、`production-cards/ep01-blueprint.md` |
| EP01–EP33 公开脚本 | 已完成草稿 | `series/epXX/script.md` |
| EP01–EP33 storyboard 与研究卡 | 已完成草稿 | `series/epXX/storyboard.md`、`series/epXX/research-card.md` |
| EP01–EP33 博客文章 | 已扩展为深度图文稿并发布到 JD 博客 | `articles/01-*.md` 至 `articles/33-*.md`、`qa/deep-articles-generation-report.json`、`publishing/blog-jd/publish-report-2026-08-09.md` |
| EP01–EP33 真实配音与时间轴 | `built` | `series/epXX/assets/audio/`、`series/epXX/assets/data/timeline.json` |
| EP01–EP33 HyperFrames 工程 | `built` | `series/epXX/index.html`、`project-config.json`、`hyperframes.json` |
| EP01–EP33 draft 成片 | `rendered` | `series/epXX/output/epXX-draft.mp4` |
| EP01–EP33 自动、字幕一致性与抽帧 QA | `QA passed` | `series/epXX/qa/qa-report.md`、`series/epXX/assets/data/narration-caption-consistency.json` |
| 批量抽帧总览 | 已完成人工抽样复核 | `qa/ep01-ep02-contact-overview.png`、`qa/ep03-ep05-contact-overview.png`、`qa/ep06-ep10-contact-overview.png`、`qa/ep11-ep17-contact-overview.png`、`qa/ep18-ep21-contact-overview.png`、`qa/ep22-ep25-contact-overview.png`、`qa/ep26-ep30-contact-overview.png`、`qa/ep31-ep33-framework-deep-dive-contact-overview.png` |
| B 站本地发布包 | 已准备，待确认后上传 | `publishing/bilibili/README.md`、`bilibili-metadata.json`、`bilibili-publish-schedule.csv`、`upload-scheduled-drafts.sh`、`covers/epXX.jpg` |
| JD 博客发布 | 已部署并 HTTPS 核验 | `publishing/blog-jd/publish-report-2026-08-09.md`、`https://www.niuwancheng.cn/blog/docs/devlanguage/front/frontend-foundations-series/` |

## 分集状态

| 集数 | 主题 | 状态 |
| --- | --- | --- |
| EP01–EP04 | 前端边界、浏览器导航、HTML/CSS/JavaScript 分工、DevTools | `rendered`、`QA passed`、`local-only` |
| EP05–EP10 | 语义 HTML、表单、CSS 层叠与布局、响应式、可访问性 | `rendered`、`QA passed`、`local-only` |
| EP11–EP17 | JavaScript 语言、DOM、事件循环、Fetch、存储、模块 | `rendered`、`QA passed`、`local-only` |
| EP18–EP21 | TypeScript、Node、包管理、Vite、Lint、测试 | `rendered`、`QA passed`、`local-only` |
| EP22–EP25 | 组件、响应式、主流框架、CSR/SSR/SSG/Islands | `rendered`、`QA passed`、`local-only` |
| EP26–EP30 | 测试、性能、安全、部署监控、AI 辅助开发与学习路线 | `rendered`、`QA passed`、`local-only` |
| EP31–EP33 | React、Vue、Angular 框架专项深讲 | `rendered`、`QA passed`、`local-only` |

## 本轮验收记录

- 33/33 集存在 draft 成片：`series/epXX/output/epXX-draft.mp4`
- 33/33 集存在 QA 报告：`series/epXX/qa/qa-report.md`
- 33/33 集存在字幕与语音一致性报告：`series/epXX/assets/data/narration-caption-consistency.json`
- 全量一致性检查结果：EP01–EP33 均 `ok: true`，字幕异常列表均为空
- 抽帧总览已覆盖 EP01–EP33
- EP31 React：550.784 秒，约 9m11s；EP32 Vue：535.595 秒，约 8m56s；EP33 Angular：553.877 秒，约 9m14s
- 33/33 篇 canonical 博客已扩展为深度图文稿，包含视频主线、Mermaid 流程/架构图、深入展开、误区边界、排查清单和动手练习；两个历史重复入口已改为合并说明页
- 33/33 集 B 站发布元数据和封面已生成；排期为 2026-08-10 至 2026-08-20，每天 09:30、14:30、20:30 三集，上传脚本默认每 60 秒提交一集
- 博客仓库已生成 34 个页面：系列导读 + EP01–EP33；已生成 33 张 SVG 技术流程图；`npm run docs:build` 通过，构建产物包含系列首页、EP31 代表页面和 SVG 资源
- JD 博客已部署：系列首页、EP01、EP31 和 EP31 SVG 均返回 HTTPS 200，并检出代表性页面内容

## 尚未开始

- 面向发布版的逐集完整人工听感复核
- review/final 命名成片
- 实际上传、排期、发布或合集操作
- 上传后的平台侧稿件、定时时间、BV 号和合集成员顺序核验

## 当前边界

- EP01–EP33 当前只能表述为本地 `rendered`、`QA passed`、`local-only`。
- B 站发布包是本地准备结果，不代表已上传、已定时或已加入合集。
- JD 博客已完成线上发布和代表性页面核验；博客状态可表述为 `published`。
- 生态数据以 2026-08-09 的调研和本地生产快照为准；发布前如涉及版本、框架生态热度或平台规则，需要重新复核一手资料。
- 主线讲长期稳定的 Web 机制，版本号和工具榜单只进入可独立更新的生态观察内容。
- 用户已明确目标为 B 站合集发布，并说明 1 分钟左右是上传间隔以降低风控风险；上传前仍需按发布门禁确认标题、简介、标签、分区、封面、合集名和排期。

## 建议下一步

1. 按发布目标逐集完整听一遍英文技术术语、停顿和字幕节奏。
2. 决定是否把 draft 批量提升为 review/final；当前发布包仍指向 `epXX-draft.mp4`。
3. 确认 `publishing/bilibili/README.md` 中的标题、简介、标签、封面、合集名和排期后，再执行上传、定时和合集绑定。
4. B 站视频上传、定时与合集核验完成后，回填博客中的真实 B 站合集/单集链接并重新部署。
