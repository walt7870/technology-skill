# EP03：文档怎样变成可靠的检索片段

2026-10-03。八场、48 Cue、136 条真实字幕，时间轴 885.924 秒（14:45.924）。最终成片 output/rag-ep03-final.mp4 为 885.933333 秒，rendered / local-only，自动检查与最终场/Cue/转场抽帧通过；完整听感待验收，不是已发布或发布就绪。

旁白 episode.mjs/script.md，真实 Edge 时间轴 assets/data/timeline.json，冻结实验 assets/data/evidence-snapshot.json。29 组原文区间、真实结果、表格、条件列表、引用失败与代码命令画面。画面绑定真实语义 Cue，不做估时逐字高亮。

HyperFrames 0.7.77、GSAP 3.14.2、zh-CN-YunjianNeural，-8%/-12Hz、48kHz stereo；使用 EP01 同一音频引擎，输出路径隔离。视频实验是 Markdown 小案例，不是 PDF/OCR、生产评测或统一预算榜单。

## 重建

```bash
node scripts/prepare.mjs
node scripts/build-audio.mjs
node scripts/build-composition.mjs
node scripts/test.mjs
python3 "$CODEX_HOME/skills/technical-explainer-video-pipeline/scripts/check_timeline.py" assets/data/timeline.json --max-line 38 --strict-short-line
npm run check
npm run render
npm run qa
```

prepare 核对工程源码/模型配置/资料指纹。实验输入改变后应重新实跑，不沿用冻结数字。

实验复核 ../ecommerce-rag-customer-service/reports/ep03-engineering-review.md；正文 ../articles/ep03-document-chunking.md；上传简介 video-description.md。完整听感未验收，上传和远程推送均未执行。
