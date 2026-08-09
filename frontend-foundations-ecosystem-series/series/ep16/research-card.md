# EP16 研究卡：浏览器存储：Cookie、localStorage、IndexedDB 与 Cache

状态：`planned`

## 中心问题

浏览器不同存储 API 的适用场景、安全边界和生命周期有什么差异？

## 本集回答

- Cookie 自动随请求发送及安全属性。
- localStorage/sessionStorage 的简单场景和限制。
- IndexedDB 的异步结构化存储。
- Cache API 与请求响应缓存。
- 配额、清理和隐私策略的影响。

## 本集不展开

- Service Worker 完整离线架构。
- 浏览器厂商隐私策略逐项比较。
- 数据库索引优化细节。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 标准 | HTML Web Storage / IndexedDB / Fetch Cache | API 基线 |
| 浏览器文档 | MDN Cookies / Storage / IndexedDB / Cache | 开发者解释 |
| 安全资料 | OWASP Session Management | 会话存储风险语境 |

## 内容风险

- 不要把访问令牌随手放 localStorage。
- 不要把本地存储当永久可靠来源。
- 不要用 Cache API 替代业务数据库。
