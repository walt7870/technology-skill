# Python 发音方案测试

## 结论状态

- Edge 免费 `edge-tts` CLI 不支持直接输入 SSML。
- 通过 monkey-patch 直接发送 SSML 的方式被服务端 403 拦截，当前不可作为稳定方案。
- 本目录只保留音频小样，不合成视频。

## 方案 A：Edge 中文男声标点/空格微调

发音人：`zh-CN-YunyangNeural`

| 编号 | 方式 | 文件 |
| --- | --- | --- |
| A1 | 正常写 `Python` | `edge-spacing-output/01-normal.wav` |
| A2 | 前后加空格 | `edge-spacing-output/02-space.wav` |
| A3 | 前后加中文逗号停顿 | `edge-spacing-output/03-pause.wav` |
| A4 | 写成 `Python language` | `edge-spacing-output/04-english-name.wav` |

## 方案 B：macOS 系统中文 voice

| 编号 | 发音人 | 文件 |
| --- | --- | --- |
| B1 | Tingting | `say-output/tingting-python.wav` |
| B2 | Eddy 中文大陆 | `say-output/eddy-cn-python.wav` |
| B3 | Reed 中文大陆 | `say-output/reed-cn-python.wav` |

## 方案 C：英文参照

| 编号 | 发音人 | 文件 |
| --- | --- | --- |
| C1 | Daniel 英文 | `say-output/daniel-python.wav` |

## 方案 D：正式推荐但当前缺凭据

使用 Azure Speech SDK / CLI 的 SSML phoneme：

```xml
<phoneme alphabet="ipa" ph="ˈpaɪθɑːn">Python</phoneme>
```

这是真正可控的方式，但当前本机没有 Azure Speech SDK 和 Speech key，因此暂时不能生成正式小样。

