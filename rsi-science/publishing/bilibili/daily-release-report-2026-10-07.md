# RSI 原生日更发布报告

日期：2026-10-07，Asia/Shanghai。全程使用 biliup/direct-curl CLI。

账号：薛定牛（UID 181407346）。8 集本地成片均 QA passed；EP01、EP02 published，EP03–EP08 全部通过审核、等待原生定时发布（scheduled）。稿件核验时间：2026-10-07T07:20:17.755Z；完整合集核验时间：2026-10-07T07:28:41.232Z。未来定时稿尚未公开，不能表述为 published。

| 集数 | 标题 | BV | 公开/定时时间（Asia/Shanghai） | 平台状态 |
|---|---|---|---|---|
| EP01 | EP01 RSI 递归自我改进：AI 如何改进自己，又会改变什么？ | [BV1BXHe6nET2](https://www.bilibili.com/video/BV1BXHe6nET2) | 2026-10-04 20:30 | 开放浏览 |
| EP02 | EP02 AI 系统、Agent 与“自己”改了什么？ | [BV19cHW6LESC](https://www.bilibili.com/video/BV19cHW6LESC) | 2026-10-06 20:30 | 开放浏览 |
| EP03 | EP03 递归反馈如何进入真实软件循环？ | [BV1mepM6hEBa](https://www.bilibili.com/video/BV1mepM6hEBa) | 2026-10-08 20:30 | 通过审核，等待发布 |
| EP04 | EP04 Self-Refine、AlphaEvolve、DGM 的证据边界 | [BV1AwpM6WEUN](https://www.bilibili.com/video/BV1AwpM6WEUN) | 2026-10-09 20:30 | 通过审核，等待发布 |
| EP05 | EP05 评测、目标投机与回滚：分数涨了，能力就涨了吗？ | [BV1PwpM6WEdC](https://www.bilibili.com/video/BV1PwpM6WEdC) | 2026-10-10 20:30 | 通过审核，等待发布 |
| EP06 | EP06 RSI、AGI 与智能爆炸：反馈为何不等于无限加速？ | [BV1PFpM6RESf](https://www.bilibili.com/video/BV1PFpM6RESf) | 2026-10-11 20:30 | 通过审核，等待发布 |
| EP07 | EP07 RSI 会怎样影响软件、科研、企业和普通用户？ | [BV1WFpM6REUZ](https://www.bilibili.com/video/BV1WFpM6REUZ) | 2026-10-12 20:30 | 通过审核，等待发布 |
| EP08 | EP08 如何判断一条“AI 自我升级”消息？ | [BV1ANpM6HEhe](https://www.bilibili.com/video/BV1ANpM6HEhe) | 2026-10-13 20:30 | 通过审核，等待发布 |

后六集严格每天一集，2026-10-08 至 2026-10-13，每天 20:30，dtime 分别为 1791462600、1791549000、1791635400、1791721800、1791808200、1791894600。使用 B 站原生定时，未创建 Codex 自动化。历史 EP01/EP02 日期不回填为连续日更。

合集：[RSI 递归自我改进：原理、实践与影响](https://space.bilibili.com/181407346/lists/9235646?type=season)。Season ID 9235646，Section ID 10326040，完整成员数 8，顺序 EP01→EP08，与上述正式 aid/BV 精确对应，collection verified。通过 season/section 分区详情读取全部成员；seasons 列表仅有前 4 集预览，不能据此判断完整顺序。

投稿前查询创作中心 pending/public/unpublished 全部分页。六集各提交一次，投稿间隔至少 90 秒，凭据在仓库外。EP03 列表延迟、EP05 查询传输错误、EP06 查询限流均保存未决记录并停止，后续只读核验唯一稿件，再继续下一集；没有盲目重传。回执与尝试记录位于 attempts/，具体元数据见 remaining-preview.md 和 remaining-metadata.json。

后六集 QA 合计 41 分 59.64 秒、733 条真实字幕；编码、时间线、布局、黑帧、长静音、独立 ASR 差异审阅和最终抽帧通过。详见 ../../series-qa-report.md。没有人工全片试听或真实观众试看片。

EP02 正式稿保留 BV19cHW6LESC。历史重复稿 BV1XwHW6yE13 已为 state=-100 / 已删除，BV1dcHW6LEck 仍公开；清理未完成。此前删除返回 340022 验证码错误，本次未执行删除，也没有把后续观察到的外部删除归功于失败请求。事故规则已写入全局 AGENTS、上传技能和工作区 PROJECT_MEMORY。

权威机器证据：series-platform-verification.json。该文件的 verifiedAt 保留稿件状态核验时间，collectionVerifiedAt 单独标记合集刷新时间。定时日期之后需要读取公开状态与 ptime 重新核验，不能把 dtime=0 误判为排期失败。
