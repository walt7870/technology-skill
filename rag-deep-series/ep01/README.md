# RAG 深度科普 EP01

> 历史差旅案例基线。最新电商课程与完整导读制作见 ../production-status.md、../series-plan.md 和 ../ep01-v3/。以下旧 A 开场及 v2 单集实践规划已被 v3 取代，不再作为生产指令。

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

## 系列开头规则

后续每一期开头先用约 15–20 秒做内容导览，再进入案例或故障。导览只回答三件事：本期主题是什么、会回答哪些核心问题、观众随后会沿什么案例进入正文。第一屏保持单一信息层级，不同时堆叠长问题、结果数字、系统图和技术节点。

EP01 已确认采用 A 方案：标题 → 四个核心问题 → “先从一个过期、却非常自信的答案开始” → 进入 `Q-001` 案例。该方案目前已完成分镜和旁白草案，尚未重新生成音频、时间轴或最终 MP4；当前 `output/rag-ep01.mp4` 仍是旧开场版本。

## EP01 v2 规划状态

用户已将目标提高为“完全小白看完后能理解 RAG、跑通最小检索系统、知道如何优化并评测”。因此新增系列规划、覆盖矩阵和生产卡：

- `../series-plan.md`
- `../coverage-matrix.md`
- `../ecommerce-customer-service-case.md`
- `production-card-v2.md`

这些文件目前均为 `planned`。它们只描述下一版课程，不改变当前脚本、Cue、音频、时间轴或旧版 MP4 的内容和状态。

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
