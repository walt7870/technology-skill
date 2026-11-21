# 大白话讲解：声学 VAD

EP15 的原创黑白手绘短版，参考白板火柴人与生活类比的叙述方式。主比喻是语音系统门口的门卫，六场说明职责、响度陷阱、逐帧判断、起点保护、尾部等待和误检漏检。

实际时长：3 分 28 秒（207.96 秒）。配音为 `zh-CN-YunjianNeural` / `-14%` / `-12Hz`，1920×1080、30 fps。平台状态始终以 `production-status.md` 为准。

## 文件

- [成片](output/vad-whiteboard.mp4)
- [旁白稿](script.md)
- [语音时间轴](assets/data/timeline.json)
- [分镜](STORYBOARD.md)
- [设计](design.md)
- [QA 报告](qa-report.md)
- [资料](sources.md)

## 重建

要求 Node.js、Edge TTS、ffmpeg/ffprobe 与 Chromium。HyperFrames 保持课程版本 `0.7.54`；开源字体子集与许可证随工程保存，旁白、成片、依赖和批量抽帧不进入 Git。

```bash
mkdir -p assets/vendor
curl -L --fail https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js -o assets/vendor/gsap.min.js
npm run build
node verify.mjs --pre-render
npm run render
node verify.mjs --video-only
```

最后一步提取最终 MP4 的每场中点、场景边界和开闭场，仍须人眼检查 `qa/contact-sheet.jpg` 和 `qa/frames/`。旁白使用真实 SRT，不能将估算时长替代字幕时间。
