# EP08 研究卡：CSS 布局系统：盒模型、Flex 与 Grid

状态：`planned`

## 中心问题

CSS 怎样从盒模型、文档流到 Flex 和 Grid 完成页面布局？

## 本集回答

- 盒模型如何决定元素真实尺寸。
- normal flow 如何提供默认布局规则。
- Flexbox 和 Grid 的适用边界。
- position 应该解决哪些特殊位置问题。

## 本集不展开

- 复杂动画和滚动驱动动画。
- Container Query 的完整工程实践，留到响应式单集。
- 浏览器布局引擎源码级细节。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 规范 | CSS Box Model / Display / Flexbox / Grid | 布局机制基线 |
| 浏览器文档 | MDN Layout / Flexbox / Grid | 开发者解释和示例 |
| 工具 | Chrome DevTools Layout panel | 验证盒模型和网格 |
| 实验 | 工具栏和仪表盘布局示例 | 可复现演示 |

## 内容风险

- 不要把 position 当作普通页面布局的默认方案。
- 不要用 Flex 硬做明显二维网格。
- 不要忽略 box-sizing 对组件尺寸的影响。
