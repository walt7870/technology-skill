# Python 基础客户教程本地校验报告

更新时间：2026-08-02 20:12 CST

## 范围

- 课程：Python 基础客户教程：从会运行到能交付
- 范围：EP01-EP24
- 状态：本地文字制作包完成；24 集本地 draft 视频已生成；local-only

## 文件完整性

| 类别 | 期望数量 | 实际数量 | 结果 |
| --- | ---: | ---: | --- |
| 口播脚本 `series/epXX/script.md` | 24 | 24 | passed |
| 分镜 `series/epXX/storyboard.md` | 24 | 24 | passed |
| 视频数据 `series/epXX/video-data.mjs` | 24 | 24 | passed |
| 配套文章 `articles/*.md` | 24 | 24 | passed |
| 制作卡 `production-cards/epXX.md` | 24 | 24 | passed |
| TTS 音频 `series/epXX/assets/audio/narration.wav` | 24 | 24 | passed |
| 字幕 `series/epXX/assets/audio/*.srt` | 24 | 24 | passed |
| 语义时间线 `series/epXX/assets/data/timeline.json` | 24 | 24 | passed |
| HyperFrames 工程 `series/epXX/index.html` | 24 | 24 | passed |
| MP4 草稿视频 `series/epXX/output/epXX.mp4` | 24 | 24 | passed |

## 运行校验

- `examples/` 下 27 个 `.py` 示例脚本已逐个运行通过。
- EP01-EP24 的 `video-data.mjs` 已逐个通过 Node ESM 导入校验。
- `python3 -m py_compile` 已覆盖所有示例 `.py` 文件并通过。
- 技术系列审计识别到 24 个 episode。
- 项目目录下没有残留 `__pycache__` 或 `.pyc`。
- EP01-EP24 的 `timeline.json` 已通过 `check_timeline.py --strict-short-line`，字幕行宽最大值不超过 34 个字符。
- EP01-EP24 的 HyperFrames 工程已通过 `npx --yes hyperframes@0.7.54 check --json`。
- EP01-EP24 已用 `npx --yes hyperframes@0.7.54 render --quality draft` 渲染为 MP4。
- EP01-EP24 已通过 `check_video.sh`：H.264 1920x1080 30fps + AAC 48kHz，`black_segments=0`，`long_silence_segments=0`。
- 已生成 72 帧视觉抽样总览：`qa/visual-sample/latest-contact-sheet.jpg`，抽查未见空白画面或明显字幕遮挡。

## 视频汇总

- 视频数量：24
- 总时长：4712.79 秒，约 78 分 33 秒
- 单集时长范围：168.98 秒到 235.63 秒
- 输出位置：`series/epXX/output/epXX.mp4`
- 生成日志：`video-generation.log`、`qa-generation.log`、`video-qa.log`、`render-logs/epXX.log`

## 保留边界

- 当前视频为 draft 渲染，不等同于最终发布版。
- 未进行人工逐集完整审片。
- 未发布到 B 站或博客。

## 状态措辞

可用措辞：EP01-EP24 本地文字制作包完成；24 集本地 draft 视频生成完成；自动视频 QA 通过；local-only。

不可用措辞：已人工完整审片、uploaded、published。
