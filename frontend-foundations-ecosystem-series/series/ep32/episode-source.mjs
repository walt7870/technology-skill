export default {
  ep: "ep32",
  title: "Vue 深讲：单文件组件、响应式系统、Composition API 与渐进式架构",
  shortTitle: "Vue 深讲",
  subtitle: "SFC、template、reactivity、Composition API、directive",
  stageLabel: "框架专项 / Vue",
  articleFile: "32-vue-sfc-reactivity-composition.md",
  pronunciation: "保留 Vue、SFC、template、script setup、ref、reactive、computed、watch、Composition API、Options API、Pinia、Vue Router 等术语原始拼写。",
  articleIntro: "这期把 Vue 单独拆开，具体说明单文件组件如何组织界面，响应式系统怎样追踪依赖，Composition API 如何复用逻辑，以及 Vue 的渐进式边界在哪里。",
  scenes: [
    {
      id: "overview",
      nav: "本期内容",
      title: "Vue 用模板和响应式状态，把页面变化组织成可追踪的组件",
      kicker: "Vue / mental model",
      lead: "Vue 的重点不是语法糖多，而是让状态、模板和工程结构保持清晰距离。",
      text: `这一期看 Vue。我们会具体拆开单文件组件为什么把 template、script 和 style 放在一起，模板指令怎样把数据、条件、列表和事件接到页面上，ref、reactive、computed、watch 这些响应式 API 各自负责什么，Composition API 为什么适合复用逻辑，最后再看 Vue Router、Pinia、构建工具和渐进式采用的边界。看完之后，你应该能判断一个 Vue 问题是在模板表达、响应式追踪、组件通信、逻辑复用，还是应用生态层。`,
      keywords: ["Vue", "SFC", "reactivity", "Composition API"],
      visual: { type: "flow", steps: [{ title: "state", text: "响应式状态" }, { title: "template", text: "声明页面结构" }, { title: "tracking", text: "追踪依赖" }, { title: "update", text: "按需更新 DOM" }] }
    },
    {
      id: "sfc",
      nav: "单文件组件",
      title: "SFC 把结构、逻辑和样式收在同一个组件边界里",
      kicker: "Single-File Component",
      lead: "一个组件文件不是把三层混乱地塞在一起，而是明确同一块 UI 的边界。",
      text: `Vue 常见写法是单文件组件，也就是 SFC。一个 .vue 文件里通常有 template、script 和 style。template 负责结构，script 负责状态和行为，style 可以限定当前组件样式。它的价值在于：当你维护一个按钮、弹窗或列表项时，相关结构、交互和样式都在同一个组件边界内。和纯 HTML 不同，template 会被 Vue 编译；和随便拼字符串不同，它仍然保留清晰的模板语义和静态分析空间。`,
      keywords: ["SFC", "template", "style"],
      visual: { type: "code", title: "Vue SFC", code: `<template>\n  <button @click=\"count++\">{{ count }}</button>\n</template>\n\n<script setup>\nimport { ref } from 'vue'\nconst count = ref(0)\n</script>`, points: ["template 描述结构。", "script setup 声明状态和逻辑。", "style 可限定组件样式。"] }
    },
    {
      id: "template",
      nav: "模板指令",
      title: "模板指令把数据绑定、条件、列表和事件写成声明式关系",
      kicker: "template directives",
      lead: "Vue 模板更像一份带绑定关系的页面蓝图。",
      text: `Vue 模板里常见的 v-bind、v-if、v-for、v-on，本质上是在描述数据和页面之间的关系。v-bind 把变量绑定到属性，v-if 决定某块 DOM 是否存在，v-for 根据数组生成列表，v-on 监听用户事件。它们不是简单文本替换，而会进入 Vue 的编译和更新流程。模板让很多 UI 逻辑更接近 HTML 阅读习惯，但也要求你分清：能在模板里直接表达的关系，不一定要写成额外方法或 watcher。`,
      keywords: ["v-bind", "v-if", "v-for", "v-on"],
      visual: { type: "cards", cards: [{ title: "v-bind", text: "变量绑定到属性。", tag: "attribute" }, { title: "v-if / v-for", text: "控制结构和列表。", tag: "structure" }, { title: "v-on", text: "把事件接到函数。", tag: "event" }] }
    },
    {
      id: "reactivity",
      nav: "响应式",
      title: "Vue 响应式系统会追踪谁读取了状态，再在变化时通知更新",
      kicker: "reactivity",
      lead: "数据变了页面会变，是因为读取和写入被框架记录下来。",
      text: `Vue 的响应式不是“变量天生会刷新页面”。当组件渲染或 computed 执行时，如果读取了响应式状态，Vue 会记录这份依赖；之后状态被修改，相关渲染或计算就会重新运行。ref 适合包装一个值，reactive 适合包装对象。模板里读取 ref 会自动解包，JavaScript 里通常要用 .value。很多 Vue 初学问题都来自这里：你以为改的是响应式值，实际改的是普通变量；或者把解构后的字段拿出来，丢掉了原来的追踪关系。`,
      keywords: ["ref", "reactive", "tracking"],
      visual: { type: "flow", steps: [{ title: "read", text: "渲染时读取状态" }, { title: "track", text: "记录依赖关系" }, { title: "write", text: "状态被修改" }, { title: "trigger", text: "通知相关更新" }] }
    },
    {
      id: "computed",
      nav: "派生状态",
      title: "computed 适合派生结果，watch 适合同步外部副作用",
      kicker: "computed / watch",
      lead: "不是所有“数据变了要做事”的场景都应该写 watch。",
      text: `computed 用来表达从已有状态推导出来的结果，比如总价、过滤后的列表、按钮是否可用。它有缓存，依赖没变就不重新计算。watch 更适合在状态变化后做外部同步，比如请求接口、写入 localStorage、上报埋点，或者调用非 Vue 系统。把 computed 和 watch 分清楚，代码会清爽很多：能用表达式和 computed 得到的，就不要绕一圈写 watcher；确实要和外部世界同步时，再用 watch 或 watchEffect。`,
      keywords: ["computed", "watch", "watchEffect"],
      visual: { type: "compare", items: [{ title: "computed", text: "从响应式状态推导页面需要的值。", tag: "derived state" }, { title: "watch", text: "监听变化并同步外部动作。", tag: "side effect" }] }
    },
    {
      id: "composition",
      nav: "Composition API",
      title: "Composition API 按业务逻辑组织代码，而不是按选项分类",
      kicker: "Composition API",
      lead: "复杂组件里，相关状态、计算和方法应该靠在一起。",
      text: `Options API 会把 data、methods、computed、watch 分成不同选项，这对小组件很直观。但当组件变复杂，同一个业务逻辑可能散落在多个选项里。Composition API 允许你把一组相关状态、计算、方法和副作用写在一起，再抽成 useSomething 这样的组合函数复用。它不是为了显得高级，而是为了让“搜索逻辑”“分页逻辑”“表单校验逻辑”这些横切能力可以被清楚地搬走。代价是你要更主动地维护命名和模块边界。`,
      keywords: ["Composition API", "Options API", "composable"],
      visual: { type: "cards", cards: [{ title: "Options API", text: "按 data、methods 等选项分组。", tag: "category" }, { title: "Composition API", text: "按一组业务逻辑聚合。", tag: "feature" }, { title: "composable", text: "抽出可复用逻辑。", tag: "reuse" }] }
    },
    {
      id: "communication",
      nav: "组件通信",
      title: "Vue 组件通信从 props 和 emit 开始，再扩展到 provide 与状态库",
      kicker: "props / emit",
      lead: "数据从父组件下来，事件从子组件上去，这是最基础也最可追踪的路径。",
      text: `Vue 里父子组件通信通常从 props 和 emit 开始。父组件把数据传给子组件，子组件通过 emit 发出事件，让父组件决定状态怎么改。层级更深时，可以用 provide 和 inject 传递上下文；跨页面或跨模块共享状态时，再考虑 Pinia 这类状态库。这里的判断和 React 类似：不要因为组件之间要通信就立刻上全局状态。先看这份状态属于单个组件、父子区域、页面上下文，还是整个应用。状态放得越全局，修改路径就越需要纪律。`,
      keywords: ["props", "emit", "provide", "Pinia"],
      visual: { type: "flow", steps: [{ title: "props", text: "父传子" }, { title: "emit", text: "子发事件" }, { title: "provide", text: "跨层上下文" }, { title: "Pinia", text: "应用级共享状态" }] }
    },
    {
      id: "progressive",
      nav: "渐进式",
      title: "Vue 的渐进式不是只适合小项目，而是允许从不同入口采用",
      kicker: "progressive framework",
      lead: "你可以用它增强一块页面，也可以用它组织完整应用。",
      text: `Vue 经常被称为渐进式框架。这个词的意思不是“只适合简单页面”，而是它的采用层次比较灵活：你可以只用 Vue 接管一个已有页面里的交互区域，也可以使用 SFC、Vue Router、Pinia、Vite 和服务端渲染框架搭完整应用。渐进式的优点是迁移成本可控，团队可以逐步引入；风险是如果项目规模变大却没有及时建立目录、状态和路由规范，也会变得松散。Vue 给了平滑入口，不等于架构可以没有边界。`,
      keywords: ["progressive", "Vue Router", "Pinia", "Vite"],
      visual: { type: "flow", steps: [{ title: "增强页面", text: "局部交互" }, { title: "SFC", text: "组件化开发" }, { title: "Router/Pinia", text: "应用结构" }, { title: "SSR", text: "服务端渲染方案" }] }
    },
    {
      id: "lifecycle",
      nav: "生命周期",
      title: "生命周期钩子用来接入组件创建、挂载、更新和卸载时机",
      kicker: "lifecycle",
      lead: "组件不是只有“出现”和“消失”，中间还有可观察的更新时机。",
      text: `Vue 组件会经历创建、挂载、更新和卸载。onMounted 适合访问已经进入 DOM 的元素或接入第三方库，onUpdated 可以观察更新后的 DOM，onUnmounted 用来清理定时器、订阅和外部实例。生命周期钩子不是普通业务逻辑的默认容器，它更像组件和浏览器、第三方库、全局事件之间的连接点。如果只是根据状态计算一个显示值，优先用 computed；如果只是响应用户点击，直接写事件处理函数；只有真的需要某个组件时机，才用生命周期。`,
      keywords: ["onMounted", "onUpdated", "onUnmounted"],
      visual: { type: "flow", steps: [{ title: "create", text: "建立组件实例" }, { title: "mount", text: "进入 DOM" }, { title: "update", text: "响应状态变化" }, { title: "unmount", text: "清理外部资源" }] }
    },
    {
      id: "slots",
      nav: "Slot",
      title: "slot 让组件暴露结构插槽，而不是把所有内容写死",
      kicker: "slots",
      lead: "可复用组件不应该只靠 props 堆配置，也需要让调用方传入结构。",
      text: `Vue 的 slot 用来把一块结构交给父组件决定。比如一个 Card 组件可以固定边框、阴影和间距，但标题、内容、底部按钮由调用方传进去。具名 slot 让不同区域分别填充，作用域 slot 还能把子组件内部数据暴露给父组件渲染。理解 slot 后，你会发现很多组件设计不需要几十个 props 开关。props 适合传数据和配置，slot 适合传结构和展示方式。两者分清楚，组件 API 会轻很多。`,
      keywords: ["slot", "scoped slot", "props"],
      visual: { type: "compare", items: [{ title: "props", text: "传递数据、开关和配置。", tag: "data" }, { title: "slot", text: "传递一块可渲染结构。", tag: "structure" }] }
    },
    {
      id: "router",
      nav: "路由",
      title: "Vue Router 把 URL 映射到组件树和页面状态",
      kicker: "Vue Router",
      lead: "前端路由不是隐藏地址栏，而是让 URL 成为应用状态的一部分。",
      text: `Vue Router 负责根据 URL 渲染对应组件，也处理嵌套路由、动态参数、导航守卫和懒加载。一个商品详情页里的 id，通常来自路由参数；登录后才能访问的页面，可以通过导航守卫控制；大型页面可以按路由拆分代码，减少首屏加载。路由设计的核心不是把页面塞进数组配置，而是决定哪些状态应该进入 URL，哪些页面可以独立刷新和分享，哪些模块需要按访问路径懒加载。`,
      keywords: ["Vue Router", "route params", "guard"],
      visual: { type: "flow", steps: [{ title: "URL", text: "/products/42" }, { title: "route", text: "匹配配置" }, { title: "params", text: "提取 id" }, { title: "component", text: "渲染页面组件" }] }
    },
    {
      id: "pinia",
      nav: "状态库",
      title: "Pinia 适合管理跨页面共享状态，但不该替代局部 state",
      kicker: "Pinia",
      lead: "状态库越全局，越需要清楚状态属于谁、什么时候失效。",
      text: `Pinia 是 Vue 生态里常见的应用级状态管理方案。它适合保存跨页面共享的状态，比如当前用户、购物车、权限信息、全局筛选条件。它不适合把每个输入框、每个弹窗开关都搬进去。局部状态留在组件里，父子共享先用 props 和 emit，跨层上下文可以考虑 provide/inject，多个页面都要读写的状态再放进 store。这样做的好处是状态边界更清楚，调试时也能知道一次修改为什么影响了这么多页面。`,
      keywords: ["Pinia", "store", "state"],
      visual: { type: "cards", cards: [{ title: "局部 state", text: "组件自己的输入和开关。", tag: "local" }, { title: "父子通信", text: "props 和 emit。", tag: "tree" }, { title: "store", text: "跨页面共享事实。", tag: "global" }] }
    },
    {
      id: "compiler",
      nav: "编译优化",
      title: "Vue 编译器会利用模板结构，帮助运行时更精确地更新",
      kicker: "compiler",
      lead: "模板不是限制表达力，它也给编译器留下了分析空间。",
      text: `Vue 模板在构建时会被编译成渲染函数。因为模板结构相对明确，编译器可以标记哪些节点是静态的，哪些地方依赖动态数据，运行时更新时就能更快定位变化区域。这个机制解释了为什么 Vue 一方面保留模板写法，另一方面又能做组件级和节点级优化。开发时不需要背所有编译细节，但要知道：写出稳定、清晰、少副作用的模板，通常比在模板里塞复杂表达式更容易被人和工具理解。`,
      keywords: ["compiler", "static", "patch"],
      visual: { type: "flow", steps: [{ title: "template", text: "模板结构" }, { title: "compiler", text: "分析静态与动态" }, { title: "render fn", text: "生成渲染函数" }, { title: "patch", text: "精确更新" }] }
    },
    {
      id: "summary",
      nav: "整体总结",
      title: "Vue 的核心是模板可读性、响应式追踪和渐进式应用边界",
      kicker: "summary",
      lead: "看懂响应式，Vue 的很多 API 就不再是孤立名词。",
      text: `最后收一下：Vue 用 SFC 把同一块 UI 的结构、逻辑和样式放到组件边界里；模板指令描述数据和页面的关系；ref、reactive、computed、watch 建立响应式追踪、派生状态和外部同步；Composition API 让相关逻辑可以聚合并复用；Vue 可以从局部增强走到完整应用，但项目变大后仍然需要路由、状态、目录和工程规范。它适合喜欢模板表达、希望渐进采用，又愿意维护清晰响应式边界的团队。`,
      keywords: ["Vue", "SFC", "reactivity"],
      visual: { type: "cards", cards: [{ title: "模板", text: "声明数据和页面关系。", tag: "template" }, { title: "响应式", text: "读取追踪，写入触发。", tag: "reactivity" }, { title: "渐进式", text: "从局部到完整应用。", tag: "architecture" }] }
    }
  ],
  research: {
    center: "Vue 如何通过 SFC、模板指令、响应式系统和 Composition API 组织前端应用？",
    answers: ["SFC 用组件边界组织结构、逻辑和样式。", "模板指令声明数据和页面之间的绑定关系。", "响应式系统追踪读取并在写入时触发更新。", "Composition API 支持按业务逻辑复用状态、计算和副作用。"],
    outOfScope: ["完整 Vue API 教程。", "Nuxt 深入专题。", "状态库和 UI 库横评。"],
    sources: [["官方文档", "vuejs.org Guide", "SFC、template、reactivity、Composition API"], ["官方生态", "Vue Router / Pinia", "路由与状态边界"], ["工程实践", "progressive adoption", "渐进式采用和项目约束"]],
    risks: ["不要把渐进式误说成只适合小项目。", "不要把 watch 当成派生状态的默认选择。"]
  },
  articleSections: [
    { title: "SFC 定义组件边界", body: "单文件组件把同一块 UI 的结构、逻辑和样式放在一个可维护边界里。" },
    { title: "模板指令描述绑定关系", body: "v-bind、v-if、v-for、v-on 把状态、结构、列表和事件连接到页面。" },
    { title: "响应式系统追踪依赖", body: "读取时记录依赖，写入时触发相关更新；ref、reactive、computed 和 watch 各有边界。" },
    { title: "Composition API 复用逻辑", body: "复杂组件可以按业务逻辑组织代码，并抽成 composable 复用。" }
  ],
  articleSummary: "Vue 的重点是用模板保持界面可读，用响应式系统追踪状态依赖，再用 Composition API 和渐进式生态扩展到完整应用。"
};
