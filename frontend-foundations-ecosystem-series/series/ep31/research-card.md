# EP31 研究卡：React 深讲：组件函数、Hooks、状态更新与生态边界

状态：`planned`

## 中心问题

React 如何用组件函数、Hooks 和状态更新组织 UI，以及它和生态工具的边界在哪里？

## 本集回答

- 组件函数根据 props 和 state 返回 UI 描述。
- state 更新安排新的渲染，React 再提交必要 DOM 变化。
- Hooks 通过稳定调用顺序连接状态、副作用、引用和缓存。
- React 偏 UI 层，应用级能力常由生态框架和库补齐。

## 本集不展开

- 完整 React API 教程。
- React Native。
- 具体状态管理库排行榜。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 官方文档 | react.dev Learn / Reference | 组件、JSX、state、Hooks 与 effect |
| 官方建议 | react.dev start a new React project | 框架与生态边界 |
| 工程实践 | React list keys and data flow | 列表复用和单向数据流 |

## 内容风险

- 不要把 useEffect 讲成万能生命周期。
- 不要把 React 生态能力说成 React 核心内建能力。
