export default {
  ep: "ep31",
  title: "React 深讲：组件函数、Hooks、状态更新与生态边界",
  shortTitle: "React 深讲",
  subtitle: "component、JSX、Hooks、state、effect、ecosystem",
  stageLabel: "框架专项 / React",
  articleFile: "31-react-components-hooks-state.md",
  pronunciation: "保留 React、JSX、Hooks、useState、useEffect、props、state、render、Router、Next.js、memo、key、Strict Mode 等术语原始拼写。",
  articleIntro: "这期把 React 单独拆开，具体说明组件函数如何描述 UI，状态更新如何触发重新渲染，Hooks、effect、列表 key 和生态边界分别解决什么问题。",
  scenes: [
    {
      id: "overview",
      nav: "本期内容",
      title: "React 把界面拆成组件函数，再用状态变化驱动 UI 重新计算",
      kicker: "React / mental model",
      lead: "理解 React，不是先背 API，而是先看一次状态变化怎样变成新的界面。",
      text: `这一期看 React。内容会比框架横向比较更具体：组件函数怎样返回 UI，JSX 为什么既像 HTML 又是 JavaScript，props 和 state 怎样分工，Hooks 为什么必须按固定顺序调用，useEffect 适合放什么副作用，列表 key 为什么会影响复用，最后再看 React 本身和路由、数据请求、服务端渲染框架之间的边界。看完之后，你应该能判断一个 React 问题到底发生在组件表达、状态更新、effect、列表复用，还是生态工具层。`,
      keywords: ["React", "JSX", "Hooks", "state"],
      visual: { type: "flow", steps: [{ title: "事件", text: "用户点击或输入" }, { title: "state", text: "状态被更新" }, { title: "render", text: "组件重新计算 UI" }, { title: "commit", text: "同步到 DOM" }] }
    },
    {
      id: "component",
      nav: "组件函数",
      title: "React 组件本质上是用数据计算界面的函数",
      kicker: "component function",
      lead: "同一份输入，应该得到同一份 UI 描述。",
      text: `React 组件通常写成函数。函数接收 props，读取当前 state，然后返回一段 UI 描述。这里容易误解的一点是，组件函数不是只在页面第一次打开时运行一次；只要相关状态变化，它就可能再次执行。React 关心的是这次执行返回的结果和上一次有什么差异，然后把需要变化的部分提交给浏览器。也就是说，组件函数里应该主要放“根据数据得到界面”的逻辑，不适合直接塞网络请求、定时器、手动改 DOM 这类有外部影响的动作。`,
      keywords: ["component", "props", "render"],
      visual: { type: "code", title: "组件函数", code: `function Counter({ step }) {\n  const [count, setCount] = useState(0);\n  return <button>{count + step}</button>;\n}`, points: ["props 是外部输入。", "state 是组件记住的状态。", "返回值描述当前 UI。"] }
    },
    {
      id: "jsx",
      nav: "JSX",
      title: "JSX 让结构和逻辑靠得更近，但它仍然是 JavaScript 表达式",
      kicker: "JSX",
      lead: "JSX 看起来像标签，实际会进入 JavaScript 的编译和运行流程。",
      text: `JSX 不是浏览器原生 HTML 文件里的语法，它会经过工具转换，变成 JavaScript 可以执行的函数调用或等价结构。它的好处是把 UI 结构、变量、条件和列表放在同一个组件上下文里，坏处是你必须记住它遵守 JavaScript 规则。比如 class 要写成 className，事件处理器传的是函数引用，花括号里放表达式而不是语句。初学 React 时，很多报错不是“标签写错了”，而是 JSX 里混入了不合法的 JavaScript 表达式。`,
      keywords: ["JSX", "JavaScript", "className"],
      visual: { type: "compare", items: [{ title: "看起来像 HTML", text: "<button className=\"primary\">保存</button>", tag: "structure" }, { title: "实际走 JS", text: "变量、条件、数组 map 都按 JavaScript 规则执行。", tag: "expression" }] }
    },
    {
      id: "state",
      nav: "状态更新",
      title: "state 更新不是立刻改变量，而是安排一次新的渲染",
      kicker: "state update",
      lead: "点击之后数字变了，是因为 React 安排组件用新状态重新计算。",
      text: `useState 返回当前 state 和一个更新函数。调用更新函数时，不应该把它理解成“把这个变量原地改掉”，更准确的说法是：告诉 React 下一次渲染应该使用新的状态值。React 会把同一次事件里的多个更新合并处理，减少不必要的 DOM 操作。遇到基于旧值计算新值的场景，推荐传入更新函数，比如 setCount(c => c + 1)。这样可以避免在闭包里读到旧值。这个模型解释了很多 React 里的“为什么 console 里还是旧值”的问题。`,
      keywords: ["useState", "setState", "batching"],
      visual: { type: "flow", steps: [{ title: "click", text: "触发事件" }, { title: "setCount", text: "登记新状态" }, { title: "batch", text: "批量处理更新" }, { title: "render", text: "用新状态计算 UI" }] }
    },
    {
      id: "hooks",
      nav: "Hooks",
      title: "Hooks 让函数组件拥有状态和生命周期入口",
      kicker: "Hooks",
      lead: "Hooks 的规则不是仪式感，而是 React 识别每个状态槽位的方式。",
      text: `Hooks 解决的是函数组件怎样记住状态、读取上下文、缓存计算和执行副作用。它有一个很重要的规则：不要在条件、循环或嵌套函数里调用 Hook。原因不是语法洁癖，而是 React 需要靠调用顺序把每次渲染里的 Hook 对应到同一个状态槽位。如果某次渲染少调用了一个 Hook，后面的状态就会错位。把这个规则想清楚，再看 useState、useMemo、useCallback、useRef，就不会把它们当成随机散落的魔法函数。`,
      keywords: ["Hooks", "useMemo", "useRef"],
      visual: { type: "cards", cards: [{ title: "useState", text: "保存会触发渲染的状态。", tag: "state" }, { title: "useRef", text: "保存不触发渲染的可变引用。", tag: "ref" }, { title: "useMemo", text: "缓存一次计算结果。", tag: "cache" }] }
    },
    {
      id: "effect",
      nav: "Effect",
      title: "useEffect 用来同步外部系统，不是普通计算的收纳箱",
      kicker: "useEffect",
      lead: "能在渲染期间算出来的东西，通常不该放进 effect。",
      text: `useEffect 常被初学者当成“组件加载后执行代码”的地方，但它真正适合处理的是和外部系统同步：订阅事件、启动定时器、请求数据、接入第三方库，或者把 React 状态同步到浏览器 API。它的依赖数组描述的是 effect 依赖哪些值；值变了，旧的同步关系可能需要清理，再建立新的同步关系。很多 React 代码混乱，是因为把派生数据、格式化计算、状态重置都塞进 effect，结果制造出额外渲染和难追踪的依赖。`,
      keywords: ["useEffect", "dependency", "cleanup"],
      visual: { type: "flow", steps: [{ title: "render", text: "计算 UI" }, { title: "commit", text: "更新 DOM" }, { title: "effect", text: "同步外部系统" }, { title: "cleanup", text: "清理旧同步" }] }
    },
    {
      id: "dataflow",
      nav: "数据流",
      title: "React 默认用单向数据流组织组件协作",
      kicker: "props / state",
      lead: "父组件把数据传下去，子组件通过事件把意图传回来。",
      text: `React 项目里，最常见的数据流是父组件保存状态，通过 props 传给子组件；子组件发生点击、输入或选择时，调用父组件传下来的回调，告诉父组件“我想改变什么”。这种单向数据流让变化路径更容易追踪，但也会带来 props 层层传递的问题。小范围可以提升状态位置，大范围可以用 context 或状态管理库。关键不是看到 props 多就立刻上库，而是先判断状态属于局部交互、跨组件共享，还是服务端数据缓存。`,
      keywords: ["props", "callback", "context"],
      visual: { type: "flow", steps: [{ title: "parent state", text: "保存事实状态" }, { title: "props", text: "向下传递数据" }, { title: "event", text: "子组件触发意图" }, { title: "update", text: "父组件更新状态" }] }
    },
    {
      id: "list",
      nav: "列表复用",
      title: "key 决定列表项的身份，不只是为了消除警告",
      kicker: "key",
      lead: "列表重排时，React 要知道哪个元素还是原来的那个。",
      text: `渲染列表时，key 用来告诉 React 每个列表项的稳定身份。没有 key，或者把数组下标当成会变化列表的 key，React 可能在插入、删除、排序时复用错组件实例。表面上看只是数据顺序变了，实际可能导致输入框内容跑到另一行、动画状态错位、局部状态被错误保留。稳定 key 通常来自业务 ID，而不是当前位置。理解 key，其实是在理解 React 怎样在两次渲染结果之间做身份匹配。`,
      keywords: ["key", "list", "identity"],
      visual: { type: "compare", items: [{ title: "不稳定 key", text: "用 index 表示身份，排序后身份跟着位置跑。", tag: "bug" }, { title: "稳定 key", text: "用 id 表示身份，排序后组件还能对应原数据。", tag: "identity" }] }
    },
    {
      id: "commit",
      nav: "提交阶段",
      title: "render 阶段计算 UI，commit 阶段才真正改 DOM",
      kicker: "render / commit",
      lead: "React 重新执行组件，不等于每一步都已经改到了浏览器页面。",
      text: `React 更新可以粗略分成两个阶段。render 阶段根据新的 props 和 state 计算下一份 UI 描述，这个阶段应该保持纯净，不直接读写外部系统。commit 阶段才把需要变化的部分提交到 DOM，并运行 layout effect 或普通 effect。把这两个阶段分开，会解释很多现象：为什么组件函数可能被调用多次，为什么 Strict Mode 会帮助暴露不纯的渲染逻辑，为什么手动读 DOM 尺寸要放到合适的 effect 里，而不是随手写在组件函数顶部。`,
      keywords: ["render", "commit", "Strict Mode"],
      visual: { type: "flow", steps: [{ title: "render", text: "计算下一份 UI" }, { title: "diff", text: "比较变化" }, { title: "commit", text: "更新 DOM" }, { title: "effect", text: "处理外部同步" }] }
    },
    {
      id: "form",
      nav: "表单状态",
      title: "受控组件让输入框的值来自 React state",
      kicker: "controlled form",
      lead: "表单看起来是浏览器控件，复杂交互里通常要让状态回到 React。",
      text: `React 里常见的受控表单，是把 input 的 value 绑定到 state，再用 onChange 更新 state。这样做的好处是校验、禁用按钮、联动字段、提交前整理数据都可以从同一份状态推导出来。代价是每次输入都会触发状态更新和重新渲染，所以大型表单需要拆分组件、减少无关渲染，或者使用专门的表单库管理字段订阅。简单表单可以直接受控，超大表单要考虑性能和用户输入延迟，不能只看写法优雅。`,
      keywords: ["controlled", "form", "onChange"],
      visual: { type: "flow", steps: [{ title: "input", text: "用户输入" }, { title: "onChange", text: "提交新值" }, { title: "state", text: "保存表单值" }, { title: "value", text: "回填控件" }] }
    },
    {
      id: "serverdata",
      nav: "数据请求",
      title: "服务端数据不是普通 UI state，需要处理缓存、重试和失效",
      kicker: "server state",
      lead: "把接口返回值直接塞进 useState，只适合非常小的场景。",
      text: `React 本身不规定数据请求方案。你可以在 effect 里请求数据，但真实项目还要处理加载状态、错误状态、重复请求、缓存命中、参数变化、页面切换、重新验证和取消过期请求。这里要区分两类状态：UI state 是当前页面交互产生的状态，比如弹窗开关；server state 是服务端事实在客户端的缓存副本，比如商品列表。server state 往往需要专门的数据请求库或框架能力来管理，否则组件里会堆满请求、loading、error 和清理逻辑。`,
      keywords: ["server state", "cache", "loading"],
      visual: { type: "compare", items: [{ title: "UI state", text: "弹窗、选中项、临时输入，主要由页面交互产生。", tag: "client" }, { title: "server state", text: "接口数据的缓存副本，需要刷新、失效和错误处理。", tag: "remote" }] }
    },
    {
      id: "performance",
      nav: "性能边界",
      title: "React 性能问题通常来自无关渲染、昂贵计算和不稳定引用",
      kicker: "performance",
      lead: "不是看到重新渲染就要优化，先找它有没有造成真实卡顿。",
      text: `React 组件重新渲染本身不是错误。真正需要关注的是：一次更新让太大的组件树都重新计算，列表里每一项都做昂贵计算，或者传给子组件的对象和函数每次都变，导致 memo 失效。优化时先用 Profiler 或浏览器 Performance 找证据，再决定拆组件、移动状态、虚拟列表、useMemo、useCallback 或 React.memo。没有证据地到处包 memo，常常只是增加理解成本，还可能掩盖数据流设计本身的问题。`,
      keywords: ["Profiler", "memo", "useCallback"],
      visual: { type: "cards", cards: [{ title: "先测量", text: "Profiler 找出慢在哪里。", tag: "measure" }, { title: "再拆分", text: "缩小受影响组件树。", tag: "scope" }, { title: "后缓存", text: "memo 只用于有证据的热点。", tag: "cache" }] }
    },
    {
      id: "frameworks",
      nav: "生态边界",
      title: "React 应用常常需要框架来补齐路由、数据和渲染架构",
      kicker: "ecosystem boundary",
      lead: "React 是 UI 库，完整应用还需要决定页面、数据和交付怎么组织。",
      text: `做一个真实 React 应用，不只写组件。你还要决定路由怎么切，数据在哪里加载，错误边界怎么处理，SEO 是否需要服务端生成 HTML，静态页面是否可以提前构建，部署后缓存和回滚怎么做。React 官方也把新应用引导到框架语境里，因为 Next.js、Remix 这类方案会把路由、数据加载、SSR、SSG、构建和部署约束组合起来。选择 React 时，不能只问组件写法喜不喜欢，还要问团队准备采用哪套应用框架和工程纪律。`,
      keywords: ["Next.js", "Router", "SSR", "SSG"],
      visual: { type: "flow", steps: [{ title: "React", text: "组件和 UI 更新" }, { title: "Router", text: "页面边界" }, { title: "data", text: "加载和缓存" }, { title: "framework", text: "渲染与交付" }] }
    },
    {
      id: "summary",
      nav: "整体总结",
      title: "React 的核心不是 API 数量，而是渲染模型和生态边界",
      kicker: "summary",
      lead: "先分清组件、状态、effect 和生态层，排查 React 问题会清楚很多。",
      text: `最后收一下：React 用组件函数描述 UI，用 props 接收外部输入，用 state 保存组件状态；状态更新会安排新的渲染，而不是原地改变量；Hooks 依赖稳定调用顺序，effect 负责和外部系统同步；key 决定列表项身份；React 本身偏 UI 层，路由、数据请求、SSR、构建和全栈能力通常交给生态框架和库。判断 React 是否适合一个项目，要看团队能不能管理这种自由度，以及是否需要强约束的内建方案。`,
      keywords: ["React", "Hooks", "ecosystem"],
      visual: { type: "cards", cards: [{ title: "组件", text: "数据计算 UI。", tag: "render" }, { title: "状态", text: "更新触发重新计算。", tag: "state" }, { title: "生态", text: "路由、数据、SSR 由生态组合。", tag: "boundary" }] }
    }
  ],
  research: {
    center: "React 如何用组件函数、Hooks 和状态更新组织 UI，以及它和生态工具的边界在哪里？",
    answers: ["组件函数根据 props 和 state 返回 UI 描述。", "state 更新安排新的渲染，React 再提交必要 DOM 变化。", "Hooks 通过稳定调用顺序连接状态、副作用、引用和缓存。", "React 偏 UI 层，应用级能力常由生态框架和库补齐。"],
    outOfScope: ["完整 React API 教程。", "React Native。", "具体状态管理库排行榜。"],
    sources: [["官方文档", "react.dev Learn / Reference", "组件、JSX、state、Hooks 与 effect"], ["官方建议", "react.dev start a new React project", "框架与生态边界"], ["工程实践", "React list keys and data flow", "列表复用和单向数据流"]],
    risks: ["不要把 useEffect 讲成万能生命周期。", "不要把 React 生态能力说成 React 核心内建能力。"]
  },
  articleSections: [
    { title: "组件函数是 React 的入口", body: "组件接收 props，读取 state，返回当前 UI 描述。它会随着状态变化重新执行。" },
    { title: "state 更新安排新的渲染", body: "调用更新函数不是原地改变量，而是让 React 在下一次渲染里使用新状态。" },
    { title: "Hooks 的规则来自状态槽位", body: "Hooks 必须稳定调用，React 才能把每次渲染中的 Hook 对应到同一份内部状态。" },
    { title: "React 的生态边界", body: "React 偏 UI 层，路由、数据、SSR 和全栈能力通常由生态框架和库补齐。" }
  ],
  articleSummary: "React 的学习重点不是 API 背诵，而是理解组件函数、状态更新、Hooks 调用顺序、effect 边界和生态组合方式。"
};
