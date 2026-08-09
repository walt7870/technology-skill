# EP19 研究卡：Node.js 与包管理：npm、pnpm、依赖树和 Lockfile

状态：`planned`

## 中心问题

前端项目为什么需要 Node.js、包管理器和 lockfile？

## 本集回答

- Node.js 承载浏览器外工具链。
- package.json 声明依赖和脚本。
- 包管理器解析依赖树并安装依赖。
- lockfile 保证依赖解析可复现。

## 本集不展开

- Node.js 后端开发。
- 包管理器源码实现。
- 私有 registry 运维。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 官方文档 | Node.js Docs | 运行时定位 |
| 工具文档 | npm / pnpm Docs | 包管理行为 |
| 工程实践 | lockfile / CI | 可复现安装 |

## 内容风险

- 不要把 Node.js 与浏览器 API 混为一谈。
- 不要忽略 lockfile 的协作价值。
