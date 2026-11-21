# EP06：重排、改写与上下文

2026-10-03。八场/48 Cue/143真实字幕，时间轴1001.628秒；配音、42个证据画面与工程已生成，成片1001.633333秒（16:41.63），当前rendered/local-only。全Cue/22点布局、编码/黑帧/静音及三张最终联系表复核通过，完整听感待验收，见qa-report.md。
讲述固定候选重排的真实改善/退化、多轮改写字段接线、保守澄清、证据预算，以及格式合规但断言失败的答复。合成开发实验，未接入主HTTP服务。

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

保持HyperFrames0.7.77、GSAP3.14.2、Edge Yunjian -8%/-12Hz、48kHz stereo。简介章节按真实时间轴生成；博客见../articles/ep06-rerank-context.md。没有上传或推送，完整听感待验收。
