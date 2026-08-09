export default {
  ep: "ep17",
  title: "JavaScript 模块系统：import、export、依赖图与加载策略",
  shortTitle: "JavaScript 模块系统",
  subtitle: "ESM、import/export、dependency graph、dynamic import",
  stageLabel: "JavaScript 地基 / 模块",
  articleFile: "17-javascript-modules.md",
  pronunciation: "保留 ESM、import、export、dependency graph、dynamic import、bundle、tree shaking、CommonJS 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期解释 JavaScript 模块怎样拆分代码、建立依赖图，并影响浏览器加载和工程化打包。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "模块系统让前端代码从脚本变成依赖图", kicker: "ESM / import", lead: "现代前端项目不是一个巨大文件，而是一组互相依赖的模块。", text: `这一期看 JavaScript 模块系统。我们会讲 ESM 的 import 和 export，模块作用域和只执行一次，浏览器怎样按依赖图加载模块，dynamic import 怎样做按需加载，打包工具为什么要分析依赖图，以及 tree shaking 为什么依赖静态结构。理解模块，是进入 TypeScript、Vite 和框架工程化之前的关键一步。`, keywords: ["ESM", "import", "export", "dependency graph"], visual: { type: "flow", steps: [{ title: "拆分", text: "每个文件一个模块" }, { title: "导出", text: "export 暴露能力" }, { title: "导入", text: "import 建立依赖" }, { title: "加载", text: "浏览器或打包器处理图" }] } },
    { id: "export", nav: "导出导入", title: "export 暴露能力，import 使用能力", kicker: "export / import", lead: "模块之间通过明确接口连接。", text: `ESM 用 export 暴露变量、函数或类，用 import 从另一个模块导入。命名导出适合多个明确能力，默认导出适合一个主要能力。模块接口越清楚，文件之间的依赖就越容易维护。不要让模块偷偷依赖全局变量，现代工程更鼓励显式 import。`, keywords: ["export", "import", "default"], visual: { type: "code", code: `// price.js
export function formatPrice(value) {
  return "¥" + value.toFixed(2);
}

// app.js
import { formatPrice } from "./price.js";`, title: "显式接口", points: ["export 暴露函数。", "import 建立依赖。", "路径和名称都清楚。"] } },
    { id: "scope", nav: "模块作用域", title: "模块有自己的作用域，并且只执行一次", kicker: "module scope", lead: "模块顶层变量不会自动变成全局变量。", text: `ESM 模块有自己的作用域。文件顶层的变量默认只在模块内可见，不会像传统 script 那样挂到全局对象上。同一个模块被多个地方 import 时，模块代码通常只执行一次，导入方共享同一份模块实例。这解释了为什么模块可以保存内部状态，也提醒我们不要随意在模块顶层放会造成隐式副作用的逻辑。`, keywords: ["module scope", "singleton", "side effect"], visual: { type: "cards", cards: [{ title: "private", text: "顶层变量默认模块内私有。", tag: "scope" }, { title: "once", text: "模块通常只初始化一次。", tag: "instance" }, { title: "side effect", text: "顶层副作用要谨慎。", tag: "risk" }] } },
    { id: "graph", nav: "依赖图", title: "import 会形成模块依赖图", kicker: "dependency graph", lead: "浏览器和打包器都要沿着图找到代码。", text: `一个入口模块 import 其他模块，其他模块再 import 更多模块，就形成依赖图。浏览器原生加载 ESM 时，会解析这张图并按依赖顺序执行。打包器也从入口出发，分析依赖图，把代码转换、合并或拆分。现代前端构建的很多能力，本质上都来自这张图。`, keywords: ["dependency graph", "entry", "bundle"], visual: { type: "flow", steps: [{ title: "main.js", text: "入口模块" }, { title: "router.js", text: "页面路由" }, { title: "api.js", text: "请求封装" }, { title: "ui.js", text: "界面组件" }] } },
    { id: "dynamic", nav: "动态导入", title: "dynamic import 用 Promise 按需加载模块", kicker: "dynamic import", lead: "不是所有代码都要首屏一次加载。", text: `import() 是动态导入，会返回 Promise。它适合路由切换、弹层编辑器、图表库这类不一定马上用到的代码。打包工具通常会把动态导入拆成单独 chunk，等需要时再加载。按需加载能改善首屏体积，但也要处理加载中、失败和预加载策略。`, keywords: ["dynamic import", "chunk", "lazy loading"], visual: { type: "code", code: `button.addEventListener("click", async () => {
  const { openEditor } = await import("./editor.js");
  openEditor();
});`, title: "按需加载", points: ["点击后再加载模块。", "返回 Promise。", "适合大而非首屏代码。"] } },
    { id: "bundler", nav: "打包器", title: "打包器基于模块图做转换和优化", kicker: "bundle / tree shaking", lead: "Vite、webpack、Rollup 都离不开模块图分析。", text: `打包器会读取模块图，处理 TypeScript、CSS、图片等资源，再输出浏览器能高效加载的文件。tree shaking 依赖 ESM 的静态 import/export，尝试移除没有被使用的导出。代码分割、路径别名、开发服务器热更新，也都建立在模块图和转换流水线上。下一阶段讲 Vite 时会继续展开。`, keywords: ["bundle", "tree shaking", "Vite", "Rollup"], visual: { type: "cards", cards: [{ title: "transform", text: "转换 TS、CSS 和资源。", tag: "compile" }, { title: "bundle", text: "合并或拆分输出文件。", tag: "output" }, { title: "tree shaking", text: "移除未使用导出。", tag: "optimize" }] } },
    { id: "summary", nav: "整体总结", title: "模块系统是现代前端工程的骨架", kicker: "下一期：TypeScript 与 Node", lead: "代码被拆成模块，工程工具才有分析和优化入口。", text: `这一期收一下：ESM 用 import 和 export 建立明确接口；模块有自己的作用域，并且通常只初始化一次；入口文件会展开成依赖图；dynamic import 支持按需加载；打包器基于模块图做转换、打包、代码分割和 tree shaking。下一期进入工程化批次，从 TypeScript、Node 和包管理开始。`, keywords: ["ESM", "TypeScript", "Node"], visual: { type: "cards", cards: [{ title: "接口", text: "import/export。", tag: "API" }, { title: "图", text: "dependency graph。", tag: "graph" }, { title: "工程", text: "打包、分割、优化。", tag: "tooling" }] } }
  ],
  research: { center: "JavaScript 模块系统怎样形成依赖图，并支撑浏览器加载和工程化优化？", answers: ["ESM import/export 的基本接口模型。", "模块作用域、执行一次和副作用边界。", "依赖图如何被浏览器和打包器使用。", "dynamic import、代码分割和 tree shaking 的关系。"], outOfScope: ["完整 bundler 插件机制，留到 Vite 单集。", "CommonJS 与 ESM 互操作深坑。", "微前端模块联邦等高级方案。"], sources: [["规范", "ECMAScript Modules", "ESM 语义基线"], ["浏览器文档", "MDN JavaScript modules", "开发者解释"], ["工具文档", "Vite / Rollup module graph", "工程化语境"]], risks: ["不要把模块当成简单文件拼接。", "不要忽略顶层副作用对 tree shaking 的影响。", "不要把动态导入滥用于所有代码，加载体验也要设计。"] },
  articleSections: [{ title: "import/export 是模块接口", body: "模块通过显式导入导出连接，减少全局变量和隐式依赖。" }, { title: "模块有自己的作用域", body: "顶层变量默认私有，同一模块通常只初始化一次。" }, { title: "依赖图支撑加载和构建", body: "浏览器和打包器都从入口出发分析模块图。" }, { title: "dynamic import 支持按需加载", body: "`import()` 返回 Promise，适合把非首屏大模块拆出去。" }],
  articleSummary: "JavaScript 模块把项目从脚本集合变成可分析的依赖图。现代前端工程化、打包和优化都建立在这个骨架上。"
};
