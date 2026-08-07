import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const publishDir = path.join(root, "publish", "bilibili");
const postsDir = path.join(publishDir, "posts");
fs.mkdirSync(postsDir, { recursive: true });

const commonTags = ["AI编程", "人工智能", "软件工程", "程序员"];
const episodes = [
  {
    id: "ep01", date: "2026-07-21 14:17:00",
    title: "AI 编程实战：让 Codex 从需求走到可验证交付",
    video: "video/ep01/output/ai-coding-codex-verifiable-delivery.mp4",
    cover: "video/ep01/output/covers/cover-01.png",
    tags: ["Codex", "SpringBoot", "测试驱动", "Git", "CodingAgent"],
    summary: "用一个真实 Spring Boot 订单服务，完整保留基线、失败测试、初次实现、Review 修正和最终交付五个 Git 节点。",
    points: ["怎样把模糊需求写成任务契约", "为什么要先红再绿", "如何审查 Diff、测试语义与风险", "怎样区分本地完成、PR、CI 与生产事实"]
  },
  {
    id: "ep02", date: "2026-07-22 13:42:00",
    title: "Coding Agent 到底怎样工作：模型、工具与验证闭环",
    video: "video/ep02/output/coding-agent-internals.mp4",
    cover: "video/ep02/output/covers/cover-01.png",
    tags: ["CodingAgent", "大语言模型", "开发工具", "自动化", "代码生成"],
    summary: "把 Coding Agent 拆成模型、Harness、上下文、工具、权限、反馈和停止门禁，解释一次自动编程内部到底发生了什么。",
    points: ["模型为什么不等于 Agent", "工具调用循环怎样工作", "上下文为什么会退化", "如何从第一次偏离的位置诊断失败"]
  },
  {
    id: "ep03", date: "2026-07-23 14:53:00",
    title: "Context Engineering 实战：让 Agent 读到正确的信息",
    video: "video/ep03/output/context-engineering-for-agents.mp4",
    cover: "video/ep03/output/covers/cover-01.png",
    tags: ["ContextEngineering", "AGENTSmd", "CodingAgent", "开发效率", "提示词"],
    summary: "上下文工程不是塞入更多材料，而是让正确证据在正确时机进入，并让过期、冲突和敏感信息及时退出。",
    points: ["五层上下文如何分工", "检索、压缩和污染怎样影响决策", "AGENTS.md、Rules、Skills、Hooks 的边界", "如何调试并治理上下文生命周期"]
  },
  {
    id: "ep04", date: "2026-07-24 13:18:00",
    title: "Vibe、Agentic 与 Spec-Driven：AI 编程到底该用哪种方法",
    video: "video/ep04/output/vibe-agentic-spec-driven.mp4",
    cover: "video/ep04/output/covers/cover-01.png",
    tags: ["VibeCoding", "SpecDriven", "CodingAgent", "产品开发", "软件架构"],
    summary: "三种方法不是互相淘汰，而是分别处理价值探索、已知目标执行和多人决策对齐。",
    points: ["Vibe、Agentic、Spec-Driven 各自解决什么", "风险与歧义怎样决定流程强度", "原型进入生产必须补什么", "怎样为不同阶段重新定义完成"]
  },
  {
    id: "ep05", date: "2026-07-25 14:36:00",
    title: "MCP 与工具工程：给 Agent 能力，也要给它边界",
    video: "video/ep05/output/mcp-agent-tool-engineering.mp4",
    cover: "video/ep05/output/covers/cover-01.png",
    tags: ["MCP", "CodingAgent", "工具调用", "自动化", "信息安全"],
    summary: "从 MCP 的 Client、Server、Tools、Resources 和 Prompts 出发，讨论工具能力、授权、身份与最小工具集。",
    points: ["MCP 是什么、又不是什么", "CLI、API 和 MCP 怎样选择", "工具调用中的信任边界", "如何设计窄 Schema、Dry Run 和结构化错误"]
  },
  {
    id: "ep06", date: "2026-07-26 13:57:00",
    title: "AI 编程进入 Agent 时代：从代码建议到可验证交付",
    video: "video/ep06/output/ai-coding-agent-era.mp4",
    cover: "video/ep06/output/covers/cover-01.png",
    tags: ["CodingAgent", "AI编程工具", "开发效率", "代码生成", "工程实践"],
    summary: "AI 编程的基本单位正在从一段代码变成一项任务，能力扩大也意味着权限、验证和责任必须同步升级。",
    points: ["补全、Chat、Agent 与 Cloud Agent 的演进", "人、Agent 和确定性工具如何分工", "哪些任务适合提高自治", "团队怎样建立生产边界"]
  },
  {
    id: "ep07", date: "2026-07-27 14:09:00",
    title: "2026 AI 编程工具生态：不要找最强，先找最合适",
    video: "video/ep07/output/ai-coding-tool-landscape-2026.mp4",
    cover: "video/ep07/output/covers/cover-01.png",
    tags: ["Codex", "ClaudeCode", "Cursor", "GitHubCopilot", "GeminiCLI"],
    summary: "不做永久排行榜，而是按入口、运行拓扑、上下文、工具、治理和真实任务净收益建立选型方法。",
    points: ["IDE、CLI、Desktop、Web 与 Issue 的差异", "主流工具各自围绕什么工作流", "怎样从任务反推工具", "如何用真实任务集持续验证选型"]
  },
  {
    id: "ep08", date: "2026-07-28 13:31:00",
    title: "Agent 可执行的任务契约：把需求写成可验证交付",
    video: "video/ep08/output/executable-task-contract.mp4",
    cover: "video/ep08/output/covers/cover-01.png",
    tags: ["CodingAgent", "需求分析", "测试驱动", "提示词", "项目管理"],
    summary: "把 Goal、Background、Scope、Non-goals、Constraints、Acceptance、Verification 和 Deliverables 组合成真正可执行的工程接口。",
    points: ["八个字段为什么缺一不可", "怎样表达成功、冲突、缺失和幂等", "验收标准怎样绑定证据", "任务变化怎样避免静默漂移"]
  },
  {
    id: "ep09", date: "2026-07-29 14:48:00",
    title: "Cloud Agent、Worktree 与多 Agent：并行不是复制任务",
    video: "video/ep09/output/cloud-agent-worktree-multi-agent.mp4",
    cover: "video/ep09/output/covers/cover-01.png",
    tags: ["CloudAgent", "MultiAgent", "GitWorktree", "并行开发", "CodingAgent"],
    summary: "更多 Agent 只会增加执行容量，不会自动创造任务独立性；并行收益必须超过协调、集成和 Review 成本。",
    points: ["Cloud Agent 的远程执行拓扑", "Worktree 隔离什么、不隔离什么", "多 Agent 角色与任务契约", "如何处理语义冲突、交接和集成验证"]
  },
  {
    id: "ep10", date: "2026-07-30 13:12:00",
    title: "AI 编程安全与团队治理：从 Prompt 到真实副作用",
    video: "video/ep10/output/ai-coding-security-governance.mp4",
    cover: "video/ep10/output/covers/cover-01.png",
    tags: ["AI安全", "PromptInjection", "CodingAgent", "MCP", "网络安全"],
    summary: "当模型能调用文件、Shell、网络和业务工具，普通文本可能沿权限链变成真实副作用，安全必须建立纵深控制。",
    points: ["Prompt Injection 怎样跨越信任域", "沙箱、Secret 与审批如何分工", "MCP 和插件为什么是供应链", "怎样建立五层组织治理与责任链"]
  },
  {
    id: "ep11", date: "2026-07-31 14:24:00",
    title: "AI 编程到底有没有提效：从研究数字到团队净收益",
    video: "video/ep11/output/ai-coding-productivity-evidence.mp4",
    cover: "video/ep11/output/covers/cover-01.png",
    tags: ["开发效率", "DORA", "METR", "CodingAgent", "工程管理"],
    summary: "把 GitHub、METR、DORA 与 Stack Overflow 的结论放回样本和任务，再建立团队自己的净交付证据系统。",
    points: ["为什么研究数字看似矛盾", "怎样计算速度、质量、成本和体验", "如何设计可逆团队试点", "什么时候应该扩张、收缩或停止"]
  }
];

const common = "本视频含 AI 辅助生成内容，旁白为合成语音。\n\n";
for (const episode of episodes) {
  const post = {
    video: path.join(root, episode.video),
    cover: path.join(root, episode.cover),
    title: episode.title,
    description: common + episode.summary + "\n\n你会看到：\n" + episode.points.map((point) => `• ${point}`).join("\n") + "\n\nAI 编程深度系列持续更新：不追逐神奇 Prompt，重点讨论任务契约、上下文、工具、权限、验证和工程责任。",
    dynamic: `${episode.title}\n用工程证据讨论 AI 编程，不把生成代码等同于完成。`,
    tags: [...new Set([...commonTags, ...episode.tags])].slice(0, 10),
    tid: 231,
    copyright: "original",
    source: "",
    no_reprint: 1,
    scheduled_at: episode.date,
    dtime: Math.floor(new Date(episode.date.replace(" ", "T") + "+08:00").getTime() / 1000)
  };
  fs.writeFileSync(path.join(postsDir, `${episode.id}.json`), `${JSON.stringify(post, null, 2)}\n`);
}

const schedule = {
  name: "AI 编程深度系列",
  timezone: "Asia/Shanghai",
  generated_at: "2026-07-20",
  local_only: true,
  scheduling_policy: "每天 1 集；在 08:00–23:00 内随机选时，并避开账号已有 09:00、19:00 档至少 4 小时",
  upload_policy: "本地串行上传；每次提交成功后暂停 120000 ms；失败即停止，不自动重试",
  partition: { tid: 231, intended_name: "计算机技术", verify_before_submit: true },
  slots: episodes.map((episode) => ({
    episode: episode.id,
    planned_at: episode.date,
    title: episode.title,
    config: `publish/bilibili/posts/${episode.id}.json`
  }))
};
fs.writeFileSync(path.join(publishDir, "ai-coding-series-schedule-2026-07-21_2026-07-31.json"), `${JSON.stringify(schedule, null, 2)}\n`);

const preview = `# B 站发布前精确预览

> 系列：AI 编程深度系列  
> 分区：计算机技术（TID 231）  
> 定时范围：2026-07-21 至 2026-07-31，每天 1 集  
> 账号避让：已有 09:00 与 19:00 档；本系列均安排在中间安全区，前后至少间隔 4 小时  
> 本地上传：严格串行，每次成功后暂停 2 分钟，失败立即停止且不自动重试

${episodes.map((episode, index) => {
  const post = JSON.parse(fs.readFileSync(path.join(postsDir, `${episode.id}.json`), "utf8"));
  return `## ${String(index + 1).padStart(2, "0")}｜${post.title}

- 定时：${post.scheduled_at}（Asia/Shanghai）
- 视频：\`${post.video}\`
- 封面：\`${post.cover}\`
- 标签：${post.tags.join("、")}
- 分区：${post.tid}

简介：

${post.description}
`;
}).join("\n")}
`;
fs.writeFileSync(path.join(publishDir, "publish-preview.md"), preview);

console.log(`Prepared ${episodes.length} Bilibili posts in ${postsDir}`);
