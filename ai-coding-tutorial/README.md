# AI 编程深度系列

这套系列面向已经具备 Git、测试和基本工程经验的职业开发者。内容不把 AI 编程简化成提示词技巧，而是围绕任务契约、上下文、工具、权限、验证和工程责任建立完整方法。

## 交付物

- `articles/`：16 篇系列正文，另含 1 篇本地附加专题。
- `visuals/`：文章图形源数据、SVG、PNG 和逐篇联系表。
- `demo/order-service/`：具有可复现 Git 节点的 Spring Boot 订单服务。
- `video/ep01/` 至 `video/ep13/`：11 集已排期视频与 2 集本地机制补篇，包含脚本、时间轴、工程、成片、封面与 QA。
- `sources.md`：产品文档、协议、调查和研究资料登记。

## 阅读路径

1. 第 01 至 04 篇建立 AI 编程的完整心智模型。
2. 第 05 至 08 篇进入任务、上下文、规则和工具机制。
3. 第 09 至 11 篇用订单取消功能走完真实 Brownfield 交付。
4. 第 12 至 14 篇讨论异步 Agent、安全治理与真实效能。
5. 第 15、16 篇补全 Agent Loop 与 Harness Engineering 两个基础运行机制。
6. 附加专题解释 Claude Code 的六层记忆架构、Session Memory 与 AutoDream。

## 系列目录

1. [AI 编程进入 Agent 时代](articles/01-ai-coding-agent-era.md)
2. [Coding Agent 到底怎样工作](articles/02-coding-agent-internals.md)
3. [2026 主流工具生态与选型](articles/03-ai-coding-tool-landscape-2026.md)
4. [Vibe、Agentic 与 Spec-Driven](articles/04-vibe-agentic-spec-driven.md)
5. [怎样写 Agent 能执行的任务契约](articles/05-executable-task-contract.md)
6. [Context Engineering](articles/06-context-engineering.md)
7. [AGENTS.md、Rules、Skills 与 Hooks](articles/07-agents-rules-skills-hooks.md)
8. [MCP 与 Agent 工具工程](articles/08-mcp-agent-tool-engineering.md)
9. [Brownfield 实战一：让 Agent 先理解，再修改](articles/09-brownfield-understand-before-edit.md)
10. [Brownfield 实战二：用失败测试驱动 Agent 修改](articles/10-brownfield-test-driven-agent-change.md)
11. [Brownfield 实战三：验证、Review 与可追责交付](articles/11-brownfield-verification-review-delivery.md)
12. [Cloud Agent、Worktree 与多 Agent](articles/12-cloud-agent-worktree-multi-agent.md)
13. [AI 编程安全与团队治理](articles/13-ai-coding-security-governance.md)
14. [AI 编程到底有没有提效](articles/14-does-ai-coding-improve-productivity.md)
15. [Agent Loop：从一次模型调用到持续行动](articles/15-agent-loop-runtime.md)
16. [Harness Engineering：模型之外，谁在控制 Agent](articles/16-harness-engineering.md)

附加专题：[Claude Code 的记忆系统：从 CLAUDE.md 到 AutoDream](articles/claude-code-memory-architecture.md)（本地）

## 实战节点

| 标签 | Commit | 可复现状态 |
| --- | --- | --- |
| `baseline` | `e081137` | 原始创建订单服务，8 个测试通过 |
| `failing-tests` | `4328c1f` | 新测试真实编译失败，生产契约尚不存在 |
| `initial-implementation` | `9e4a379` | 第一版取消流程，13 个测试通过 |
| `review-correction` | `0d3a019` | 状态不变量进入 `Order.cancel()`，16 个测试通过 |
| `final` | `48582bb` | 本地 HTTP 证据、限制和交付文档齐全 |

## 视频交付

- [13 集系列清单](video/series-manifest.md)
- [13 集编码后 QA 总报告](video/series-qa-report.md)
- [2026-07-20 官方资料核验登记](video/research-verification-2026-07-20.md)
- [2026-07-21 Agent Loop 与 Harness 核验登记](video/research-verification-2026-07-21-agent-loop-harness.md)
- `video/ep01/` 至 `video/ep13/`：每集包含脚本、19 场左右分镜、设计系统、语义时间轴、Composition、3 张封面、成片、场景/转场联系表和 QA 报告。
- 博客 09–11 重组为第 1 集 20 分钟 Brownfield 实战；其余篇目按机制完整性组合或独立成集。
- 全系列 3 小时 27 分 11 秒、251 个场景，统一使用 `zh-CN-YunyangNeural`。
- 11 集已于 2026-07-20 提交 B 站定时队列，计划在 2026-07-21 至 2026-07-31 每天发布 1 集；审核与正式公开状态见 `publish/bilibili/platform-verification-2026-07-20.md`。
- 第 12、13 集分别讲解 Agent Loop 与 Harness Engineering，当前为本地制作与验收状态，不在既有 B 站排期内。

## 验收与清单

- [全局 QA 报告](qa-report.md)
- [完整交付清单](delivery-manifest.md)
- [B 站定时发布平台核验](publish/bilibili/platform-verification-2026-07-20.md)

## 完成标准

- 每篇正文不少于 6000 个非空白字符，包含真实例子、失败模式、生产边界和实践清单。
- 普通篇至少 9 张有效技术图，实战篇至少 11 张。
- 图形文字、连线和容器通过自动检查并生成联系表供人工复核。
- 实战代码、博客代码片段和视频证据指向同一组 Git 节点。
- 视频只有在时间轴、布局、编码、黑帧、静音和逐场抽帧检查通过后才算完成。
