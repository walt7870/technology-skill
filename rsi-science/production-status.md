# RSI 本地制作状态

更新时间：2026-10-07（Asia/Shanghai）。

当前：EP01–EP08 本地成片均 `QA passed`；EP01、EP02 平台 `published`，EP03–EP08 平台均“通过审核，等待发布” / `scheduled`，使用 B 站原生定时，2026-10-08 至 10-13 每天 20:30（Asia/Shanghai）。合集 `9235646` / 分区 `10326040` 已绑定全部 8 集，完整成员与 EP01→EP08 顺序已由 CLI 分区详情核验。历史重复稿中 `BV1XwHW6yE13` 已为“已删除”，`BV1dcHW6LEck` 仍公开，清理未完成。

2026-10-07 已将重复投稿根因、未决尝试禁止重传、平台分页查重与验证码失败规则记入 `publishing/bilibili/incident-2026-10-07.md`、根 `PROJECT_MEMORY.md`、全局 `/Users/niu/.codex/AGENTS.md` 和 B 站上传技能。用户再次确认 CLI 操作与原生日更定时，已执行；具体元数据见 `publishing/bilibili/remaining-preview.md`，远程证据见 `series-platform-verification.json` 和 `daily-release-report-2026-10-07.md`（均位于 publishing/bilibili/）。每集只提交一次；EP03 列表延迟、EP05 查询传输错误、EP06 查询限流均先停止并只读核验，没有重传。

后六集总计 2519.640 秒、36 场、108 个语义画面状态、733 条真实字幕；编码、时间线、布局、黑帧、静音、独立 ASR 差异审阅与最终抽帧均通过。汇总见 `series-qa-report.md`，各集证据见 `series/ep03/`–`series/ep08/`。没有人工全片试听或真实小白试看片。

2026-10-07 早期 CLI 核验：3 条 EP02 均于 2026-10-06 20:30（Asia/Shanghai）公开。保留目标 `BV19cHW6LESC`；用户确认删除两条重复稿，首条删除返回 `340022：验证码错误` 后停止，没有删除成功，当时合集只有 EP01。早期证据保留在 `series/ep02/publishing/bilibili/platform-audit-2026-10-07.json`。同日后续状态以 `publishing/bilibili/series-platform-verification.json` 为准；本次没有执行删除，不应重复上传 EP02。

下列媒体指标描述 EP01；EP02 的 523.233 秒成片与 QA 见 `series/ep02/production-status.md`。

- 零基础 V2 规划、16 场正式旁白与内容事实复核已完成。
- Edge zh-CN-YunyangNeural 配音 16 场；真实词边界生成 358 条字幕，最长 32 字。
- 真实音频时长 1143.192 秒，约 19 分 3 秒；场间数字静音 0.56 秒。
- HyperFrames 0.7.54 工程、48 个语义画面状态与真实时间线已生成。
- 严格时间线检查通过，0 警告、0 错误。
- 浏览器专项检查：48 状态、358 字幕、47 边界，无脚本错误、布局问题或字幕异常。
- 最终 HyperFrames check/inspect 通过；只存在生成 HTML 414 行的维护性提示，运行时、布局、对比度无问题。
- 16 场独立 Whisper ASR 完成并审阅文字差异；无整句遗漏或场景截断。正式脚本与 358 条字幕去标点后完整一致。
- 成片 `output/rsi-science.mp4`：1143.2 秒、77,193,551 字节；H.264 High、yuv420p、1920×1080、30fps，AAC 双声道 48kHz。
- 最终响度 -18.16 LUFS、真峰值 -1.20 dBTP；没有数字削波、黑帧段或阈值 -45dB 下持续 1.5 秒以上的静音。
- 母带前后及最终音轨的 5 个跨全片采样点均为 0ms 时间偏移。
- 已目视复核 48 个语义状态、16 个场景中点和 47 个转场的前/中/后 141 帧；关键机制与论文数字另查全分辨率图。未见遮挡、裁切、空白或误导标签。
- 最终编码抽帧与 48 张浏览器参考图像素比对全部通过，最大平均绝对差 3.5422/255，门限 5/255。
- SHA256：`b625891828fd2609008a0261acf68726a6f8e42abb0c35e559b63dcfd73b8b01`。

详见 `qa-report.md`、`delivery-report.md`。内容范围和证据见 `research/content-review.md`；音频检查采用机器听写差异审阅与信号检查，未人工全片试听。没有真实小白试看片，不声称观众测试通过。

B 站 2026-10-05 历史核验：账号「薛定牛」；首集稿件 [BV1BXHe6nET2](https://www.bilibili.com/video/BV1BXHe6nET2)，平台状态“开放浏览”；当时合集成员数 1。最新核验以 `publishing/bilibili/series-platform-verification.json` 和本文开头的 2026-10-07 记录为准。

2026-10-04 博客配套：专题导读、完整入门正文及两轮回流 SVG 已上线，博客 `published`。原稿在 `articles/`，博客副本在 `/Users/niu/project/blog/docs/docs/ai/rsi/`，导航接入 AI 总览、智能体关联页和共享侧边栏。`bash dep.sh` 构建和部署成功，公网 HTTPS 200，内容指纹与构建一致，桌面和手机浏览器及导读导航检查通过。正式入口：https://niuwancheng.cn/blog/docs/ai/rsi/ ，正文：https://niuwancheng.cn/blog/docs/ai/rsi/01-recursive-self-improvement.html 。发布证据见 `publishing/blog-jd/publish-report-2026-10-04.md`、`public-verification.json`。博客证据描述 10 月 4 日部署；视频已另于 10 月 7 日重查。
