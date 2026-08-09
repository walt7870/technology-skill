export default {
  ep: "ep07",
  title: "CSS 层叠、选择器与样式计算",
  shortTitle: "CSS 层叠规则",
  subtitle: "cascade、specificity、inheritance 与 computed style",
  stageLabel: "CSS 地基 / 层叠与计算",
  articleFile: "07-css-cascade-specificity.md",
  pronunciation: "保留 CSS、cascade、specificity、inheritance、computed style、selector、class、inline 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期解释 CSS 为什么会覆盖来覆盖去，以及浏览器最终怎样算出一个元素的 computed style。",
  scenes: [
    {
      id: "overview",
      nav: "本期内容",
      title: "CSS 不是谁写在后面谁一定赢",
      kicker: "cascade / specificity",
      lead: "样式冲突背后有一套明确的排序规则。",
      text: `这一期看 CSS 层叠、选择器优先级、继承和最终样式计算。我们会从一个按钮颜色被覆盖的问题开始，拆开浏览器判断样式的顺序：来源、重要性、选择器 specificity、出现顺序，再到继承和 computed style。学会这套规则，调样式时就不会靠玄学试错。`,
      keywords: ["CSS", "cascade", "specificity", "computed style"],
      visual: { type: "flow", steps: [
        { title: "来源", text: "浏览器、用户、作者样式" },
        { title: "权重", text: "important 与优先级" },
        { title: "顺序", text: "同级规则后写覆盖先写" },
        { title: "计算", text: "得到 computed style" }
      ] }
    },
    {
      id: "sources",
      nav: "样式来源",
      title: "层叠先比较样式来自哪里",
      kicker: "user agent / author",
      lead: "浏览器默认样式、页面样式和用户样式不是同一层。",
      text: `CSS 层叠首先比较样式来源。浏览器有 user agent stylesheet，比如 button 默认有边框，链接默认是蓝色。开发者写的是 author stylesheet。用户也可能通过浏览器或辅助工具提供自己的样式。多数日常问题发生在作者样式内部，但知道来源层级很重要，因为它解释了为什么页面没写样式时也有默认表现。`,
      keywords: ["user agent", "author", "stylesheet"],
      visual: { type: "cards", cards: [
        { title: "user agent", text: "浏览器默认样式。", tag: "default" },
        { title: "author", text: "页面和组件写的样式。", tag: "app" },
        { title: "user", text: "用户侧偏好或辅助样式。", tag: "preference" }
      ] }
    },
    {
      id: "specificity",
      nav: "选择器权重",
      title: "specificity 决定同来源规则谁更强",
      kicker: "id / class / element",
      lead: "选择器越具体，越可能覆盖更宽泛的规则。",
      text: `在同一来源里，选择器 specificity 会参与比较。id 选择器通常比 class 强，class、属性和伪类比元素选择器强。比如 .primary 比 button 更具体，#submit 又比 .primary 更具体。这里不要把优先级背成魔法数字，真正要记住的是：样式越依赖很强的选择器，后续维护越难。`,
      keywords: ["specificity", "id", "class", "selector"],
      visual: { type: "compare", items: [
        { title: "button", text: "元素选择器，范围宽，权重低。", tag: "element" },
        { title: ".primary", text: "类选择器，更具体，更容易覆盖。", tag: "class" }
      ] }
    },
    {
      id: "order",
      nav: "出现顺序",
      title: "同级规则最后出现的生效",
      kicker: "source order",
      lead: "当来源和优先级相同，顺序才成为胜负手。",
      text: `如果来源、重要性和 specificity 都一样，后出现的规则会覆盖先出现的规则。这就是很多样式调整“挪个位置就好了”的原因。但这只在同级规则里成立。如果前面的规则 specificity 更强，后面的弱规则不会因为写得晚就赢。调试时先看规则是否同级，再看顺序。`,
      keywords: ["source order", "override"],
      visual: { type: "code", code: `.button { color: blue; }
.button { color: red; }`, title: "同级覆盖", points: ["两个选择器 specificity 相同。", "后面的 red 生效。", "如果换成 #id，顺序就不够用了。"] }
    },
    {
      id: "inheritance",
      nav: "继承",
      title: "有些属性会从父元素继承",
      kicker: "inheritance",
      lead: "文字相关属性常继承，盒模型属性通常不继承。",
      text: `CSS 还有继承。color、font-family、line-height 这类文字属性通常会从父元素传给子元素；margin、padding、border 这类盒模型属性通常不会自动继承。继承让全局排版更方便，也会让某些样式看起来像“从空气里冒出来”。DevTools 的 Computed 面板能看到一个属性是直接命中还是继承而来。`,
      keywords: ["inheritance", "color", "font"],
      visual: { type: "cards", cards: [
        { title: "常继承", text: "color、font-family、line-height。", tag: "text" },
        { title: "通常不继承", text: "margin、padding、border。", tag: "box" },
        { title: "可显式控制", text: "inherit、initial、unset。", tag: "reset" }
      ] }
    },
    {
      id: "computed",
      nav: "计算样式",
      title: "浏览器最终产出 computed style",
      kicker: "computed style",
      lead: "页面真正使用的是计算后的结果，不是某一行 CSS 原文。",
      text: `浏览器会把命中的 CSS 规则、继承值、默认值和单位计算合并成 computed style。你写的是 em、rem、百分比或变量，浏览器最终要得到能用于布局和绘制的值。调样式时，Styles 面板适合看哪些规则命中，Computed 面板适合看最终结果。这两个视角配合起来，基本能定位大多数 CSS 覆盖问题。`,
      keywords: ["computed style", "DevTools", "CSS variables"],
      visual: { type: "flow", steps: [
        { title: "规则匹配", text: "selector 命中元素" },
        { title: "层叠排序", text: "决定哪个声明胜出" },
        { title: "继承默认", text: "补齐缺失属性" },
        { title: "最终值", text: "进入布局和绘制" }
      ] }
    },
    {
      id: "summary",
      nav: "整体总结",
      title: "CSS 覆盖问题要按规则拆",
      kicker: "下一期：布局系统",
      lead: "看来源、看优先级、看顺序，再看计算结果。",
      text: `这一期把 CSS 层叠规则收一下：先看样式来源和重要性，再看 specificity，再看出现顺序；同时注意继承和 computed style。调试时不要只问“为什么没生效”，要问这条声明在哪个排序环节输了。下一期继续看 CSS 布局，从盒模型、Flex 到 Grid。`,
      keywords: ["cascade", "specificity", "computed style"],
      visual: { type: "cards", cards: [
        { title: "层叠", text: "冲突声明按规则排序。", tag: "cascade" },
        { title: "继承", text: "部分属性从父级传入。", tag: "inherit" },
        { title: "计算", text: "最终结果进入布局。", tag: "computed" }
      ] }
    }
  ],
  research: {
    center: "浏览器怎样在多条 CSS 声明冲突时决定最终样式？",
    answers: [
      "层叠如何比较来源、重要性、specificity 和顺序。",
      "继承如何影响没有直接声明的属性。",
      "computed style 为什么是调试 CSS 的关键证据。",
      "如何用 DevTools 拆解样式覆盖问题。"
    ],
    outOfScope: [
      "CSS 动画和 GPU 合成细节。",
      "大型 CSS 架构方法论完整比较。",
      "Tailwind、CSS Modules 等工程方案，留到工程化和框架部分。"
    ],
    sources: [
      ["规范", "CSS Cascading and Inheritance", "层叠、继承和重要性规则"],
      ["浏览器文档", "MDN Cascade / Specificity / Computed values", "开发者解释和调试入口"],
      ["工具", "Chrome DevTools Styles / Computed", "本集验证方式"],
      ["实验", "按钮颜色覆盖示例", "可复现演示"]
    ],
    risks: [
      "不要把 CSS 简化成后写覆盖先写；这只在同级规则成立。",
      "不要滥用 !important 逃避结构问题。",
      "不要只看 Styles 面板，最终结果要看 Computed。"
    ]
  },
  articleSections: [
    { title: "层叠有明确顺序", body: "CSS 冲突会先比较来源和重要性，再比较 specificity，最后才比较出现顺序。" },
    { title: "specificity 影响维护成本", body: "更强的选择器更容易覆盖别人，也更难被后续规则覆盖。组件样式应该避免无谓升高优先级。" },
    { title: "继承解释隐形来源", body: "文字类属性常从父级继承，盒模型属性通常不继承。DevTools 可以看到属性来自哪里。" },
    { title: "computed style 是最终证据", body: "浏览器布局和绘制使用的是计算后的结果。调试时要同时看规则命中和最终计算值。" }
  ],
  articleSummary: "CSS 覆盖问题不是玄学。按来源、优先级、顺序、继承和 computed style 拆开，大多数样式问题都会变得清楚。"
};
