# VAD 黑白手绘短版 QA

日期：2026-10-04（Asia/Shanghai）。状态：`QA passed` / `local-only`。

## 交付

- 成片：`output/vad-whiteboard.mp4`，207.967 秒，约 3 分 28 秒。
- 六场、35 个语义画面、36 条引擎字幕；`assets/data/timeline.json` 为唯一时间来源。
- 原创门卫、火柴人、风扇、波形、帧格子与回放带插画；Long Cang 手写字体与 Noto Sans SC 字幕均已加载。
- `script.md`、`STORYBOARD.md`、`design.md`、`sources.md` 和构建脚本齐全；原 EP15 长版保留。

## 检查证据

| 项目 | 结果 |
|---|---|
| 技术与旁白 | 明确区分 VAD、ASR、说话人确认和端点策略；大声不等于语音；20 ms 和 600 ms 均为示例；波形与分数为教学示意，无性能排名或虚假实跑声明 |
| 字幕 | `qa/timeline-check.json`：0 错误、0 警告，最长 31 字；真实 SRT，不按字数估计时间 |
| HyperFrames | 固定 0.7.54；`qa/hyperframes-check.json`：lint/runtime/layout/contrast 通过，37/37 对比度检查通过 |
| 密集采样 | `qa/hyperframes-inspect.json`：22 个采样点，0 问题 |
| 画面复核 | 35 个语义画面预览均已审阅；修正回放说明与箭头、漏检气泡与标题、门槛标签与曲线的碰撞；字体加载 16/16 |
| 最终编码 | `qa/video-check.txt`：H.264、1920×1080、30 fps；AAC、48 kHz、双声道；成片与真实时间轴差 0.007 秒 |
| 黑帧 / 静音 | 最终 MP4：0 个持续超过 0.5 秒的黑帧段，0 个低于 -45 dB 且持续超过 1.5 秒的静音段 |
| 音量 | 原旁白约 -23.6 LUFS；统一增加 5 dB，最终 -18.5 LUFS、真峰值 -1.4 dBFS，没有削波；无背景音乐 |
| 最终抽帧 | 六场中点、五处接缝前后、开场和结尾，共 18 张最终 MP4 抽帧已复核；`qa/contact-sheet.jpg` 保留六场中点，具体时间见 `qa/sampling.json` |

## 边界

本轮完成技术文本、时间线、自动音频与画面采样检查，没有进行整片人工听感验收。发布前需完整听一遍 VAD/ASR 字母读音及逐句配音接缝。

成片没有上传、定时或发布。音视频、GSAP 依赖、缓存与批量抽帧已排除 Git；开源字体子集携带 OFL 许可证，没有复制系统字体。
