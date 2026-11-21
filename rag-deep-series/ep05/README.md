# EP05：关键词、向量与混合检索

2026-10-03。八场/48 Cue/144真实字幕，43个数据面板；最终成片1031.200秒（17:11.2）。当前 rendered / local-only，自动检查与最终场/Cue/转场抽帧通过，完整听感待验收。
实验：248 条有效合成资料、12 道开发题；BM25、精确 FAISS、RRF 与同图 HNSW ef8/64。没有 LLM 生成成绩或生产延迟排名。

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

沿用 HyperFrames 0.7.77、GSAP 3.14.2、Edge zh-CN-YunjianNeural，-8%/-12Hz，48kHz stereo。真实 SRT 驱动字幕，Cue 驱动语义画面。
实验报告用代码指纹与 report SHA256 冻结。简介的章节时间已根据真实音频生成。博客见 ../articles/ep05-hybrid-retrieval.md，具体QA见qa-report.md。没有上传或推送；完整听感仍待验收。
