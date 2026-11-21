# Electron 深度科普系列生产状态

更新时间：2026-08-18（Asia/Shanghai）

## 当前结论

- 系列状态：视频本地 `rendered`；B 站平台侧 `scheduled`；合集 `collection verified`
- 新手先导篇、EP00、EP01–EP10、EP11 状态：`rendered`、`local-only`（先导篇 V2、EP00 V2 均已有独立审看版；旧先导篇/EP00/EP11 为 v1，EP01–EP10 为 v5 明确开场版）
- 博客状态：`published`（JD 目标站点已核验）
- 计划集数：1 个先导篇 + 12 集正片
- 当前本地总时长：约 79 分 37 秒
- 视频发布状态：13 集均已上传并通过审核，按独立 `dtime` 排期；平台证据见 `publishing/bilibili/v2-release/platform-verification-2026-08-18.md`

## 已完成

- 明确受众、内容边界和贯穿全系列的 `DeskLab` 实验应用。
- 使用 Electron 与 Electron Forge 官方资料建立来源矩阵。
- 完成新手先导篇、EP00 总览、EP01–EP10 主体、EP11 总结的 13 个视频结构和覆盖矩阵。
- 完成 EP01–EP10 生产卡，包含自然开场、技术点、逐场内容、实验和结尾总结。
- 建立“减少 AI 味道”的公开旁白约束。
- EP01 研究卡、公开旁白、storyboard、启动/打包证据和 Mermaid 架构图已建立。
- DeskLab 开发态与 macOS arm64 打包态均已实际启动；自动测试 1/1 通过。
- 已定位原有 Kokoro 短字幕逐条合成造成的中文夹英文、路径和事件名发音混乱，以及片段衔接重置问题。
- EP01–EP10 已改为 Edge TTS `zh-CN-YunyangNeural` 的连续场景合成，使用 Edge SRT 句边界重建字幕时间轴；英文术语保持为完整字幕单元。
- v5 本地 MP4 已原生重渲染：视频为 1920×1080、30fps、H.264，音频为 48kHz 双声道 AAC。十集黑帧检测均为 0，超过 1.5 秒的静音检测均为 0。
- 十集开头均新增明确技术点说明，先说明本集主题与边界，再进入实验现象和机制解释。
- EP00 已明确说明系列包含的运行、边界、产物、信任、观测五层内容，以及如何使用 DeskLab 与证据学习；EP11 已将十个主题汇总为完整工程链和故障归层方法。
- 新手先导篇已用 DeskLab 的实际命令和结果建立基础闭环：`npm run start` 启动窗口、按钮经 Preload 请求 Main 读取示例文档、`npm run package` 生成 `out` 中的平台应用目录；DeskLab 启动链测试 1/1 通过。
- EP00 与 EP11 的 HyperFrames 运行时、布局、动画、对比度与字幕专项检查均为 0 错误；各自完成 6 场中段抽帧、编码、黑帧和长静音复核。
- 新手先导篇的 HyperFrames 运行时、布局、动画、对比度与字幕专项检查均为 0 错误；完成 6 场中段抽帧、编码、黑帧和长静音复核。
- 已将 `renders/` 中 24 个草稿、旧版、字幕修复阶段 MP4 移入 macOS 废纸篓；系列目录仅保留 13 个当前最终成片。
- 配套博客导读和 10 篇文章已由 VitePress 构建并发布到 JD，11 个公网地址均返回 HTTP 200。
- 已生成 Bilibili 13 集发布包：每集有最终 MP4、1920×1080 封面、标题、简介、标签和博客链接；全部博客地址于 2026-08-15 复核返回 HTTP 200。排期计划为 2026-08-17 09:30 至 2026-08-21 09:30（Asia/Shanghai），相邻上传间隔 90 秒。发布包仍为 `local-prepared-only`，尚未执行上传。
- 已启动新手入口链 V2 内容重构，覆盖先导篇、EP00、EP01、EP02、EP03。已补齐 DeskLab 的实际“打开示例文档”界面和 UI 驱动 IPC 测试；`npm test`、启动 smoke 路径和基础 `npm run package` 均已复核。V2 内容与证据见 `entry-path-v2.md`、`examples/desklab/evidence/entry-path-v2-verification-2026-08-15.md`。
- 新手先导篇、EP00、EP01、EP02、EP03 的正式 V2 旁白已完成，分别位于各自目录的 `script-v2.md`。五稿均将 DeskLab 的真实命令、按钮结果、日志和 GitHub 代码仓库作为画面证据。
- 新手先导篇 V2 修复版已生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间轴，并渲染为 190.3 秒本地 MP4；自动检查、黑帧、编码、音轨和关键场景抽帧复核通过。修复了标题拆字、真实窗口裁切、跨内容竖线、三栏错位、字幕压住证据区和章节激活竖线的问题。视频画面不显示网址，DeskLab GitHub 与配套博客地址只写入本地 B 站文字介绍元数据。它保留为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。工程与报告见 `series/prologue/hyperframes-v2/qa-v4/`。
- EP00 V2 已生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间线，并渲染为 224.1 秒本地 MP4。它直接说明本系列的五层内容、DeskLab 的命令/日志/产物证据和视频、文章、代码的学习路线；自动检查、黑帧、编码、音轨和 6 场抽帧复核通过。画面不显示 URL，DeskLab GitHub 与配套博客地址只写入 `publishing/bilibili/v2-ep00-local-metadata.json` 的本地 B 站文字介绍。状态为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。工程与报告见 `series/ep00/hyperframes-v2/qa-v1/`。
- EP01、EP02、EP03 V2 已各自生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间线，并分别渲染为 232.9 秒、220.8 秒、232.1 秒本地 MP4。三集用 DeskLab 的启动日志、进程快照和一次受控文件读取作为连续实操对象；各自通过自动检查、媒体编码、黑帧、长静音和 6 场抽帧复核。三支成片均不显示 URL，DeskLab GitHub 与对应博客地址只写入各自的 `publishing/bilibili/v2-ep01-local-metadata.json`、`v2-ep02-local-metadata.json`、`v2-ep03-local-metadata.json`。状态均为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。
- EP04 V2 已生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间线，并渲染为 213.1 秒本地 MP4。它以 DeskLab 生命周期 smoke 为实操证据：`DESKLAB_LIFECYCLE_SMOKE=1 npm run start` 实测记录关闭命令、窗口关闭、最后窗口关闭和退出意图，并由第二条自动测试验证顺序；代码已推送到 DeskLab `main` 提交 `85c0cd7`。自动检查、媒体编码、黑帧、长静音和 6 场抽帧复核均已通过；视频不显示 URL，DeskLab GitHub 与对应博客地址只写入 `publishing/bilibili/v2-ep04-local-metadata.json` 的本地 B 站文字介绍。状态为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。工程与报告见 `series/ep04/hyperframes-v2/qa-v1/`。
- EP05 V2 已生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间线，并渲染为 228.8 秒本地 MP4。它以 DeskLab 的 `npm run package`、`npm run make` 和实际 `.app`、`app.asar`、ZIP 产物区分 Package、Make 与 Publish；配置仅含 ZIP Maker，没有 Publisher。自动检查、媒体编码、黑帧、长静音和 6 场抽帧复核均已通过；视频不显示 URL，DeskLab GitHub 与对应博客地址只写入 `publishing/bilibili/v2-ep05-local-metadata.json` 的本地 B 站文字介绍。状态为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。工程与报告见 `series/ep05/hyperframes-v2/qa-v1/`。
- EP06 V2 已生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间线，并渲染为 199.2 秒本地 MP4。它以 DeskLab 真实 ASAR 实验为证据：读取 `app.asar/package.json` 与列目录成功，写入和 `process.chdir` 均返回 `ENOTDIR`；重新打包后的清单也确认不包含系列制作目录。自动检查、媒体编码、黑帧、长静音和 6 场抽帧复核均已通过；视频不显示 URL，DeskLab GitHub 与对应博客地址只写入 `publishing/bilibili/v2-ep06-local-metadata.json` 的本地 B 站文字介绍。状态为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。工程与报告见 `series/ep06/hyperframes-v2/qa-v1/`。
- EP07 V2 已生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间线，并渲染为 198.8 秒本地 MP4。它以 DeskLab 当前原生模块实验为证据：Node 与 Electron 都在寻找 `better_sqlite3.node` 阶段失败，因此先确认二进制存在和加载路径，再解释 ABI、架构、重建与跨平台矩阵。自动检查、媒体编码、黑帧、长静音和 6 场抽帧复核均已通过；视频不显示 URL，DeskLab GitHub 与对应博客地址只写入 `publishing/bilibili/v2-ep07-local-metadata.json` 的本地 B 站文字介绍。状态为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。工程与报告见 `series/ep07/hyperframes-v2/qa-v1/`。
- EP08 V2 已生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间线，并渲染为 173.9 秒本地 MP4。它以 DeskLab 本机 `codesign`、严格递归验签和架构检查为证据：产物为 arm64、`Signature=adhoc`、无 Team ID，且严格验签失败；因此只定义开发态 Package 边界，不伪造签名、公证或跨平台验签成功。自动检查、媒体编码、黑帧、长静音和 6 场抽帧复核均已通过；视频不显示 URL，DeskLab GitHub 与对应博客地址只写入 `publishing/bilibili/v2-ep08-local-metadata.json` 的本地 B 站文字介绍。状态为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。工程与报告见 `series/ep08/hyperframes-v2/qa-v1/`。
- EP09 V2 已生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间线，并渲染为 183.3 秒本地 MP4。它以 DeskLab 更新选择器的实际输出为证据：稳定 arm64 选中 1.1.0，错误架构和 beta 通道没有候选；下载、校验、待安装与重启仍是后续状态机，不能把候选文件当作升级成功。自动检查、媒体编码、黑帧、长静音和 6 场抽帧复核均已通过；视频不显示 URL，DeskLab GitHub 与对应博客地址只写入 `publishing/bilibili/v2-ep09-local-metadata.json` 的本地 B 站文字介绍。状态为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。工程与报告见 `series/ep09/hyperframes-v2/qa-v1/`。
- EP10 V2 已生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间线，并渲染为 196.5 秒本地 MP4。它以 DeskLab 的实际启动事件、窗口/Renderer 就绪时间、受控 IPC 和 `app.getAppMetrics()` 进程快照建立性能观测链；单次样本只用于同条件比较。自动检查、媒体编码、黑帧、长静音和 6 场抽帧复核均已通过；视频不显示 URL，DeskLab GitHub 与对应博客地址只写入 `publishing/bilibili/v2-ep10-local-metadata.json` 的本地 B 站文字介绍。状态为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。工程与报告见 `series/ep10/hyperframes-v2/qa-v1/`。
- EP11 V2 已生成独立 HyperFrames 工程、Edge TTS 语音和真实字幕时间线，并渲染为 198.2 秒本地 MP4。它把 DeskLab 的启动/窗口日志、受控 IPC、Package/ASAR、原生二进制、开发态签名、更新选择器和进程指标收束成一条新手排障顺序。自动检查、媒体编码、黑帧、长静音和 6 场抽帧复核均已通过；视频不显示 URL，DeskLab GitHub 与对应博客地址只写入 `publishing/bilibili/v2-ep11-local-metadata.json` 的本地 B 站文字介绍。状态为 `rendered`、`local-only`，完整人工听感复核前不标记 `QA passed`。工程与报告见 `series/ep11/hyperframes-v2/qa-v1/`。
- DeskLab 已作为独立示例仓库发布到 `https://github.com/walt7870/DeskLab`：`main` 分支提交 `3a969f9` 已经由 Git 远端与 HTTPS 页面核验。该仓库只包含运行、IPC、打包、ASAR、原生模块和更新选择相关的代码、测试、fixture、操作说明；不包含视频脚本、配音、渲染、封面、发布配置和中间产物。

## 尚未完成

- 完整人工听感复核尚未完成；因此不标记 `QA passed`。
- 入口链 V2 的先导篇、EP00、EP01–EP11 均已有独立审看版；旧成片保持 `rendered`，不把它们宣称为 V2 成片。
- 13 集尚未全部到达公开发布时间，当前不能标记 `published`；每集需在对应 `dtime` 后重新读取平台状态并记录公开 URL。T7 备份也必须逐集等待公开后执行。
- 现有 Bilibili 发布包对应旧成片，用户已要求先重构内容，上传脚本明确暂停，见 `publishing/bilibili/PUBLISHING-ON-HOLD.md`。

## 下一步门槛

若需要把单集从 `rendered` 提升为 `QA passed`，仍需：

1. 完整听完先导篇与 EP00–EP11 共 13 个视频旁白，记录英文术语发音、重音和断句问题。
2. 修正听感问题后重新运行字幕专项检查与 HyperFrames 检查。
3. 若音频发生修改，重新渲染并重复编码、黑帧、静音和章节/转场抽帧复核。

完成以上内容后，对应单集才能记录为 `QA passed`；视频未核验平台前仍为 `local-only`。博客的 JD 发布已单独完成并有公网证据。
