# EP15 研究卡：Fetch 与网络请求：Request、Response、CORS 与错误处理

状态：`planned`

## 中心问题

Fetch 如何发起请求、读取响应，并处理 CORS、错误和取消？

## 本集回答

- fetch Promise 与 Response 的关系。
- Request 配置和 Response body 解析。
- CORS 的跨源读取边界。
- 网络错误、HTTP 错误和业务错误分层。

## 本集不展开

- HTTP/2、HTTP/3 深度协议细节。
- GraphQL 和 RPC 框架。
- Service Worker 离线策略，留到部署和性能相关内容。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 标准 | Fetch Standard | 请求响应模型和 CORS 基线 |
| 浏览器文档 | MDN Fetch API / CORS | 开发者解释 |
| 工具 | Chrome DevTools Network | 请求验证入口 |

## 内容风险

- 不要把 await fetch 等同于业务成功。
- 不要把 CORS 当成前端能单方面修的错误。
- 不要混淆网络错误、HTTP 错误和业务错误。
