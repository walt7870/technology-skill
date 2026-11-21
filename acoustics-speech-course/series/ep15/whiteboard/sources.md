# 资料与视觉来源

访问日期：2026-10-04（Asia/Shanghai）。这是概念解释片，不是 VAD 性能测试。

- [WebRTC VAD 接口](https://github.com/wiseman/py-webrtcvad/blob/master/README.rst)：短 PCM 帧、10/20/30 ms、二值语音判断。片中 20 ms 为示例，不套用于所有模型。
- [WebRTC 官方包装器示例](https://github.com/wiseman/py-webrtcvad/blob/master/example.py)：ring buffer 保留触发前音频，连续判断决定开始与停止。
- [Silero VAD 工具源码](https://github.com/snakers4/silero-vad/blob/master/src/silero_vad/utils_vad.py)：语音分数、threshold/neg_threshold、min_silence_duration_ms 与 speech_pad_ms。片中讲述双门槛与尾部等待的机制，不宣称通用默认值。
- 检测语音、识别内容、确认说话人、判断一句话结束是不同职责。语音分数、波形、600 ms 和图中曲线均为教学示意。
- [风格参考](https://www.bilibili.com/video/BV1MDLq6ZE5H/)：只借鉴白底黑线、生活比喻和低密度图画，不使用其原画、旁白或品牌。
- HyperFrames 注册表 `whiteboard-ink`：安装来源参考保存在 `references/whiteboard-ink.html`，使用其真实路径长度测量思路；新工程所有 VAD 几何与时间安排原创。
- [Long Cang](https://github.com/google/fonts/tree/main/ofl/longcang)、[Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc)：OFL 开源字体，使用覆盖本片文字的 WOFF 子集，许可证随资产保存。

字幕与视觉切换来自 Edge TTS 的真实 SRT 和解码音频时长，不使用按字数估计的时间。
