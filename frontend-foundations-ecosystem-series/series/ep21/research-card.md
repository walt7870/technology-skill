# EP21 研究卡：前端代码质量工具链：Formatter、Lint、类型检查与测试

状态：`planned`

## 中心问题

前端质量工具链中 Formatter、Lint、类型检查和测试各自负责什么？

## 本集回答

- Formatter 统一格式。
- Lint 检查规则和潜在问题。
- type check 验证类型边界。
- 测试提供行为证据。

## 本集不展开

- 测试分层完整展开，留到 EP26。
- CI 平台配置细节。
- 各工具所有规则配置。

## 来源分层

| 层级 | 来源 | 用途 |
| --- | --- | --- |
| 工具文档 | Prettier / ESLint / TypeScript | 工具职责 |
| 测试工具 | Vitest / Testing Library | 行为验证 |
| 工程实践 | CI pipeline | 重复执行和反馈速度 |

## 内容风险

- 不要把 Lint、类型检查和测试混成一个东西。
- 不要让质量工具听起来像形式主义。
