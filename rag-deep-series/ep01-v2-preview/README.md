# RAG EP01 v2 试片

这是新版 EP01 的第一版可视化试片，不覆盖旧版 EP01 成片。它验证四条生产规则：

1. 开头先说明本期讲什么；
2. 内容从电商客服问题逐步进入 RAG 链路；
3. 画面与真实 Edge TTS Cue 时间轴同步；
4. 结尾总结本期结果并说明下一期。

## 内容范围

本试片不是完整 30–40 分钟课程，先验证叙事、节奏和视觉对齐。内容包含：

- 普通 LLM 与 RAG 的差异；
- 商品/政策文档到 Chunk、Embedding、索引；
- Top-K、Metadata、Prompt 和引用；
- 旧政策召回失败；
- Trace 排障和下一期优化预告。

## 构建

```bash
npm run build
npm run check
npm run inspect
npm run render
```

最终试片：`output/rag-ep01-v2-preview.mp4`

QA 报告：`qa-report.md`

## 文件保留规则

保留脚本、Cue 源、真实音频、时间轴、成片、联系表和 QA 报告。逐帧 JPG、渲染缓存、空目录和临时日志在每轮复核后清理；需要复核时只保留合成联系表，不把批量抽帧当作交付物。
