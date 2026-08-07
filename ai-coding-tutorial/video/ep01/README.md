# AI 编程实战视频工程

标题：《AI 编程实战：让 Codex 从需求走到可验证交付》

## 交付

- 成片：`output/ai-coding-codex-verifiable-delivery.mp4`
- 三张封面：`output/covers/cover-01.png` 至 `cover-03.png`
- 旁白脚本：`script.md`
- 20 场分镜：`storyboard.md`
- 视觉与声音设计：`design.md`
- 真实时间轴：`assets/data/timeline.json`
- HyperFrames 工程：`index.html`、`project-config.json`、`tools/build-video.mjs`
- QA：`qa-report.md` 与 `qa/`

## 本地重建

前置：Node.js、ffmpeg、Edge TTS、Chrome。

```bash
node tools/build-video.mjs
npx --yes hyperframes@0.7.54 check --json
npx --yes hyperframes@0.7.54 inspect --json --samples 22
npx --yes hyperframes@0.7.54 render \
  --output output/ai-coding-codex-verifiable-delivery.mp4 \
  --fps 30 --quality high --crf 18 --workers auto --strict
```

语音由 20 个场景分别生成，修改单场时无需重建其他 TTS。场景间使用 0.52 秒、RMS 约负 39.6 分贝的粉红房间底噪，保留自然停顿并避免数字静音断层。

当前旁白使用 Edge TTS `zh-CN-YunyangNeural`（云扬），语速 `+2%`、音高 `+0Hz`。

## 状态

仅本地生成。没有创建远程仓库、PR、部署、上传、排期或发布。
