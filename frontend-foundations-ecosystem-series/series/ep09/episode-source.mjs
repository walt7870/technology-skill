export default {
  ep: "ep09",
  title: "响应式设计：视口、媒体查询与容器查询",
  shortTitle: "响应式设计",
  subtitle: "viewport、media query、container query 与流式布局",
  stageLabel: "CSS 地基 / 响应式",
  articleFile: "09-responsive-design.md",
  pronunciation: "保留 viewport、media query、container query、rem、clamp、mobile first、DPR 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期解释响应式设计怎样让同一套页面适应不同屏幕、窗口、输入方式和组件容器。",
  scenes: [
    {
      id: "overview",
      nav: "本期内容",
      title: "响应式设计处理的是环境变化",
      kicker: "viewport / media query",
      lead: "屏幕宽度只是其中一个变量，输入方式和容器空间也会影响界面。",
      text: `这一期看响应式设计。我们会从 viewport 讲起，说明页面怎样知道当前可用空间；再看流式尺寸、media query 和 container query，最后补上图片、字体和触控目标。响应式不是给手机单独做一版页面，而是让布局、内容和交互在不同环境里保持可用。`,
      keywords: ["viewport", "media query", "container query", "responsive"],
      visual: { type: "flow", steps: [
        { title: "环境", text: "视口、容器、输入方式" },
        { title: "规则", text: "媒体和容器查询" },
        { title: "布局", text: "流式尺寸和断点" },
        { title: "体验", text: "图片、字体和触控" }
      ] }
    },
    {
      id: "viewport",
      nav: "视口",
      title: "viewport 决定页面可用窗口",
      kicker: "viewport meta",
      lead: "移动端页面先要告诉浏览器按设备宽度布局。",
      text: `viewport 是页面布局面对的可见区域。移动浏览器如果没有正确的 viewport meta，可能会用一个虚拟宽度缩放整页，导致文字和布局都不自然。常见设置 width=device-width, initial-scale=1，会让 CSS 像素和设备视口建立合理关系。响应式的第一步，是让页面拿到真实的布局窗口。`,
      keywords: ["viewport", "device-width", "initial-scale"],
      visual: { type: "code", code: `<meta
  name="viewport"
  content="width=device-width, initial-scale=1">`, title: "移动端基线", points: ["按设备宽度布局。", "避免整页缩放。", "后续断点才有意义。"] }
    },
    {
      id: "fluid",
      nav: "流式尺寸",
      title: "先让布局自然伸缩，再设置断点",
      kicker: "percent / rem / clamp",
      lead: "好的响应式不是到处写断点，而是默认就能伸缩。",
      text: `响应式布局应该先尽量流式。宽度可以用百分比、max-width 和 minmax，间距和字体可以用 rem，标题字号可以用 clamp 在范围内变化。断点不是补丁越多越好，而是在布局自然伸缩到某个临界点时，切换排列方式。先流式，再断点，页面会更稳。`,
      keywords: ["percent", "rem", "clamp", "max-width"],
      visual: { type: "cards", cards: [
        { title: "max-width", text: "限制大屏阅读宽度。", tag: "container" },
        { title: "rem", text: "跟随根字号和用户偏好。", tag: "scale" },
        { title: "clamp", text: "在最小和最大值之间流动。", tag: "fluid" }
      ] }
    },
    {
      id: "media",
      nav: "媒体查询",
      title: "media query 根据设备环境切换规则",
      kicker: "min-width / pointer",
      lead: "断点可以看宽度，也可以看输入能力。",
      text: `media query 可以根据视口宽度、方向、分辨率、是否偏好减少动画、输入指针是否精细等条件切换样式。最常见的是 min-width 断点，比如窄屏单列，宽屏双列。更细一点，可以用 pointer 判断鼠标和触控，用 prefers-reduced-motion 尊重用户的动效偏好。`,
      keywords: ["media query", "min-width", "pointer", "prefers-reduced-motion"],
      visual: { type: "code", code: `@media (min-width: 768px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  * { animation: none; }
}`, title: "环境条件", points: ["宽度断点切换布局。", "用户偏好影响动效。", "输入方式影响交互尺寸。"] }
    },
    {
      id: "container",
      nav: "容器查询",
      title: "container query 让组件响应自己的空间",
      kicker: "container query",
      lead: "同一个组件放在侧栏和主栏，应该按容器宽度变化。",
      text: `media query 看的是视口，container query 看的是组件所在容器。一个商品卡片放在主内容区可能横向展示，放在侧栏就应该变成纵向。过去这类逻辑常靠页面断点绕，现在可以让组件根据自己的容器尺寸调整样式。组件化时代，container query 会让响应式更贴近真实复用方式。`,
      keywords: ["container query", "component", "container"],
      visual: { type: "compare", items: [
        { title: "media query", text: "根据整个 viewport 切换。", tag: "page" },
        { title: "container query", text: "根据组件容器空间切换。", tag: "component" }
      ] }
    },
    {
      id: "assets",
      nav: "资源适配",
      title: "图片和字体也要响应环境",
      kicker: "srcset / DPR",
      lead: "布局变了，资源策略也要跟着变。",
      text: `响应式不只包括布局。图片可以用 srcset 和 sizes 给不同 DPR 和宽度选择合适资源，避免小屏下载过大的图。字体要考虑可读性，行长不能无限变长，触控目标也不能太小。真正好的响应式，是布局、资源和交互一起适配，而不是只把卡片挤成一列。`,
      keywords: ["srcset", "sizes", "DPR", "touch target"],
      visual: { type: "cards", cards: [
        { title: "image", text: "按宽度和 DPR 选择资源。", tag: "srcset" },
        { title: "text", text: "控制字号、行高和行长。", tag: "readability" },
        { title: "touch", text: "保证按钮和链接足够可点。", tag: "input" }
      ] }
    },
    {
      id: "summary",
      nav: "整体总结",
      title: "响应式是让页面适应使用环境",
      kicker: "下一期：可访问性",
      lead: "从视口到容器，从布局到资源，都要围绕可用性调整。",
      text: `这一期的结论是：viewport 给页面正确的可用窗口，流式尺寸让布局自然伸缩，media query 根据设备和用户偏好切换规则，container query 让组件响应自己的容器。图片、字体和触控目标也要一起考虑。下一期看可访问性，把键盘、语义、颜色和辅助技术串成一套检查方法。`,
      keywords: ["responsive", "viewport", "container query"],
      visual: { type: "cards", cards: [
        { title: "页面", text: "viewport 和 media query。", tag: "screen" },
        { title: "组件", text: "container query。", tag: "container" },
        { title: "体验", text: "资源、文字和触控。", tag: "usable" }
      ] }
    }
  ],
  research: {
    center: "响应式设计怎样让页面适应不同视口、容器和输入环境？",
    answers: [
      "viewport meta 为什么是移动端布局基础。",
      "流式尺寸和断点如何配合。",
      "media query 和 container query 的职责区别。",
      "图片、字体和触控目标如何参与响应式体验。"
    ],
    outOfScope: [
      "完整设计系统断点策略。",
      "多端原生应用适配。",
      "复杂图片 CDN 转码策略。"
    ],
    sources: [
      ["规范", "CSS Media Queries / Container Queries", "响应式条件基线"],
      ["浏览器文档", "MDN Responsive design / srcset", "开发者解释和示例"],
      ["规范", "HTML viewport meta / images", "视口和响应式图片"],
      ["实验", "卡片组件在主栏和侧栏对照", "可复现演示"]
    ],
    risks: [
      "不要把响应式简化为几个屏幕宽度断点。",
      "不要忽略触控、动效偏好和文字可读性。",
      "不要让小屏下载不必要的大图。"
    ]
  },
  articleSections: [
    { title: "viewport 是移动端基线", body: "`width=device-width, initial-scale=1` 让页面按真实设备视口布局，后续响应式规则才有意义。" },
    { title: "先流式，再断点", body: "百分比、`max-width`、`rem`、`clamp` 能让页面自然伸缩。断点用于临界点切换布局，不是越多越好。" },
    { title: "media query 看环境", body: "媒体查询可以根据宽度、输入方式、动效偏好等条件切换样式。" },
    { title: "container query 看组件空间", body: "容器查询让组件根据自己的容器尺寸变化，更适合组件复用场景。" }
  ],
  articleSummary: "响应式设计不是手机另做一版，而是让布局、资源和交互根据使用环境自然变化。"
};
