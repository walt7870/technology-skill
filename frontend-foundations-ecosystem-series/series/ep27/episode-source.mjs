export default {
  ep: "ep27",
  title: "Web 性能工程：加载、渲染、交互与 Core Web Vitals",
  shortTitle: "Web 性能工程",
  subtitle: "loading、rendering、interaction、Core Web Vitals",
  stageLabel: "质量与交付 / 性能",
  articleFile: "27-web-performance-engineering.md",
  pronunciation: "保留 Core Web Vitals、LCP、INP、CLS、Waterfall、Long Task、bundle、cache 等术语原始拼写。",
  articleIntro: "这期解释 Web 性能不是单个分数，而是加载、渲染和交互组成的用户体验链路。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "性能工程把用户等待拆成可定位的链路", kicker: "performance", lead: "页面慢，可能慢在网络、资源、主线程，也可能慢在布局和交互。", text: `这一期看 Web 性能工程。我们会讲加载路径怎样从 DNS、网络和资源开始，渲染路径怎样受到 CSS、JavaScript 和图片影响，交互为什么会被 Long Task 卡住，Core Web Vitals 里的 LCP、INP、CLS 分别观察什么，以及优化时怎样用证据定位瓶颈。`, keywords: ["Core Web Vitals", "LCP", "INP", "CLS"], visual: { type: "flow", steps: [{ title: "加载", text: "网络和资源" }, { title: "渲染", text: "布局和绘制" }, { title: "交互", text: "主线程响应" }, { title: "指标", text: "体验证据" }] } },
    { id: "loading", nav: "加载路径", title: "加载性能先看关键资源什么时候到达", kicker: "Waterfall", lead: "浏览器不是一次拿到所有东西，而是按依赖逐步请求。", text: `Network Waterfall 能看到 HTML、CSS、JavaScript、图片和字体的请求顺序。阻塞渲染的 CSS、过大的 bundle、没有命中缓存的图片，都会影响首屏。优化加载时，先问哪些资源是关键路径，哪些可以延后、压缩、缓存或预加载。`, keywords: ["Waterfall", "bundle", "cache"], visual: { type: "flow", steps: [{ title: "HTML", text: "发现资源" }, { title: "CSS", text: "影响渲染" }, { title: "JS", text: "下载执行" }, { title: "image", text: "影响内容可见" }] } },
    { id: "rendering", nav: "渲染路径", title: "渲染性能受样式、布局、绘制和合成影响", kicker: "rendering", lead: "代码执行完，不代表画面马上稳定。", text: `浏览器要计算样式、布局、绘制和合成。频繁读取布局再写样式，可能触发布局抖动。大面积阴影、滤镜和复杂动画也会增加绘制成本。性能优化不是永远少写 CSS，而是理解哪些变化会影响布局，哪些可以交给合成层更平滑地处理。`, keywords: ["layout", "paint", "composite"], visual: { type: "cards", cards: [{ title: "style", text: "计算样式。", tag: "CSS" }, { title: "layout", text: "计算位置尺寸。", tag: "box" }, { title: "paint", text: "绘制像素。", tag: "draw" }] } },
    { id: "interaction", nav: "交互响应", title: "交互卡顿常常来自主线程 Long Task", kicker: "Long Task", lead: "点击后没反应，很多时候是主线程忙不过来。", text: `JavaScript 执行、样式布局和渲染调度都要占用主线程。一个很长的任务会阻塞输入响应，让用户感觉卡顿。拆分长任务、减少同步计算、延迟非关键逻辑、使用 Web Worker，都是降低交互阻塞的常见方向。`, keywords: ["Long Task", "main thread", "Web Worker"], visual: { type: "flow", steps: [{ title: "click", text: "用户输入" }, { title: "main thread", text: "被长任务占用" }, { title: "delay", text: "响应变慢" }, { title: "split", text: "拆分和延后" }] } },
    { id: "vitals", nav: "核心指标", title: "Core Web Vitals 用用户视角衡量关键体验", kicker: "LCP / INP / CLS", lead: "指标不是为了刷分，而是帮你定位体验问题。", text: `LCP 关注主要内容什么时候显示出来，INP 关注交互响应是否及时，CLS 关注页面是否发生意外布局移动。它们分别对应加载、交互和稳定性。一个页面可能 LCP 很好但 INP 很差，也可能视觉稳定性差到让用户误点。`, keywords: ["LCP", "INP", "CLS"], visual: { type: "cards", cards: [{ title: "LCP", text: "主要内容出现。", tag: "load" }, { title: "INP", text: "交互响应。", tag: "input" }, { title: "CLS", text: "布局稳定。", tag: "stable" }] } },
    { id: "evidence", nav: "优化证据", title: "性能优化要先量测，再定位，再验证", kicker: "measure", lead: "没有证据的优化，容易变成猜谜。", text: `可以用 Lighthouse、Performance 面板、真实用户监控和构建分析报告一起看问题。实验室数据方便复现，真实用户数据能看到设备、网络和地区差异。优化后要回到同一指标验证，不要只凭感觉说页面更快。`, keywords: ["Lighthouse", "Performance", "RUM"], visual: { type: "flow", steps: [{ title: "measure", text: "量测指标" }, { title: "diagnose", text: "定位瓶颈" }, { title: "change", text: "做优化" }, { title: "verify", text: "复测确认" }] } },
    { id: "summary", nav: "整体总结", title: "性能工程是从证据出发改善真实体验", kicker: "下一期：前端安全", lead: "优化不是背技巧，而是知道时间花在哪里。", text: `这一期收一下：加载性能看关键资源；渲染性能看样式、布局、绘制和合成；交互卡顿常常来自主线程 Long Task；Core Web Vitals 用 LCP、INP、CLS 观察关键体验；优化要量测、定位、修改、验证。下一期看 Web 前端安全。`, keywords: ["performance", "security", "evidence"], visual: { type: "cards", cards: [{ title: "加载", text: "资源路径。", tag: "load" }, { title: "交互", text: "主线程。", tag: "input" }, { title: "验证", text: "指标复测。", tag: "proof" }] } }
  ],
  research: { center: "Web 性能如何从加载、渲染、交互和指标四个角度定位？", answers: ["加载路径关注关键资源。", "渲染路径关注布局、绘制和合成。", "交互响应关注主线程和 Long Task。", "Core Web Vitals 提供用户体验指标。"], outOfScope: ["具体性能平台接入。", "极限微优化。", "浏览器内核实现源码。"], sources: [["Web.dev", "Core Web Vitals", "指标定义"], ["浏览器工具", "Chrome DevTools Performance", "定位证据"], ["工程实践", "RUM / bundle analysis", "真实用户与构建证据"]], risks: ["不要把性能简化为 Lighthouse 分数。", "不要提出没有验证闭环的优化。"] },
  articleSections: [{ title: "加载路径", body: "Network Waterfall 帮助定位关键资源和缓存问题。" }, { title: "渲染路径", body: "样式、布局、绘制和合成共同决定画面稳定性。" }, { title: "交互响应", body: "Long Task 会阻塞主线程和用户输入。" }, { title: "Core Web Vitals", body: "LCP、INP、CLS 分别观察加载、交互和稳定性。" }],
  articleSummary: "Web 性能工程的核心不是背技巧，而是用证据找到等待发生在哪里，再验证优化是否真的改善体验。"
};
