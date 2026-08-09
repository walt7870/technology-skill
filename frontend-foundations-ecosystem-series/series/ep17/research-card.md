# EP17 研究卡：JavaScript 模块系统：import、export、依赖图与加载策略

状态：`planned`

## 中心问题

JavaScript 模块系统怎样形成依赖图，并支撑浏览器加载和工程化优化？

## 本集回答

- ESM import/export 的基本接口模型。
- 模块作用域、执行一次和副作用边界。
- 依赖图如何被浏览器和打包器使用。
- dynamic import、代码分割和 tree shaking 的关系。

## 本集不展开

- 完整 bundler 插件机制，留到 Vite 单集。
- CommonJS 与 ESM 互操作深坑。
- 微前端模块联邦等高级方案。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 规范 | ECMAScript Modules | ESM 语义基线 |
| 浏览器文档 | MDN JavaScript modules | 开发者解释 |
| 工具文档 | Vite / Rollup module graph | 工程化语境 |

## 内容风险

- 不要把模块当成简单文件拼接。
- 不要忽略顶层副作用对 tree shaking 的影响。
- 不要把动态导入滥用于所有代码，加载体验也要设计。
