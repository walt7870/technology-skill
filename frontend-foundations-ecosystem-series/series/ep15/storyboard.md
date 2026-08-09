# EP15 Storyboard：Fetch 与网络请求：Request、Response、CORS 与错误处理

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《Fetch 与网络请求：Request、Response、CORS 与错误处理》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | Fetch 把前端代码连接到网络数据 | flow | Fetch、Request、Response、CORS |
| S02 基本用法 | fetch 返回的是 Response 的 Promise | code | fetch、Promise、response.ok |
| S03 请求配置 | Request 包含方法、头和请求体 | cards | method、headers、body、FormData |
| S04 响应解析 | Response body 只能按一种方式消费 | compare | json、text、blob、stream |
| S05 CORS | CORS 是浏览器保护页面的跨域边界 | flow | CORS、origin、preflight |
| S06 错误与取消 | 网络错误、HTTP 错误和业务错误要分层处理 | cards | network error、HTTP status、AbortController |
| S07 整体总结 | Fetch 要同时看数据和边界 | cards | Fetch、storage |
