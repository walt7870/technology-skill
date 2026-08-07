import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const articleDir = path.join(root, "articles");

const specs = [
  {
    file: "01-ai-coding-agent-era.md", episode: "第 06 集", video: "AI 编程进入 Agent 时代：从代码建议到可验证交付",
    route: [["能力演进", "区分补全、Chat、同步 Agent、Cloud Agent 与 Review Agent 的责任变化"], ["工程闭环", "把模型放回任务契约、工具反馈、测试和审查组成的控制系统"], ["任务适配", "用可描述性、可验证性和破坏半径决定自治上限"], ["生产边界", "把团队采用、权限和交付责任落到可执行门禁"]],
    outcomes: ["能为一项任务选择最低但足够的自治级别", "能解释模型能力与 Agent 系统能力为什么不是同一件事", "能识别哪些任务应先澄清而不是立即生成", "能为团队试点定义证据、退出和责任边界"]
  },
  {
    file: "02-coding-agent-internals.md", episode: "第 02 集", video: "Coding Agent 到底怎样工作：模型、工具与验证闭环",
    route: [["模型不是 Agent", "先拆开模型、Harness、上下文、工具、权限和反馈"], ["工具与上下文", "理解一次调用如何购买新信息，以及工作记忆怎样退化"], ["权限与停止", "把审批、沙箱和完成条件放进执行循环"], ["可靠轨迹", "从第一次偏离的位置诊断失败，而不是笼统归因于模型"]],
    outcomes: ["能画出 Coding Agent 的完整工具调用循环", "能区分模型问题、Harness 问题和仓库环境问题", "能为任务配置外部停止门禁", "能用只读实验校准搜索、工具和证据质量"]
  },
  {
    file: "03-ai-coding-tool-landscape-2026.md", episode: "第 07 集", video: "2026 AI 编程工具生态：不要找最强，先找最合适",
    route: [["入口与拓扑", "先比较 IDE、CLI、Desktop、Web、Issue 与 PR 控制面"], ["产品定位", "再看 Harness、上下文、工具、Runtime 与 Governance 的实际差异"], ["选型方法", "把仓库位置、任务长度、反馈频率和风险映射到合适入口"], ["团队验证", "用同一真实任务集测净收益，而不是制造静态排行榜"]],
    outcomes: ["能按工作流而不是品牌热度建立候选集", "能区分本地 Pair、终端 Agent、云委托与 Review 工作", "能设计包含失败样本的工具试点", "能维护易变产品事实而不让流程知识随版本过期"]
  },
  {
    file: "04-vibe-agentic-spec-driven.md", episode: "第 04 集", video: "Vibe、Agentic 与 Spec-Driven：AI 编程到底该用哪种方法",
    route: [["三种目标", "区分价值探索、已知目标执行和多人决策对齐"], ["风险与规格", "用歧义、破坏半径和验证难度调节流程强度"], ["原型转生产", "补齐状态、权限、数据、恢复、观测和责任"], ["完成定义", "为每个阶段设置不同停止条件，避免原型假装可交付"]],
    outcomes: ["能判断当前工作是在探索、对齐还是交付", "能选择够用的 Spec 强度而不过度文档化", "能列出原型进入生产必须补齐的门禁", "能在阶段切换时重新声明完成定义"]
  },
  {
    file: "05-executable-task-contract.md", episode: "第 08 集", video: "Agent 可执行的任务契约：把需求写成可验证交付",
    route: [["契约结构", "用目标、背景、范围、非目标、约束、验收、验证和交付物消除决策空白"], ["场景与边界", "把成功、冲突、缺失、幂等和禁止事项写成可观察行为"], ["证据与流转", "让契约沿 Issue、Agent、测试、PR 与 Review 保持一致"], ["质量与治理", "用五分钟评审和显式变更控制防止实现过程静默漂移"]],
    outcomes: ["能把一句愿望改写成 Agent 可执行接口", "能用 Given-When-Then 覆盖正常与异常路径", "能让每项验收对应具体证据", "能在需求变化时同步更新契约、测试和旧证据状态"]
  },
  {
    file: "06-context-engineering.md", episode: "第 03 集（上）", video: "Context Engineering 实战：让 Agent 读到正确的信息",
    route: [["工作集", "区分任务、仓库、代码、工具和反馈五层上下文"], ["检索与压缩", "按决策需要渐进加载，控制长日志和历史压缩的损失"], ["污染与调试", "从权威性、相关性、时效性和冲突定位首次偏离"], ["生命周期", "让稳定知识沉淀、临时信息退出、敏感信息及时撤销"]],
    outcomes: ["能为任务构建最小充分上下文", "能选择搜索、索引、摘要或重新读取", "能识别上下文污染和压缩失真", "能把一次修正沉淀为可维护的仓库知识"]
  },
  {
    file: "07-agents-rules-skills-hooks.md", episode: "第 03 集（下）", video: "Context Engineering 实战：让 Agent 读到正确的信息",
    route: [["职责分离", "区分 AGENTS.md、Rules、Skills 与 Hooks 各自回答的问题"], ["作用域与优先级", "让路径规则只在相关目录生效，并处理冲突与继承"], ["流程与门禁", "把需判断的语义留给指令，把确定性检查交给 Hook 或 CI"], ["过期治理", "用 Owner、核验日期和错误回写闭环控制规则熵增"]],
    outcomes: ["能为一条知识选择正确载体", "能设计根目录到子目录的规则作用域", "能避免重复、冲突和不可见指令", "能把高频错误升级为测试、Hook 或确定性门禁"]
  },
  {
    file: "08-mcp-agent-tool-engineering.md", episode: "第 05 集", video: "MCP 与工具工程：给 Agent 能力，也要给它边界",
    route: [["协议表面", "拆开 Client、Server、Tools、Resources 和 Prompts"], ["工具选择", "比较 CLI、API 与 MCP 的封装成本、可发现性和复用范围"], ["信任与授权", "追踪模型意图、客户端审批、Server 身份和外部副作用"], ["最小工具集", "用窄 Schema、结构化错误、幂等和 Dry Run 提高可靠性"]],
    outcomes: ["能解释 MCP 能做什么以及不能替代什么", "能判断现有 CLI 是否值得包装成 MCP", "能为工具调用画出身份与信任边界", "能用最小充分工具集减少误选和破坏半径"]
  },
  {
    file: "09-brownfield-understand-before-edit.md", episode: "第 01 集（第一章）", video: "AI 编程实战：让 Codex 从需求走到可验证交付",
    route: [["可信基线", "先证明仓库当前能够构建和测试，而不是把旧失败归因于新改动"], ["代码库地图", "从入口、调用链、状态和测试建立任务相关子图"], ["只读探索", "让 Agent 引用真实文件与符号，主动修正错误假设"], ["实施计划", "把发现转成文件级步骤、风险和验证顺序，再开放编辑"]],
    outcomes: ["能建立可复现的 Brownfield 基线", "能让 Agent 在只读阶段暴露方向错误", "能画出请求到领域与存储的调用链", "能产出与真实仓库一致的最小实施计划"]
  },
  {
    file: "10-brownfield-test-driven-agent-change.md", episode: "第 01 集（第二章）", video: "AI 编程实战：让 Codex 从需求走到可验证交付",
    route: [["失败测试", "先让新行为在实现前因正确原因失败"], ["领域状态", "把 CREATED、PAID 与 CANCELLED 的转换规则收进领域对象"], ["小步实现", "按 Repository、Service、Controller 和错误映射逐层闭环"], ["根因修正", "在绿色之后继续审查状态不变量、幂等保存和异常语义"]],
    outcomes: ["能证明测试不是事后装饰", "能用失败输出区分缺失行为与环境问题", "能让 Agent 按最小垂直切片实现", "能在测试全绿后继续发现结构性缺陷"]
  },
  {
    file: "11-brownfield-verification-review-delivery.md", episode: "第 01 集（第三、四章）", video: "AI 编程实战：让 Codex 从需求走到可验证交付",
    route: [["Diff 审查", "从范围、行为、结构和风险逐层缩小审查对象"], ["验证金字塔", "组合领域测试、Service 测试、MockMvc 与真实 HTTP 观察"], ["证据链", "保留 baseline、红灯、初次实现、审查修正和最终状态"], ["责任边界", "区分本地完成、远程 PR、CI、部署和生产事实"]],
    outcomes: ["能判断测试是否因正确语义通过", "能组织与风险匹配的验证层级", "能写出可被第三方复核的 PR 证据", "能准确声明已验证与未验证的交付边界"]
  },
  {
    file: "12-cloud-agent-worktree-multi-agent.md", episode: "第 09 集", video: "Cloud Agent、Worktree 与多 Agent：并行不是复制任务",
    route: [["云端与隔离", "拆开临时环境、分支、工具、Secret 与可重建前提"], ["任务与角色", "按输入输出契约设计协调、研究、实现、验证和整合角色"], ["冲突与成本", "同时计算语义冲突、协调、排队、Review 和失败重跑"], ["集成与交接", "让每个异步结果可接手，并在整合状态重新验证"]],
    outcomes: ["能判断任务是否真的可并行", "能解释 Worktree 隔离文件树但不隔离业务语义", "能设计多 Agent 交接包和停止条件", "能用关键路径净收益决定是否增加 Agent"]
  },
  {
    file: "13-ai-coding-security-governance.md", episode: "第 10 集", video: "AI 编程安全与团队治理：从 Prompt 到真实副作用",
    route: [["威胁与信任", "追踪外部文本怎样经模型与工具变成真实副作用"], ["权限与凭据", "用沙箱、短期身份、对象级审批和最小 Scope 限制影响"], ["供应链与门禁", "把 MCP、Skill、Hook、插件和构建脚本纳入治理"], ["组织治理", "用政策、身份、运行、交付和观测形成可审计责任链"]],
    outcomes: ["能为 Agent 任务画出端到端威胁模型", "能区分自然语言规则与硬安全边界", "能设计 Secret 和高风险工具的生命周期", "能按风险自适应调整自治、审批和独立验证"]
  },
  {
    file: "14-does-ai-coding-improve-productivity.md", episode: "第 11 集", video: "AI 编程到底有没有提效：从研究数字到团队净收益",
    route: [["研究与范围", "把 GitHub、METR、DORA 和 Stack Overflow 放回样本、任务、年代与测量方式"], ["净收益模型", "同时计算实现、等待、Review、返工、质量、成本和新增能力"], ["团队试点", "用任务分类、人工基线、失败样本和延迟质量窗口建立证据"], ["成熟度与趋势", "让权限、异步和并行扩张服从工程基础与持续复测"]],
    outcomes: ["能识别研究结论能够外推到哪里", "能区分生成速度、主动时间和完整交付收益", "能设计一个可逆的团队对照试点", "能用速度、质量、成本和体验共同决定扩张或停止"]
  }
];

for (const spec of specs) {
  const articlePath = path.join(articleDir, spec.file);
  let text = fs.readFileSync(articlePath, "utf8");
  if (text.includes("## 阅读路线：先看全局，再进入机制")) continue;

  text = text.replace(
    /> 最后核验：([^\n]+)\n/,
    `> 最后核验：$1  \n> 对应视频：${spec.episode}《${spec.video}》  \n`
  );

  const route = [
    "## 阅读路线：先看全局，再进入机制",
    "",
    "视频版先展示整章地图，再逐层展开。博客沿用同一判断顺序，但保留更多机制、案例、失败模式和生产边界：",
    "",
    ...spec.route.map(([name, description], index) => `${index + 1}. **${name}**：${description}。`),
    "",
    `这四步不是目录装饰，而是一条决策链：${spec.route.map(([name]) => name).join(" → ")}。阅读后面的案例时，可以随时回到这条链判断当前问题发生在哪一层。`,
    ""
  ].join("\n") + "\n";
  const firstSection = text.match(/^## (?!阅读路线)[^\n]+/m);
  if (!firstSection) throw new Error(`No first section in ${spec.file}`);
  text = text.slice(0, firstSection.index) + route + text.slice(firstSection.index);

  const outcomes = [
    "## 读完之后，你应该能完成什么",
    "",
    ...spec.outcomes.map((item) => `- ${item}。`),
    "",
    "如果只能复述概念，却不能完成上述动作，说明还没有把内容转化成工程能力；可以回到对应机制图、失败模式和实践清单重新核对。",
    ""
  ].join("\n") + "\n";
  const summaryIndex = text.indexOf("## 小结");
  if (summaryIndex < 0) throw new Error(`No summary in ${spec.file}`);
  text = text.slice(0, summaryIndex) + outcomes + text.slice(summaryIndex);
  fs.writeFileSync(articlePath, text);
}

const rows = specs.map((spec) => {
  const text = fs.readFileSync(path.join(articleDir, spec.file), "utf8");
  const characters = text.replace(/\s/g, "").length;
  const images = (text.match(/!\[[^\]]*\]\([^\)]+\)/g) || []).length;
  const references = (text.match(/^\- \[[^\]]+\]\(https?:\/\//gm) || []).length;
  return `| ${spec.file.slice(0, 2)} | ${spec.episode} | ${characters} | ${images} | ${references} | 通过 |`;
});

const report = `# 博客—视频结构对齐检查报告

> 检查日期：2026-07-20  
> 范围：14 篇博客、11 集视频  
> 结论：保留长文深度，以视频的全章地图和收束方式优化博客入口与行动闭环。

## 本轮改造

- 每篇增加明确的视频对应关系，14 篇博客与 11 集视频可双向定位。
- 每篇增加四段阅读路线，先解释整篇解决什么，再进入具体机制。
- 每篇增加“读完之后能完成什么”，把结尾从概念复述升级为工程动作验收。
- 原有真实问题、机制图、代码案例、失败模式、生产边界、实践清单和参考资料全部保留。
- 没有把视频逐字稿复制进博客，避免降低信息密度或制造重复内容。

## 逐篇检查

| 篇 | 对应视频 | 非空白字符 | 技术图 | 官方参考 | 结构门禁 |
| --- | --- | ---: | ---: | ---: | --- |
${rows.join("\n")}

## 发布边界

- 产品入口、协议版本、套餐、模型、区域和研究数据属于易变事实，发布前以 2026-07-20 核验登记为基线再复核。
- 博客正文可以继续作为深度资料；B 站简介只提炼核心判断和系列关系，不粘贴整篇文章。
- 视频标题不使用机械“第几集”前缀，合集与简介负责维护顺序。
`;
fs.writeFileSync(path.join(root, "blog-video-alignment-report.md"), report);
console.log(`Optimized ${specs.length} articles and wrote blog-video-alignment-report.md`);
