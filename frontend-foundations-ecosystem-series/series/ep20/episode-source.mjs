export default {
  ep: "ep20",
  title: "Vite 构建流水线：原生 ESM、HMR、转换与打包",
  shortTitle: "Vite 构建流水线",
  subtitle: "ESM、dev server、HMR、transform、bundle",
  stageLabel: "工程化地基 / 构建",
  articleFile: "20-vite-build-pipeline.md",
  pronunciation: "保留 Vite、ESM、dev server、HMR、transform、bundle、Rollup、chunk 等术语原始拼写。",
  articleIntro: "这期解释 Vite 开发时为什么快，以及生产构建怎样从模块图输出可部署资源。",
  scenes: [
    { id: "overview", nav: "本期内容", title: "Vite 把开发请求和生产构建分成两条路径", kicker: "Vite", lead: "开发时追求即时反馈，发布时追求稳定产物。", text: `这一期看 Vite 构建流水线。我们会讲原生 ESM 开发服务器怎样按需返回模块，依赖预构建为什么能加速启动，HMR 如何只更新变化模块，转换管线怎样处理 TypeScript、CSS 和资源，以及生产构建为什么还要打包、压缩和代码分割。`, keywords: ["Vite", "ESM", "HMR", "bundle"], visual: { type: "flow", steps: [{ title: "dev server", text: "按需模块请求" }, { title: "transform", text: "转换源码" }, { title: "HMR", text: "热更新变化" }, { title: "build", text: "输出生产资源" }] } },
    { id: "dev", nav: "开发服务器", title: "开发服务器用原生 ESM 按需服务源码", kicker: "dev server", lead: "浏览器请求哪个模块，服务器就处理哪个模块。", text: `传统开发模式常常先把项目打成一个大包，再启动页面。Vite 的开发服务器更多利用浏览器原生 ESM：入口加载后，浏览器沿着 import 发起模块请求，服务器按需转换并返回。项目越大，按需模型越能减少首次启动压力。`, keywords: ["dev server", "native ESM", "import"], visual: { type: "flow", steps: [{ title: "浏览器", text: "请求 main.ts" }, { title: "import", text: "继续请求模块" }, { title: "Vite", text: "按需转换返回" }] } },
    { id: "prebundle", nav: "依赖预构建", title: "依赖预构建把第三方包整理成更适合开发的形态", kicker: "pre-bundle", lead: "源码模块按需处理，第三方依赖也要先整理。", text: `很多第三方包体积大、文件多，格式也不完全统一。Vite 会在开发前对依赖做预构建，把常见依赖转换成浏览器更容易加载的 ESM，并减少大量零散请求。这样页面启动和后续更新都更稳定。`, keywords: ["pre-bundle", "dependency", "ESM"], visual: { type: "cards", cards: [{ title: "格式统一", text: "转换成开发期 ESM。", tag: "format" }, { title: "减少请求", text: "整理第三方依赖。", tag: "speed" }, { title: "缓存复用", text: "依赖不常变化。", tag: "cache" }] } },
    { id: "hmr", nav: "HMR", title: "HMR 让变化模块就地更新", kicker: "HMR", lead: "改一个组件，不必每次刷新整页。", text: `HMR 是 Hot Module Replacement。开发时文件变化后，Vite 会定位受影响模块，把更新消息推给浏览器。框架插件接到更新后，可以尽量保留页面状态，只替换组件或样式。HMR 的价值不是炫技，而是缩短修改到反馈的时间。`, keywords: ["HMR", "module", "state"], visual: { type: "flow", steps: [{ title: "保存文件", text: "源码变化" }, { title: "定位模块", text: "模块图更新" }, { title: "推送消息", text: "浏览器接收" }, { title: "局部替换", text: "状态尽量保留" }] } },
    { id: "transform", nav: "转换管线", title: "转换管线处理 TypeScript、CSS 和静态资源", kicker: "transform", lead: "浏览器能运行的产物，往往不是你写下的原始源码。", text: `Vite 在开发和构建中都会经过转换管线。TypeScript 要去掉类型，现代 JavaScript 可能要转换兼容性，CSS 可能经过预处理或模块化，图片和字体会变成可引用资源。插件系统让这些转换在统一流水线里协作。`, keywords: ["transform", "TypeScript", "CSS", "plugin"], visual: { type: "cards", cards: [{ title: "TS", text: "去掉类型或转语法。", tag: "code" }, { title: "CSS", text: "预处理和模块化。", tag: "style" }, { title: "assets", text: "图片字体生成 URL。", tag: "file" }] } },
    { id: "build", nav: "生产构建", title: "生产构建输出可缓存、可部署的资源", kicker: "bundle", lead: "上线时不只是能跑，还要加载快、缓存稳、版本清楚。", text: `生产构建通常会基于 Rollup 打包，输出带 hash 的 JavaScript、CSS 和资源文件。代码会被压缩，模块会被合并或拆分成 chunk。动态导入可以变成按需加载的分包。最终产物进入 CDN、缓存和监控链路，这也是后面交付章节要展开的内容。`, keywords: ["Rollup", "chunk", "hash", "CDN"], visual: { type: "flow", steps: [{ title: "模块图", text: "从入口分析" }, { title: "打包", text: "合并与分割" }, { title: "压缩", text: "减少体积" }, { title: "输出", text: "带 hash 文件" }] } },
    { id: "summary", nav: "整体总结", title: "Vite 的核心是围绕模块图组织反馈和产物", kicker: "下一期：代码质量工具链", lead: "开发快和上线稳，是两套目标下的同一张模块图。", text: `这一期收一下：Vite 开发服务器利用原生 ESM 按需返回模块；依赖预构建让第三方包更适合开发；HMR 缩短修改到反馈的路径；转换管线处理 TypeScript、CSS 和资源；生产构建再打包、压缩、分包并输出可部署文件。下一期看 Formatter、Lint、类型检查和测试怎样一起守住代码质量。`, keywords: ["Vite", "module graph", "quality"], visual: { type: "cards", cards: [{ title: "开发", text: "按需 + HMR。", tag: "dev" }, { title: "转换", text: "代码与资源处理。", tag: "pipe" }, { title: "生产", text: "打包和缓存产物。", tag: "build" }] } }
  ],
  research: { center: "Vite 如何用模块图同时服务开发反馈和生产构建？", answers: ["开发服务器按需处理 ESM 请求。", "依赖预构建优化第三方包加载。", "HMR 基于模块图定位更新。", "生产构建输出可缓存资源。"], outOfScope: ["插件 API 全量讲解。", "Rollup 深度配置。", "具体框架模板细节。"], sources: [["官方文档", "Vite Guide", "开发服务器与构建"], ["工具链", "Rollup", "生产打包语境"], ["Web 平台", "ES Modules", "按需模块加载基础"]], risks: ["不要把开发服务器和生产构建混成一条命令。", "不要只背 Vite 快，要解释快在哪里。"] },
  articleSections: [{ title: "开发服务器", body: "Vite 开发期利用浏览器原生 ESM 按需处理模块。" }, { title: "依赖预构建和 HMR", body: "预构建减少第三方依赖压力，HMR 缩短反馈路径。" }, { title: "转换管线", body: "TypeScript、CSS 和静态资源都会经过转换。" }, { title: "生产构建", body: "上线产物需要打包、压缩、分包和 hash。" }],
  articleSummary: "Vite 的价值在于用模块图组织开发反馈和生产产物。理解这条流水线，比记命令更重要。"
};
