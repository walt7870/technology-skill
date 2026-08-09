export default {
  ep: "ep33",
  title: "Angular 深讲：完整框架、组件模板、依赖注入、Signals 与大型应用结构",
  shortTitle: "Angular 深讲",
  subtitle: "component、template、DI、signals、router、forms、RxJS",
  stageLabel: "框架专项 / Angular",
  articleFile: "33-angular-di-signals-application-structure.md",
  pronunciation: "保留 Angular、component、template、dependency injection、DI、service、signals、computed、effect、RxJS、Observable、Router、Forms、CLI 等术语原始拼写。",
  articleIntro: "这期把 Angular 单独拆开，具体说明完整框架如何组织大型应用，组件模板、依赖注入、service、signals、路由和表单分别承担什么责任。",
  scenes: [
    {
      id: "overview",
      nav: "本期内容",
      title: "Angular 把 UI、路由、表单、依赖和工程结构一起纳入框架约束",
      kicker: "Angular / full framework",
      lead: "理解 Angular，要先接受它不是只管组件渲染的轻量 UI 层。",
      text: `这一期看 Angular。内容会具体拆开：组件和模板怎样描述界面，dependency injection 为什么是 Angular 的核心组织方式，service 怎样承载业务逻辑和共享能力，signals 如何表达响应式状态，Router 和 Forms 为什么是框架内的重要部分，RxJS 和 Observable 又常出现在什么边界。看完之后，你应该能判断一个 Angular 问题是在模板绑定、依赖注入、service 设计、响应式状态、路由表单，还是工程结构层。`,
      keywords: ["Angular", "DI", "signals", "Router"],
      visual: { type: "cards", cards: [{ title: "组件", text: "组织 UI 和模板。", tag: "component" }, { title: "DI / service", text: "组织依赖和业务能力。", tag: "architecture" }, { title: "Router / Forms", text: "内建应用能力。", tag: "framework" }] }
    },
    {
      id: "component",
      nav: "组件模板",
      title: "Angular 组件由 TypeScript 类、模板和样式共同组成",
      kicker: "component / template",
      lead: "组件类保存状态和行为，模板把它们绑定到页面。",
      text: `Angular 组件通常由一个 TypeScript 类、一个模板和一组样式组成。类里声明组件状态、方法和依赖，模板里使用插值、属性绑定、事件绑定和控制流语法把这些状态接到页面。和 React 的 JSX 不同，Angular 更强调模板语言和组件类的分工；和 Vue 的 SFC 类似，它也会把当前组件的 UI 边界收在一起。理解组件时，要把“模板怎么读状态”和“类怎么改变状态”连起来，而不是把 HTML 和 TypeScript 分成两张互不相关的表。`,
      keywords: ["component", "template", "TypeScript"],
      visual: { type: "code", title: "Angular component", code: `@Component({\n  selector: 'app-counter',\n  template: \`<button (click)=\"inc()\">{{ count() }}</button>\`\n})\nexport class CounterComponent {\n  count = signal(0)\n  inc() { this.count.update(v => v + 1) }\n}`, points: ["模板读取组件状态。", "事件调用组件方法。", "TypeScript 类组织逻辑。"] }
    },
    {
      id: "binding",
      nav: "模板绑定",
      title: "模板绑定让属性、事件和控制流变成显式关系",
      kicker: "template binding",
      lead: "Angular 模板不是静态 HTML，而是一张 UI 和组件状态的连接图。",
      text: `Angular 模板里的插值显示文本，属性绑定把组件值写到 DOM 属性或组件输入，事件绑定把用户行为接回组件方法，双向绑定常用于表单控件。新版 Angular 还提供更清晰的控制流写法，用来表达条件和列表。这里的关键是：模板应该描述 UI 和状态的关系，不应该承载太重的业务计算。复杂逻辑放回组件类或 service，模板保持可读，后续排查绑定、校验和性能问题才不会变成在 HTML 里翻业务代码。`,
      keywords: ["binding", "event", "control flow"],
      visual: { type: "cards", cards: [{ title: "{{ value }}", text: "文本插值。", tag: "text" }, { title: "[prop]", text: "属性或输入绑定。", tag: "property" }, { title: "(event)", text: "事件绑定到方法。", tag: "event" }] }
    },
    {
      id: "di",
      nav: "依赖注入",
      title: "依赖注入让组件不用自己创建依赖，而是声明自己需要什么",
      kicker: "dependency injection",
      lead: "DI 是 Angular 大型应用结构的地基。",
      text: `dependency injection，通常简称 DI。它解决的问题是：组件、service、拦截器、守卫这些对象之间怎样拿到彼此，而不在代码里到处 new。组件声明自己需要某个 service，Angular 的 injector 负责找到或创建这个实例并提供给它。这样做的价值是依赖关系可替换、可测试、可按作用域管理。比如同一个 AuthService 可以被多个组件共享，测试时也可以换成假的实现。Angular 的强约束感，很大一部分就来自这套 DI 容器。`,
      keywords: ["DI", "injector", "service"],
      visual: { type: "flow", steps: [{ title: "component", text: "声明需要 AuthService" }, { title: "injector", text: "查找提供者" }, { title: "service", text: "返回实例" }, { title: "test", text: "可替换为 mock" }] }
    },
    {
      id: "service",
      nav: "Service",
      title: "service 承载跨组件业务能力，不只是请求接口的工具类",
      kicker: "service",
      lead: "大型应用里，组件不应该独自承担所有业务规则。",
      text: `Angular 项目常把可复用能力放进 service：访问后端接口、保存当前用户、封装权限判断、协调缓存、提供领域计算。组件负责展示和交互，service 负责更稳定的业务能力。这样一来，同一份逻辑不会散落在多个页面组件里，也更容易测试。service 的边界需要克制：太薄会变成请求函数集合，太厚会变成无法拆分的全局大对象。比较健康的方式，是按业务能力和生命周期拆分，而不是把所有东西塞进一个 AppService。`,
      keywords: ["service", "business logic", "test"],
      visual: { type: "cards", cards: [{ title: "组件", text: "展示状态，响应用户操作。", tag: "UI" }, { title: "service", text: "封装业务能力和外部通信。", tag: "logic" }, { title: "测试", text: "替换依赖，验证规则。", tag: "mock" }] }
    },
    {
      id: "signals",
      nav: "Signals",
      title: "signals 用显式状态读写关系表达响应式更新",
      kicker: "signals",
      lead: "状态被读取、被计算、被更新，Angular 能据此安排界面变化。",
      text: `Angular 的 signals 提供了一种更直接的响应式状态模型。signal 保存一个值，computed 从其他 signal 推导结果，effect 用来响应状态变化并执行副作用。模板读取 signal 时，可以让框架知道这块 UI 依赖哪个状态。对初学者来说，signals 的好处是它把“谁依赖谁”写得更清楚；但也要注意，effect 仍然不应该变成普通业务计算的垃圾桶。能用 computed 表达的派生值，就不要绕到 effect 里再写回另一个状态。`,
      keywords: ["signals", "computed", "effect"],
      visual: { type: "flow", steps: [{ title: "signal", text: "保存状态值" }, { title: "computed", text: "推导派生值" }, { title: "template", text: "读取并渲染" }, { title: "effect", text: "同步外部副作用" }] }
    },
    {
      id: "router",
      nav: "路由结构",
      title: "Angular Router 把 URL、页面组件和加载边界连接起来",
      kicker: "Router",
      lead: "在 Angular 里，路由通常不是额外小库，而是应用结构的一部分。",
      text: `Angular Router 负责把 URL 映射到组件树，也支持嵌套路由、参数、守卫、懒加载和导航生命周期。对大型应用来说，路由不是“点菜单切页面”这么简单，它决定哪些功能模块什么时候加载，进入页面前要不要检查权限，URL 参数怎样变成页面状态，离开页面时是否需要保护未保存表单。把 Router 放进框架核心能力里，能让团队用同一套方式组织页面边界，但也要求目录、模块和权限规则提前设计清楚。`,
      keywords: ["Router", "lazy loading", "guard"],
      visual: { type: "flow", steps: [{ title: "URL", text: "/orders/42" }, { title: "route config", text: "匹配页面边界" }, { title: "guard", text: "权限和进入条件" }, { title: "component", text: "加载组件树" }] }
    },
    {
      id: "forms",
      nav: "表单体系",
      title: "Angular Forms 把输入值、校验状态和提交流程组织成模型",
      kicker: "Forms",
      lead: "复杂表单不是几个 input 拼起来，而是一套状态机。",
      text: `Angular 的表单能力分为模板驱动和响应式表单。简单表单可以用模板驱动快速绑定，复杂表单更常用响应式表单，把 FormControl、FormGroup、校验器和状态变化放进 TypeScript 模型里。这样可以清楚地知道字段值、是否 touched、是否 dirty、是否 valid，以及异步校验和提交按钮什么时候可用。企业后台、审批系统、配置平台这类重表单场景，Angular 的表单体系往往比轻量 UI 库更有存在感。`,
      keywords: ["Forms", "FormControl", "validation"],
      visual: { type: "cards", cards: [{ title: "value", text: "字段当前值。", tag: "data" }, { title: "valid", text: "同步或异步校验结果。", tag: "validation" }, { title: "dirty / touched", text: "用户是否修改或访问。", tag: "state" }] }
    },
    {
      id: "rxjs",
      nav: "RxJS",
      title: "RxJS 常用于表达随时间到来的异步数据流",
      kicker: "RxJS / Observable",
      lead: "HTTP、路由参数、表单值变化，都可能不是一次性变量。",
      text: `Angular 生态里经常会遇到 RxJS 和 Observable。Observable 表达的是一串随时间到来的值，而不是单个返回值。HTTP 请求、路由参数变化、表单 valueChanges、WebSocket 消息，都可以被组织成流。RxJS 的强大之处在于组合和转换，比如 map、switchMap、catchError 可以处理依赖请求、取消旧请求和错误恢复。它的成本也明显：操作符很多，滥用会让代码难读。对初学者来说，先把 Observable 当成可订阅的数据流，再逐步理解组合操作就够了。`,
      keywords: ["RxJS", "Observable", "switchMap"],
      visual: { type: "flow", steps: [{ title: "source", text: "路由或表单变化" }, { title: "Observable", text: "形成数据流" }, { title: "operator", text: "转换和取消" }, { title: "subscribe", text: "进入 UI 或 service" }] }
    },
    {
      id: "structure",
      nav: "工程结构",
      title: "CLI、standalone 组件和目录约定把工程结构前置",
      kicker: "CLI / standalone",
      lead: "Angular 项目通常从一开始就带着明确的工程骨架。",
      text: `Angular CLI 负责创建项目、运行开发服务器、构建、测试和生成组件、service、路由等文件。较新的 Angular 项目更多使用 standalone 组件，减少传统 NgModule 的负担，但它仍然强调清晰的依赖声明和应用边界。目录结构上，常见做法是按功能域组织页面、组件、service、模型和路由。Angular 的体验像是“先给你一套公路和交通规则”，好处是团队协作一致，坏处是刚上手会觉得文件和概念比较多。`,
      keywords: ["CLI", "standalone", "NgModule"],
      visual: { type: "cards", cards: [{ title: "CLI", text: "创建、构建、测试和生成代码。", tag: "tooling" }, { title: "standalone", text: "组件直接声明依赖。", tag: "component" }, { title: "feature folder", text: "按业务域组织文件。", tag: "structure" }] }
    },
    {
      id: "testing",
      nav: "测试",
      title: "Angular 的强结构让组件和 service 更容易替换依赖来测试",
      kicker: "testing",
      lead: "依赖可注入，就意味着测试时可以换成可控实现。",
      text: `Angular 的测试优势和 DI 关系很紧。测试组件时，可以提供假的 service，控制返回数据和错误；测试 service 时，可以替换 HTTP 客户端或后端响应；测试表单时，可以直接检查 FormControl 的 value、valid 和 errors。强框架结构带来的不是“自动质量”，而是更容易建立稳定的测试入口。相反，如果组件里直接 new 依赖、直接读全局对象、把业务逻辑都塞进模板，Angular 的测试优势也会被你自己绕开。`,
      keywords: ["testing", "mock", "TestBed"],
      visual: { type: "flow", steps: [{ title: "component", text: "被测对象" }, { title: "mock service", text: "替换真实依赖" }, { title: "fixture", text: "驱动模板更新" }, { title: "assert", text: "验证 DOM 和状态" }] }
    },
    {
      id: "changedetection",
      nav: "变更检测",
      title: "变更检测决定状态变化后哪些模板需要重新检查",
      kicker: "change detection",
      lead: "页面更新不是凭空发生，框架要知道什么时候检查哪些绑定。",
      text: `Angular 传统上通过变更检测检查模板绑定是否需要更新。组件事件、异步任务、输入变化等都可能触发检查。signals 的引入让某些依赖关系可以表达得更细，但理解变更检测仍然重要：如果一个页面很大，频繁异步事件导致大量组件被检查，交互就可能变慢。优化通常不是盲目改策略，而是先看数据流、组件边界、列表规模和昂贵计算，再用 OnPush、track、signals 或拆分组件缩小更新影响范围。`,
      keywords: ["change detection", "OnPush", "track"],
      visual: { type: "cards", cards: [{ title: "触发", text: "事件、异步、输入变化。", tag: "trigger" }, { title: "检查", text: "模板绑定是否变化。", tag: "check" }, { title: "缩小范围", text: "OnPush、signals、拆组件。", tag: "optimize" }] }
    },
    {
      id: "architecture",
      nav: "架构边界",
      title: "Angular 适合把复杂业务拆成页面、领域 service 和共享基础设施",
      kicker: "application architecture",
      lead: "大型项目里，真正难的不是写组件，而是长期维护边界。",
      text: `一个比较健康的 Angular 应用，通常会把页面组件、展示组件、领域 service、API service、表单模型、路由守卫和共享 UI 分开。页面组件负责组合流程，展示组件负责输入输出，领域 service 负责业务规则，API service 负责和后端协议打交道。这样拆的好处是改一个表单校验规则，不会顺手影响路由；换一个接口字段，也不会让所有组件知道 HTTP 细节。Angular 的强约束正适合这种长期维护场景，但前提是团队真的愿意持续维护这些边界。`,
      keywords: ["architecture", "domain service", "boundary"],
      visual: { type: "flow", steps: [{ title: "page", text: "组合页面流程" }, { title: "presenter", text: "展示和输入输出" }, { title: "domain service", text: "业务规则" }, { title: "api service", text: "后端协议" }] }
    },
    {
      id: "summary",
      nav: "整体总结",
      title: "Angular 的优势和成本都来自完整框架与强约束",
      kicker: "summary",
      lead: "它把很多决定提前纳入框架，也把学习和治理成本提前摆出来。",
      text: `最后收一下：Angular 用组件类和模板组织 UI，用 dependency injection 管理依赖，用 service 承载跨组件业务能力，用 signals 表达响应式状态，用 Router 和 Forms 处理大型应用里的页面边界和输入状态。它的优势是统一、完整、可测试，适合长期维护和多人协作的大型项目；成本是概念多、约束强、学习曲线更陡。判断 Angular 是否合适，不是看它“重不重”，而是看项目是否真的需要这些内建结构，以及团队是否愿意遵守这套工程纪律。`,
      keywords: ["Angular", "DI", "Forms"],
      visual: { type: "cards", cards: [{ title: "完整", text: "路由、表单、DI、测试都有框架方案。", tag: "built-in" }, { title: "约束", text: "统一结构降低自由组合成本。", tag: "discipline" }, { title: "边界", text: "适合复杂应用和长期维护。", tag: "fit" }] }
    }
  ],
  research: {
    center: "Angular 如何通过完整框架、依赖注入、signals、路由和表单组织大型前端应用？",
    answers: ["组件类和模板共同描述 UI。", "依赖注入管理 service 和可替换依赖。", "signals 提供显式响应式状态模型。", "Router 和 Forms 是大型应用结构的重要内建能力。"],
    outOfScope: ["完整 Angular API 教程。", "Angular Material 深入。", "RxJS 全套操作符专题。"],
    sources: [["官方文档", "angular.dev Docs", "组件、模板、DI、signals、router、forms"], ["工程实践", "large scale Angular architecture", "service、测试和目录边界"], ["生态边界", "RxJS Observable", "异步数据和框架协作"]],
    risks: ["不要把 Angular 简化成重型 React。", "不要忽略 DI、Router、Forms 这些完整框架能力。"]
  },
  articleSections: [
    { title: "组件和模板", body: "Angular 组件由 TypeScript 类、模板和样式组成，模板把状态和行为绑定到页面。" },
    { title: "依赖注入和 service", body: "DI 让组件声明依赖，service 负责封装跨组件业务能力和外部通信。" },
    { title: "signals 响应式状态", body: "signal、computed 和 effect 让状态读取、派生和副作用关系更显式。" },
    { title: "路由和表单", body: "Router 管理 URL 与页面边界，Forms 管理输入值、校验和提交状态。" }
  ],
  articleSummary: "Angular 的核心是完整框架和强工程约束：它用组件模板、DI、service、signals、Router 和 Forms 共同组织大型应用。"
};
