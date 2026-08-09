export default {
  ep: "ep19",
  title: "Node.js 与包管理：npm、pnpm、依赖树和 Lockfile",
  shortTitle: "Node.js 与包管理",
  subtitle: "Node.js、npm、pnpm、dependency tree、lockfile",
  stageLabel: "工程化地基 / 依赖",
  articleFile: "19-node-package-management.md",
  pronunciation: "保留 Node.js、npm、pnpm、package.json、node_modules、lockfile、dependency tree、registry 等术语原始拼写。",
  articleIntro: "这期解释前端项目为什么离不开 Node.js 和包管理，以及 lockfile 怎样保证依赖可复现。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "Node.js 让前端工具跑在浏览器之外", kicker: "Node.js", lead: "现代前端项目的很多工作发生在开发机和 CI 里。", text: `这一期看 Node.js 与包管理。我们会讲 Node.js 在前端工程里的位置，package.json 记录什么，npm 和 pnpm 怎样从 registry 安装依赖，依赖树和 node_modules 为什么会复杂，lockfile 如何锁住版本，以及脚本命令怎样把开发、构建、检查和测试串起来。`, keywords: ["Node.js", "package.json", "lockfile", "pnpm"], visual: { type: "flow", steps: [{ title: "package.json", text: "声明项目和依赖" }, { title: "registry", text: "下载包" }, { title: "lockfile", text: "锁定解析结果" }, { title: "scripts", text: "执行工程任务" }] } },
    { id: "runtime", nav: "运行时", title: "Node.js 是浏览器外的 JavaScript 运行时", kicker: "runtime", lead: "构建工具、脚本和服务端能力通常跑在 Node.js 上。", text: `浏览器负责运行页面里的 JavaScript，Node.js 则让 JavaScript 可以在本地终端、构建服务器和后端环境里运行。前端工程里的 Vite、ESLint、测试工具、脚本生成器，大多依赖 Node.js。它不等于浏览器：没有 DOM，但有文件系统、进程和网络等能力。`, keywords: ["runtime", "DOM", "filesystem"], visual: { type: "cards", cards: [{ title: "Browser", text: "DOM、渲染、用户交互。", tag: "page" }, { title: "Node.js", text: "文件、进程、工具脚本。", tag: "tool" }, { title: "CI", text: "自动安装、检查和构建。", tag: "pipeline" }] } },
    { id: "package", nav: "package.json", title: "package.json 是项目的依赖和脚本说明书", kicker: "package.json", lead: "它告诉工具这个项目叫什么、依赖什么、能执行哪些命令。", text: `package.json 里常见的 dependencies 是运行需要的依赖，devDependencies 是开发和构建需要的依赖。scripts 则把命令变成统一入口，比如 dev、build、lint、test。团队协作时，大家不是靠口头记命令，而是通过 package.json 共享项目约定。`, keywords: ["dependencies", "devDependencies", "scripts"], visual: { type: "code", code: `"scripts": {
  "dev": "vite",
  "build": "vite build",
  "test": "vitest"
}`, title: "脚本入口", points: ["命令被固定在项目里。", "CI 和本地使用同一入口。"] } },
    { id: "install", nav: "安装依赖", title: "包管理器从 registry 解析并安装依赖", kicker: "npm / pnpm", lead: "安装不是简单下载一个文件，而是解析一整棵依赖树。", text: `当执行 npm install 或 pnpm install，包管理器会根据版本范围到 registry 查找包，再递归解析每个包自己的依赖。一个小工具可能间接带来很多子依赖。pnpm 的存储和链接策略与 npm 不同，但核心问题一样：让项目拿到正确版本的依赖，并能在多人和 CI 环境里复现。`, keywords: ["registry", "dependency tree", "install"], visual: { type: "flow", steps: [{ title: "声明", text: "依赖版本范围" }, { title: "解析", text: "计算依赖树" }, { title: "下载", text: "从 registry 获取" }, { title: "链接", text: "写入 node_modules" }] } },
    { id: "lockfile", nav: "Lockfile", title: "lockfile 锁住依赖树的具体版本", kicker: "lockfile", lead: "没有锁文件，同一个项目下次安装可能得到不同结果。", text: `版本范围像 ^1.2.0 允许安装兼容的新版本。lockfile 会记录这次解析出来的具体版本、下载地址和完整依赖关系。团队提交 lockfile，CI 再按锁文件安装，就能降低“我这里能跑，你那里不能跑”的概率。更新依赖时，也应该审查 lockfile 变化。`, keywords: ["lockfile", "version range", "CI"], visual: { type: "cards", cards: [{ title: "版本范围", text: "^1.2.0 表示允许兼容更新。", tag: "range" }, { title: "锁定结果", text: "lockfile 记录具体版本。", tag: "lock" }, { title: "可复现", text: "CI 按锁文件安装。", tag: "repeat" }] } },
    { id: "scripts", nav: "脚本流水线", title: "scripts 把开发、构建和检查串成统一入口", kicker: "npm scripts", lead: "工程化不是工具越多越好，而是反馈路径清楚。", text: `一个前端项目通常会有 dev 启动开发服务器，build 生成生产产物，lint 检查代码风格和问题，test 跑自动化测试。脚本把这些工具藏在统一命令后面，降低团队使用成本。后面讲 Vite 和代码质量工具链时，我们会继续沿着这些入口往下看。`, keywords: ["dev", "build", "lint", "test"], visual: { type: "flow", steps: [{ title: "dev", text: "本地开发" }, { title: "lint", text: "代码检查" }, { title: "test", text: "自动验证" }, { title: "build", text: "生产产物" }] } },
    { id: "summary", nav: "整体总结", title: "包管理把前端项目变成可复现的工程", kicker: "下一期：Vite 构建流水线", lead: "依赖、脚本和锁文件共同决定项目能否稳定安装和构建。", text: `这一期收一下：Node.js 承载浏览器外的前端工具；package.json 记录依赖和脚本；npm、pnpm 会解析依赖树并安装包；lockfile 锁住具体版本，支撑团队和 CI 复现；scripts 则把开发、构建、检查和测试统一起来。下一期看 Vite，拆开开发服务器、HMR 和生产打包。`, keywords: ["Node.js", "lockfile", "Vite"], visual: { type: "cards", cards: [{ title: "运行工具", text: "Node.js。", tag: "runtime" }, { title: "管理依赖", text: "npm / pnpm。", tag: "package" }, { title: "保证复现", text: "lockfile。", tag: "CI" }] } }
  ],
  research: { center: "前端项目为什么需要 Node.js、包管理器和 lockfile？", answers: ["Node.js 承载浏览器外工具链。", "package.json 声明依赖和脚本。", "包管理器解析依赖树并安装依赖。", "lockfile 保证依赖解析可复现。"], outOfScope: ["Node.js 后端开发。", "包管理器源码实现。", "私有 registry 运维。"], sources: [["官方文档", "Node.js Docs", "运行时定位"], ["工具文档", "npm / pnpm Docs", "包管理行为"], ["工程实践", "lockfile / CI", "可复现安装"]], risks: ["不要把 Node.js 与浏览器 API 混为一谈。", "不要忽略 lockfile 的协作价值。"] },
  articleSections: [{ title: "Node.js 的角色", body: "Node.js 让前端工具可以在本地和 CI 中运行。" }, { title: "package.json", body: "它记录依赖、脚本和项目约定。" }, { title: "依赖树与安装", body: "包管理器从 registry 解析并安装一整棵依赖树。" }, { title: "lockfile", body: "锁文件让安装结果更可复现。" }],
  articleSummary: "Node.js 和包管理器是前端工程的依赖入口。理解 package.json、依赖树和 lockfile，才能稳定协作和构建。"
};
