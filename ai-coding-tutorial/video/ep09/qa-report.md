# Cloud Agent、Worktree 与多 Agent：并行不是复制任务 — QA Report

> 状态：local-only  
> 核验日期：2026-07-20

## 交付事实

- 场景：19；字幕线索：205；时长：752.83 秒。
- 视频：h264，1920×1080，30/1。
- 音频：aac，48000 Hz，2 声道。
- 配音：Edge TTS `zh-CN-YunyangNeural`，`+2%`，`+0Hz`。

## 自动检查

- 时间轴严格检查：通过；无字幕重叠、跨场或短尾行。
- HyperFrames check：通过；运行时、布局与对比度无错误。
- HyperFrames 22 点 inspect：通过；无溢出或裁切问题。
- 视频编码、黑帧、长静音与流信息检查：通过。
- 音频间隙：18 个场间间隙全部低于 -55 dB；其中 3 个章节边界使用 0.52 秒数字静音。
- 编码后逐场中点：19 张；转场中点：18 张；联系表已生成。

## 动画轨迹审计

- 映射 Tween：358 / 992；死区：0。
- 标记计数：paced-slow=30，offscreen=287，collision=220。
- 说明：共享选择器会跨多个隐藏场景取样，水平推场和入口初态会被动画地图标成 offscreen；父子文字与容器会被几何近似标成 collision；整场网格与图片的持续相机运动被标成 paced-slow。以上属于既定转场、容器嵌套和单一环境运动。22 点布局检查与编码后逐场/转场联系表用于排除真实溢出、遮挡和空帧。

## 人工抽检重点

- 开场先展示全章地图，再平滑进入第一个机制场景。
- 每个章节边界无合成噪声，视觉使用 blur/focus，音频只保留数字静音。
- 字幕位于 124 px 安全带，不遮挡结构图、代码或技术标签。
- 最后一场回收本章所有章节，不引入新的未解释结论。

## 文件

- 成片：`output/cloud-agent-worktree-multi-agent.mp4`
- 场景联系表：`qa/encoded-scene-contact-sheet.jpg`
- 转场联系表：`qa/encoded-transition-contact-sheet.jpg`
- 封面候选：`output/covers/cover-01.png` 至 `cover-03.png`
