# EP32 研究卡：Vue 深讲：单文件组件、响应式系统、Composition API 与渐进式架构

状态：`planned`

## 中心问题

Vue 如何通过 SFC、模板指令、响应式系统和 Composition API 组织前端应用？

## 本集回答

- SFC 用组件边界组织结构、逻辑和样式。
- 模板指令声明数据和页面之间的绑定关系。
- 响应式系统追踪读取并在写入时触发更新。
- Composition API 支持按业务逻辑复用状态、计算和副作用。

## 本集不展开

- 完整 Vue API 教程。
- Nuxt 深入专题。
- 状态库和 UI 库横评。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 官方文档 | vuejs.org Guide | SFC、template、reactivity、Composition API |
| 官方生态 | Vue Router / Pinia | 路由与状态边界 |
| 工程实践 | progressive adoption | 渐进式采用和项目约束 |

## 内容风险

- 不要把渐进式误说成只适合小项目。
- 不要把 watch 当成派生状态的默认选择。
