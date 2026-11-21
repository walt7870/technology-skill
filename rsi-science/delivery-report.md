# RSI 本地交付

更新时间：2026-10-07。首集标题：**RSI 递归自我改进：AI 如何改进自己，又会改变什么？**

系列完成状态：8 集 `QA passed`；EP01、EP02 `published`，EP03–EP08 `scheduled`；合集 `collection verified`。下列首集视频时长 19:03.2，1080p、30fps，文件 77,193,551 字节。

B 站 EP01 [BV1BXHe6nET2](https://www.bilibili.com/video/BV1BXHe6nET2) 于 2026-10-04 20:30（Asia/Shanghai）公开；EP02 正式稿 [BV19cHW6LESC](https://www.bilibili.com/video/BV19cHW6LESC) 于 10 月 6 日 20:30 公开。EP03–EP08 六集成片 QA 全部通过，总计 41 分 59.64 秒，已用 CLI 单次投稿，均通过审核；原生定时为 10 月 8–13 日每日 20:30。合集「RSI 递归自我改进：原理、实践与影响」Season ID `9235646` 的完整 8 个正式成员和顺序已核验。详见 `publishing/bilibili/daily-release-report-2026-10-07.md`、`series-platform-verification.json`（同目录）及 `series-qa-report.md`。

EP02 历史重复稿清理未完成：此前删除返回 `340022：验证码错误`；本次只读核验 `BV1XwHW6yE13` 已删除，`BV1dcHW6LEck` 仍公开。本次没有执行删除，原始事故证据继续保留。

## 交付文件

- `output/rsi-science.mp4`：最终成片，SHA256 `b625891828fd2609008a0261acf68726a6f8e42abb0c35e559b63dcfd73b8b01`。
- `script.md`、`captions.srt`：16 场正式旁白及 358 条字幕。
- `index.html`、`scene-data.mjs`、`tools/build.mjs`：可重建的 HyperFrames 工程和 48 个语义状态。
- `assets/data/timeline.json`、`visual-timeline.json`：真实语音时间线与视觉状态时间线。
- `episode-plan.md`、`coverage-matrix.md`：零基础内容规划、借鉴经验和理解覆盖。
- `research/source-matrix.md`、`research/content-review.md`：一手资料范围与逐场事实审查。
- `qa-report.md`、`qa/`：自动检查、ASR 差异审阅、最终媒体指纹和关键联系表。
- `publishing/bilibili/`：B 站元数据、排期预览、上传日志目录和平台核验结果。
- `articles/`：2026-10-04 配套博客导读、完整正文和两轮回流图原稿；已同步至博客项目 `docs/ai/rsi/` 并部署上线，博客 `published`，见 `publishing/blog-jd/publish-report-2026-10-04.md`。线上入口：https://niuwancheng.cn/blog/docs/ai/rsi/ 。

## 章节

时间按真实场景起点取整至秒，不采用规划预算。

| 时间 | 章节 |
|---|---|
| 00:00 | 谁来改进 AI |
| 00:53 | 模型之外还有什么 |
| 02:08 | 为什么研究自动改进 |
| 03:18 | 递归发生在哪里 |
| 04:22 | 一轮怎样验收 |
| 05:37 | 第一轮留下什么 |
| 06:47 | 第二轮怎样接力 |
| 08:00 | 反思答案算不算 |
| 09:05 | 哪些部分可以改 |
| 10:19 | 不同的人怎么用 |
| 11:35 | 研究证据到哪一步 |
| 13:13 | 与智能爆炸什么关系 |
| 14:27 | 软件和 AI 研发会怎样变 |
| 15:42 | 谁还会受影响 |
| 17:01 | 什么会让改进走偏 |
| 18:16 | 怎样判断自我升级 |

## 重建与验证

本地依赖见 `package-lock.json`、`requirements.txt`。渲染锁定 HyperFrames 0.7.54；GSAP 3.14.2、Puppeteer 24.16.0。配音 Edge `zh-CN-YunyangNeural`，rate -4%，pitch +0Hz。字体采用本机 PingFang SC、SF Mono，不复制系统字体。

从新生成的原始配音重建，母带步骤只执行一次；当前 `master-audio.py` 会保留原始 WAV 并替换旁白，不支持对已处理旁白重复母带。先 render 再 master 能直接用母带 WAV 重封装最终 AAC，保持画面流不变。

```bash
npm ci
npm run audio
npm run build
npm run check
npm run inspect
npm run render
npm run master:audio
```

浏览器 QA 需本地 HTTP 服务：在项目目录启动 `127.0.0.1:4183` 的服务后运行 `node tools/browser-qa.mjs`。浏览器参考图生成后，运行 `.venv/bin/python tools/final-qa.py` 检查最终编码并抽帧；随后按 `qa/visual-review.md` 做目视复核。修改内容或画面后必须重做对应检查。

成片、音频、依赖、缓存和批量帧图由 Git 排除；关键联系表与文本证据保留。真实观众试看片及人工全片听感复核未进行，这两项不在现有通过结论中。后六集交付位于 `series/ep03/`–`series/ep08/`，CLI 入口见 `publishing/bilibili/README.md`；已有正式稿禁止再次上传。
