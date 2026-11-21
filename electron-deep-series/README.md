# Electron 深度科普系列

状态：本地 `rendered`；B 站 `scheduled`；合集 `collection verified`；配套博客 `published`
建立日期：2026-08-09（Asia/Shanghai）

## 系列定位

本系列解释的是 **Electron**（不是 Election），并主动纠正“Electron 只是把网页打成桌面安装包”的误解。新手先导篇先完成页面、窗口、受控读取文件和打包产物的最小闭环；EP00 给出包含范围与学习方法；主体内容再从操作系统启动一个 Electron 可执行文件开始，沿着主进程、渲染进程、Preload、IPC、ASAR、原生模块、签名、公证与自动更新，追到一个桌面应用真正交付给用户为止；EP11 将全链路收束为工程判断和排查路径。

目标观众是会 JavaScript/TypeScript、做过 Web 应用，但没有完整经历桌面应用发行链路的前端或全栈工程师。默认不讲 React/Vue 基础，也不把 API 文档逐项念一遍。

## 权威入口

1. 当前状态：`production-status.md`
2. 系列边界与分集：`series-plan.md`
3. 覆盖完整性：`coverage-matrix.md`
4. 叙事与语言约束：`narration-style.md`
5. 一手资料：`research/source-matrix.md`
6. 单集细化：`production-cards/`

## 当前产物

- 1 个新手先导篇加 12 集正片结构与统一实验应用已经确定（先导篇基础使用、EP00 总览、EP01–EP10 主体、EP11 总结）。
- 每集已有开场技术点、具体实验、场景问题、结尾总结和事实复核项。
- EP01 已有研究卡、公开旁白、storyboard、Mermaid 架构图和可运行 DeskLab 证据工程。
- 新手先导篇、EP00、EP01–EP10、EP11 均已生成 Edge 连续场景配音、真实音频时长时间轴与 HyperFrames 工程；先导篇 87 条、EP00 101 条、EP11 96 条语义字幕。
- 新手先导篇、EP00 与 EP11 的 v1 本地成片、EP01–EP10 的 v5 本地成片均已渲染，媒体编码、黑帧、长静音、运行时、布局、动画和字幕检查通过，状态为 `rendered`、`local-only`；完整人工听感 QA 尚未完成。
- 配套博客导读与 10 篇正文已发布到 JD，公网 11 页均返回 HTTP 200；报告见 `publishing/blog-jd/publish-report-2026-08-09.md`。
- DeskLab 可运行示例已独立发布到 [GitHub：walt7870/DeskLab](https://github.com/walt7870/DeskLab)；仓库只含示例代码、测试、fixture 和操作说明，不含视频制作或中间产物。
- 新手入口链 V2 已完成内容重构，范围为先导篇、EP00、EP01–EP11；它以 DeskLab 的真实命令、按钮结果、日志和博客复盘为主线。十三支独立审看版均已完成配音、时间线、渲染和自动/抽帧复核，分别位于各集的 `hyperframes-v2/` 目录，视频本地状态为 `rendered`。13 集已按不同日期和随机时刻提交为 B 站定时稿，合集 Season ID 为 8865185，成员数 13 且顺序已核验；尚未到公开时间的稿件不能写成 `published`。成片不显示网址，代码和博客链接只进入对应 B 站文字介绍。它们都不能与既有成片混用。

## 授权边界

本地制作与渲染已获授权；13 集 B 站定时发布也已执行并完成平台核验。远程状态以 `publishing/bilibili/v2-release/platform-verification-2026-08-18.md` 为准，公开时间到达前不得写成 `published`。
