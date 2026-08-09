# EP20 Storyboard：Vite 构建流水线：原生 ESM、HMR、转换与打包

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《Vite 构建流水线：原生 ESM、HMR、转换与打包》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | Vite 把开发请求和生产构建分成两条路径 | flow | Vite、ESM、HMR、bundle |
| S02 开发服务器 | 开发服务器用原生 ESM 按需服务源码 | flow | dev server、native ESM、import |
| S03 依赖预构建 | 依赖预构建把第三方包整理成更适合开发的形态 | cards | pre-bundle、dependency、ESM |
| S04 HMR | HMR 让变化模块就地更新 | flow | HMR、module、state |
| S05 转换管线 | 转换管线处理 TypeScript、CSS 和静态资源 | cards | transform、TypeScript、CSS、plugin |
| S06 生产构建 | 生产构建输出可缓存、可部署的资源 | flow | Rollup、chunk、hash、CDN |
| S07 整体总结 | Vite 的核心是围绕模块图组织反馈和产物 | cards | Vite、module graph、quality |
