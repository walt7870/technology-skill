# RAG EP01 v3：电商客服全景

12 场完整总览，替代短开场预览作为最新课程第一集。全部政策与数字为合成教学案例。

生产源：episode.mjs；旁白：script.md；时间轴：assets/data/timeline.json；当前修订成片：output/rag-ep01-v3-revised.mp4（9:22）。旧 output/rag-ep01-v3.mp4（9:11）为历史版本，不与当前源稿混用。
语音：Edge zh-CN-YunjianNeural，rate -8%，pitch -12Hz，48k stereo。字幕来自引擎 SRT，而非字符估时。
HyperFrames 固定 0.7.77，GSAP 3.14.2，1920x1080 / 30fps。

运行顺序：node scripts/prepare.mjs → node scripts/build-audio.mjs → node scripts/build-composition.mjs → HyperFrames check/inspect/render → node scripts/qa.mjs。
真实进度与未完成门禁见 qa-report.md 和 ../production-status.md。
简介见 video-description.md，章节由真实时间轴生成。未上传。
