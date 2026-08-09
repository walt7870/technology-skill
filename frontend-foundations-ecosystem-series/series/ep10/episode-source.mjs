export default {
  ep: "ep10",
  title: "Web 可访问性基础：语义、键盘与可感知界面",
  shortTitle: "Web 可访问性",
  subtitle: "a11y、keyboard、contrast、focus 与 ARIA",
  stageLabel: "HTML/CSS 地基 / 可访问性",
  articleFile: "10-web-accessibility-basics.md",
  pronunciation: "保留 accessibility、a11y、ARIA、focus、contrast、screen reader、WCAG、role 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期把可访问性从抽象口号落到页面检查：语义、键盘、焦点、颜色、文本和 ARIA。",
  scenes: [
    {
      id: "overview",
      nav: "本期内容",
      title: "可访问性是让更多人真正用得上页面",
      kicker: "accessibility / a11y",
      lead: "它不是额外善意，而是 Web 页面质量的一部分。",
      text: `这一期看 Web 可访问性基础。我们会把语义 HTML、键盘操作、焦点可见性、颜色对比、替代文本和 ARIA 放在一条检查线上。可访问性不是只服务某一类用户，它也会影响键盘用户、临时受限场景、低视力环境和自动化测试。能被更多方式使用的页面，通常也是更稳的页面。`,
      keywords: ["accessibility", "a11y", "keyboard", "ARIA"],
      visual: { type: "flow", steps: [
        { title: "语义", text: "元素角色和名称" },
        { title: "键盘", text: "不用鼠标也能操作" },
        { title: "感知", text: "文字、颜色和焦点可见" },
        { title: "验证", text: "工具检查加人工走查" }
      ] }
    },
    {
      id: "semantic",
      nav: "语义基础",
      title: "正确语义是可访问性的地基",
      kicker: "role / name",
      lead: "辅助技术需要知道元素是什么、叫什么、当前状态怎样。",
      text: `可访问性首先依赖语义。button、a、input、label、nav、main 这些原生元素会给浏览器和辅助技术提供角色、名称和结构。一个图标按钮如果没有文字，需要 aria-label 提供可访问名称；一个自定义开关如果没有状态，辅助技术就不知道它开着还是关着。先用原生元素，再补 ARIA。`,
      keywords: ["role", "name", "aria-label", "state"],
      visual: { type: "compare", items: [
        { title: "原生按钮", text: "自动有 role、键盘规则和名称来源。", tag: "native" },
        { title: "自定义控件", text: "需要补角色、名称、状态和键盘。", tag: "manual" }
      ] }
    },
    {
      id: "keyboard",
      nav: "键盘操作",
      title: "页面必须能用键盘走通",
      kicker: "Tab / Enter / Space",
      lead: "键盘是可访问性检查里最直接的一步。",
      text: `键盘检查很简单，也很有效。用 Tab 应该能按合理顺序到达可交互元素，焦点应该清楚可见，Enter 或 Space 应该能激活按钮，Escape 应该能关闭弹层。很多鼠标能用、键盘不能用的问题，根源都是用 div 模拟控件却没有补完整交互规则。`,
      keywords: ["Tab", "Enter", "Space", "Escape", "focus"],
      visual: { type: "cards", cards: [
        { title: "Tab order", text: "焦点顺序符合页面阅读路径。", tag: "navigation" },
        { title: "Activation", text: "Enter 和 Space 能触发控件。", tag: "keyboard" },
        { title: "Escape", text: "弹层和菜单可以退出。", tag: "modal" }
      ] }
    },
    {
      id: "focus",
      nav: "焦点可见",
      title: "焦点样式不能被随手删掉",
      kicker: "focus-visible",
      lead: "看得见当前在哪里，用户才能继续操作。",
      text: `焦点可见性经常被误伤。有些页面为了好看写 outline:none，却没有提供替代样式，键盘用户就像在黑暗里操作。更好的做法是使用 :focus-visible，为键盘焦点提供清楚的边框、背景或阴影，同时不打扰鼠标点击体验。焦点样式是导航线索，不是视觉瑕疵。`,
      keywords: ["focus-visible", "outline"],
      visual: { type: "code", code: `.button:focus-visible {
  outline: 3px solid #4dd4ff;
  outline-offset: 3px;
}`, title: "焦点样式", points: ["不要裸删 outline。", "用 focus-visible 区分键盘焦点。", "保证对比度和可见性。"] }
    },
    {
      id: "perceivable",
      nav: "可感知",
      title: "信息不能只靠颜色或图片传达",
      kicker: "contrast / alt text",
      lead: "用户需要能看清、听懂，或者通过替代方式获取信息。",
      text: `可感知意味着信息不能只靠单一感官。文字和背景要有足够对比度，错误状态不能只用红色表示，还要有文字说明。图片如果承载信息，需要 alt 文本；如果只是装饰，应该让辅助技术忽略。视频内容也要考虑字幕。可访问性经常不是复杂技术，而是把信息表达完整。`,
      keywords: ["contrast", "alt", "caption", "error text"],
      visual: { type: "cards", cards: [
        { title: "contrast", text: "文字和背景要清楚。", tag: "visual" },
        { title: "alt text", text: "信息图片提供替代文本。", tag: "image" },
        { title: "error", text: "错误要有文字说明。", tag: "form" }
      ] }
    },
    {
      id: "aria",
      nav: "ARIA 边界",
      title: "ARIA 是补充，不是替代 HTML",
      kicker: "ARIA",
      lead: "能用原生元素解决的问题，不要先上 ARIA。",
      text: `ARIA 可以补充浏览器无法从原生结构推断出的角色、名称和状态，但它不会自动补交互。给 div 加 role=button，并不会让它自动支持 Space 激活，也不会自动进入正确表单模型。常见原则是：能用原生 HTML，就先用原生；必须自定义时，再同时补 ARIA、键盘和状态同步。`,
      keywords: ["ARIA", "role", "state", "native"],
      visual: { type: "flow", steps: [
        { title: "先原生", text: "button、a、input" },
        { title: "再命名", text: "label 或 aria-label" },
        { title: "补状态", text: "expanded、selected" },
        { title: "补键盘", text: "完整交互规则" }
      ] }
    },
    {
      id: "summary",
      nav: "整体总结",
      title: "可访问性要靠结构和走查一起保证",
      kicker: "下一期：JavaScript 语言",
      lead: "工具能发现一部分问题，人也要真实走一遍。",
      text: `这一期收一下：可访问性从语义开始，用正确元素给浏览器角色和名称；用键盘走通主要流程，保证焦点可见；让文字、颜色、图片和错误信息可感知；ARIA 只在必要时补充，不替代原生 HTML。到这里，HTML 和 CSS 地基先告一段落。下一期进入 JavaScript 语言本身。`,
      keywords: ["a11y", "semantic", "keyboard"],
      visual: { type: "cards", cards: [
        { title: "结构", text: "语义、role、name。", tag: "semantic" },
        { title: "操作", text: "键盘、焦点、退出路径。", tag: "keyboard" },
        { title: "感知", text: "对比度、alt、字幕。", tag: "perceivable" }
      ] }
    }
  ],
  research: {
    center: "Web 可访问性基础怎样落到可验证的页面结构和交互检查？",
    answers: [
      "语义 HTML 如何提供角色、名称和结构。",
      "键盘操作和焦点可见性如何检查。",
      "颜色对比、替代文本和错误说明怎样影响可感知性。",
      "ARIA 的使用边界是什么。"
    ],
    outOfScope: [
      "完整 WCAG 条款逐条讲解。",
      "复杂无障碍组件模式完整实现。",
      "特定读屏软件的深度使用教程。"
    ],
    sources: [
      ["标准", "WCAG / WAI-ARIA", "可访问性原则和 ARIA 语义"],
      ["浏览器文档", "MDN Accessibility", "开发者解释和实践入口"],
      ["工具", "Chrome Accessibility panel / Lighthouse", "自动检查和证据"],
      ["实验", "键盘走查与按钮对照", "可复现演示"]
    ],
    risks: [
      "不要把可访问性当成上线前一次性扫分。",
      "不要用 ARIA 替代本来就适合的 HTML 元素。",
      "不要只依赖自动化工具，键盘和读屏语境仍需人工走查。"
    ]
  },
  articleSections: [
    { title: "语义是地基", body: "原生 HTML 元素会提供角色、名称和结构。自定义控件需要额外补齐这些信息。" },
    { title: "键盘能暴露很多问题", body: "Tab 顺序、焦点可见、Enter/Space 激活、Escape 退出，是最基本的人工走查路径。" },
    { title: "信息要可感知", body: "颜色对比、错误文字、图片 alt、视频字幕都会影响用户能否获取信息。" },
    { title: "ARIA 只做补充", body: "ARIA 可以补角色、名称和状态，但不会自动补键盘行为。优先使用原生元素。" }
  ],
  articleSummary: "Web 可访问性不是额外装饰，而是页面质量的一部分。结构正确、键盘可用、焦点可见、信息可感知，页面才真正可靠。"
};
