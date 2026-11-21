# EP15 VAD 资料与版本记录

访问日期：2026-10-02（Asia/Shanghai）。网页内容可能继续变化；下面记录本次制作使用的公开入口和关键事实。

| 主题 | 资料 | 本次使用的事实 |
|---|---|---|
| WebRTC VAD | [py-webrtcvad README](https://github.com/wiseman/py-webrtcvad/blob/master/README.rst) | 16-bit mono PCM；8/16/32/48 kHz；10/20/30 ms；aggressiveness 0-3 |
| Silero VAD | [官方 README](https://github.com/snakers4/silero-vad/blob/master/README.md) | PyTorch/ONNX 路径；8/16 kHz；流式与离线使用方式 |
| FunASR FSMN-VAD | [FunASR README](https://github.com/modelscope/FunASR/blob/main/README.md) | `fsmn-vad` 作为 ASR pipeline 的 VAD 组件 |
| 说话人处理边界 | [pyannote.audio README](https://github.com/pyannote/pyannote-audio/blob/develop/README.md) | 主要定位是 speaker diarization toolkit，不与轻量实时 VAD 等同 |

## 版本边界

- 本文和视频没有把公开仓库的 `main` / `develop` 内容当作固定 benchmark。
- 选型只描述接口、定位和工程取舍，不宣称跨数据集准确率排名。
- 运行前应锁定实际 Python 包、模型文件、ONNX Runtime 和硬件版本，并重新验证格式、延迟、误触发和漏检。
