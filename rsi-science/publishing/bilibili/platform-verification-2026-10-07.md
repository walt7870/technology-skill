# RSI B 站平台核验

核验日期：2026-10-07（Asia/Shanghai）。方式：Node CLI 调用系统 curl 直连创作中心与公开视频 API；外部 Cookie 只用于认证，不保存至仓库。

账号：薛定牛，UID `181407346`。

| 单集 | BV | 状态 | 平台发布时间（Asia/Shanghai） | 处理 |
|---|---|---|---|---|
| EP01 | BV1BXHe6nET2 | 开放浏览 | 2026-10-04 20:30 | 合集第 1 集 |
| EP02 | BV19cHW6LESC | 开放浏览 | 2026-10-06 20:30 | 保留目标 |
| EP02 重复稿 | BV1dcHW6LEck | 开放浏览 | 2026-10-06 20:30 | 已获删除授权；删除返回验证码错误 |
| EP02 重复稿 | BV1XwHW6yE13 | 开放浏览 | 2026-10-06 20:30 | 已获删除授权；首条失败后未提交删除 |

4 条稿件均已核验公开 API 的 BV、标题与 UP 主。EP02 的 ptime 与原定时计划一致；发布后 dtime 为 0，不能继续据此声称仍在定时队列。

删除首条请求返回 `{"code":340022,"message":"验证码错误","ttl":1}`。未伪造验证码参数，未删除成功。用户需通过官方创作中心完成平台验证或直接删除两条重复稿，然后 CLI 可重新核验；不应再次上传 EP02。

合集 `RSI 递归自我改进：原理、实践与影响`，Season ID `9235646`，目前成员数 1，只含 EP01，order=1。EP02 未绑定，整个系列不标记为 `collection verified`。CLI 在重复稿未清理时禁止绑定。

完整平台证据：`../../series/ep02/publishing/bilibili/platform-audit-2026-10-07.json`。
删除响应记录：`../../series/ep02/publishing/bilibili/duplicate-cleanup-attempt-2026-10-07.json`。

EP03–EP08 仍为规划，尚未制作或排期。原上传计划属于历史记录，不能再次执行。
