# EP27 研究卡：Web 性能工程：加载、渲染、交互与 Core Web Vitals

状态：`planned`

## 中心问题

Web 性能如何从加载、渲染、交互和指标四个角度定位？

## 本集回答

- 加载路径关注关键资源。
- 渲染路径关注布局、绘制和合成。
- 交互响应关注主线程和 Long Task。
- Core Web Vitals 提供用户体验指标。

## 本集不展开

- 具体性能平台接入。
- 极限微优化。
- 浏览器内核实现源码。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| Web.dev | Core Web Vitals | 指标定义 |
| 浏览器工具 | Chrome DevTools Performance | 定位证据 |
| 工程实践 | RUM / bundle analysis | 真实用户与构建证据 |

## 内容风险

- 不要把性能简化为 Lighthouse 分数。
- 不要提出没有验证闭环的优化。
