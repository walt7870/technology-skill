# EP08：什么时候值得微调Embedding

2026-10-03。rendered/local-only，八场/48 Cue/142真实字幕、48证据面板；4304字旁白，真实配音时间轴1014.396秒，最终成片1014.4秒（16:54.4）。脚本/真实字幕一致性、严格时间线、全Cue/22点运行布局与对比度、最终编码/黑帧/长静音及三张最终联系表复核通过。完整听感待验收，详见qa-report.md。

```bash
node scripts/prepare.mjs
node scripts/build-audio.mjs
node scripts/build-composition.mjs
node scripts/test.mjs
python3 /Users/niu/.codex/skills/technical-explainer-video-pipeline/scripts/check_timeline.py assets/data/timeline.json --max-line 38 --strict-short-line
npm run check
npm run render
npm run qa
```

保持HyperFrames0.7.77、GSAP3.14.2、Edge Yunjian -8%/-12Hz、48kHz stereo。固定24规则/32题，真实12步LoRA的参数更新、负例梯度、底座指纹、重载/禁用通过；新业务检索未改善，已知EP07回归不称通用基准。未替换主HTTP模型、未上传/提交/推送。
博客../articles/ep08-embedding-training.md，工程审核../ecommerce-rag-customer-service/reports/ep08-engineering-review.md。简介从真实时间轴生成，不含外部资料归属。
