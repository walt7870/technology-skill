# EP33 研究卡：Angular 深讲：完整框架、组件模板、依赖注入、Signals 与大型应用结构

状态：`planned`

## 中心问题

Angular 如何通过完整框架、依赖注入、signals、路由和表单组织大型前端应用？

## 本集回答

- 组件类和模板共同描述 UI。
- 依赖注入管理 service 和可替换依赖。
- signals 提供显式响应式状态模型。
- Router 和 Forms 是大型应用结构的重要内建能力。

## 本集不展开

- 完整 Angular API 教程。
- Angular Material 深入。
- RxJS 全套操作符专题。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 官方文档 | angular.dev Docs | 组件、模板、DI、signals、router、forms |
| 工程实践 | large scale Angular architecture | service、测试和目录边界 |
| 生态边界 | RxJS Observable | 异步数据和框架协作 |

## 内容风险

- 不要把 Angular 简化成重型 React。
- 不要忽略 DI、Router、Forms 这些完整框架能力。
