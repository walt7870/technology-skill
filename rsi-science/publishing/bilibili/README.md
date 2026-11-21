# RSI B 站 CLI 发布入口

账号：薛定牛（UID 181407346）。合集：RSI 递归自我改进：原理、实践与影响；Season ID 9235646，Section ID 10326040。

用户已授权本系列真实投稿、每日一集原生定时和合集绑定。RSI 使用 Asia/Shanghai 每日 20:30；EP03–EP08 计划为 2026-10-08 至 2026-10-13。具体元数据见 `remaining-preview.md` 和 `remaining-metadata.json`；实际远程状态只采信 `series-platform-verification.json`，不能从计划推断成功。

## 继续前必读

- `incident-2026-10-07.md`：重复稿事故、未决处理和恢复证据。
- `attempts/epNN.json`：每集尝试锁、BV/aid 回执、媒体指纹和原生定时核验。
- `series-platform-verification.json`：全部正式稿、重复稿状态、合集精确成员和顺序。
- `daily-release-report-2026-10-07.md`：本次最终排期报告。

从系列根目录执行；`BILI_COOKIE` 必须指向仓库外凭据文件，不能把 Cookie/Token 内容放入命令行或仓库。

```bash
# 只读全量查重及原生定时核验
node tools/schedule-remaining.mjs

# 系列正式稿、公开身份、重复稿和合集核验
node tools/verify-series-platform.mjs

# 只刷新完整合集成员，保留稿件核验证据及其原时间戳
node tools/verify-collection.mjs
```

上述脚本会检查已登录 UID 和创作中心 pending/public/unpublished 全部分页。查询至少间隔 1.5 秒；列表可能延迟更新，查询失败不是投稿失败。

`schedule-remaining.mjs --execute` 会首先核验所有历史尝试，已存在稿件直接跳过，只对未提交且 QA 通过的新集执行一次投稿。任何未决尝试会阻止新投稿。需要执行时先展示元数据；本会话已经授权的相同行为无需重复确认。`verify-series-platform.mjs --bind` 只允许按正式集号顺序向已核验的合集前缀追加成员。

TLS、超时、curl 错误、限流、空日志或进程中断时停止上传，保留回执并只读核验，不换线路重传、不自动重试。验证码/风控错误不得绕过；删除被拒绝不能记为成功。

过了定时时间后使用公开状态与 `ptime` 核验。历史 EP01/EP02 的发布日期分别是 10 月 4 日和 10 月 6 日，不回填成连续日更。下一次继续任务需重新读取平台状态；新日期超出当前原生定时窗口时不能直接执行旧计划。
