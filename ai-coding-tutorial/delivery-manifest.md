# 交付清单

## 系列内容

- `README.md`：总入口、16 篇系列正文目录、附加专题、实战节点与视频入口
- `series-plan.md`：系列结构与图表规划
- `articles/`：16 篇系列正文，另含 1 篇本地附加专题
- `sources.md`：资料登记与外推限制
- `qa-report.md`：全局验收结果

## 图形

- `visuals/diagram-specs.mjs`：154 张图的结构化规格
- `visuals/render-diagrams.mjs`：SVG 与 PNG 生成器
- `visuals/svg/`：154 张可编辑 SVG
- `visuals/output/`：154 张 1600×900 PNG 和 16 张联系表

## 代码实战

- `demo/order-service/`：独立 Git 仓库
- `demo/order-service/docs/task-contract.md`
- `demo/order-service/docs/implementation-plan.md`
- `demo/order-service/docs/pr-description.md`
- `demo/order-service/docs/verification-evidence.md`

## 视频

- `video/series-manifest.md`：13 集标题、博客覆盖、时长、场景、成片与本地预览入口
- `video/series-qa-report.md`：13 集编码后总验收结果、音频间隙检查和成片登记
- `video/series-sha256.txt`：13 个本地成片的完整 SHA-256 校验值
- `video/research-verification-2026-07-20.md`：产品能力、协议、安全与研究数据的官方核验登记
- `video/research-verification-2026-07-21-agent-loop-harness.md`：Agent Loop 与 Harness 一手资料核验和表述边界
- `video/cover-contact-sheet.jpg`：13 集、39 张封面候选总联系表
- `video/ep01/` 至 `video/ep13/`：完整本地视频工程
- `publish/bilibili/publish-preview.md`：逐集标题、简介、标签、封面、视频与计划时间
- `publish/bilibili/platform-verification-2026-07-20.md`：11 个 BV 号与平台定时队列核验
- `publish/blog/qa/publish-verification-2026-07-21.md`：vspjd 博客发布范围、公开地址、逐页检查、哈希与回滚点
- `publish/blog/qa/series-index-desktop.png`：博客系列导读页桌面端验收截图
- `publish/blog/qa/article-01-mobile.png`：博客正文移动端验收截图

每集目录包含：

- `script.md`：逐场中文旁白；开场先给全章地图，结尾回收完整章节。
- `storyboard.md` 与 `project-config.json`：场景、章节、视觉和结论条的结构化分镜。
- `design.md` 与 `.hyperframes/expanded-prompt.md`：视觉系统和逐场制作说明。
- `assets/audio/`：云扬逐场音频、SRT、数字静音和合成旁白。
- `assets/data/timeline.json`：由真实 SRT 构成的语义时间轴。
- `assets/figures/` 与 `index.html`：复用博客结构图的 HyperFrames Composition。
- `output/*.mp4`：1920×1080、30fps、H.264、AAC 本地成片。
- `output/covers/`：3 张 PNG 封面候选和可编辑 HTML 源。
- `qa/`：时间轴、HyperFrames、编码、音频间隙、逐场与全部转场抽帧。
- `qa-report.md`：视频专项 QA 与限制说明。

系列合计 13 集、251 场、3 小时 27 分 11 秒；本地工程完整保留。第 01–11 集已提交 B 站定时队列，第 12–13 集仅本地交付。
