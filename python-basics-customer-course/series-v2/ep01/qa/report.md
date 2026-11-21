# EP01 V2 QA 报告

状态：`QA passed`

## 产物

- 口播脚本：`script.md`
- 视频数据：`video-data.mjs`
- 语义时间线：`assets/data/timeline.json`
- 成片：`output/ep01-v2.mp4`
- 配音：`assets/audio/narration.wav`
- 配音：`zh-CN-YunyangNeural`，男声，`-6%`，`-2Hz`

## 检查结果

- 8 个场景，67 条字幕，最长字幕行 30 字，严格字幕检查通过。
- HyperFrames 0.7.54 `check --json`：lint、runtime、layout、motion、contrast 全部通过。
- 成片：1920x1080，30fps，H.264 + AAC，277.9 秒。
- 黑帧：0 段。
- 长静音：0 段。
- 抽帧复核：开头、代码、字典、列表、条件规则、统计、边界和结尾均有有效内容；无左侧目录，无空白规则场景。
- 每场中点帧：`qa/frames/01-opening.jpg` 至 `qa/frames/08-ending.jpg`。
- 接触表：`qa/contact-sheet.jpg`；已复核标题、主体画面、字幕安全带和进度条均完整可见。

## 内容复核

本集围绕客户名单推进，依次解释变量、字符串、字典、列表、条件检查和来源统计。没有使用旧版的固定“核心判断、实战改造、验收动作”文案模板。
