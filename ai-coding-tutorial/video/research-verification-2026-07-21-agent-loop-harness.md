# Agent Loop 与 Harness 补篇资料核验

> 最后核验：2026-07-21  
> 适用范围：博客第 15、16 篇与视频第 12、13 集

## 核验结论

| 主题 | 成片采用的表述 | 主要依据 | 边界 |
| --- | --- | --- | --- |
| ReAct | 推理、行动与环境观察交替，让中间事实能够改变后续决策 | ReAct 原始论文 | 论文中的提示模式不等同于完整生产运行时 |
| Workflow 与 Agent | Workflow 由代码预定义路径；Agent 根据环境反馈动态选择过程与工具 | Anthropic `Building effective agents` | 两者可组合，不是互斥产品分类 |
| Agent Loop | 每轮收集上下文、选择行动、执行工具、接收结果并继续，直到完成、停止、移交或达到上限 | Anthropic Claude Agent SDK；OpenAI Agents SDK Runner | 具体事件名和默认限制因 SDK 版本而异 |
| Turn 与停止 | Tool Call、Handoff、Final Output、Error 与 `max_turns` 属于可观察运行事件 | OpenAI Agents SDK `Running agents` | `max_turns` 是资源安全阀，不是任务完成证明 |
| Harness | 围绕模型与 Loop 管理上下文、工具、权限、状态、控制、观测和评估的运行系统 | Anthropic Agent SDK 与 long-running harness 工程文章 | “八个控制面”是本系列的工程归纳，不是某家厂商的标准术语 |
| 长任务 | 使用 Initializer、Feature List、Git、进度记录、增量 Session、端到端验证和交接跨越多个上下文 | Anthropic `Effective harnesses for long-running agents` | Compaction 可以延长会话，但不能替代外部项目状态 |
| 生产完成 | 模型 Final Output 只是停止候选，交付仍需确定性测试、真实路径或责任人验收 | 上述官方工程资料的共同约束；本系列 Brownfield 实证 | 视频未声称 Agent 自述可以代替验证 |

## 一手资料

- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)
- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [Anthropic: Building agents with the Claude Agent SDK](https://claude.com/blog/building-agents-with-the-claude-agent-sdk)
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- [OpenAI Agents SDK: Running agents](https://openai.github.io/openai-agents-python/running_agents/)

## 用户提供的二手参考

- [深入理解 Agent Loop：从 ReAct 到现代 AI Agent 的核心引擎](https://www.cnblogs.com/itech/p/20424166)：用于校准中文讲解顺序；技术事实以一手资料为准。
- [知乎参考文章](https://zhuanlan.zhihu.com/p/2024513975312816009)：2026-07-21 匿名访问返回平台访问异常，未将不可读取正文作为结论来源。

## 表述约束

- `Agent Loop`、`Harness`、`Framework`、`SDK` 与完整 Agent 产品分别解释，不互作同义词。
- Prompt、RAG、Memory、Tool Calling、Workflow 和 LLMOps 作为相邻能力对比，不贬低为“旧且无用”。
- 不暴露或要求记录模型隐藏推理；Trace 只记录可审计事件、工具、状态、策略、证据与停止原因。
- 不将某个厂商当前 API 形态表述为永久标准；发布前仍应复核 SDK、默认限制和产品能力。
