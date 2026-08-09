# EP03 QA Report：Web 平台的三门语言

状态：`QA passed`
发布状态：`local-only`

## 产物

- 脚本：`series/ep03/script.md`
- 分镜：`series/ep03/storyboard.md`
- 研究卡：`series/ep03/research-card.md`
- 旁白与字幕一致性报告：`series/ep03/assets/data/narration-caption-consistency.json`
- 时间轴：`series/ep03/assets/data/timeline.json`
- 成片：`series/ep03/output/ep03-draft.mp4`
- 联系表：`series/ep03/qa/contact-sheet.png`
- 场景抽帧：`series/ep03/qa/frames/`

## 已完成检查

1. `node tools/build-assets.mjs`
   - 生成真实音频、逐场字幕、合并音轨和 timeline。
   - 输出一致性报告，7 个场景全部 `sourceRawSrtMatch=true`、`sourceTimelineMatch=true`、`asciiTokensAtomic=true`。

2. `python3 ~/.codex/skills/technical-explainer-video-pipeline/scripts/check_timeline.py assets/data/timeline.json --strict-short-line`
   - 通过。
   - 无重叠、无跨场、无孤立标点，未触发警告或错误。

3. `npx --yes hyperframes@0.7.54 check --json`
   - 通过。
   - 版式、运行时、动效与对比度均为 `ok`。

4. `npx --yes hyperframes@0.7.54 inspect --json --samples 22`
   - 通过。
   - 22 个采样点未发现错误。

5. `~/.codex/skills/technical-explainer-video-pipeline/scripts/check_video.sh output/ep03-draft.mp4`
   - 通过。
   - `h264` / `aac`，1920x1080，30fps。
   - `black_segments=0`
   - `long_silence_segments=0`

6. 场景抽帧与联系表复核
   - 已抽取 7 个场景中点帧并生成 `qa/contact-sheet.png`。
   - 开头、HTML、Browser Models、结尾帧检查通过；字幕位于安全带内，没有压住主体图块。

## 结论

EP03 已达到本地交付标准，可视为 `rendered` 且 `QA passed`。
当前仍是 `local-only`，未进行上传或发布。
