# EP24 Storyboard：Web 渲染架构：CSR、SSR、SSG、Hydration 与 Islands

状态：`planned`（由基础生产模板生成，等待 QA 关闭后更新）

## 视频规格

- 标题：《Web 渲染架构：CSR、SSR、SSG、Hydration 与 Islands》
- 画布：1920×1080，30fps。
- 主视觉：代码、浏览器结果、证据卡片和机制流程图。
- 字幕：下方安全带；英文技术 token 保持完整；字幕文本由真实 TTS SRT 与最终 timeline 一致性检查生成。

## 场景表

| 场景 | 本场技术内容 | 视觉类型 | 关键标签 |
| --- | --- | --- | --- |
| S01 本期内容 | 渲染架构决定 HTML 从哪里来、交互何时接上 | flow | CSR、SSR、SSG、Hydration、Islands |
| S02 CSR | CSR 把主要渲染工作放在浏览器里 | flow | CSR、client、SPA |
| S03 SSR | SSR 在服务器生成首屏 HTML | flow | SSR、server、Hydration |
| S04 SSG | SSG 在构建时预生成静态 HTML | flow | SSG、static、CDN |
| S05 Hydration | Hydration 让静态 HTML 接上事件和状态 | cards | Hydration、event、state |
| S06 Islands | Islands 把交互限制在真正需要的区域 | cards | Islands、partial hydration、JavaScript |
| S07 整体总结 | 渲染架构是在内容、交互和性能之间分配成本 | cards | CSR、SSR、SSG、Islands |
