# EP01 v2 试片 QA 报告

- 状态：`rendered` / 试看片，不代表正式 EP01 已替换
- 视频：`output/rag-ep01-v2-preview.mp4`
- 时长：3:30.533
- 场景：6
- Cue：15

## 内容与叙事

- 开头先说明本期主题、学习目标和四个问题：通过。
- 内容从电商客服问题逐步进入 RAG 链路：通过。
- 结尾回放本期结果并预告下一期：通过。
- 上传简介已准备：`video-description.md`。

## 自动检查

- HyperFrames 0.7.77 check：运行时 0 错误，布局 0 问题，对比度 55/55 通过。
- HyperFrames inspect 12 samples：0 issue。
- FFprobe：1920×1080、H.264、30fps、AAC、48kHz、双声道。
- 黑帧：0 段。
- 长静音检测：2 段，均为场景切换预留的 0.42 秒间隔，不是音频断裂。

## 抽帧复核

- `qa/contact-sheet.jpg`：全片节奏和场景切换。
- `qa/scene-midpoints.jpg`：6 个场景中点，文字、流程和字幕安全带可读。

## 已知限制

- 这是新版叙事和视觉试片，不是完整 30–40 分钟课程。
- 当前视觉为单文件多场景，HyperFrames 有一条 timeline track density 警告；正式制作时可拆成子组合成，便于长期维护。
- 画面中的向量排序是教学示意，不代表真实 Embedding 基准结果。
