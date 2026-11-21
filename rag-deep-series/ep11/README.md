# EP11 LLM Wiki 持续知识维护

2026-10-04，`rendered / local-only`，成片output/rag-ep11-final.mp4为18:11.800。版本措辞澄清后真实配音时间轴18:11.772，8场、48 Cue、142字幕、48证据面板。三段重配音、字幕/章节重建、全Cue/22点检查、最终编码/黑帧/长静音与开头/场/Cue/转场抽帧复核通过；本地独立ASR完成，完整听感和独立审校未验收。

```bash
node scripts/prepare.mjs
node scripts/build-audio.mjs
node scripts/build-composition.mjs
node scripts/test.mjs
```

保持HyperFrames 0.7.77 / GSAP 3.14.2，Edge Yunjian -8%/-12Hz。字幕、面板与章节共享真实语音时间轴。
实验及限制见工程`reports/ep11-engineering-review.md`，课程正文见`script.md`，简介见`video-description.md`，配套博客见`../articles/ep11-llm-wiki.md`。

Studio预览：http://localhost:55841/#project/ep11 。用户要求先生成视频后已完成本地渲染，直接打开output/rag-ep11-final.mp4即可查看。检查记录见`qa-report.md`；未上传，不称发布就绪。
