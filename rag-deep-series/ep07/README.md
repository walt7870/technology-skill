# EP07：评测与失败归因

2026-10-03。八场/48 Cue/147真实字幕、4443汉字及标点；真实14题/30段资料评测、两轮56份生成、六条本地裁判与全部typed逐断言审核对应脚本、配音、时间轴和46个面板已生成。时间轴1035.852秒，最终成片1035.866667秒（17:15.87）。当前rendered/local-only；全Cue/22点布局、严格时间线、编码/黑帧/长静音和三张最终联系表复核通过，详见qa-report.md。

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

保持HyperFrames0.7.77、GSAP3.14.2、Edge Yunjian -8%/-12Hz、48kHz stereo。博客见../articles/ep07-evaluation.md；简介章节由真实时间轴生成。
已看测试后修类型提示，因此typed结果仅作回归；代理语义审核不是独立人类真值，同模型裁判有真实误判。完整听感/人工仲裁待验收；未上传、提交或推送。
