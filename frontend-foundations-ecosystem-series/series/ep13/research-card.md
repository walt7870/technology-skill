# EP13 研究卡：浏览器事件系统：监听、冒泡、委托与默认行为

状态：`planned`

## 中心问题

浏览器事件系统如何把用户操作传给 JavaScript，并通过传播和默认行为影响页面？

## 本集回答

- addEventListener 和 event 对象的基本模型。
- target 与 currentTarget 的区别。
- 捕获、目标、冒泡和事件委托。
- preventDefault 与 stopPropagation 的边界。

## 本集不展开

- 框架合成事件实现细节。
- Pointer Events 深度实践。
- 复杂手势识别和拖拽库。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 标准 | DOM Standard Events | 事件传播和监听基线 |
| 浏览器文档 | MDN Events | 开发者解释 |
| 实验 | 列表事件委托示例 | 可复现演示 |

## 内容风险

- 不要滥用 stopPropagation。
- 不要阻止默认行为却不提供替代体验。
- 不要混淆 target 和 currentTarget。
