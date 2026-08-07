# Agent Loop 与 Harness Engineering 补篇交付目录

> 交付日期：2026-07-21  
> 发布状态：local-only；未发布到 vspjd，未上传或排期 B 站

## 博客

| 编号 | 主题 | 正文 | 技术图 | 图形联系表 |
| --- | --- | --- | ---: | --- |
| 15 | Agent Loop：从一次模型调用到持续行动的执行循环 | `articles/15-agent-loop-runtime.md` | 11 | `visuals/output/ep15/contact-sheet.png` |
| 16 | Harness Engineering：模型之外，谁在控制 Agent | `articles/16-harness-engineering.md` | 11 | `visuals/output/ep16/contact-sheet.png` |

可编辑图源位于 `visuals/svg/ep15/`、`visuals/svg/ep16/`；1600×900 PNG 位于 `visuals/output/ep15/`、`visuals/output/ep16/`。

## 视频

| 集 | 主题 | 工程目录 | 成片 | QA |
| --- | --- | --- | --- | --- |
| 12 | Agent Loop：AI Agent 为什么必须循环 | `video/ep12/` | `video/ep12/output/agent-loop-runtime.mp4` | `video/ep12/qa-report.md` |
| 13 | Harness Engineering：决定 Agent 上限的运行系统 | `video/ep13/` | `video/ep13/output/harness-engineering.mp4` | `video/ep13/qa-report.md` |

每集目录包含 `script.md`、`storyboard.md`、`design.md`、`project-config.json`、真实 TTS/SRT 时间轴、HyperFrames Composition、3 张 1920×1080 封面、最终 MP4、逐场和转场联系表，以及机器可读 QA 证据。

## 资料与设计

- `sources.md`：全系列资料登记和时效边界。
- `video/research-verification-2026-07-21-agent-loop-harness.md`：两集补篇的一手资料核验。
- `docs/superpowers/specs/2026-07-21-agent-loop-harness-series-design.md`：内容与视觉设计。
- `docs/superpowers/plans/2026-07-21-agent-loop-harness-series.md`：实施计划。

## 验收入口

- `node tools/check-series.mjs`：博客深度标记、本地图片、Alt、154 张 PNG/SVG、尺寸和联系表。
- `node video/tools/build-series-qa.mjs`：13 集成片编码、时长、QA 工件、音频间隙和 SHA-256 汇总。
- `video/series-qa-report.md`：视频系列总 QA。
- `video/series-sha256.txt`：13 支成片校验值。
- `qa-report.md`：全局交付 QA。

## 本地预览

- 第 12 集：`http://localhost:3032/#project/ep12`
- 第 13 集：`http://localhost:3033/#project/ep13`

预览服务仅用于本机验证；最终质量结论以编码后 MP4、音频间隙测量和抽帧联系表为准。
