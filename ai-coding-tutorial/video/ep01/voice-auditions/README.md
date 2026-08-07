# 技术科普发音人试听

核验日期：2026-07-20

本目录用于在重跑完整视频前比较旁白音色，不覆盖现有成片。所有候选使用同一段文案，并经 FFmpeg 归一化到 `-16 LUFS`、峰值 `-1.5 dBTP`。候选包含讯飞超拟人和 Edge TTS 两组。

## 推荐顺序

1. 讯飞 `聆飞逸`：专业度和活泼感最均衡。
2. 讯飞 `播客男声`：清朗柔和，适合长视频。
3. 讯飞 `活泼少年`：节奏鲜明，适合图解密集的 B 站科普。
4. 讯飞 `聆小珊`：女声首选，亲切自然，不甜腻。
5. Edge `zh-CN-YunxiNeural`：明亮活泼，适合作为零成本备选。
6. Edge `zh-CN-XiaoxiaoNeural`：温暖灵动，长时间听感稳定。
7. Edge `zh-CN-YunyangNeural`：当前正式成片选用，`+2% / +0Hz`。
8. Edge `zh-CN-YunjianNeural`：上一版成片音色，`-8% / -12Hz`，明显更沉稳。

## 重新生成

```bash
cd /Users/niu/project/AI/技术科普/ai-coding-tutorial/video/ep01
node tools/generate-voice-auditions.mjs
node tools/generate-iflytek-auditions.mjs
```

讯飞脚本调用开放平台产品体验所使用的临时签名接口，不读取、保存或输出永久 `APPID / APIKey / APISecret`。正式批量成片时应改用控制台授权的超拟人 WebAPI，而不是依赖体验接口。

选择音色后，再修改 `tools/build-video.mjs` 中的 `VOICE`、`RATE`、`PITCH` 并重建完整旁白。讯飞超拟人应接入同一中间产物约定：每场景输出 MP3/SRT，再转为 48kHz 双声道 WAV，后续时间轴和视频构建逻辑无需改变。
