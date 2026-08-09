# EP33 Storyboard：Angular 深讲：完整框架、组件模板、依赖注入、Signals 与大型应用结构

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《Angular 深讲：完整框架、组件模板、依赖注入、Signals 与大型应用结构》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | Angular 把 UI、路由、表单、依赖和工程结构一起纳入框架约束 | cards | Angular、DI、signals、Router |
| S02 组件模板 | Angular 组件由 TypeScript 类、模板和样式共同组成 | code | component、template、TypeScript |
| S03 模板绑定 | 模板绑定让属性、事件和控制流变成显式关系 | cards | binding、event、control flow |
| S04 依赖注入 | 依赖注入让组件不用自己创建依赖，而是声明自己需要什么 | flow | DI、injector、service |
| S05 Service | service 承载跨组件业务能力，不只是请求接口的工具类 | cards | service、business logic、test |
| S06 Signals | signals 用显式状态读写关系表达响应式更新 | flow | signals、computed、effect |
| S07 路由结构 | Angular Router 把 URL、页面组件和加载边界连接起来 | flow | Router、lazy loading、guard |
| S08 表单体系 | Angular Forms 把输入值、校验状态和提交流程组织成模型 | cards | Forms、FormControl、validation |
| S09 RxJS | RxJS 常用于表达随时间到来的异步数据流 | flow | RxJS、Observable、switchMap |
| S10 工程结构 | CLI、standalone 组件和目录约定把工程结构前置 | cards | CLI、standalone、NgModule |
| S11 测试 | Angular 的强结构让组件和 service 更容易替换依赖来测试 | flow | testing、mock、TestBed |
| S12 变更检测 | 变更检测决定状态变化后哪些模板需要重新检查 | cards | change detection、OnPush、track |
| S13 架构边界 | Angular 适合把复杂业务拆成页面、领域 service 和共享基础设施 | flow | architecture、domain service、boundary |
| S14 整体总结 | Angular 的优势和成本都来自完整框架与强约束 | cards | Angular、DI、Forms |
