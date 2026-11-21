# 资料登记与时效说明

> 原系列统一核验：2026-07-21；附加专题资料核验：2026-10-24
> 原则：产品能力使用官方文档；协议使用规范站点；效能结论优先使用原始调查和研究。文章中的时效性事实在成稿前再次核验。

## Agent 与产品

- [Bilibili：Claude Code 的记忆机制到底强在哪？六维记忆体系深度解析](https://www.bilibili.com/video/BV1z6SXBzEYh/)：用户提供的视频；用于整理 Claude Code 记忆源码解读，具体实现按视频发布时的源码快照理解，不能替代当前版本官方文档。
- [OpenAI Codex](https://github.com/openai/codex)
- [Claude Code Overview](https://code.claude.com/docs/en/overview)
- [Claude Code Best Practices](https://code.claude.com/docs/en/best-practices)
- [Claude Code Security](https://code.claude.com/docs/en/security)
- [GitHub Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent)
- [GitHub Copilot repository instructions](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot)
- [GitHub Copilot code review](https://docs.github.com/en/copilot/concepts/code-review/code-review)
- [Cursor Agent](https://cursor.com/docs/agent/overview)
- [Cursor Plan Mode](https://cursor.com/docs/agent/plan-mode)
- [Cursor Rules](https://cursor.com/docs/rules)
- [Cursor Agent Security](https://cursor.com/docs/agent/security)
- [Gemini CLI](https://github.com/google-gemini/gemini-cli)
- [Devin](https://devin.ai/)
- [TRAE](https://www.trae.cn/)
- [Qoder](https://qoder.com/)
- [通义灵码](https://lingma.aliyun.com/)
- [CodeBuddy](https://www.codebuddy.cn/)

## 方法、协议与工程实践

- [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro)
- [GitHub Spec Kit](https://github.com/github/spec-kit)
- [AGENTS.md](https://agents.md/)

## Agent Loop 与 Harness

- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)：支持 Thought、Action、Observation 交替的历史来源；不能把论文提示模式直接等同于完整生产运行时。
- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)：支持 Workflow 与 Agent 的边界、环境反馈、停止条件和简化优先原则。
- [Anthropic: Building agents with the Claude Agent SDK](https://claude.com/blog/building-agents-with-the-claude-agent-sdk)：支持 `gather context -> take action -> verify work -> repeat` 的 Agent Loop、工具、压缩、Subagent 和验证实践。
- [Anthropic: Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)：支持初始化环境、Feature List、增量进展、Git/进度文件、跨上下文交接和端到端验证。
- [OpenAI Agents SDK: Running agents](https://openai.github.io/openai-agents-python/running_agents/)：支持 Runner 的循环生命周期、Tool Call、Handoff、`max_turns`、会话状态、Tracing、审批与错误恢复。
- [深入理解 Agent Loop：从 ReAct 到现代 AI Agent 的核心引擎](https://www.cnblogs.com/itech/p/20424166)：用户提供的二手参考，用于校准关注点和中文讲解顺序；产品细节以官方文档为准。
- [知乎参考文章](https://zhuanlan.zhihu.com/p/2024513975312816009)：用户提供；2026-07-21 匿名读取返回知乎访问异常，正文不依赖未核验内容。

## 调查与研究

- [DORA 2025 State of AI-assisted Software Development](https://dora.dev/research/2025/dora-report/)
- [Stack Overflow Developer Survey 2025: AI](https://survey.stackoverflow.co/2025/ai)
- [GitHub Copilot 早期生产力实验](https://github.blog/news-insights/research/research-quantifying-github-copilots-impact-on-developer-productivity-and-happiness/)
- [METR Early-2025 experienced open-source developer study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- [METR 2026 productivity experiment update](https://metr.org/blog/2026-02-24-uplift-update/)

## 解读约束

- GitHub 的 55% 结果来自边界固定的 JavaScript HTTP Server 实验，不能外推为所有研发任务的收益。
- METR 的早期 2025 实验发现特定资深开源开发者在熟悉仓库中慢 19%，研究方已明确标记该结果不能代表当前工具。
- METR 2026 后续数据提示工具很可能已经改善，但任务选择、参与者选择和多 Agent 并发让统一速度估计不可靠。
- DORA 的“放大器”结论用于说明组织系统的重要性，不代表 AI 对每个指标都产生同方向影响。
