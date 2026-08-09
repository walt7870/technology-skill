# EP12 研究卡：DOM 编程：节点、查询、修改与渲染影响

状态：`planned`

## 中心问题

DOM 编程怎样让 JavaScript 读取、修改页面结构并影响渲染？

## 本集回答

- HTML 如何形成 DOM 节点树。
- 查询、读取、修改和创建节点的常用 API。
- innerHTML 与明确 DOM API 的风险差异。
- DOM 修改如何影响样式、布局和绘制。

## 本集不展开

- 虚拟 DOM diff 细节，留到框架批次。
- 复杂渲染性能剖析，留到性能单集。
- Web Components 深度实践。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 标准 | DOM Standard | 节点、文档和 API 基线 |
| 浏览器文档 | MDN DOM / Document APIs | 开发者解释 |
| 工具 | Chrome DevTools Elements / Performance | 验证修改和渲染影响 |

## 内容风险

- 不要把 DOM 当成字符串拼接目标。
- 不要忽略 innerHTML 的安全风险。
- 不要频繁交错读写布局信息。
