export default {
  ep: "ep05",
  title: "语义 HTML 与 DOM 结构",
  shortTitle: "语义 HTML 与 DOM",
  subtitle: "元素语义、文档层级与原生行为",
  stageLabel: "HTML 地基 / 语义与结构",
  articleFile: "05-semantic-html-dom-structure.md",
  pronunciation: "保留 HTML、DOM、button、div、role、label、main、nav、h1、aria-label 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期解释 HTML 元素语义怎样进入 DOM，并影响默认行为、键盘操作、搜索和辅助技术。",
  scenes: [
    {
      id: "overview",
      nav: "本期内容",
      title: "语义 HTML 决定浏览器怎样理解页面",
      kicker: "semantic HTML / DOM",
      lead: "同样是一个可点击区域，button 和 div 在 DOM、键盘和辅助技术里不是同一种东西。",
      text: `这一期看语义 HTML 怎样影响 DOM 结构、默认行为、搜索和辅助技术。我们会用同一个“加入购物车”控件比较 button 和 div：视觉可以做得很像，但浏览器理解到的角色、键盘焦点、默认激活和表单关系会不一样。前四集把浏览器、平台语言和 DevTools 证据链铺好了，从这一期开始进入 HTML 与 CSS 地基。`,
      keywords: ["semantic HTML", "DOM", "button", "div"],
      visual: { type: "compare", items: [
        { title: "button", text: "自带按钮语义、焦点和键盘激活。", tag: "native control" },
        { title: "div", text: "只是普通容器，外观相似不等于语义相同。", tag: "generic container" }
      ] }
    },
    {
      id: "elements",
      nav: "元素语义",
      title: "元素名会进入浏览器的文档模型",
      kicker: "h1 / nav / main / button",
      lead: "元素名不是给人看的标签，它会成为浏览器理解文档的入口。",
      text: `HTML 元素名会进入浏览器的文档模型。h1 表示页面主标题，nav 表示导航区域，main 表示主要内容，button 表示可以触发动作的按钮。它们被解析成 DOM 节点以后，不只保留标签名字，还带着浏览器定义好的含义和默认行为。用正确元素写结构，页面就更容易被浏览器、搜索引擎和辅助技术读懂。`,
      keywords: ["h1", "nav", "main", "button"],
      visual: { type: "code", code: `<header>
  <nav>商品分类</nav>
</header>
<main>
  <h1>商品详情</h1>
  <button type="button">加入购物车</button>
</main>`, title: "DOM 结构", points: ["header、nav、main 建立区域。", "h1 提供页面主标题。", "button 提供原生按钮语义。"] }
    },
    {
      id: "native",
      nav: "原生行为",
      title: "原生控件自带键盘和交互规则",
      kicker: "focus / Enter / Space",
      lead: "按钮、链接和输入框不是空白盒子，它们有浏览器内置规则。",
      text: `原生控件自带交互规则。button 可以被 Tab 聚焦，可以用 Enter 或 Space 激活，也能自然参与表单。a 元素有跳转语义，input 会进入表单数据。你当然可以给 div 加 click 事件，但这只补上鼠标点击。键盘焦点、默认激活、可访问名称和表单关系，都需要额外处理。`,
      keywords: ["focus", "Enter", "Space", "form"],
      visual: { type: "cards", cards: [
        { title: "Tab focus", text: "button 自动进入焦点顺序。", tag: "keyboard" },
        { title: "Enter / Space", text: "浏览器提供默认激活。", tag: "activation" },
        { title: "form relation", text: "表单控件能参与提交与校验。", tag: "native" }
      ] }
    },
    {
      id: "accessible",
      nav: "可访问名称",
      title: "语义会影响辅助技术读到什么",
      kicker: "role / name / aria-label",
      lead: "读屏软件需要知道元素是什么、叫什么、能不能操作。",
      text: `辅助技术读取的不是截图，而是浏览器暴露出来的可访问性信息。一个 button 里写着“加入购物车”，通常能得到按钮角色和可访问名称。如果换成 div，再只靠 CSS 做成按钮样式，辅助技术可能只读到普通文本。aria-label 可以补充名称，role 可以补充角色，但它们适合修补特殊情况，日常页面优先使用正确的原生元素。`,
      keywords: ["role", "name", "aria-label"],
      visual: { type: "compare", items: [
        { title: "button", text: "role: button，name: 加入购物车。", tag: "semantic" },
        { title: "div", text: "role 缺失时只像一段可点击文本。", tag: "needs repair" }
      ] }
    },
    {
      id: "document",
      nav: "文档层级",
      title: "标题和区域决定页面骨架",
      kicker: "heading / landmark",
      lead: "页面不只是控件集合，还要有可导航的文档层级。",
      text: `语义 HTML 还决定页面骨架。标题层级让人和机器知道内容分组，header、nav、main、aside、footer 这类区域元素让页面出现可导航的 landmark。一个页面如果只用 div 堆出视觉卡片，屏幕上也许很像，但 DOM 里缺少结构线索，搜索、快捷导航和维护都会变差。`,
      keywords: ["heading", "landmark", "main", "nav"],
      visual: { type: "flow", steps: [
        { title: "header", text: "品牌和全局入口" },
        { title: "nav", text: "导航链接组" },
        { title: "main", text: "当前页面主内容" },
        { title: "footer", text: "补充信息" }
      ] }
    },
    {
      id: "devtools",
      nav: "验证方法",
      title: "用 DevTools 验证语义结果",
      kicker: "Elements / Accessibility",
      lead: "语义不是凭感觉判断，可以在浏览器里看到证据。",
      text: `验证语义时，可以先在 Elements 里看 DOM 结构，再看 Accessibility 信息里的 role 和 name。按钮是否有按钮角色，链接是否有可访问名称，标题层级是否跳级，都能被检查出来。这个动作很适合写页面时顺手做：先让结构正确，再写 CSS，再加 JavaScript。`,
      keywords: ["Elements", "Accessibility", "role", "name"],
      visual: { type: "cards", cards: [
        { title: "Elements", text: "确认 DOM 节点和嵌套关系。", tag: "structure" },
        { title: "Accessibility", text: "查看 role、name 和状态。", tag: "a11y" },
        { title: "Keyboard", text: "用 Tab、Enter、Space 走一遍。", tag: "behavior" }
      ] }
    },
    {
      id: "summary",
      nav: "整体总结",
      title: "语义 HTML 是页面可理解性的起点",
      kicker: "下一期：表单模型",
      lead: "结构先正确，样式和脚本才有可靠的落点。",
      text: `现在把这一期收回来：语义 HTML 通过元素名、文档层级和原生控件行为，让浏览器理解页面是什么、哪里是主要内容、哪些东西可以操作。button 和 div 的区别不在外观，而在 DOM 语义、键盘规则和辅助技术信息。下一期继续看 HTML 表单模型，浏览器怎样处理 label、输入控件、提交和原生校验。`,
      keywords: ["semantic HTML", "form"],
      visual: { type: "cards", cards: [
        { title: "结构", text: "h1、nav、main 建立文档骨架。", tag: "DOM" },
        { title: "行为", text: "button、a、input 自带浏览器规则。", tag: "native" },
        { title: "可理解", text: "role、name、landmark 进入可访问性信息。", tag: "a11y" }
      ] }
    }
  ],
  research: {
    center: "语义 HTML 怎样通过 DOM 结构、默认行为和可访问性信息影响浏览器理解页面？",
    answers: [
      "元素名如何表达内容角色和文档区域。",
      "button、a、input 等原生元素如何携带默认交互规则。",
      "button 与可点击 div 的语义、键盘和辅助技术差异。",
      "如何用 DevTools 和键盘操作验证语义结果。"
    ],
    outOfScope: [
      "表单提交、校验和 autocomplete 的完整机制，留到 EP06。",
      "ARIA 的复杂模式和组件库实践，留到 EP10。",
      "SEO 排名策略，本集只讲机器可理解的结构基线。"
    ],
    sources: [
      ["规范", "WHATWG HTML Living Standard", "元素语义、解析和原生行为基线"],
      ["规范", "WAI-ARIA / Accessible Name", "role、name 与辅助技术语境"],
      ["浏览器文档", "MDN HTML elements / Accessibility", "开发者解释和验证入口"],
      ["实验", "button 与 div 的键盘和 Accessibility 对照", "本集可复现证据"]
    ],
    risks: [
      "不要把语义 HTML 简化成 SEO 技巧；它首先是浏览器和辅助技术理解页面的结构。",
      "不要把 ARIA 当成替代 HTML 的常规方案；优先使用原生元素。",
      "不要只看视觉外观判断控件是否正确；必须验证键盘和可访问名称。"
    ]
  },
  articleSections: [
    { title: "元素语义会进入 DOM", body: "HTML 元素名不只是给开发者看的标签。`h1`、`nav`、`main`、`button` 会被浏览器解析成 DOM 节点，并携带对应含义。" },
    { title: "原生控件自带行为", body: "`button` 能被键盘聚焦和激活，`a` 有跳转语义，`input` 能参与表单数据。用 `div` 模拟这些控件时，需要额外补齐键盘、角色和状态。" },
    { title: "语义影响辅助技术", body: "辅助技术读取的是浏览器暴露的语义信息。正确元素通常能自然得到 role 和 name；纯视觉模拟的控件很容易丢失这些信息。" },
    { title: "验证语义结果", body: "可以在 DevTools 的 Elements 和 Accessibility 信息里查看 DOM、role、name，再用 Tab、Enter、Space 实际走一遍键盘交互。" }
  ],
  articleSummary: "语义 HTML 是页面可理解性的起点。先用正确元素建立结构，再写 CSS 和 JavaScript，页面才会在视觉、键盘和辅助技术里都更可靠。"
};
