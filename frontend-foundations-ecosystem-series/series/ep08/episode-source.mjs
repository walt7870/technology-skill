export default {
  ep: "ep08",
  title: "CSS 布局系统：盒模型、Flex 与 Grid",
  shortTitle: "CSS 布局系统",
  subtitle: "box model、normal flow、Flexbox 与 Grid",
  stageLabel: "CSS 地基 / 布局",
  articleFile: "08-css-layout-flex-grid.md",
  pronunciation: "保留 box model、normal flow、Flexbox、Grid、block、inline、gap、container 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期把 CSS 布局从盒模型讲到 Flex 和 Grid，解释页面元素怎样占空间、排队、对齐和分区。",
  scenes: [
    {
      id: "overview",
      nav: "本期内容",
      title: "布局先解决元素怎样占空间",
      kicker: "box model / flow",
      lead: "看懂布局，要先看每个元素的盒子和它所在的排版流。",
      text: `这一期看 CSS 布局系统。我们会从盒模型开始，说明 content、padding、border、margin 怎样决定元素占用空间；再看 normal flow 里 block 和 inline 的排列；最后对比 Flexbox 和 Grid，什么时候用一维对齐，什么时候用二维网格。布局不是背属性，而是建立空间模型。`,
      keywords: ["box model", "normal flow", "Flexbox", "Grid"],
      visual: { type: "flow", steps: [
        { title: "盒子", text: "每个元素先形成 box" },
        { title: "文档流", text: "默认按规则排列" },
        { title: "Flex", text: "处理一维分布和对齐" },
        { title: "Grid", text: "处理二维区域" }
      ] }
    },
    {
      id: "box",
      nav: "盒模型",
      title: "盒模型决定元素的真实尺寸",
      kicker: "content / padding / border / margin",
      lead: "width 只是内容区还是整个盒子，取决于 box-sizing。",
      text: `盒模型把元素拆成 content、padding、border 和 margin。默认情况下，width 和 height 只描述 content 区域；加上 padding 和 border 后，元素实际占用会更大。很多项目会设置 box-sizing:border-box，让 width 包含 padding 和 border，这样组件尺寸更符合直觉。`,
      keywords: ["content", "padding", "border", "margin", "box-sizing"],
      visual: { type: "cards", cards: [
        { title: "content", text: "文字、图片和子元素所在区域。", tag: "inside" },
        { title: "padding / border", text: "内边距和边框扩大盒子。", tag: "box" },
        { title: "margin", text: "盒子和外部之间的距离。", tag: "outside" }
      ] }
    },
    {
      id: "flow",
      nav: "文档流",
      title: "normal flow 是布局的默认起点",
      kicker: "block / inline",
      lead: "多数页面先按普通文档流排列，再局部改变布局方式。",
      text: `normal flow 是浏览器默认布局规则。block 元素通常独占一行，从上到下排列；inline 元素在行内从左到右流动，像文字一样换行。理解默认流很重要，因为 Flex、Grid、position 都是在某个局部改变排列规则，而不是让整个页面从零开始。`,
      keywords: ["normal flow", "block", "inline"],
      visual: { type: "compare", items: [
        { title: "block", text: "从上到下排列，通常占满可用宽度。", tag: "vertical" },
        { title: "inline", text: "在行内流动，随文本换行。", tag: "text flow" }
      ] }
    },
    {
      id: "flex",
      nav: "Flexbox",
      title: "Flexbox 适合一维分布和对齐",
      kicker: "main axis / cross axis",
      lead: "导航栏、按钮组、卡片横排，通常先想到 Flex。",
      text: `Flexbox 主要解决一维布局。容器有 main axis 和 cross axis，子项可以沿主轴分布，也可以沿交叉轴对齐。比如导航栏两端对齐、按钮组间距一致、卡片在一行里自适应宽度，这些都很适合 Flex。它擅长处理一排或一列里的空间分配。`,
      keywords: ["Flexbox", "main axis", "cross axis", "gap"],
      visual: { type: "code", code: `.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}`, title: "一维对齐", points: ["main axis 控制主方向。", "align-items 控制交叉轴。", "gap 处理子项间距。"] }
    },
    {
      id: "grid",
      nav: "Grid",
      title: "Grid 适合二维区域划分",
      kicker: "rows / columns",
      lead: "当行和列都重要，就该考虑 Grid。",
      text: `Grid 主要解决二维布局。你可以同时定义 rows 和 columns，让内容落在明确的网格区域里。比如仪表盘、图片墙、页面主框架，行列关系都很重要，Grid 会比 Flex 更自然。一个简单判断是：只关心一条方向，用 Flex；同时关心行和列，用 Grid。`,
      keywords: ["Grid", "rows", "columns", "area"],
      visual: { type: "cards", cards: [
        { title: "header", text: "跨越整行。", tag: "row" },
        { title: "sidebar", text: "固定侧栏区域。", tag: "column" },
        { title: "content", text: "主内容网格。", tag: "area" }
      ] }
    },
    {
      id: "position",
      nav: "定位",
      title: "position 用来脱离或偏移常规布局",
      kicker: "relative / absolute / sticky",
      lead: "定位不是万能布局工具，它适合处理特殊位置关系。",
      text: `position 负责特殊位置关系。relative 可以在原位置基础上偏移，也能给 absolute 子元素提供定位上下文；absolute 会脱离普通文档流；fixed 固定在视口；sticky 在滚动中切换普通和固定状态。日常页面骨架优先用 flow、Flex 和 Grid，悬浮层、角标、吸顶再考虑定位。`,
      keywords: ["position", "relative", "absolute", "sticky"],
      visual: { type: "cards", cards: [
        { title: "relative", text: "保留原空间，可作为定位上下文。", tag: "context" },
        { title: "absolute", text: "脱离文档流，按上下文定位。", tag: "overlay" },
        { title: "sticky", text: "滚动到阈值后吸附。", tag: "scroll" }
      ] }
    },
    {
      id: "summary",
      nav: "整体总结",
      title: "布局选择取决于空间关系",
      kicker: "下一期：响应式",
      lead: "先看盒子，再看流，再选择 Flex、Grid 或定位。",
      text: `这一期可以这样收：盒模型决定元素占多大，normal flow 决定默认怎么排，Flexbox 处理一维分布和对齐，Grid 处理二维区域，position 处理特殊位置关系。写布局时先画空间关系，再选工具。下一期看响应式设计，页面怎样适配不同屏幕、输入方式和设备能力。`,
      keywords: ["layout", "Flexbox", "Grid"],
      visual: { type: "cards", cards: [
        { title: "盒子", text: "尺寸和间距。", tag: "box" },
        { title: "排列", text: "flow、Flex、Grid。", tag: "layout" },
        { title: "特殊位置", text: "position 处理脱离和吸附。", tag: "position" }
      ] }
    }
  ],
  research: {
    center: "CSS 怎样从盒模型、文档流到 Flex 和 Grid 完成页面布局？",
    answers: [
      "盒模型如何决定元素真实尺寸。",
      "normal flow 如何提供默认布局规则。",
      "Flexbox 和 Grid 的适用边界。",
      "position 应该解决哪些特殊位置问题。"
    ],
    outOfScope: [
      "复杂动画和滚动驱动动画。",
      "Container Query 的完整工程实践，留到响应式单集。",
      "浏览器布局引擎源码级细节。"
    ],
    sources: [
      ["规范", "CSS Box Model / Display / Flexbox / Grid", "布局机制基线"],
      ["浏览器文档", "MDN Layout / Flexbox / Grid", "开发者解释和示例"],
      ["工具", "Chrome DevTools Layout panel", "验证盒模型和网格"],
      ["实验", "工具栏和仪表盘布局示例", "可复现演示"]
    ],
    risks: [
      "不要把 position 当作普通页面布局的默认方案。",
      "不要用 Flex 硬做明显二维网格。",
      "不要忽略 box-sizing 对组件尺寸的影响。"
    ]
  },
  articleSections: [
    { title: "盒模型是尺寸基础", body: "content、padding、border、margin 决定元素真实占用空间。`box-sizing:border-box` 可以让组件尺寸更稳定。" },
    { title: "normal flow 是默认布局", body: "block 从上到下排列，inline 像文本一样在行内流动。很多布局问题要先理解默认流。" },
    { title: "Flex 解决一维对齐", body: "Flexbox 适合导航栏、按钮组、横向卡片等一排或一列的空间分配。" },
    { title: "Grid 解决二维区域", body: "Grid 适合行列同时重要的页面骨架、仪表盘和图片墙。" }
  ],
  articleSummary: "CSS 布局的选择取决于空间关系。先理解盒模型和文档流，再决定用 Flex、Grid 还是 position。"
};
