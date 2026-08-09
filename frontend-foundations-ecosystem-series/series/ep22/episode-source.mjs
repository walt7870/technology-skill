export default {
  ep: "ep22",
  title: "组件化 UI 与响应式更新模型",
  shortTitle: "组件化与响应式",
  subtitle: "component、state、declarative UI、reactivity、scheduler",
  stageLabel: "框架与架构 / 组件",
  articleFile: "22-component-reactive-ui.md",
  pronunciation: "保留 component、state、props、declarative UI、reactivity、scheduler、DOM 等术语原始拼写。",
  articleIntro: "这期解释组件化 UI 为什么出现，以及状态驱动更新和直接 DOM 操作有什么区别。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "组件把界面拆成可组合的状态单元", kicker: "component / state", lead: "框架的第一层抽象，通常不是 API，而是组织 UI 的方式。", text: `这一期进入组件化 UI 与响应式更新模型。我们会讲组件为什么把结构、状态和交互放在一起，props 和 state 怎样形成数据入口，声明式 UI 如何从状态推导界面，响应式系统怎样知道哪里需要更新，以及调度器为什么要把多次变化合并处理。理解这层模型，再看 React、Vue、Angular 和 Svelte 会清楚很多。`, keywords: ["component", "props", "state", "reactivity"], visual: { type: "flow", steps: [{ title: "状态", text: "用户和数据变化" }, { title: "组件", text: "描述界面片段" }, { title: "渲染", text: "生成 UI 结果" }, { title: "更新", text: "同步到 DOM" }] } },
    { id: "component", nav: "组件", title: "组件把结构、样式和交互放进一个边界", kicker: "component", lead: "一个按钮、卡片、表单，都可以成为可复用组件。", text: `组件不是简单地把 HTML 切成小块。它更像一个带输入、内部状态和事件输出的 UI 单元。组件边界清楚时，团队可以复用、测试和替换它。边界混乱时，状态到处流动，DOM 到处被改，界面就会越来越难维护。`, keywords: ["component", "boundary", "reuse"], visual: { type: "cards", cards: [{ title: "输入", text: "props 或参数。", tag: "in" }, { title: "状态", text: "组件内部变化。", tag: "state" }, { title: "输出", text: "事件和回调。", tag: "out" }] } },
    { id: "props-state", nav: "props/state", title: "props 是外部输入，state 是内部变化", kicker: "props / state", lead: "分清数据来自哪里，是组件设计的基本功。", text: `props 通常来自父组件，用来描述这个组件应该显示什么。state 则记录组件自己管理的变化，比如输入框内容、展开状态、加载状态。把 props 当成只读输入，把 state 控制在合适范围内，组件才容易推理。状态越靠近使用位置，越容易维护；跨越多个组件时，就要考虑共享状态。`, keywords: ["props", "state", "data flow"], visual: { type: "flow", steps: [{ title: "父组件", text: "传入 props" }, { title: "子组件", text: "读取 props" }, { title: "内部交互", text: "更新 state" }, { title: "重新渲染", text: "界面同步" }] } },
    { id: "declarative", nav: "声明式 UI", title: "声明式 UI 用状态描述结果，而不是手动改每个 DOM", kicker: "declarative UI", lead: "你描述当前状态下界面应该是什么样，框架负责更新细节。", text: `直接 DOM 编程通常是：找到节点，改文本，改类名，绑定事件。声明式 UI 更像是：当 count 是 1 时，界面显示 1；当 count 变成 2，界面自然应该显示 2。框架会比较状态前后的结果，把必要变化应用到 DOM。这样代码更接近业务状态，而不是一串操作步骤。`, keywords: ["declarative UI", "DOM", "render"], visual: { type: "code", code: `view = render(state)

state.count = state.count + 1
view = render(state)`, title: "状态推导界面", points: ["界面来自状态。", "更新来自重新计算。"] } },
    { id: "reactivity", nav: "响应式", title: "响应式系统追踪状态和界面的依赖关系", kicker: "reactivity", lead: "状态变了，哪些地方需要更新？这就是响应式要回答的问题。", text: `不同框架追踪依赖的方式不一样。有的通过重新执行组件函数，有的通过响应式代理记录读取关系，有的在编译阶段提前分析。共同目标是：状态变化后，尽量只更新受影响的 UI，并保持开发者心智模型稳定。`, keywords: ["reactivity", "dependency", "update"], visual: { type: "flow", steps: [{ title: "读取状态", text: "建立依赖" }, { title: "状态变化", text: "触发通知" }, { title: "定位影响", text: "找到视图片段" }, { title: "更新 UI", text: "同步结果" }] } },
    { id: "scheduler", nav: "调度", title: "调度器把多次变化合并成更合适的更新", kicker: "scheduler", lead: "状态变化可能很频繁，界面更新要考虑时机。", text: `用户输入、网络响应和定时器可能连续触发多次状态变化。如果每次都立刻更新 DOM，性能和体验都会受影响。调度器会把更新放进合适的队列，合并重复工作，并在浏览器渲染节奏里安排执行。事件循环和渲染时机，在这里会重新派上用场。`, keywords: ["scheduler", "batch", "render"], visual: { type: "cards", cards: [{ title: "batch", text: "合并多次变化。", tag: "queue" }, { title: "priority", text: "区分紧急程度。", tag: "time" }, { title: "paint", text: "配合浏览器渲染。", tag: "frame" }] } },
    { id: "summary", nav: "整体总结", title: "组件化和响应式是理解框架的公共底层", kicker: "下一期：框架架构比较", lead: "不同框架名字不同，但都在处理状态、依赖和更新。", text: `这一期收一下：组件提供 UI 边界；props 和 state 区分外部输入与内部变化；声明式 UI 用状态推导界面；响应式系统追踪状态和视图依赖；调度器让更新更稳定。下一期用同一组维度比较 React、Vue、Angular 和 Svelte。`, keywords: ["component", "reactivity", "framework"], visual: { type: "cards", cards: [{ title: "边界", text: "组件。", tag: "component" }, { title: "数据", text: "props / state。", tag: "flow" }, { title: "更新", text: "响应式和调度。", tag: "render" }] } }
  ],
  research: { center: "组件化 UI 和响应式更新模型如何改变前端界面组织方式？", answers: ["组件提供 UI 边界。", "props 和 state 分离输入与内部变化。", "声明式 UI 从状态推导界面。", "响应式和调度系统控制更新范围与时机。"], outOfScope: ["具体框架 API 细节。", "虚拟 DOM 算法深挖。", "状态管理库选型。"], sources: [["框架文档", "React / Vue / Angular / Svelte", "组件和响应式模型"], ["浏览器基础", "DOM rendering", "更新落点"], ["工程实践", "state management", "组件边界"]], risks: ["不要把组件讲成简单 HTML 片段。", "不要把响应式等同于某一个框架的实现。"] },
  articleSections: [{ title: "组件边界", body: "组件把 UI 的结构、输入、状态和事件放进可推理边界。" }, { title: "props 与 state", body: "props 来自外部，state 表示内部变化。" }, { title: "声明式 UI", body: "用状态描述结果，由框架处理 DOM 更新。" }, { title: "响应式和调度", body: "框架追踪依赖并安排更新时机。" }],
  articleSummary: "组件化和响应式是现代前端框架的共同底层。理解状态如何驱动界面，才能理解框架差异。"
};
