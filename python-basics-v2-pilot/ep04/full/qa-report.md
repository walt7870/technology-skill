# EP04 技术 QA 报告

更新时间：2026-08-07 CST

## 内容

- 标题：变量和对象：名字、值和引用
- 场景：10
- 旁白：约 302.616 秒，约 5 分 03 秒
- 声线：`zh-CN-YunjianNeural`，`rate=-8%`，`pitch=-10Hz`
- 内容检查：公开旁白未发现制作提示或不相干的系列说明；主题集中在名字、对象、绑定、共享、可变性、函数参数和排查工具。

## 自动检查

| 检查 | 结果 |
| --- | --- |
| `check_timeline.py --strict-short-line` | 通过；10 场景，84 条字幕，最长 24 字，无警告、无错误 |
| `hyperframes check . --json` | 通过；lint、runtime、layout、motion 全部无问题 |
| `hyperframes inspect . --json --samples 22` | 通过；22 个采样点，0 个 issue |
| 对比度检查 | 通过；147/147 |
| 编码检查 | 通过；1920×1080，H.264，30fps，AAC，48kHz，双声道 |
| 黑帧检查 | 通过；`black_segments=0` |
| 长静音检查 | 通过；`long_silence_segments=0` |

## 抽帧复核

复核文件：`qa/snapshots-ep04/contact-sheet-1.jpg`、`qa/snapshots-ep04/contact-sheet-2.jpg`

已检查开场、10 个场景中点、结尾和关键转场。结论：场景导航与右侧内容同步，字幕位于播放器安全带，代码和关系图未见溢出、连线穿字、重复目录或无关生产提示。

## 交付物

- 脚本：`../script.md`
- 分镜：`../storyboard.md`
- 工程：`index.html`、`hyperframes.json`
- 时间线：`assets/data/timeline.json`
- 成片：`output/ep04-full.mp4`

状态：`QA passed` / `local-only`
