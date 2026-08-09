# EP17 Storyboard：JavaScript 模块系统：import、export、依赖图与加载策略

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《JavaScript 模块系统：import、export、依赖图与加载策略》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | 模块系统让前端代码从脚本变成依赖图 | flow | ESM、import、export、dependency graph |
| S02 导出导入 | export 暴露能力，import 使用能力 | code | export、import、default |
| S03 模块作用域 | 模块有自己的作用域，并且只执行一次 | cards | module scope、singleton、side effect |
| S04 依赖图 | import 会形成模块依赖图 | flow | dependency graph、entry、bundle |
| S05 动态导入 | dynamic import 用 Promise 按需加载模块 | code | dynamic import、chunk、lazy loading |
| S06 打包器 | 打包器基于模块图做转换和优化 | cards | bundle、tree shaking、Vite、Rollup |
| S07 整体总结 | 模块系统是现代前端工程的骨架 | cards | ESM、TypeScript、Node |
