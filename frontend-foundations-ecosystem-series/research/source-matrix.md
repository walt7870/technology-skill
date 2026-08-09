# 前端基础与生态调研来源矩阵

调研日期：2026-08-09（Asia/Shanghai）

## 使用原则

- 技术事实优先采用标准组织、浏览器文档、语言/工具/框架官方文档。
- 调查报告只说明受访者或平台样本中的方向，不等同于全球市场份额。
- 版本、生态排名和 AI 趋势属于高波动事实，正式写稿时必须重新核验。
- 框架官方描述用于确认其自我定位；选型结论仍需结合统一维度和实际约束。

## 来源矩阵

| 来源 | 一手结论 | 对系列的影响 | 波动性 |
| --- | --- | --- | --- |
| [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/) | 2025-10 更新的课程把 Web 标准、语义 HTML、CSS、JavaScript、可访问性、设计和版本控制列为 Core；框架、性能、安全和测试属于 Extensions | 决定“平台基础先于框架”的章节顺序 | 低 |
| [MDN Baseline compatibility](https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility) | Baseline 汇总主流浏览器中的功能可用性，但明确不能替代可访问性、性能、安全和真实设备测试 | EP09/兼容性内容不把 Baseline 误讲成完整质量保证 | 中 |
| [WHATWG HTML Living Standard](https://html.spec.whatwg.org/multipage/) | HTML 是持续维护的 Living Standard，定义元素语义、解析和浏览器行为 | EP02、EP05、EP06 的规范基线 | 低 |
| [ECMAScript Language Specification](https://tc39.es/ecma262/) | JavaScript 语言语义的权威规范 | EP11–EP15、EP17 的语言事实基线 | 低 |
| [TypeScript Handbook: TS for the New Programmer](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html) | TypeScript 是 JavaScript 的超集和静态类型检查器，在执行前发现基于类型的错误 | EP18 必须区分静态检查与浏览器运行时 | 中 |
| [Node.js introduction](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs) | Node.js 让 JavaScript 在浏览器外运行，承载 CLI、开发服务器和工具链 | EP19 区分 Node、包管理器和浏览器 | 中 |
| [Vite: Why Vite](https://vite.dev/guide/why.html) | Vite 用依赖预构建、按需原生 ESM、HMR 和生产构建解决大型应用开发反馈问题；当前工具链继续向 Rolldown/Oxc 和多环境演进 | EP20 讲机制并锁示例版本，不做某版命令背诵 | 高 |
| [React: Creating a React App](https://react.dev/learn/creating-a-react-app) | React 官方建议新应用优先从框架开始，并把 CSR、SPA、SSG 和按路由 SSR 放在同一部署视野 | EP23–EP25 不把 React 等同于纯客户端 SPA | 高 |
| [Vue introduction](https://vuejs.org/guide/introduction.html) | Vue 建立在标准 HTML/CSS/JS 之上，以声明式渲染、响应式和渐进式采用为核心 | EP23 用“渐进式与响应式模型”比较 | 中 |
| [Angular overview](https://angular.dev/overview) | Angular 定位为完整 Web 框架，内置组件、Signals、SSR/SSG、DI、路由、表单、CLI 和迁移工具 | EP23 比较完整套件、组织约束和大团队演进 | 高 |
| [Svelte overview](https://svelte.dev/docs/svelte/overview) | Svelte 使用编译器把声明式组件变成精简 JavaScript；SvelteKit 负责全栈应用能力 | EP23 区分编译模型与运行时更新模型 | 高 |
| [Astro Islands architecture](https://docs.astro.build/en/concepts/islands/) | Islands 让大部分页面保持静态 HTML，只对需要交互的局部加载和 hydrate JavaScript | EP24 纳入选择性 hydration，而非只比较 CSR/SSR | 高 |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | W3C 可访问性规范提供可感知、可操作、可理解和健壮等可测试要求 | EP10、EP26 的可访问性与测试基线 | 低 |
| [OWASP Top 10](https://owasp.org/www-project-top-ten/) | Web 安全风险需要覆盖输入、访问控制、配置、依赖与日志等系统边界 | EP28 不把安全缩窄成转义一条规则 | 中 |
| [Stack Overflow Developer Survey 2025: Technology](https://survey.stackoverflow.co/2025/technology/) | 全体受访者中 JavaScript 66.04%、HTML/CSS 61.93%、TypeScript 43.59%；Web 技术样本中 Node.js 48.70%、React 44.68%、Next.js 20.79%、Angular 18.22%、Vue.js 17.57%、Svelte 7.24% | 说明基础技术与多框架并存；只作为方向，不当作市场份额或选型排名 | 高 |
| [GitHub Octoverse 2025](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/) | 在 GitHub 的月度独立贡献者口径下，TypeScript 于 2025-08 升至第一；报告同时把 AI 与类型化语言增长描述为相关观察，并提醒不是因果证明 | TypeScript 进入主线；EP30 强调 AI 生成后仍需类型、测试和工程审查 | 高 |
| [State of JavaScript 2025](https://2025.stateofjs.com/en-US/) | 社区年度调查集中记录语言特性、库、框架和工具体验的变化 | 用于发现需要复核的生态议题，不用于决定技术事实或唯一学习路线 | 高 |

## 关键数据的正确表述

1. “TypeScript 在 GitHub 2025 数据中排名第一”必须同时说明口径是月度独立贡献者，不写成“全球使用率第一”。
2. Stack Overflow 百分比来自其 2025 调查受访者，可说明样本中的使用情况，不能直接推导招聘需求或中国市场份额。
3. React、Vue、Angular、Svelte 的官方定位可以直接引用其机制，但“适合谁”属于综合推断，必须给出团队、渲染、约束和生态条件。
4. AI 与 TypeScript 同期增长是相关信号。可以说“类型契约有利于验证生成代码”，不能声称“AI 导致 TypeScript 第一”。

## 规划结论

### 1. 不做框架优先课

MDN 的基础结构和各框架自己的前置要求都指向同一件事：HTML、CSS、JavaScript、可访问性和浏览器调试是长期地基。框架应在观众理解 DOM、事件、异步和模块之后出现。

### 2. 不做框架 Logo 墙

当前生态不是单一赢家结构。React 的应用框架路线、Vue 的渐进式模型、Angular 的完整套件、Svelte 的编译模型和 Astro 的 Islands 分别回答不同工程约束。系列用统一例子和维度比较，不按热度排序。

### 3. 工程化必须解释“为什么存在”

Node、包管理器、TypeScript、Vite、Lint 和测试经常被初学者误认为一个“脚手架黑盒”。EP18–EP21 要把静态检查、依赖解析、开发服务、转换、打包和质量门禁逐层拆开。

### 4. 把交付端纳入前端定义

现代前端的性能、安全和故障往往发生在资源加载、缓存、hydration、第三方依赖和部署配置处。因此课程不能停在“页面能跑”，必须覆盖测试、性能、安全、CDN、回滚和真实错误监控。

### 5. AI 内容放在验证闭环中

AI 可以生成组件、样式、测试草稿和迁移方案，但它不能自行证明语义正确、键盘可用、状态一致、性能达标或没有安全漏洞。EP30 应用整个系列的门禁审查一段 AI 生成代码，形成可见证据，而不是列工具清单。
