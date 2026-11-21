# EP06 V2 本地审看报告

状态：`rendered`、`local-only`；完整人工听感复核待完成。

- 成片：`renders/hyperframes-v2_2026-08-15_17-00-03.mp4`，199.189 秒，H.264 1920×1080 30fps，AAC 48kHz 双声道。
- `npm run check`：lint、runtime、motion 0 错误/警告；对比度 117/117 通过；52 条字幕错误 0。章节横向转场采样产生 16 条仅与离场位置相关的 layout info，静态场景中点无越界。
- 22 采样点增强检查已执行；旧版 `inspect` 子命令不作为通过依据。
- 黑帧和超过 1.5 秒的静音检查均无命中。
- 已复核 17s、51s、83s、116s、150s、182s 抽帧与 `qa-v1/contact-sheet.jpg`：ASAR 读取、目录列表、两处 `ENOTDIR`、解包位置、Integrity/Fuse/签名边界和文件位置决策均可读；无选中竖线、遮挡或网址。
