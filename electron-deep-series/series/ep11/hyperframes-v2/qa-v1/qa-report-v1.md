# EP11 V2 本地审看报告

状态：`rendered`、`local-only`；完整人工听感复核待完成。

- 成片：`renders/hyperframes-v2_2026-08-15_17-35-53.mp4`，198.229 秒，H.264 1920×1080 30fps，AAC 48kHz 双声道。
- `npm run check`：lint、runtime、layout、motion 0 错误/警告；对比度 122/122 通过；57 条字幕错误 0。
- 22 采样点增强检查已执行；旧版 `inspect` 子命令不作为通过依据。
- 黑帧和超过 1.5 秒的静音检查均无命中。
- 已复核 14s、46s、80s、114s、146s、180s 抽帧与 `qa-v1/contact-sheet.jpg`：工程链、运行/能力边界、Package/ASAR/原生二进制、签名/更新、性能事件/进程和最终诊断顺序均可读；无选中竖线、遮挡或网址。
