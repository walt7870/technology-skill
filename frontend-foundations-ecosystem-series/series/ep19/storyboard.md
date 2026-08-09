# EP19 Storyboard：Node.js 与包管理：npm、pnpm、依赖树和 Lockfile

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《Node.js 与包管理：npm、pnpm、依赖树和 Lockfile》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | Node.js 让前端工具跑在浏览器之外 | flow | Node.js、package.json、lockfile、pnpm |
| S02 运行时 | Node.js 是浏览器外的 JavaScript 运行时 | cards | runtime、DOM、filesystem |
| S03 package.json | package.json 是项目的依赖和脚本说明书 | code | dependencies、devDependencies、scripts |
| S04 安装依赖 | 包管理器从 registry 解析并安装依赖 | flow | registry、dependency tree、install |
| S05 Lockfile | lockfile 锁住依赖树的具体版本 | cards | lockfile、version range、CI |
| S06 脚本流水线 | scripts 把开发、构建和检查串成统一入口 | flow | dev、build、lint、test |
| S07 整体总结 | 包管理把前端项目变成可复现的工程 | cards | Node.js、lockfile、Vite |
