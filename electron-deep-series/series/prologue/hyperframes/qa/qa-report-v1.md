# Electron 新手先导篇本地 QA（v1）

状态：`rendered`、`local-only`。完整人工听感复核未完成，不标记 `QA passed`。

- 旁白：Microsoft Edge TTS `zh-CN-YunyangNeural`，`+2%`，48 kHz 双声道 WAV。
- 时间线：6 个场景，87 条语义字幕；字幕专项检查 0 错误，英文术语整词保留。
- DeskLab 验证：`npm run test` 通过，1/1 测试通过；启动链可从 Electron 入口到渲染面板。
- HyperFrames：`npm run check` 通过；运行时、布局、动画与 WCAG AA 对比度检查通过。
- 密集 `inspect --samples 22`：HyperFrames 0.7.54 在当前环境出现 10 秒浏览器导航超时；未报告布局问题，改用最终 MP4 场景中段接触表人工复核。
- 成片：1920×1080、30 fps、H.264；48 kHz 双声道 AAC；时长 297.835 秒。
- 黑帧检测：0 段；超过 1.5 秒静音检测：0 段。
- 抽帧：`qa/contact-sheet-v1.png` 覆盖 S01–S06 中段，已检查命令、结果卡、标题和字幕安全区。
