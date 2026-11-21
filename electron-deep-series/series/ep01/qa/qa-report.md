# EP01 本地成片 QA 报告

日期：2026-08-09（Asia/Shanghai）

## 状态

- 单集状态：`rendered`
- 远程状态：`local-only`
- QA 结论：自动检查、编码检测、字幕专项检查和场景/转场抽帧通过；完整人工听感复核未完成，暂不标记 `QA passed`。

## 成片

- 文件：`hyperframes/renders/electron-ep01-final-local-v3.mp4`
- SHA-256：`9fcf62597ebb7f25f1329181711ac8af36f440f4389adb82527d9f00b6fb4e1b`
- 时长：717.440 秒
- 视频：H.264，1920×1080，30 fps
- 音频：AAC，48 kHz，双声道

## 自动检查

- HyperFrames：运行时错误 0，布局问题 0，运动错误 0，对比度 98/98。
- 字幕：6 场、130 条；每条时长来自独立 Kokoro WAV；英文标识缺失或拆分 0；字幕重叠 0。
- 视频：黑帧区段 0；长静音区段 0。

## 抽帧复核

- 六场中点：[contact-sheet.png](../hyperframes/qa/final-review-20260809/contact-sheet.png)
- 五处转场前后帧：[transitions.png](../hyperframes/qa/final-review-20260809/transitions.png)
- 复核结果：各场画面正确切换；字幕未遮挡主信息；转场底色连续；英文技术词保留在同一字幕条。
