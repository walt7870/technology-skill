# 发音人样音 QA

检查日期：2026-07-20

## 结果

- 样音数量：10 条，其中讯飞超拟人 5 条、Edge TTS 5 条。
- 文件格式：全部为 MP3、48kHz、双声道、192kbps。
- 时长范围：16.72～24.84 秒。
- 综合响度：-16.26～-16.43 LUFS。
- 真峰值：最高 -1.74 dBTP，低于 -1.5 dBTP 上限。
- 样音与正式视频音频完全隔离；选定云扬后，正式视频通过主构建流水线独立重建。
- 讯飞样音通过产品体验临时签名生成，没有永久密钥落盘。

## 样音清单

| 文件 | 提供方 | 时长 | 综合响度 | 真峰值 |
| --- | --- | ---: | ---: | ---: |
| `ifly-lingfeiyi.mp3` | 讯飞超拟人 | 17.78s | -16.26 LUFS | -3.36 dBTP |
| `ifly-podcast-male.mp3` | 讯飞超拟人 | 17.73s | -16.27 LUFS | -3.95 dBTP |
| `ifly-lively-youth.mp3` | 讯飞超拟人 | 16.72s | -16.27 LUFS | -4.13 dBTP |
| `ifly-lingxiaoshan.mp3` | 讯飞超拟人 | 19.37s | -16.27 LUFS | -4.72 dBTP |
| `ifly-lingxiaozhen.mp3` | 讯飞超拟人 | 17.76s | -16.26 LUFS | -3.76 dBTP |
| `yunxi.mp3` | Edge TTS | 22.63s | -16.26 LUFS | -2.60 dBTP |
| `xiaoxiao.mp3` | Edge TTS | 22.49s | -16.26 LUFS | -4.45 dBTP |
| `yunyang.mp3` | Edge TTS | 21.14s | -16.43 LUFS | -1.74 dBTP |
| `xiaoyi.mp3` | Edge TTS | 22.63s | -16.26 LUFS | -4.84 dBTP |
| `yunjian-baseline.mp3` | Edge TTS（上一版） | 24.84s | -16.26 LUFS | -3.55 dBTP |

## 已处理问题

- 单遍响度归一化对短样音不够稳定，已改成两遍测量式归一化。
- Edge 列表中 `zh-CN-YunfengNeural` 和 `zh-CN-XiaochenNeural` 当前会返回无音频，已从可交付候选移除。
- 讯飞体验页在切换发音人时会重置文本；自动化脚本绕过 UI 状态问题，直接使用官方体验签名与 WebSocket 合成。
