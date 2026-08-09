# EP33 QA Report：Angular 深讲：完整框架、组件模板、依赖注入、Signals 与大型应用结构

状态：`QA passed`
发布状态：`local-only`

## 产物

- 脚本：`series/ep33/script.md`
- 分镜：`series/ep33/storyboard.md`
- 研究卡：`series/ep33/research-card.md`
- 旁白与字幕一致性报告：`series/ep33/assets/data/narration-caption-consistency.json`
- 时间轴：`series/ep33/assets/data/timeline.json`
- 成片：`series/ep33/output/ep33-draft.mp4`
- 联系表：`series/ep33/qa/contact-sheet.png`

## 已完成检查

- `node ../../tools/build-basic-episode.mjs`：生成真实音频、timeline 和字幕一致性报告。
- `check_timeline.py --strict-short-line`：通过。
- `narration-caption-consistency.json`：`ok=true`，旁白文本、TTS SRT 与最终 timeline 字幕一致，英文技术 token 未拆分。
- `npx --yes hyperframes@0.7.54 check --json`：通过。
- `npx --yes hyperframes@0.7.54 inspect --json --samples 22`：通过。
- `npx --yes hyperframes@0.7.54 render --quality high --fps 30 --output output/ep33-draft.mp4`：通过。
- `check_video.sh output/ep33-draft.mp4`：通过。

```text
{
    "programs": [

    ],
    "stream_groups": [

    ],
    "streams": [
        {
            "codec_name": "h264",
            "width": 1920,
            "height": 1080,
            "r_frame_rate": "30/1"
        },
        {
            "codec_name": "aac",
            "sample_rate": "48000",
            "channels": 2,
            "r_frame_rate": "0/0"
        }
    ],
    "format": {
        "duration": "553.877333"
    }
}
black_segments=0
long_silence_segments=0
```

## 抽帧复核

已抽取 14 个场景中点帧并生成 `qa/contact-sheet.png`。字幕位于安全带内，主体图块可读。

## 结论

EP33 已达到本地交付标准，可视为 `rendered` 且 `QA passed`。当前仍是 `local-only`，未进行上传或发布。
