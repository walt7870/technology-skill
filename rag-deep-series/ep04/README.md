# EP04：Embedding 为什么找得到，也会找错

八场、48 Cue、138 真实字幕，时间轴 929.796 秒，最终成片 929.800 秒（15:29.8）。当前 rendered / local-only；自动检查与最终抽帧通过，完整听感和独立动画地图待验收。
30 个数值、公式、配置、排名、截断和批处理证据画面。两端协议、单位向量关系、内置 Normalize、实际 input IDs 和开发题结果分开解释；二维坐标及二维向量明确作为示意/算例。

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

沿用 HyperFrames 0.7.77、GSAP 3.14.2、Edge zh-CN-YunjianNeural，-8%/-12Hz、48kHz stereo。自 EP04 使用 tools/build-lesson.mjs 共用字幕、布局和简介生成，EP01–EP03 历史工程不受变更影响。
工程事实见 ../ecommerce-rag-customer-service/reports/ep04-engineering-review.md；博客 ../articles/ep04-embedding.md；简介 video-description.md。数据是单模型合成开发观察，不是生成正确率或设备/模型排行榜。
