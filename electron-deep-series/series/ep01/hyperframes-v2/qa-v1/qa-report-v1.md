# EP01 V2 本地审看报告

状态：`rendered`、`local-only`；逐段人工听感复核待完成，不标记 `QA passed`。

- 成片：`renders/hyperframes-v2_2026-08-15_11-54-16.mp4`，232.917 秒，H.264 1920×1080 30fps，AAC 48kHz 双声道。
- `npm run check`：lint、runtime、layout、motion 为 0 错误/警告；对比度 134/134 通过；69 条字幕错误 0。
- 22 采样点增强检查已执行；旧版 `inspect` 子命令导航超时，未作为通过依据。
- `blackdetect=d=0.3:pix_th=0.10` 与 `silencedetect=n=-45dB:d=1.5` 均无命中。
- 已人工复核 20s、59s、97s、137s、176s、214s 抽帧及 `qa-v1/contact-sheet.jpg`：标题、事件名、PID 对照、打包路径和字幕均在安全区；无跨内容竖线、选中导航竖线或网址。

后续若修正语音听感，必须重新生成时间线、渲染并重复本报告的检查。
