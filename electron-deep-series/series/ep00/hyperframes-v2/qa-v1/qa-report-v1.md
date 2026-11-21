# EP00 V2 本地审看报告

时间：2026-08-15（Asia/Shanghai）  
状态：`rendered`、`local-only`；尚未完成逐段人工听感复核，不标记 `QA passed`。

## 成片

- 文件：`renders/hyperframes-v2_2026-08-15_11-44-23.mp4`
- 时长：224.085 秒
- 视频：H.264，1920×1080，30fps
- 音频：AAC，48kHz，双声道

## 自动检查

- `npm run check`：HyperFrames lint、runtime、layout、motion 均为 0 错误/警告；对比度 198/198 通过；字幕 6 场、62 条，错误 0。
- 英文完整性：字幕检查确认 `npm run start`、`BrowserWindow`、`window.deskLab.openDemoFile()`、`ipcMain.handle(...)`、`processMetrics` 等标识符均未被拆分为多个字幕单元。
- 黑帧：`blackdetect=d=0.3:pix_th=0.10` 无命中。
- 长静音：`silencedetect=n=-45dB:d=1.5` 无命中。

## 画面抽检

- 抽帧：18s、54s、90s、126s、165s、203s，汇总为 `qa-v1/contact-sheet.jpg`。
- 六场均可看到完整标题、左侧导航、证据面板与底部字幕安全区；无横跨内容区的装饰竖线、无选中导航的突兀竖线、无窗口按钮遮挡。
- 成片内未放置 URL、域名或二维码；结尾只显示“代码与文章索引见视频文字介绍”。

## 待完成

完整人工听感复核仍待执行；若发现英文读音、重音或断句问题，需重新生成语音、时间线并重复本报告中的检查。
