export default {
  ep: "ep21",
  title: "前端代码质量工具链：Formatter、Lint、类型检查与测试",
  shortTitle: "前端代码质量工具链",
  subtitle: "formatter、lint、type check、unit test",
  stageLabel: "工程化地基 / 质量",
  articleFile: "21-frontend-quality-toolchain.md",
  pronunciation: "保留 Formatter、Lint、TypeScript、type check、unit test、CI、Prettier、ESLint 等术语原始拼写。",
  articleIntro: "这期解释前端代码提交前通常要经过哪些检查，以及每类工具负责什么边界。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "代码质量工具链把问题分层提前暴露", kicker: "quality pipeline", lead: "格式、规则、类型和测试，解决的是不同层次的问题。", text: `这一期看前端代码质量工具链。我们会讲 Formatter 负责统一格式，Lint 负责规则和潜在问题，TypeScript type check 负责类型边界，基础测试负责行为反馈，最后看这些检查怎样在本地、提交前和 CI 里组合。重点是分清每类工具的职责，不把所有问题都塞给同一个工具。`, keywords: ["Formatter", "Lint", "type check", "test"], visual: { type: "flow", steps: [{ title: "format", text: "统一风格" }, { title: "lint", text: "检查规则" }, { title: "type check", text: "验证类型" }, { title: "test", text: "验证行为" }] } },
    { id: "formatter", nav: "Formatter", title: "Formatter 解决代码长相，不解决业务对错", kicker: "Formatter", lead: "自动格式化的目的，是减少无意义争论。", text: `Formatter 会统一缩进、换行、引号和尾逗号等代码样式。它不理解你的业务逻辑，也不会判断按钮点击是否正确。把格式交给工具，团队 review 时就能少争“这里要不要换行”，把注意力放回结构、边界和行为。`, keywords: ["Formatter", "Prettier", "style"], visual: { type: "cards", cards: [{ title: "缩进", text: "统一空格和层级。", tag: "shape" }, { title: "换行", text: "稳定代码布局。", tag: "wrap" }, { title: "减少争论", text: "风格自动化。", tag: "team" }] } },
    { id: "lint", nav: "Lint", title: "Lint 检查规则、坏味道和潜在问题", kicker: "Lint", lead: "Lint 更像代码里的交通规则。", text: `Lint 可以检查未使用变量、危险写法、Hook 调用规则、可访问性提示和团队自定义约束。它比 Formatter 更接近代码语义，但也不是万能测试。好的 Lint 规则应该能稳定降低风险；过度复杂、误报很多的规则，反而会被团队绕过。`, keywords: ["ESLint", "rule", "warning"], visual: { type: "cards", cards: [{ title: "错误规则", text: "明显问题直接失败。", tag: "error" }, { title: "警告规则", text: "提醒潜在风险。", tag: "warn" }, { title: "团队规则", text: "固化协作约定。", tag: "team" }] } },
    { id: "typecheck", nav: "类型检查", title: "类型检查守住数据和函数边界", kicker: "type check", lead: "它回答的是：这段代码在类型层面能不能成立。", text: `TypeScript type check 会检查参数、返回值、对象字段和泛型关系。它能发现很多拼写错误、空值风险和接口不匹配。类型检查和 Lint 可以互补：Lint 更关注规则和风格，type check 更关注类型关系。外部数据仍然要运行时校验，这一点上一期已经打过底。`, keywords: ["TypeScript", "type check", "boundary"], visual: { type: "flow", steps: [{ title: "参数", text: "传入是否匹配" }, { title: "返回", text: "输出是否符合" }, { title: "对象", text: "字段是否存在" }, { title: "泛型", text: "关系是否保持" }] } },
    { id: "test", nav: "基础测试", title: "测试验证行为，不只是验证代码能编译", kicker: "unit test", lead: "能通过类型检查，不代表行为一定正确。", text: `测试会用输入和断言验证函数、组件或流程的行为。单元测试反馈快，适合纯函数和小逻辑；组件测试能覆盖 UI 状态；更大的集成和 E2E 测试会留到 EP26 详细讲。这一期只先看它在质量流水线里的位置：提供行为层面的证据。`, keywords: ["unit test", "assertion", "behavior"], visual: { type: "code", code: `expect(formatPrice(12)).toBe("¥12.00");`, title: "行为断言", points: ["给定输入。", "期待输出。", "失败时提供反馈。"] } },
    { id: "ci", nav: "CI 组合", title: "本地和 CI 要跑同一套关键检查", kicker: "CI", lead: "质量工具真正有用，是因为它们能稳定重复执行。", text: `本地开发时可以快速跑 format、lint、type check 和相关测试。提交前可以用 hook 做轻量检查。CI 则应该跑关键命令，避免只在某个人机器上成立。流水线不是越长越好，而是把反馈速度和风险级别匹配起来：越早发现，修复成本越低。`, keywords: ["CI", "hook", "feedback"], visual: { type: "flow", steps: [{ title: "本地", text: "快速反馈" }, { title: "提交前", text: "拦截明显问题" }, { title: "CI", text: "统一验证" }, { title: "合并", text: "带证据进入主线" }] } },
    { id: "summary", nav: "整体总结", title: "质量工具链的关键是职责清楚、反馈稳定", kicker: "下一期：组件与响应式", lead: "每类工具回答一个问题，组合起来才像工程。", text: `这一期收一下：Formatter 统一代码长相；Lint 检查规则和潜在问题；TypeScript type check 守住类型边界；基础测试验证行为；本地、提交前和 CI 应该共享关键检查。下一期进入框架与应用架构批次，从组件化 UI 和响应式更新模型开始。`, keywords: ["Formatter", "Lint", "CI"], visual: { type: "cards", cards: [{ title: "格式", text: "长相一致。", tag: "format" }, { title: "规则", text: "风险提前。", tag: "lint" }, { title: "行为", text: "测试给证据。", tag: "test" }] } }
  ],
  research: { center: "前端质量工具链中 Formatter、Lint、类型检查和测试各自负责什么？", answers: ["Formatter 统一格式。", "Lint 检查规则和潜在问题。", "type check 验证类型边界。", "测试提供行为证据。"], outOfScope: ["测试分层完整展开，留到 EP26。", "CI 平台配置细节。", "各工具所有规则配置。"], sources: [["工具文档", "Prettier / ESLint / TypeScript", "工具职责"], ["测试工具", "Vitest / Testing Library", "行为验证"], ["工程实践", "CI pipeline", "重复执行和反馈速度"]], risks: ["不要把 Lint、类型检查和测试混成一个东西。", "不要让质量工具听起来像形式主义。"] },
  articleSections: [{ title: "Formatter", body: "统一代码长相，减少风格争论。" }, { title: "Lint", body: "检查规则、坏味道和潜在问题。" }, { title: "类型检查", body: "TypeScript 验证数据和函数边界。" }, { title: "测试与 CI", body: "测试提供行为证据，CI 保证检查可重复执行。" }],
  articleSummary: "前端质量工具链不是一个工具包名，而是一组分层反馈：格式、规则、类型和行为。职责越清楚，协作越稳定。"
};
