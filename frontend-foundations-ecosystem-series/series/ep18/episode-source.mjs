export default {
  ep: "ep18",
  title: "TypeScript 静态类型系统：推断、收窄、泛型与类型擦除",
  shortTitle: "TypeScript 静态类型系统",
  subtitle: "type inference、narrowing、generic、type erasure",
  stageLabel: "工程化地基 / TypeScript",
  articleFile: "18-typescript-static-types.md",
  pronunciation: "保留 TypeScript、JavaScript、type inference、narrowing、generic、type erasure、tsc 等术语原始拼写。",
  articleIntro: "这期解释 TypeScript 怎样在运行前检查代码，以及它和 JavaScript 运行时的边界。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "TypeScript 把一部分错误提前到运行前", kicker: "TypeScript", lead: "它不是浏览器里的新语言，而是一套静态检查系统。", text: `这一期进入 TypeScript。我们会看类型推断怎样减少标注，类型收窄怎样让分支里的代码更安全，泛型怎样描述可复用结构，接口和类型别名怎样表达数据形状，以及类型擦除为什么说明 TypeScript 最终仍然变成 JavaScript 运行。理解这条边界，后面看工程化诊断和框架类型才不会迷糊。`, keywords: ["TypeScript", "type inference", "narrowing", "type erasure"], visual: { type: "flow", steps: [{ title: "源码", text: "写 TS" }, { title: "检查", text: "tsc 发现类型问题" }, { title: "擦除", text: "类型不进入运行时" }, { title: "运行", text: "浏览器执行 JS" }] } },
    { id: "inference", nav: "类型推断", title: "类型推断让常见变量不必反复标注", kicker: "type inference", lead: "工具可以从赋值和返回值里推断类型。", text: `TypeScript 不要求每个地方都写类型。给变量赋一个字符串，它会推断出 string；函数返回数字，它也能推断返回值。好的类型标注通常放在边界上，比如函数参数、接口数据、外部 API 返回值。内部局部变量可以更多依赖推断，让代码保持清爽。`, keywords: ["type inference", "string", "return"], visual: { type: "code", code: `const userName = "Ada";

function add(a: number, b: number) {
  return a + b;
}`, title: "推断与边界", points: ["变量类型可由初始值推断。", "参数边界适合明确标注。", "返回值可从表达式推断。"] } },
    { id: "narrowing", nav: "类型收窄", title: "类型收窄让分支里的值更具体", kicker: "narrowing", lead: "判断条件不仅控制流程，也改变类型信息。", text: `当一个值可能是 string 或 number，直接调用字符串方法会有风险。用 typeof、in、判空或自定义守卫判断之后，TypeScript 会在分支里把类型收窄到更具体的范围。类型收窄的意义，是让代码里的运行时判断和编辑器里的静态信息对齐。`, keywords: ["union", "typeof", "narrowing"], visual: { type: "code", code: `function print(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  }
}`, title: "分支里的类型更具体", points: ["进入 if 后 value 是 string。", "静态检查跟随运行时判断。"] } },
    { id: "generic", nav: "泛型", title: "泛型描述可复用结构里的类型关系", kicker: "generic", lead: "泛型不是让类型更复杂，而是保留输入和输出的关系。", text: `数组、Promise、请求函数、组件 props，经常需要表达“传进来什么类型，返回也是什么类型”。泛型用一个类型参数保存这种关系。比如 identity<T> 接收 T，返回 T；fetchJson<T> 表示请求结果应该符合某个结构。泛型用得好，公共函数就既灵活又安全。`, keywords: ["generic", "T", "Promise"], visual: { type: "code", code: `function identity<T>(value: T): T {
  return value;
}

const n = identity(42);`, title: "保留类型关系", points: ["T 由调用位置决定。", "输入和输出保持同一类型。"] } },
    { id: "shape", nav: "数据形状", title: "interface 和 type 都能表达数据形状", kicker: "interface / type", lead: "类型系统真正关心的是结构是否匹配。", text: `前端经常处理接口返回、表单数据和组件参数。interface 和 type 都能描述对象形状。很多团队用 interface 表示可扩展对象，用 type 表示联合类型、工具类型和组合类型。关键不是争哪个更高级，而是让数据边界清楚：哪些字段必填，哪些可选，哪些值只能取固定集合。`, keywords: ["interface", "type", "shape"], visual: { type: "cards", cards: [{ title: "required", text: "必须出现的字段。", tag: "field" }, { title: "optional", text: "可能不存在的字段。", tag: "?" }, { title: "union", text: "限定状态取值。", tag: "|" }] } },
    { id: "erasure", nav: "类型擦除", title: "类型检查发生在运行前，类型会被擦除", kicker: "type erasure", lead: "浏览器最终执行的还是 JavaScript。", text: `TypeScript 编译后会移除类型标注，输出 JavaScript。也就是说，类型系统能帮你在运行前发现很多错误，但它不会自动验证线上接口真的返回了正确数据。外部输入、用户输入和网络响应，仍然需要运行时校验。把静态类型和运行时校验分清，是写可靠前端的基本功。`, keywords: ["type erasure", "runtime", "validation"], visual: { type: "flow", steps: [{ title: "TS 类型", text: "开发期检查" }, { title: "编译", text: "类型被移除" }, { title: "JS 运行", text: "真实数据仍要校验" }] } },
    { id: "summary", nav: "整体总结", title: "TypeScript 是运行前的安全网，不是运行时魔法", kicker: "下一期：Node 与包管理", lead: "它让代码边界更清楚，也让工具链更有证据。", text: `这一期收一下：类型推断减少重复标注；类型收窄让判断后的代码更安全；泛型表达输入和输出的关系；interface 和 type 描述数据形状；类型擦除提醒我们，TypeScript 最终会变成 JavaScript。下一期看 Node.js、npm、pnpm、依赖树和 lockfile，理解前端项目的依赖从哪里来。`, keywords: ["TypeScript", "JavaScript", "Node"], visual: { type: "cards", cards: [{ title: "提前发现", text: "运行前诊断。", tag: "check" }, { title: "表达边界", text: "数据和函数形状。", tag: "type" }, { title: "不替代校验", text: "外部数据仍需验证。", tag: "runtime" }] } }
  ],
  research: { center: "TypeScript 如何在不改变 JavaScript 运行时的前提下提供静态安全？", answers: ["类型推断减少重复标注。", "类型收窄让控制流和类型信息对齐。", "泛型表达可复用类型关系。", "类型擦除说明静态类型不进入运行时。"], outOfScope: ["高级类型体操。", "完整 tsconfig 选项。", "框架类型系统深水区。"], sources: [["官方文档", "TypeScript Handbook", "类型系统解释"], ["工具", "tsc", "诊断和编译产物"], ["运行时", "JavaScript", "最终执行环境"]], risks: ["不要把 TypeScript 讲成浏览器新运行时。", "不要暗示类型能自动校验外部数据。"] },
  articleSections: [{ title: "TypeScript 的位置", body: "TypeScript 在运行前检查代码，编译后输出 JavaScript。" }, { title: "推断、收窄和泛型", body: "推断减少重复，收窄跟随分支，泛型保留输入输出关系。" }, { title: "数据形状与边界", body: "interface、type 和联合类型帮助表达接口、表单和组件参数。" }, { title: "类型擦除", body: "类型不进入运行时，外部输入仍需要运行时校验。" }],
  articleSummary: "TypeScript 是前端工程里的静态安全网。它提升代码可维护性，但不能替代运行时校验。"
};
