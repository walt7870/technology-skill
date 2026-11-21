# EP02 V2 QA 报告

状态：`QA passed`

## 产物

- 口播脚本：`script.md`
- 视频数据：`video-data.mjs`
- 语义时间线：`assets/data/timeline.json`
- 成片：`output/ep02-v2.mp4`
- 配音：`assets/audio/narration.wav`
- 配音：`zh-CN-YunyangNeural`，男声，`-6%`，`-2Hz`

## 检查结果

- 8 个场景，90 条字幕，最长字幕行 30 字，严格字幕检查通过。
- HyperFrames 0.7.54 `check`：lint、runtime、layout、motion、contrast 全部通过。
- 成片：1920x1080，30fps，H.264 + AAC，355.1 秒；黑帧 0 段，长静音 0 段。
- 黑帧：0 段。
- 长静音：0 段。
- 每场中点帧：`qa/frames/01-failure.jpg` 至 `qa/frames/08-ending.jpg`。
- 转场抽帧：`qa/transitions/01-command.jpg` 至 `qa/transitions/07-ending.jpg`；接触表：`qa/contact-sheet.jpg`；转场表：`qa/transition-sheet.jpg`。
- 已复核主体画面、字幕安全带、进度条和转场抽帧，未见空白规则场景或左侧目录。

## 内容复核

本集围绕“脚本为什么找不到文件”推进，依次解释解释器入口、当前工作目录、脚本目录、`__file__` 路径链和错误分层，结尾收束为可重复运行的启动检查单。没有复用旧版固定模板。
