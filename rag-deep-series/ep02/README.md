# EP02：第一个真实 RAG 客服

8 场、64 个语义 Cue；真实 Edge 配音时间轴 1431.564 秒（23:51.564），213 条真实字幕。当前 rendered / local-only，修订成片 output/rag-ep02-final.mp4 为 1431.566667 秒，自动视频检查及最终抽帧通过；完整人耳听感待验收，不宣称发布就绪。

源稿 episode.mjs，旁白 script.md，时间轴 assets/data/timeline.json。实际候选、Prompt 和答复由工程 v8 报告固化到 assets/data/evidence-snapshot.json；prepare 检查源码/配置/语料指纹，输入改变后应重做实跑验收。
两道门禁分开：电商工程报告 ../ecommerce-rag-customer-service/reports/ep02-engineering-review.md；视频进度 qa-report.md。

## 重建

```bash
node scripts/prepare.mjs
node scripts/build-audio.mjs
node scripts/build-composition.mjs
node scripts/test.mjs
python3 "$CODEX_HOME/skills/technical-explainer-video-pipeline/scripts/check_timeline.py" assets/data/timeline.json --max-line 38 --strict-short-line
npm run check
npm run inspect
npm run render
npm run qa
```

HyperFrames 0.7.77、GSAP 3.14.2；Edge zh-CN-YunjianNeural，rate -8%、pitch -12Hz，48kHz stereo，Cue 间隔 0.18 秒、场间隔 0.42 秒。音频构建复用 EP01-v3 同一引擎脚本，通过明确项目路径隔离输出；不改变旧片配音。
画面用稳定语义切换而非逐字估时，17 组画面对应真实工程证据。系统提示显示规则概要，user 消息显示真实片段节选，分别明确标记，不伪装为全部输入。
博客 ../articles/ep02-local-customer-service.md；简介 video-description.md 中章节从实际时间轴生成。没有上传、BV 或远程仓库地址。
