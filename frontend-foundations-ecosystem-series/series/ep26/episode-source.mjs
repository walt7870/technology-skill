export default {
  ep: "ep26",
  title: "前端测试分层：单元、组件、集成、E2E 与视觉回归",
  shortTitle: "前端测试分层",
  subtitle: "unit test、component test、integration、E2E、visual regression",
  stageLabel: "质量与交付 / 测试",
  articleFile: "26-frontend-testing-layers.md",
  pronunciation: "保留 unit test、component test、integration test、E2E、visual regression、mock、CI 等术语原始拼写。",
  articleIntro: "这期解释前端测试为什么要分层，以及不同测试层分别提供什么证据。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "测试分层让不同风险在合适位置被发现", kicker: "testing layers", lead: "不是所有问题都适合用同一种测试抓。", text: `这一期看前端测试分层。我们会讲 unit test 验证小逻辑，component test 验证组件交互，integration test 验证模块协作，E2E test 验证真实用户路径，visual regression 验证界面变化。重点是理解每层测试的速度、成本、稳定性和覆盖范围，而不是堆满测试名词。`, keywords: ["unit test", "component test", "E2E", "visual regression"], visual: { type: "flow", steps: [{ title: "unit", text: "小逻辑" }, { title: "component", text: "组件交互" }, { title: "integration", text: "模块协作" }, { title: "E2E", text: "用户路径" }] } },
    { id: "unit", nav: "单元测试", title: "unit test 适合验证纯逻辑和边界条件", kicker: "unit test", lead: "它反馈快，失败原因通常也最清楚。", text: `格式化价格、权限判断、日期转换、数据归一化，这些小函数很适合 unit test。单元测试不追求模拟整个浏览器世界，而是用明确输入和断言验证输出。它适合覆盖边界条件，也适合在重构时告诉你核心逻辑有没有被改坏。`, keywords: ["unit test", "assertion", "edge case"], visual: { type: "code", code: `expect(canEdit({ role: "admin" })).toBe(true);`, title: "小逻辑快速反馈", points: ["输入明确。", "断言直接。", "失败定位清楚。"] } },
    { id: "component", nav: "组件测试", title: "component test 验证组件在用户操作下的表现", kicker: "component test", lead: "组件不只是函数输出，还包含状态、事件和可访问交互。", text: `组件测试会渲染组件，模拟点击、输入和键盘操作，再断言界面变化。比如点击展开按钮后内容是否出现，输入非法邮箱是否显示错误提示。组件测试比单元测试更接近用户，但仍然比完整浏览器路径轻。`, keywords: ["component test", "event", "a11y"], visual: { type: "flow", steps: [{ title: "render", text: "渲染组件" }, { title: "user event", text: "模拟操作" }, { title: "assert UI", text: "检查界面反馈" }] } },
    { id: "integration", nav: "集成测试", title: "integration test 关注多个模块能不能协作", kicker: "integration", lead: "很多缺陷不在单个函数里，而在连接处。", text: `数据获取、路由跳转、状态缓存和组件展示组合起来，才是一个功能。集成测试会检查这些模块连起来是否符合预期。它经常需要 mock 网络或测试数据库，也需要控制测试范围，避免变成慢而脆的大杂烩。`, keywords: ["integration test", "mock", "module"], visual: { type: "cards", cards: [{ title: "路由", text: "进入正确页面。", tag: "route" }, { title: "数据", text: "请求和缓存。", tag: "data" }, { title: "组件", text: "展示结果。", tag: "view" }] } },
    { id: "e2e", nav: "E2E", title: "E2E test 验证真实用户路径", kicker: "E2E", lead: "它覆盖面大，但成本和不稳定性也更高。", text: `E2E 测试会在真实浏览器里模拟用户：登录、搜索、下单、提交表单。它能发现跨页面、跨服务、跨浏览器的问题，但运行慢、维护成本高，也容易受环境波动影响。适合覆盖少量关键路径，而不是替代所有低层测试。`, keywords: ["E2E", "browser", "critical path"], visual: { type: "flow", steps: [{ title: "打开页面", text: "真实浏览器" }, { title: "执行操作", text: "像用户一样点击输入" }, { title: "检查结果", text: "验证关键路径" }] } },
    { id: "visual", nav: "视觉回归", title: "visual regression 捕捉截图层面的 UI 变化", kicker: "visual regression", lead: "有些问题代码能跑，但界面已经歪了。", text: `视觉回归会对关键页面或组件截图，并和基线图片比较。它适合发现布局错位、颜色异常、文字溢出和响应式断点问题。视觉测试需要控制字体、视口、动画和数据，否则误报会很多。它补的是“看起来是否仍然正确”这层证据。`, keywords: ["visual regression", "screenshot", "baseline"], visual: { type: "cards", cards: [{ title: "baseline", text: "已有正确截图。", tag: "base" }, { title: "diff", text: "比较像素差异。", tag: "compare" }, { title: "review", text: "人工确认变化。", tag: "QA" }] } },
    { id: "summary", nav: "整体总结", title: "测试策略是速度、成本和证据的平衡", kicker: "下一期：性能工程", lead: "低层测试给快速反馈，高层测试验证真实路径。", text: `这一期收一下：unit test 验证小逻辑；component test 验证组件交互；integration test 验证模块协作；E2E test 覆盖关键用户路径；visual regression 检查截图层面的 UI 变化。好的测试组合不是越多越好，而是让重要风险在合适层级被发现。下一期看 Web 性能工程。`, keywords: ["testing", "performance", "CI"], visual: { type: "cards", cards: [{ title: "快", text: "unit / component。", tag: "fast" }, { title: "准", text: "integration。", tag: "connect" }, { title: "真", text: "E2E / visual。", tag: "real" }] } }
  ],
  research: { center: "前端测试为什么要分层，各层测试分别提供什么证据？", answers: ["单元测试提供小逻辑快速反馈。", "组件测试验证交互表现。", "集成测试关注模块协作。", "E2E 和视觉回归覆盖真实路径和界面变化。"], outOfScope: ["具体测试工具 API 教程。", "测试覆盖率 KPI 深挖。", "后端契约测试专题。"], sources: [["测试工具", "Vitest / Testing Library / Playwright", "常见测试层"], ["工程实践", "test pyramid", "速度与成本权衡"], ["UI QA", "visual regression", "截图基线"]], risks: ["不要暗示 E2E 越多越好。", "不要把视觉回归当成自动审美。"] },
  articleSections: [{ title: "单元与组件测试", body: "单元测试快，组件测试更接近用户交互。" }, { title: "集成测试", body: "集成测试关注多个模块的连接处。" }, { title: "E2E", body: "E2E 覆盖关键用户路径，但成本更高。" }, { title: "视觉回归", body: "截图对比补充界面层证据。" }],
  articleSummary: "前端测试分层的核心是把风险放到合适层级验证，用速度、成本和证据构成可维护的测试策略。"
};
