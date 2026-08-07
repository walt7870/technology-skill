# RAG 深度科普 EP01

《让模型先找证据，再回答：一条 RAG 请求的完整旅程》是一条 14 分 03.6 秒的中文技术科普样片。内容用虚构的差旅报销问题 `Q-001`，完整追踪文档解析、切块、Embedding、检索、Metadata 过滤、Prompt 增强、生成、引用、故障定位，以及 RAG 与长上下文、微调的适用边界。

## 交付物

- 高清成片：`output/rag-ep01.mp4`
- 旁白稿：`script.md`
- 研究来源与表述边界：`../sources.md`
- Cue 源：`assets/data/cues.json`
- 真实音频时间轴：`assets/data/timeline.json`
- 章节中点联系表：`qa/contact-sheet.jpg`
- 转场边界联系表：`qa/transition-sheet.jpg`
- 逐句焦点快照：`qa/focus-snapshots/`
- 验收报告：`qa-report.md`

案例中的公司、制度编号和金额均为虚构教学材料，不代表法律或任何真实公司的政策。

## 制作机制

- 85 个 Cue 分别绑定旁白、字幕、场景、视觉焦点和动作。
- Edge TTS 使用 `zh-CN-YunjianNeural`，语速 `-8%`，音高 `-12Hz`。
- 时间轴由 85 段真实 WAV 时长生成，不按字数估时。
- 当前旁白目标会持续高亮到下一 Cue，非当前节点轻度降饱和，解决“画面难与说话内容对齐”的问题。
- 10 个章节场景复用稳定系统地图，在当前机制或证据处做近距离强调。

## 构建与验证

```bash
npm run build
npm test
npm run check
npm run inspect
npm run render:draft
npm run render
node scripts/qa-frames.mjs output/rag-ep01.mp4
```

环境基线：Node.js 24、HyperFrames 0.7.77、GSAP 3.14.2、FFmpeg/FFprobe 8。最终验证结果见 `qa-report.md`。
