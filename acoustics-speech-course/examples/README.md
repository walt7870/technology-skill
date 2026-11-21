# VAD 最小实验

## WebRTC VAD

准备一个单声道、16 位 PCM WAV。输入必须使用 8、16、32 或 48 kHz，帧长必须是 10、20 或 30 ms。

```bash
python3 -m venv .venv
. .venv/bin/activate
python -m pip install webrtcvad-wheels
python vad-webrtc-demo.py sample.wav --mode 1 --frame-ms 20
```

输出为制表符分隔的 `start_seconds end_seconds duration_seconds`。先把 `--mode` 从 0 调到 3，观察误触发和漏检如何变化；再改变 `--frame-ms`，观察时间分辨率和稳定性的折中。

这个脚本只演示逐帧检测，没有加入 pre-roll、连续确认或 hangover。它故意保持简单，方便把“模型输出”和“工程切段规则”分开观察。
