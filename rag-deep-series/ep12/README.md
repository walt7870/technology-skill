# EP12 从Demo到可复现交付

2026-10-04，`rendered / local-only`。成片output/rag-ep12-final.mp4为21:51.300，与真实配音时间轴一致，8场、48 Cue、155字幕、48证据面板。开头两处隐藏图示已修复并重渲染，首版失败片保留；修复版编码/黑帧/长静音检查与开头/场/Cue/转场抽帧复核通过，完整听感和独立审校待验。

```bash
node scripts/prepare.mjs
node scripts/build-audio.mjs
node scripts/build-composition.mjs
node scripts/test.mjs
```

保持HyperFrames0.7.77 / GSAP3.14.2，Edge Yunjian -8%/-12Hz。真实字幕与面板共用语音时间轴。
本机交付实验、失败与测量见工程`reports/ep12-engineering-review.md`和`experiments/ep12/README.md`；维护者支持矩阵见工程`delivery-support-matrix.md`。
公开脚本`script.md`，上传简介`video-description.md`，配套博客`../articles/ep12-reproducible-delivery.md`。

Studio：http://localhost:55842/#project/ep12 。用户要求先生成视频后已完成本地渲染，直接打开output/rag-ep12-final.mp4即可查看。最终检查与听感等未验收项见qa-report.md。教学工程可复现不等于业务验收通过；未上传、未推送。
