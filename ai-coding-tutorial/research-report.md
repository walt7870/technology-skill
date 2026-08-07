# AI 编程使用教程前期调研与落地分析报告

> 调研日期：2026-07-19  
> 适用范围：个人开发、团队工程实践、技术教程选题  
> 结论时效：产品功能变化很快，工具能力以文末官方资料当日状态为准；流程方法比具体按钮更稳定。

## 一、执行摘要

AI 编程已经从“补全下一行代码”进入“代理执行软件任务”的阶段。今天的主流产品虽然入口不同，但底层形态正在收敛：

1. 模型负责理解、推理与生成。
2. Agent harness 负责组织循环、选择工具、管理上下文和权限。
3. 代码搜索、文件编辑、终端、浏览器、Git、MCP 等工具负责执行动作。
4. 测试、构建、静态检查、截图和代码审查负责给出可验证反馈。
5. 人负责定义目标、约束权限、判断方案、审查风险和最终交付。

因此，教程最应该讲的不是“神奇提示词”，而是这条工程闭环：

```mermaid
flowchart LR
    A[任务契约] --> B[读取代码库]
    B --> C[方案与边界]
    C --> D[小步修改]
    D --> E[运行验证]
    E -->|失败证据| D
    E -->|通过| F[审查 Diff]
    F -->|发现问题| D
    F -->|确认| G[提交 PR]
    G --> H[CI 与人工审批]
```

本报告的核心判断如下：

- **“Vibe Coding”适合低风险原型，不等于生产级 AI 编程。** 生产交付必须恢复需求、测试、审查、安全和责任边界。Cursor 自己的说明也明确不建议把不理解的软件直接投入生产。
- **主流工作方式是分级自治，而不是全自动或全手工二选一。** 从问答、补全、局部编辑，到本地同步 Agent，再到云端异步 Agent，不同任务使用不同自治级别。
- **Context Engineering 比单轮 Prompt Engineering 更关键。** 任务描述只是一层；代码库规则、现有实现、测试命令、外部工具、历史决策和权限共同决定结果。
- **验证能力决定 Agent 的可委托程度。** 有稳定测试、可复现环境、明确验收标准的代码库，才适合把更大任务交给 Agent。
- **AI 是工程系统的放大器。** DORA 2025 的结论是，AI 会放大组织原有的强项和弱项。混乱的需求、脆弱的测试和漫长的 CI 不会因为接入 AI 自动消失。
- **不存在跨场景通用的“提效百分比”。** 早期固定任务实验、真实大型仓库实验和 2026 年后续数据结论并不一致，应在自己的任务分布上测量净收益。

## 二、主流概念及相互关系

### 2.1 AI 代码补全

根据当前文件和光标附近上下文预测后续代码。它适合重复样板、API 调用、测试数据和局部实现，开发者仍然逐段接受或拒绝建议。

它的特点是低延迟、低自治、低上下文范围。问题也很直接：局部看起来正确，不代表与整个系统一致。

### 2.2 AI Pair Programming

人和 AI 在同一个任务中同步协作。人提出问题、指定文件、选择方案、审查结果，AI 负责搜索、解释、修改和运行命令。

这是目前最稳妥的入门形态，因为人始终处于反馈回路中。它特别适合：

- 理解陌生代码库；
- 定位调用链和数据流；
- 修复范围有限的缺陷；
- 编写测试、文档和重复代码；
- 边实现边澄清需求。

### 2.3 Agentic Coding

用户给出目标和约束，Agent 自己循环执行“观察环境、选择工具、执行动作、读取结果、调整方案”，直到达到停止条件。

一个 Coding Agent 通常由三部分组成：Instructions、Tools、Model。Cursor 的官方文档直接采用了这个三层结构；Claude Code、GitHub Copilot cloud agent、Codex CLI 和 Gemini CLI 的能力描述也基本符合这一模型。

需要强调：**Agent 不是一个更长的聊天回答，而是拥有行动能力的软件执行体。** 文件写入、终端命令、网络访问、Git 操作和外部系统权限都属于安全边界。

### 2.4 Vibe Coding

Vibe Coding 通常指：用自然语言描述意图，让 AI 写代码，通过运行结果和主观感受不断调整，而不是深入阅读每一段实现。

它适合：

- 原型和概念验证；
- 一次性脚本；
- 低风险内部工具；
- 非程序员表达可运行想法。

它不适合直接承担：

- 资金、身份、隐私和权限系统；
- 多人长期维护的核心服务；
- 缺乏测试的复杂遗留系统；
- 必须满足法规、审计和高可用要求的系统。

教程中应把它作为一种低门槛创作方式，而不是 AI 编程的完整定义。

### 2.5 Spec-Driven Development

Spec-Driven Development 的核心是先把“做什么、为什么、接受什么结果”变成可评审、可版本化的规格，再生成技术方案、任务清单和实现。

GitHub Spec Kit 给出的典型阶段是：

1. Constitution：项目长期原则；
2. Specify：业务目标、用户场景和边界；
3. Plan：技术栈、架构和实现方案；
4. Tasks：可执行任务拆解；
5. Implement：按任务执行和验证。

它不是“文档越多越好”，而是把高成本歧义挡在代码生成之前。小改动不必强行写完整规格；跨模块功能、存在多种方案或多人协作时收益更大。

### 2.6 Context Engineering

Context Engineering 不是某个产品按钮，而是一套工程实践：把 Agent 当前真正需要的信息、工具和约束，以合适的范围和时机放入上下文。

可将上下文分为五层：

| 层次 | 内容 | 典型载体 |
| --- | --- | --- |
| 任务上下文 | 目标、现象、范围、非目标、验收标准 | Issue、任务 Prompt、Spec |
| 仓库上下文 | 架构、目录、命令、约定、禁区 | `AGENTS.md`、`CLAUDE.md`、Copilot Instructions、Cursor Rules |
| 代码上下文 | 当前实现、调用链、测试、相似范例 | 搜索、引用文件、代码索引 |
| 工具上下文 | 数据库、设计稿、Issue、日志、浏览器 | CLI、Skills、MCP、浏览器工具 |
| 反馈上下文 | 测试结果、构建日志、截图、审查意见 | CI、终端输出、视觉快照、Review |

Prompt Engineering 主要优化“这一轮怎么说”，Context Engineering 则优化“Agent 能看到什么、能做什么、如何知道做对了”。

### 2.7 Rules、Instructions、Skills、Hooks

这些概念经常混用，可以这样区分：

- **Rules / Instructions**：长期行为和项目约束，例如目录结构、编码原则、测试命令和禁止修改区域。
- **Skills**：按需加载的专项能力，通常包含详细说明、脚本、模板和参考资料，例如“新增数据库迁移”或“发布测试环境”。
- **Hooks**：在 Agent 执行的关键节点自动运行确定性命令，例如格式化、阻止危险命令、提交前测试和审计记录。
- **Workflow**：一组有顺序的可重复步骤，例如“复现缺陷 → 修复 → 回归 → 生成 PR”。

行为说明只能影响模型，不是硬安全控制。权限策略、沙箱、分支保护和 CI 才是强制边界。

### 2.8 MCP

Model Context Protocol 是连接 AI 应用与外部数据、工具和工作流的开放协议。它解决的是“每个 AI 客户端分别集成每个系统”的重复问题。

在 AI 编程中，MCP 常用于连接：

- GitHub / GitLab；
- Jira / Linear；
- 数据库只读查询；
- 日志与监控平台；
- Figma 等设计系统；
- 浏览器自动化；
- 内部知识库和服务目录。

MCP 增加能力，也扩大攻击面。实践上应遵循最小权限、最少工具、可信来源、逐项审批和凭据隔离。GitHub 官方文档也指出，减少无关工具既提升安全性，也能改善工具选择准确率并节约上下文。

## 三、当前主流产品形态

以下不是模型排行榜，而是按工作入口和交付方式分类。价格、模型名单和套餐变化太快，不适合作为教程主轴。

| 产品/形态 | 主要入口 | 当前代表能力 | 更适合的工作方式 |
| --- | --- | --- | --- |
| GitHub Copilot | VS Code、JetBrains、GitHub、CLI | 补全、IDE Agent、cloud agent、PR Review、Instructions、MCP | 已经以 GitHub Issue/PR/Actions 为核心的团队 |
| Cursor | AI 原生 IDE、CLI、Cloud Agents | Agent、Plan、Rules、Skills、MCP、浏览器、后台 Agent、Agent Review | 高频人机同步协作、前后端联调和 UI 验证 |
| Claude Code | Terminal、IDE、Desktop、Web | 代码库探索、多文件编辑、命令执行、Plan、Rules、Hooks、子任务和云端会话 | 终端优先、复杂代码库、可脚本化工作流 |
| OpenAI Codex | CLI、IDE、Desktop、Web | 本地 Agent、多入口协作、云端任务、Git 和终端工作流 | 希望在终端、编辑器和后台任务间切换的开发者 |
| Gemini CLI / Code Assist | Terminal、IDE、Google Cloud | 文件与 Shell 工具、Web/Search、MCP、较长上下文和云生态集成 | Google Cloud 体系、终端用户、开源扩展场景 |
| Devin | Cloud、Desktop、CLI、Review | 异步 Agent、Cascade IDE、可复用 Workflows、批量并行任务 | 长任务、重复迁移、Issue-to-PR 和团队级委托 |
| Spec Kit 等方法工具 | 跨 Agent | Constitution、Spec、Plan、Tasks、Implement | 中大型功能、需求复杂、需要留存决策的团队 |

### 3.1 三种最重要的运行形态

**本地同步 Agent**

直接操作当前工作区，反馈快，方便开发者实时纠偏。优点是上下文贴近本机环境；风险是 Agent 的命令可能立刻影响本地文件、进程和凭据。

**云端异步 Agent**

每个任务在隔离的远程环境或 VM 中运行，完成后提交分支、PR、日志、截图或视频。适合清晰、可测试、可并行的任务。环境还原、Secrets、网络白名单和 CI 可用性决定成功率。

**审查 Agent**

不负责主要实现，而是读取 Diff 和仓库上下文，找缺陷、安全问题、遗漏测试和规则偏差。它适合作为第二意见，不能替代责任人审批和确定性扫描。

### 3.2 国内工具与中文团队的选择

中文开发者可用的产品同样在向 Agent、规则、工具和云端任务收敛：

| 产品 | 官方能力定位 | 选型时重点验证 |
| --- | --- | --- |
| TRAE | AI 原生 IDE，并提供从需求到代码的 Builder 类工作方式 | 中文交互、前端预览、现有 IDE 迁移、团队版治理 |
| Qoder | Desktop、CLI、Cloud Agents、JetBrains、多 Agent、Memory / Rules / Skills | 大型仓库理解、长任务、Java/JetBrains、企业云环境 |
| 通义灵码 | 代码生成、智能问答、多文件修改、编程智能体和企业能力 | 阿里云体系、企业数据策略、IDE 与语言覆盖 |
| CodeBuddy | 腾讯的 AI 编程产品入口 | 腾讯云生态、IDE 形态、组织权限和审计能力 |

这里不做“国内版与海外版谁更强”的静态排名。中文团队应使用自己的仓库和任务集，对以下项目做同条件验证：

1. 网络和账号是否长期稳定；
2. 源码、Prompt、日志和遥测数据的存储与训练策略；
3. Java、Go、前端、移动端等主力技术栈的真实通过率；
4. 是否支持团队级 Rules、权限、审计、SSO 和成本控制；
5. Agent 能否运行现有构建、测试、浏览器和内部工具；
6. 从任务开始到 PR 合并的净时间与返工，而不是一次生成效果。

对教程选型而言，工具可访问性比模型跑分更重要。观众如果无法稳定登录、安装和复现，教程的实际价值会迅速下降。

## 四、推荐的生产级端到端流程

### 阶段 0：判断任务是否适合交给 AI

先看两个维度：**需求可描述性**和**结果可验证性**。

| 任务类型 | 适合度 | 原因 |
| --- | --- | --- |
| 补测试、文档、样板、Lint 修复 | 高 | 规则明确，机械验证强 |
| 已复现的局部缺陷 | 高 | 有失败证据和回归标准 |
| 边界清晰的小功能 | 中高 | 可通过验收测试闭环 |
| 有测试保护的局部重构 | 中高 | 行为不变可以验证 |
| 跨服务功能或数据迁移 | 中 | 需要先做规格、方案和回滚设计 |
| 模糊产品需求、核心架构决策 | 低 | 正确答案依赖业务判断和长期权衡 |
| 高权限生产操作、事故处置 | 低 | 破坏半径大，应严格限制工具和审批 |
| 无测试、隐性规则很多的遗留核心 | 低 | Agent 很难知道“什么算正确” |

### 阶段 1：建立干净、可回退的工作环境

1. 确认 Git 工作区状态，保留用户已有修改。
2. 为任务创建分支或 worktree，避免并发任务互相覆盖。
3. 安装锁定版本的依赖。
4. 在改动前运行一次基线构建和相关测试。
5. 明确哪些目录、Secrets、网络和命令允许访问。

如果人类开发者都无法稳定在本地复现和验证，云端 Agent 通常也无法做到。Cursor 的 Cloud Agent 最佳实践明确强调先准备可运行环境和本地可测试性。

### 阶段 2：写“任务契约”，不是许愿式 Prompt

推荐模板：

```text
目标：要改变的用户行为或系统行为。
背景：当前现象、错误日志、相关入口和业务原因。
范围：允许修改的模块、接口或数据结构。
非目标：明确这次不解决什么。
约束：兼容性、安全、性能、依赖、风格和禁止事项。
验收：可观察的 Given / When / Then，或输入输出示例。
验证：必须运行的测试、构建、Lint、截图或手工检查。
交付：需要的代码、测试、文档、迁移、PR 描述和风险说明。
```

一个好的任务应让其他工程师也能据此工作。只对 AI 有效、对人无效的“提示词技巧”通常不够稳健。

### 阶段 3：先探索，再决定是否需要计划

要求 Agent 在只读状态下回答：

- 当前行为从入口到存储的调用链是什么；
- 哪些文件和测试与任务直接相关；
- 仓库里是否已有相似实现；
- 哪些隐含约束可能被破坏；
- 最小改动面在哪里；
- 现有测试能否覆盖验收条件。

复杂任务再进入 Plan；小改动可直接实现。Anthropic 和 Cursor 的官方最佳实践都强调，计划适合多文件、多方案、需求不清和陌生代码，简单改动不应被流程拖慢。

计划至少应包含：

1. 方案和选择理由；
2. 文件级变更清单；
3. 数据和调用流程；
4. 测试策略；
5. 兼容、迁移、回滚和风险；
6. 明确不改动的范围。

### 阶段 4：小步实现，持续读取真实反馈

可靠循环是：

1. 只修改一个可解释的小目标；
2. 运行最窄相关测试；
3. 读取失败信息，修根因而不是屏蔽错误；
4. 再运行模块测试；
5. 最后运行仓库级检查。

不要让 Agent 一次修改几十个文件后才首次构建。Diff 越大，错误定位、人工审查和回滚成本越高。

### 阶段 5：建立“完成证据”

“我已经完成”不是证据。根据任务类型，应要求以下一种或多种输出：

- 测试命令、退出码和通过数量；
- 构建与静态检查结果；
- 缺陷修复前失败、修复后通过的回归测试；
- UI 在桌面和移动端的截图或录屏；
- 数据迁移的 dry-run、回滚和校验结果；
- 性能基准前后对比；
- 安全扫描和依赖审计；
- 未验证项和剩余限制。

验证标准最好在实现前给出，这样 Agent 可以自行形成“修改 → 检查 → 修正”的闭环。

### 阶段 6：独立审查 Diff

审查顺序建议为：

1. 先看需求和验收标准；
2. 再看 Diff 范围是否异常；
3. 检查业务正确性、失败路径和边界条件；
4. 检查测试是否验证行为，而不是迎合实现；
5. 检查安全、权限、并发、事务、兼容和性能；
6. 检查是否修改了不相关文件、生成文件或锁文件；
7. 最后看风格和可维护性。

可以使用第二个审查 Agent，但要避免让同一上下文中的实现者只做自我肯定。确定性测试、静态分析和人工责任人仍是最终门禁。

### 阶段 7：通过 PR 和 CI 交付

推荐 PR 至少包含：

- 问题与目标；
- 方案摘要和关键权衡；
- 变更范围；
- 验证证据；
- 风险、回滚和未覆盖项；
- AI 生成不是必要标签时，也应由提交者对结果负责。

云端 Agent 的价值不是“无人负责”，而是把任务执行变成可审计的分支、日志和 PR，再由团队工作流接管。

## 五、代码库落地配置

### 5.1 一个最小可用的仓库基线

```text
repo/
├── README.md                 # 项目是什么，如何启动
├── CONTRIBUTING.md           # 开发和提交约定
├── AGENTS.md                 # Agent 可复用的仓库说明
├── package.json / pom.xml    # 可重复执行的构建入口
├── tests/                    # 行为证据
├── .github/workflows/        # CI 强制门禁
└── docs/architecture/        # 稳定架构和关键决策
```

`AGENTS.md` 建议只保留高价值、稳定、可执行的信息：

```markdown
# Repository Guide

## Architecture
- 入口、核心模块、依赖方向和禁止跨越的边界。

## Commands
- 安装、启动、测试、Lint、构建命令及必要前置条件。

## Change Rules
- 必须遵循的实现模式、兼容要求和不可修改目录。

## Verification
- 不同模块的最小测试命令和完整检查命令。

## Known Traps
- 真实存在且容易重复踩到的环境或业务陷阱。
```

不要把整套风格指南复制进去。风格交给 Formatter 和 Linter，说明文件记录 Agent 无法从工具或代码直接推断的内容。

### 5.2 工具专用规则与可移植规则

- 优先把稳定知识放在 `AGENTS.md`、README、测试和脚本中，降低工具锁定。
- GitHub 可增加 `.github/copilot-instructions.md` 和路径级 Instructions。
- Cursor 可用 `.cursor/rules/*.mdc` 做按路径或按任务加载的规则。
- Claude Code 可用 `CLAUDE.md` 与 `.claude/rules/`。
- 工具专用规则应引用同一份权威文档，不要复制出互相冲突的版本。

### 5.3 权限和安全基线

建议默认策略：

- 代码读取可自动，敏感目录显式排除；
- 文件写入限定在任务工作区；
- Shell 默认审批，只对白名单命令自动放行；
- 网络默认关闭或域名白名单；
- 生产凭据不给本地通用 Agent；
- 云 Agent 使用短期、任务范围内的 Secrets；
- MCP 只启用当前任务需要的 Server 和 Tool；
- 分支保护、CI、Secret Scan 和依赖扫描不可被 Agent 绕过；
- 不可信仓库、网页、Issue 和日志都可能包含 Prompt Injection，不能因为它们是“文本”就自动信任。

## 六、典型场景的具体落地流程

### 6.1 陌生代码库理解

1. 先索引目录和构建文件，不急着生成总结。
2. 选一个真实用户请求，从入口追踪到数据层。
3. 要求输出关键文件、调用顺序、状态变化和异常路径。
4. 用代码位置或可运行 Trace 验证，而不是只听自然语言解释。
5. 把稳定结论回写到架构文档，临时发现不要全部塞进永久 Rules。

### 6.2 缺陷修复

1. 给出复现步骤、输入、实际结果、期望结果和日志。
2. 先补一个失败测试，确认它确实能复现。
3. 让 Agent 给出根因和最小修复面。
4. 实施修复，运行失败测试和相关回归。
5. 审查是否通过放宽断言、吞异常或删除逻辑制造“假通过”。

### 6.3 新功能开发

1. 先写用户行为和业务约束，再选技术方案。
2. 对多模块功能使用 Spec → Plan → Tasks。
3. 先定义接口和验收测试，再逐层实现。
4. 每个任务保持独立可审查，避免一轮提交整个系统。
5. 对 UI 使用真实浏览器和截图验收，不只检查编译通过。

### 6.4 重构

1. 明确必须保持不变的外部行为。
2. 补足 characterization tests。
3. 要求 Agent 把结构变化与行为变化分开。
4. 小批次执行，每批都跑测试。
5. 用性能、依赖方向或复杂度指标验证重构目标，而不只看代码“更整洁”。

### 6.5 后台 Agent / Issue-to-PR

1. 只挑范围清晰、环境可重建、测试稳定的 Issue。
2. 为云环境预装依赖并限制 Secrets、网络和仓库权限。
3. 一个 Agent 一个分支或 worktree。
4. 要求产生 PR、测试日志、截图和剩余风险。
5. 失败任务回到人工澄清，不用连续模糊追问修补错误方向。

## 七、团队引入方案

### 7.1 四阶段推进

**第一阶段：个人辅助**

从解释、补全、测试和文档开始。目标是训练任务描述、Diff 审查和安全意识，不追求高自治。

**第二阶段：本地 Agent**

选择 2 至 3 类可验证任务，例如局部 Bug、补测试、依赖升级。建立仓库 Instructions 和统一验证命令。

**第三阶段：PR 工作流**

接入自动 Review、Issue-to-PR 和 CI。用分支保护确保 AI 不能直接进入主干。

**第四阶段：异步与自动化**

只把成熟、重复、可审计的流程交给 Cloud Agent、Hooks 和定时任务。高风险变更始终保留人工审批。

### 7.2 应测量什么

不要用生成代码行数或补全接受率作为核心成效。建议按任务类型比较：

- 从开始到合并的 Lead Time；
- 开发者主动工作时间与等待时间；
- 首次 CI 通过率；
- PR 返工次数和返工时间；
- Review 发现的高严重度问题；
- 发布后缺陷和回滚率；
- 测试覆盖的关键行为数量；
- 单个合并任务的模型、云环境和人工审查成本；
- 开发者认知负荷与满意度。

关键指标是**净交付收益**：节省的实现时间，减去 Prompt、等待、审查、返工、环境和事故成本。

### 7.3 当前效能证据应该怎样解读

- Stack Overflow 2025 调查中，84% 的受访者正在使用或计划使用 AI 开发工具，51% 的职业开发者每天使用；但 46% 不信任其准确性，只有 33% 信任。这说明“广泛使用”和“可以放弃验证”是两回事。
- GitHub 的早期固定任务实验中，使用 Copilot 的 95 名职业开发者完成一个 JavaScript HTTP Server 的平均速度快 55%。该结果证明简单、边界固定任务可能明显受益，但不能直接外推到大型遗留系统。
- METR 2025 年对资深开源维护者和熟悉仓库的真实任务实验发现，早期 2025 工具让任务平均慢 19%。METR 后来明确标注这组结果已过时。
- METR 2026 年更新认为，晚 2025 工具很可能比早 2025 更能提速；但因开发者拒绝无 AI 条件、选择更适合 AI 的任务，以及多 Agent 并发难以计时，新的速度估计存在严重选择偏差，不能给出可靠统一数值。
- DORA 2025 的总体结论更适合团队决策：AI 是放大器，回报主要来自底层组织系统，而不仅是购买工具。

所以教程中应避免“AI 编程统一提效 X%”的标题。更准确的表达是：**任务越清晰、反馈越机械、环境越可复现、隐性知识越少，越容易获得净收益。**

## 八、常见失败模式与修正

| 失败模式 | 表面现象 | 根因 | 修正方式 |
| --- | --- | --- | --- |
| 一句话生成完整项目 | 演示惊艳，后续无法维护 | 没有规格、结构和质量门禁 | 先定义范围和验收，按可审查任务拆分 |
| 上下文越多越好 | Agent 忘记早期要求、选错文件 | 无关信息挤占上下文 | 分层规则、按需加载、引用权威文件 |
| 测试通过就等于正确 | 业务边界仍错误 | 测试本身不完整或被改弱 | 先评审验收，检查测试语义和失败路径 |
| 同一 Agent 自写自审 | Review 只复述实现 | 同一思路和上下文形成确认偏差 | 新上下文审查、确定性工具、人工责任人 |
| 无限追加 Prompt 救火 | Diff 越来越乱 | 初始方向或计划错误 | 回退到干净点，修订任务或计划后重做 |
| Rules 堆成百科全书 | 速度慢、规则冲突 | 把所有知识常驻上下文 | 只保留高频约束，细节做 Skills 或文档 |
| 自动批准所有命令 | 使用方便但暴露系统 | 把 Agent 当作可信确定性程序 | 沙箱、白名单、最小权限、敏感动作审批 |
| 把 MCP 当插件商店 | 工具多但更不稳定 | 权限、Prompt Injection、选错工具 | 可信 Server、最少 Tool、逐项审计 |
| 用 AI 绕过遗留债务 | 生成更多脆弱代码 | 测试、文档和模块边界本来就差 | 先提高可测试性和构建可靠性 |

## 九、这期教程的推荐内容方案

### 9.1 推荐主题

**《AI 编程不是一句话生成代码：从需求到 PR 的完整工作流》**

核心观点：

> 把 AI 当成一个能读代码、用工具、会犯错的工程协作者。任务契约决定方向，代码库上下文决定一致性，验证闭环决定能否交付。

### 9.2 推荐演示任务

不建议用空仓库生成 Todo List，因为它无法展示真实代码库中的约束、回归和审查成本。

建议使用一个已有测试的 Spring Boot 订单服务，完成：

> 新增“取消订单”能力：只有 `PENDING` 状态可以取消；重复取消保持幂等；已支付订单返回冲突；不修改数据库结构；补单元测试和接口测试；更新 API 文档。

这个任务同时包含：业务规则、代码库探索、方案选择、多文件编辑、异常路径、测试闭环和 Diff 审查，难度足以体现工程流程，又能在一期视频中讲清。

### 9.3 18 至 25 分钟内容结构

| 时间 | 内容 | 画面重点 |
| --- | --- | --- |
| 0:00-1:30 | 同一个 Prompt 为什么有时惊艳、有时翻车 | “生成代码”与“交付软件”对比 |
| 1:30-4:00 | 补全、Pair、Agent、Cloud Agent、Vibe、Spec 的区别 | 自治级别阶梯 |
| 4:00-6:30 | Agent 的真实构成 | Model + Instructions + Tools + Feedback |
| 6:30-9:00 | 准备仓库和 `AGENTS.md` | 架构、命令、验证、禁区 |
| 9:00-11:30 | 写任务契约 | 目标、范围、非目标、验收、验证 |
| 11:30-14:00 | 只读探索与 Plan | 调用链、最小改动、风险 |
| 14:00-19:00 | 实现与测试循环 | 失败测试 → 修改 → 回归 |
| 19:00-22:00 | Diff、独立 Review 和安全检查 | 业务边界、测试语义、权限 |
| 22:00-24:00 | PR 证据和后台 Agent | 分支、CI、日志、截图 |
| 24:00-25:00 | 适用边界与总结 | 清晰任务 × 可验证结果 |

### 9.4 教程表达策略

- 选择一个主工具完成演示，其他工具用能力映射表说明，不在一期里轮流操作五个产品。
- 屏幕上必须出现真实代码、真实失败、真实 Diff 和真实测试证据。
- 不把 Agent 的自然语言自述当成验证结果。
- 保留一次合理失败，让观众看到怎样从证据修正，而不是只剪成功镜头。
- 明确说明哪些步骤是工具通用方法，哪些按钮属于当前版本。
- 不做模型排行榜和价格比较，它们很快过时，也会稀释教程主线。

### 9.5 可继续拆分的后续选题

1. 怎样写 AI 能执行的任务契约；
2. `AGENTS.md`、Rules 和 Skills 到底怎么分；
3. MCP 如何连接 GitHub、数据库和浏览器；
4. AI 修 Bug：从失败测试到根因；
5. AI 做前端：怎样用截图和浏览器验收；
6. Cloud Agent 和 worktree 并行开发；
7. AI 代码审查为什么不能替代人工；
8. 团队怎样测量真实提效，而不是数代码行。

## 十、最终结论

AI 编程的主线已经从“AI 帮我写几行代码”转向“人定义问题和门禁，Agent 在工具环境中执行，证据决定是否交付”。真正可复制的能力不是背诵 Prompt，而是建设四样东西：

1. 可执行的任务契约；
2. 精炼、分层、可维护的代码库上下文；
3. 稳定可复现的开发环境和工具权限；
4. 能自动给出 Pass/Fail 的验证闭环。

教程只要围绕这四点，用一个真实 Brownfield 任务走完“需求 → 探索 → 计划 → 修改 → 验证 → Review → PR”，就能同时覆盖个人使用、团队落地和生产边界，并且不会随着某个模型或 IDE 的版本变化迅速失效。

## 参考资料

### 产品与方法官方资料

- [OpenAI Codex 官方开源仓库](https://github.com/openai/codex)
- [Anthropic：Claude Code Overview](https://code.claude.com/docs/en/overview)
- [Anthropic：Claude Code Best Practices](https://code.claude.com/docs/en/best-practices)
- [Anthropic：Claude Code Common Workflows](https://code.claude.com/docs/en/common-workflows)
- [Anthropic：Claude Code Security](https://code.claude.com/docs/en/security)
- [GitHub：About Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent)
- [GitHub：Repository custom instructions](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot)
- [GitHub：Model Context Protocol](https://docs.github.com/en/copilot/concepts/context/mcp)
- [GitHub：Copilot code review](https://docs.github.com/en/copilot/concepts/code-review/code-review)
- [Cursor：Agent Overview](https://cursor.com/docs/agent/overview)
- [Cursor：Plan Mode](https://cursor.com/docs/agent/plan-mode)
- [Cursor：Rules](https://cursor.com/docs/rules)
- [Cursor：Cloud Agent Best Practices](https://cursor.com/docs/cloud-agent/best-practices)
- [Cursor：Agent Security](https://cursor.com/docs/agent/security)
- [Cursor：What is vibe coding?](https://cursor.com/help/ai-features/vibe-coding)
- [Cursor：What are background agents?](https://cursor.com/help/ai-features/background-agents)
- [Google：Gemini CLI 官方开源仓库](https://github.com/google-gemini/gemini-cli)
- [Devin 官方产品入口](https://devin.ai/)
- [Devin Desktop：Cascade Workflows](https://docs.devin.ai/desktop/cascade/workflows)
- [TRAE 官方入口](https://www.trae.cn/)
- [Qoder 官方入口](https://qoder.com/)
- [通义灵码官方入口](https://lingma.aliyun.com/)
- [CodeBuddy 官方入口](https://www.codebuddy.cn/)
- [Model Context Protocol 官方介绍](https://modelcontextprotocol.io/docs/getting-started/intro)
- [GitHub Spec Kit](https://github.com/github/spec-kit)

### 调查与效能研究

- [DORA：State of AI-assisted Software Development 2025](https://dora.dev/research/2025/dora-report/)
- [Stack Overflow Developer Survey 2025：AI](https://survey.stackoverflow.co/2025/ai)
- [GitHub：早期 Copilot 生产力实验](https://github.blog/news-insights/research/research-quantifying-github-copilots-impact-on-developer-productivity-and-happiness/)
- [METR：Early-2025 AI 对资深开源开发者效率的实验](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- [METR：2026 年实验设计与后续数据更新](https://metr.org/blog/2026-02-24-uplift-update/)
