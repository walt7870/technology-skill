# 前半段有声预览 QA 报告

> 检查日期：2026-08-01  
> 范围：EP00-EP09 前半段视频预览  
> 输出：`output/python-concurrency-first-half-preview.mp4`

## 本轮修正

- 增加 TTS 旁白：`generated/narration.wav`。
- 增加真实字幕时间轴：`generated/timeline.json`。
- `index.html` 改为按真实音频时长驱动画面，而不是固定 18 秒一集。
- 每集旁白围绕四类可见信息：证据句、节点、判断句、下一集连接。
- 字幕改为逐句显示，并加深色底，避免遮挡和低对比度。
- 删除旧的无声预览数据文件 `video-data.js`，保留 `video-data.mjs` 作为唯一人工维护数据源。
- 重写 EP00-EP09 旁白，去掉“画面上”“核心判断是”“这一集收束”等读稿式提示词。
- 场景转场改为音频边界上的稳定切换，取消整页交叉淡入淡出，避免黑场闪断和相邻场景叠字。
- 每集底部连接语从“本集收束”改为“下一步”，弱化稿件感。
- EP02-EP09 英文技术词和代码标识符改为完整 token 渲染，避免 `asyncio`、`Queue`、`to_thread`、`ProcessPool` 等被拆成两行字母。
- 增加 `npm run check:tokens`，防止后续模板改动丢失英文 token 不断字规则。

## 验证结果

| 检查 | 结果 |
| --- | --- |
| `npm run build:assets` | 通过，生成 277.9 秒旁白和 113 条字幕 |
| `npm run check:tokens` | 通过，英文 token 包裹和 `nowrap` 规则存在 |
| `npm run check:alignment` | 通过，EP00-EP09 关键术语覆盖率 50.0%-75.0%，字符覆盖率 59.0%-83.3% |
| `npm run check` | 通过，0 error、0 warning |
| `npm run inspect` | 通过，22 个采样点无布局问题 |
| MP4 视频流 | H.264，1920x1080，30fps，277.93 秒 |
| MP4 音频流 | AAC，277.95 秒 |
| 音量检测 | mean_volume -26.7 dB，max_volume -6.8 dB，非静音 |
| 黑场检测 | 未检测到 0.08 秒以上黑场闪断 |
| EP02-EP09 联系表 | 已生成 `generated/ep02-ep09-token-contact.jpg`，抽帧检查英文技术词未拆字母断行 |

## 当前边界

- 这是前半段合集式预览，不是最终单集成片。
- 旁白为 TTS 预览音色，后续正式制作可以替换真人配音或更稳定的 TTS。
- 后续若改 `video-data.mjs`，需要重新运行 `npm run build:assets`，再运行检查和渲染。
