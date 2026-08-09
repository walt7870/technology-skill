# EP29 研究卡：前端交付与可观测性：构建产物、CDN、缓存、Source Map 与监控

状态：`planned`

## 中心问题

前端交付如何管理构建产物、缓存、Source Map、监控和回滚？

## 本集回答

- hash 资源支撑长期缓存和版本更新。
- CDN 与缓存头影响用户拿到的版本。
- Source Map 映射线上错误。
- 监控和 release 标识支撑定位与回滚。

## 本集不展开

- 具体云厂商配置。
- 复杂灰度平台实现。
- 隐私合规深度专题。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 构建工具 | Vite build / asset hashing | 产物机制 |
| Web 缓存 | HTTP Cache-Control / CDN | 缓存策略 |
| 可观测性 | Source Map / RUM / error monitoring | 线上定位 |

## 内容风险

- 不要把上传成功当成交付完成。
- 不要忽略 Source Map 访问控制。
