# AI 编程视频系列官方资料核验登记

> 核验日期：2026-07-20  
> 核验方式：直接访问官方文档、官方仓库或研究机构原始页面。产品能力只描述核验时可确认的入口和边界，不维护静态价格、默认模型或永久排名。

## 第 6 集：AI 编程进入 Agent 时代

| 核验对象 | 可确认事实 | 视频使用边界 | 官方来源 |
| --- | --- | --- | --- |
| OpenAI Codex | Codex CLI 在本地运行；官方仓库同时指向 IDE、Desktop 与 Web/Cloud 入口 | 用于说明同一 Agent 能力可分布在本地交互、编辑器审查和云端委托，不推导所有入口能力完全相同 | [OpenAI Codex](https://github.com/openai/codex) |
| Claude Code | 官方说明其可读取代码库、编辑文件、运行命令，并提供 terminal、IDE、desktop app 与 browser 入口 | 用于说明 Agent 已从建议界面发展为可调用工具的工程执行系统 | [Claude Code Overview](https://code.claude.com/docs/en/overview) |
| GitHub Copilot cloud agent | 可在 GitHub Actions 支持的临时环境中后台探索、计划、修改分支、运行测试并选择创建 PR | 用于解释异步执行拓扑，不把后台运行等同于自动合并或无限权限 | [About Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent) |

## 第 7 集：2026 主流工具生态

| 核验对象 | 可确认事实 | 视频使用边界 | 官方来源 |
| --- | --- | --- | --- |
| Cursor Agent | 官方定位为可独立完成复杂编码任务、运行终端命令和编辑代码的 Agent；工具包括搜索、终端和浏览器验证 | 只比较入口、运行位置、工具与治理维度，不制作永久能力榜单 | [Cursor Agent](https://cursor.com/docs/agent/overview) |
| Gemini CLI | 官方仓库将其定义为开源终端 Agent，并列出文件操作、Shell、Google Search grounding 与 MCP 扩展 | 不从上下文窗口或模型名直接推导大型仓库效果 | [Gemini CLI](https://github.com/google-gemini/gemini-cli) |
| GitHub Copilot | Cloud agent 围绕 Issue、分支、Actions 环境与 PR 工作 | 用于说明 GitHub 中心型工作流，不代表适合所有本地低延迟任务 | [About Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent) |
| Claude Code | 多入口共享底层 Claude Code 引擎，并支持 instructions、skills、hooks、MCP 与多 Agent 相关能力 | 具体套餐、区域、额度和默认模型需采购当日复核 | [Claude Code Overview](https://code.claude.com/docs/en/overview) |

## 第 8 集：Agent 可执行的任务契约

| 核验对象 | 可确认事实 | 视频使用边界 | 官方来源 |
| --- | --- | --- | --- |
| GitHub Spec Kit | 官方流程将 specification、technical plan、tasks 与 implementation 分成连续阶段 | 用于说明 Spec-Driven 的工件流，不把工具命令当成唯一任务契约模板 | [GitHub Spec Kit](https://github.com/github/spec-kit) |
| GitHub Copilot repository instructions | 支持在仓库中提供自定义指令 | 用于区分长期仓库约束与单次任务契约 | [Repository custom instructions](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot) |

## 第 9 集：Cloud Agent、Worktree 与多 Agent

| 核验对象 | 可确认事实 | 视频使用边界 | 官方来源 |
| --- | --- | --- | --- |
| Git Worktree | 一个 Git 仓库可附加多个工作树；`worktree add` 与 `worktree remove` 管理独立文件树 | Worktree 隔离文件树，不自动隔离端口、数据库、缓存或业务接口 | [git-worktree](https://git-scm.com/docs/git-worktree) |
| Copilot cloud agent | 使用独立临时开发环境，可运行测试和 Linter，并在分支上工作 | 云端环境能力不取消 PR 审查、分支保护与人工整合责任 | [About Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent) |
| Claude Code multi-agent | 官方 Overview 已列出 sub-agents、agent teams 与 background agents 入口 | 用于确认多 Agent 已是实际产品形态，不宣称并行必然缩短总交付时间 | [Claude Code Overview](https://code.claude.com/docs/en/overview) |

## 第 10 集：安全与团队治理

| 核验对象 | 可确认事实 | 视频使用边界 | 官方来源 |
| --- | --- | --- | --- |
| OWASP GenAI Security Project | 2025 Top 10 包含 Prompt Injection、Supply Chain、Sensitive Information Disclosure 与 Excessive Agency | 用于建立威胁分类，不替代组织自己的数据分类、合规和法律评估 | [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/) |
| Claude Code Security | 官方文档区分默认只读、命令审批、文件/网络沙箱、Prompt Injection 防护和凭据存储 | 用于强调安全是分层控制，不把单个审批框或沙箱当完整安全证明 | [Claude Code Security](https://code.claude.com/docs/en/security) |
| Cursor Agent Security | 官方说明 Prompt Injection 等风险；敏感动作默认需要人工审批，终端 Run Modes 属于 best-effort guardrail，MCP 连接与调用存在授权控制 | 用于说明产品防护仍需要版本控制、最小权限和组织门禁 | [Cursor Agent Security](https://cursor.com/docs/agent/security) |
| MCP Specification | 当前 latest 页面指向 Version 2025-11-25；规范区分 Resources、Prompts、Tools，并明确工具可能代表任意代码执行，协议本身不能强制所有安全原则 | 用于说明 MCP 是能力协议，不是安全边界 | [MCP latest specification](https://modelcontextprotocol.io/specification/latest) |

## 第 11 集：AI 编程是否提效

| 核验对象 | 可确认事实 | 视频使用边界 | 官方来源 |
| --- | --- | --- | --- |
| GitHub 早期 Copilot 研究 | 研究页面记录了早期调查与实验，用于讨论开发者生产率和体验 | 作为特定年代、特定任务证据，不外推到 2026 大型 Brownfield Agent 任务 | [GitHub Copilot productivity research](https://github.blog/news-insights/research/research-quantifying-github-copilots-impact-on-developer-productivity-and-happiness/) |
| METR 2025 RCT | 16 名熟悉自己仓库的开源开发者完成 246 个 Issue；允许使用早期 2025 AI 工具时用时增加 19%，参与者事前估计会快 24% | 研究方明确限制外推范围；视频保留样本、任务和工具时代背景 | [METR early-2025 study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) |
| METR 2026 更新 | 研究方认为早期 2026 工具很可能比早期 2025 更能加速，但选择效应和测时问题严重；原参与者子集中心估计约加速 18%，新参与者约 4%，置信区间均跨过无效果 | 中心估计只作为不确定数据展示，不能包装为确定提升 | [METR 2026 update](https://metr.org/blog/2026-02-24-uplift-update/) |
| DORA 2025 | 报告把 AI 描述为放大器，收益依赖组织底层系统 | 用于解释流程质量会同时放大收益和风险 | [DORA 2025 report](https://dora.dev/research/2025/dora-report/) |
| Stack Overflow 2025 | 84% 受访者正在或计划使用开发 AI；51% 职业开发者每日使用；46% 主动不信任准确性，33% 信任 | 调查回答采用和态度，不直接证明交付速度或质量 | [Stack Overflow Developer Survey 2025](https://survey.stackoverflow.co/2025/ai) |

## 写作与成片约束

- 任何产品入口、能力名称、套餐、默认模型、额度和区域结论均标注核验日期。
- 不用厂商自述替代独立质量验证；厂商研究明确标注研究主体和任务范围。
- 研究数字同时呈现样本、任务、时间、测量方式和不确定性。
- 视频中的稳定主线是任务契约、上下文、工具反馈、权限边界、测试和交付证据。
- 发布前再次复核易变页面；本系列随后在用户明确授权下于 2026-07-20 提交 B 站定时队列，研究边界与核验日期保持不变。
