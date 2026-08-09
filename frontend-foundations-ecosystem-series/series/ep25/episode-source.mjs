export default {
  ep: "ep25",
  title: "前端应用层架构：路由、数据获取、状态管理与表单",
  shortTitle: "前端应用层架构",
  subtitle: "router、data fetching、state management、form",
  stageLabel: "框架与架构 / 应用",
  articleFile: "25-frontend-application-architecture.md",
  pronunciation: "保留 router、route、data fetching、cache、state management、form、URL 等术语原始拼写。",
  articleIntro: "这期解释 UI 框架之外，前端应用还需要哪些应用层能力，以及它们怎样协作。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "应用层架构把页面、数据、状态和提交串起来", kicker: "application architecture", lead: "框架负责 UI，但一个应用还要处理 URL、请求、缓存和表单。", text: `这一期看前端应用层架构。我们会讲路由怎样把 URL 映射到页面，数据获取怎样处理请求和缓存，状态管理怎样区分本地状态和共享状态，表单怎样完成输入、校验和提交，以及这些能力如何形成一条用户操作链路。`, keywords: ["router", "data fetching", "state management", "form"], visual: { type: "flow", steps: [{ title: "URL", text: "进入页面" }, { title: "data", text: "获取和缓存" }, { title: "state", text: "驱动界面" }, { title: "form", text: "提交变化" }] } },
    { id: "router", nav: "路由", title: "路由把 URL 变成页面状态", kicker: "router", lead: "URL 不只是地址栏文字，它是应用状态的一部分。", text: `前端路由会根据路径、参数和查询字符串决定显示哪个页面。商品详情页里的 id，搜索页里的 keyword，分页里的 page，都可以来自 URL。好的路由设计让页面可分享、可刷新、可回退，也让数据请求和权限判断有清楚入口。`, keywords: ["router", "URL", "route params"], visual: { type: "flow", steps: [{ title: "/products/42", text: "路径参数" }, { title: "ProductPage", text: "匹配页面" }, { title: "load product", text: "按 id 请求数据" }] } },
    { id: "data", nav: "数据获取", title: "数据获取要处理加载、错误、缓存和重新验证", kicker: "data fetching", lead: "请求不是发出去就结束了，界面还要面对各种中间状态。", text: `一次数据请求至少有 loading、success、error 三种状态。真实应用还会有缓存、重试、取消请求、后台重新验证和并发更新。把这些状态散落在组件里，项目很快会变乱；用清楚的数据获取层，可以让页面知道什么时候展示骨架屏、错误提示和最新数据。`, keywords: ["loading", "error", "cache", "revalidate"], visual: { type: "cards", cards: [{ title: "loading", text: "展示等待状态。", tag: "pending" }, { title: "error", text: "给出恢复路径。", tag: "fail" }, { title: "cache", text: "复用已有结果。", tag: "speed" }] } },
    { id: "state", nav: "状态管理", title: "状态管理先区分本地状态、共享状态和服务端状态", kicker: "state management", lead: "不是所有状态都该放进全局 store。", text: `输入框内容和弹窗开关通常是本地状态。登录用户、主题、购物车可能是跨组件共享状态。接口返回的数据更像服务端状态，需要缓存、同步和失效策略。先分类，再决定放在哪里，比一开始就引入大型状态库更可靠。`, keywords: ["local state", "shared state", "server state"], visual: { type: "cards", cards: [{ title: "local", text: "只影响当前组件。", tag: "small" }, { title: "shared", text: "多个组件共同使用。", tag: "global" }, { title: "server", text: "来自接口并需要同步。", tag: "remote" }] } },
    { id: "form", nav: "表单", title: "表单是输入、校验、提交和反馈的完整流程", kicker: "form", lead: "表单看起来普通，却是应用复杂度集中区。", text: `表单要处理默认值、输入状态、即时校验、提交中、服务端错误和成功反馈。前端校验能提高体验，但不能替代服务端校验。复杂表单还要考虑可访问性、键盘操作、错误定位和草稿保存。表单架构好不好，用户很快就能感受到。`, keywords: ["form", "validation", "submit"], visual: { type: "flow", steps: [{ title: "输入", text: "用户编辑" }, { title: "校验", text: "本地提示" }, { title: "提交", text: "请求服务端" }, { title: "反馈", text: "成功或错误" }] } },
    { id: "chain", nav: "链路协作", title: "一次用户操作会穿过路由、数据、状态和表单", kicker: "user flow", lead: "应用架构的好坏，最终体现在链路是否顺。", text: `比如用户打开商品编辑页：路由解析 id，数据层请求商品，组件状态展示编辑界面，表单管理输入和校验，提交后更新服务端，再让缓存失效或刷新页面数据。每一层边界清楚，问题就容易定位；边界混乱，任何小改动都可能牵一大片。`, keywords: ["user flow", "cache invalidation", "submit"], visual: { type: "flow", steps: [{ title: "route id", text: "确定资源" }, { title: "fetch", text: "读取数据" }, { title: "edit", text: "本地修改" }, { title: "submit", text: "提交并刷新缓存" }] } },
    { id: "summary", nav: "整体总结", title: "应用层架构让 UI 框架真正落到业务流程里", kicker: "下一期：测试分层", lead: "页面不是孤立组件，而是一条可验证的用户链路。", text: `这一期收一下：路由把 URL 映射到页面状态；数据获取处理加载、错误、缓存和重新验证；状态管理要区分本地、共享和服务端状态；表单串起输入、校验、提交和反馈；这些能力共同组成用户操作链路。下一期进入质量与交付批次，从前端测试分层开始。`, keywords: ["router", "state", "test"], visual: { type: "cards", cards: [{ title: "入口", text: "URL 和路由。", tag: "route" }, { title: "数据", text: "请求和缓存。", tag: "data" }, { title: "动作", text: "表单和提交。", tag: "flow" }] } }
  ],
  research: { center: "前端应用层架构如何组织路由、数据、状态和表单？", answers: ["路由把 URL 映射为页面状态。", "数据获取层处理请求状态和缓存。", "状态管理先分类再选工具。", "表单是输入到提交的完整流程。"], outOfScope: ["具体路由库 API。", "复杂状态库源码。", "后端接口设计专题。"], sources: [["框架生态", "Router / data fetching docs", "应用层能力"], ["Web 基础", "URL / HTTP / forms", "链路基础"], ["工程实践", "state classification", "状态管理边界"]], risks: ["不要把状态全部推给全局 store。", "不要只讲库名，要讲链路职责。"] },
  articleSections: [{ title: "路由", body: "路由让 URL 成为页面状态入口。" }, { title: "数据获取", body: "请求要处理加载、错误、缓存和重新验证。" }, { title: "状态管理", body: "先区分本地状态、共享状态和服务端状态。" }, { title: "表单流程", body: "表单包含输入、校验、提交和反馈。" }],
  articleSummary: "前端应用层架构把组件放进真实用户链路：URL 进入页面，数据驱动界面，状态组织变化，表单完成提交。"
};
