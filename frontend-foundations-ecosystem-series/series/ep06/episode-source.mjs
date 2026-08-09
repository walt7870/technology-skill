export default {
  ep: "ep06",
  title: "HTML 表单模型：label、输入控件与原生校验",
  shortTitle: "HTML 表单模型",
  subtitle: "label 关联、控件状态、提交与校验",
  stageLabel: "HTML 地基 / 表单与输入",
  articleFile: "06-html-form-model.md",
  pronunciation: "保留 form、label、input、name、value、submit、required、autocomplete、FormData 等术语原始拼写，生成后人工复核。",
  articleIntro: "这期解释表单为什么不是一堆输入框，而是一套浏览器内置的数据收集、状态管理和校验模型。",
  scenes: [
    {
      id: "overview",
      nav: "本期内容",
      title: "表单是浏览器内置的数据提交协议",
      kicker: "form / input / submit",
      lead: "登录、搜索、下单，本质上都绕不开表单模型。",
      text: `这一期看 HTML 表单模型。我们会把 form、label、input、name、value、submit 和原生校验串起来，说明浏览器怎样收集用户输入，怎样决定哪些字段会提交，怎样在不写 JavaScript 的情况下完成基础校验。理解表单以后，再看组件库里的输入框和复杂业务表单，就不会只盯着样式和事件了。`,
      keywords: ["form", "label", "input", "submit"],
      visual: { type: "flow", steps: [
        { title: "输入", text: "用户修改控件状态" },
        { title: "命名", text: "name 决定提交字段" },
        { title: "校验", text: "浏览器检查约束" },
        { title: "提交", text: "形成请求或 FormData" }
      ] }
    },
    {
      id: "label",
      nav: "label 关联",
      title: "label 让文字和控件形成关系",
      kicker: "label / for / id",
      lead: "字段旁边的文字不只是说明，它应该和控件绑定在一起。",
      text: `label 的价值是建立文字和控件的关系。点击 label 可以聚焦对应 input，读屏软件也能把字段名称读出来。最常见的写法是 label 的 for 指向 input 的 id，也可以把 input 包在 label 内部。没有 label 的输入框，视觉上可能还看得懂，但浏览器很难知道这个控件到底让用户填什么。`,
      keywords: ["label", "for", "id", "input"],
      visual: { type: "code", code: `<label for="email">邮箱</label>
<input id="email" name="email" type="email">`, title: "字段名称", points: ["for 和 id 建立关联。", "点击文字可以聚焦 input。", "辅助技术能读到字段名称。"] }
    },
    {
      id: "controls",
      nav: "控件状态",
      title: "控件保存的是状态，不只是文本",
      kicker: "value / checked / selected",
      lead: "不同输入控件会把用户选择转换成不同状态。",
      text: `输入控件保存的是状态。文本框有 value，复选框有 checked，单选按钮通过相同 name 形成互斥组，下拉框有 selected 选项。浏览器提交表单时，会按照控件类型、name 和当前状态决定数据。比如没有 name 的控件不会进入提交数据，未勾选的 checkbox 也不会提交它的值。`,
      keywords: ["value", "checked", "selected", "name"],
      visual: { type: "cards", cards: [
        { title: "text", text: "value 保存输入内容。", tag: "value" },
        { title: "checkbox", text: "checked 决定是否提交。", tag: "state" },
        { title: "radio", text: "同名选项形成互斥组。", tag: "group" }
      ] }
    },
    {
      id: "submit",
      nav: "提交数据",
      title: "name 和 value 决定提交结果",
      kicker: "name / value / FormData",
      lead: "表单提交时，浏览器收集的是一组字段和值。",
      text: `提交时，浏览器会把成功控件整理成字段和值。字段名来自 name，字段值来自控件当前 value。传统表单会把这些数据发给 action 指向的地址；现代前端也常用 FormData 在 JavaScript 里读取同一套结果。所以表单不是过时写法，它是一套仍然被 Web API 和框架复用的数据模型。`,
      keywords: ["name", "value", "FormData", "action"],
      visual: { type: "compare", items: [
        { title: "DOM 控件", text: "input name=\"email\" value=\"a@example.com\"", tag: "source" },
        { title: "提交数据", text: "email = a@example.com", tag: "payload" }
      ] }
    },
    {
      id: "validation",
      nav: "原生校验",
      title: "浏览器自带基础约束校验",
      kicker: "required / type / minlength",
      lead: "很多简单校验不需要从零写事件监听。",
      text: `浏览器有原生约束校验。required 表示必填，type=email 会检查邮箱格式，minlength 和 maxlength 控制长度，pattern 可以匹配简单规则。提交前，浏览器会检查这些约束，阻止明显无效的数据继续提交。业务校验当然仍然需要后端和前端逻辑，但基础输入规则应该先交给浏览器。`,
      keywords: ["required", "type", "minlength", "pattern"],
      visual: { type: "code", code: `<input
  name="email"
  type="email"
  required
  autocomplete="email">`, title: "原生约束", points: ["required 约束必填。", "type=email 检查格式。", "autocomplete 提供输入提示。"] }
    },
    {
      id: "framework",
      nav: "框架表单",
      title: "框架表单也建立在原生模型上",
      kicker: "controlled / uncontrolled",
      lead: "React、Vue 里的表单封装，底层仍然绕不开浏览器控件。",
      text: `框架会给表单增加状态管理和组件抽象。React 里常说 controlled input，Vue 里常用 v-model，但它们处理的仍然是 input 的值、事件和表单状态。真正稳定的做法，是先让 HTML 结构、label、name、type 和校验约束正确，再让框架接管业务状态。否则组件看起来高级，底层输入体验却可能变差。`,
      keywords: ["React", "Vue", "controlled", "v-model"],
      visual: { type: "cards", cards: [
        { title: "HTML", text: "定义字段和原生约束。", tag: "structure" },
        { title: "Framework", text: "同步状态和渲染 UI。", tag: "state" },
        { title: "Server", text: "做最终业务校验。", tag: "truth" }
      ] }
    },
    {
      id: "summary",
      nav: "整体总结",
      title: "表单把输入变成可靠数据",
      kicker: "下一期：CSS 层叠",
      lead: "先理解浏览器模型，再谈复杂表单方案。",
      text: `这一期的重点是：form 提供提交边界，label 提供字段名称，name 和 value 决定提交数据，type、required 和 pattern 提供原生校验。表单不是几块输入框拼起来的界面，而是浏览器长期沉淀的数据输入模型。下一期进入 CSS，先看层叠、优先级和为什么样式会互相覆盖。`,
      keywords: ["form", "label", "validation"],
      visual: { type: "cards", cards: [
        { title: "关系", text: "label 绑定控件。", tag: "name" },
        { title: "数据", text: "name 和 value 形成字段。", tag: "payload" },
        { title: "约束", text: "浏览器先做基础校验。", tag: "validation" }
      ] }
    }
  ],
  research: {
    center: "HTML 表单怎样把用户输入组织成可提交、可校验、可访问的数据模型？",
    answers: [
      "label 如何给控件提供可见和可访问名称。",
      "name、value、checked、selected 如何影响提交数据。",
      "原生约束校验如何覆盖常见输入规则。",
      "框架表单为什么仍然建立在原生控件状态之上。"
    ],
    outOfScope: [
      "复杂表单库设计和动态表单引擎。",
      "后端安全校验与风控规则。",
      "完整 ARIA 表单模式，留到可访问性单集。"
    ],
    sources: [
      ["规范", "WHATWG HTML Forms", "表单控件、提交和约束校验"],
      ["浏览器文档", "MDN HTML forms / Constraint validation", "开发者解释和示例"],
      ["框架文档", "React forms / Vue form input bindings", "框架表单状态对照"],
      ["实验", "FormData 与原生校验示例", "本集可复现证据"]
    ],
    risks: [
      "不要把表单理解成过时技术；现代 Web API 和框架仍然复用它。",
      "不要只靠 placeholder 代替 label。",
      "不要把前端原生校验当成安全边界；最终校验仍在服务端。"
    ]
  },
  articleSections: [
    { title: "label 是字段关系", body: "`label` 会把文字说明和控件绑定起来，让点击、键盘和辅助技术都能理解字段名称。" },
    { title: "name 和 value 是提交核心", body: "表单提交时，浏览器收集成功控件的 `name` 和当前值。没有 `name` 的控件不会进入提交结果。" },
    { title: "原生校验先覆盖基础规则", body: "`required`、`type=email`、`minlength`、`pattern` 等约束能让浏览器先挡住明显无效的数据。" },
    { title: "框架不替代表单模型", body: "React、Vue 的表单状态封装仍然建立在原生输入控件上。结构和约束先正确，组件状态才可靠。" }
  ],
  articleSummary: "HTML 表单把用户输入变成字段、状态和约束。理解这套模型以后，写原生页面、组件库表单和业务提交都会更稳。"
};
