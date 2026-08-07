# 讯飞超拟人语音合成配置与接入记录

最后核验：2026-07-20

## 本轮结论

- 讯飞超拟人产品体验可正常合成，已使用产品体验的临时签名链路生成 5 条本地样音。
- 全程未读取、保存或输出永久 `APPID`、`APIKey`、`APISecret`、`APIPassword`。
- 当前控制台的超拟人服务页显示：今日调用字符数 `0`、剩余字符数 `0`、并发 `-`、有效期 `-`。这意味着当前应用尚不能直接承担正式批量成片。
- 本期完整旁白约 `7611` 个字符。产品页展示的个人认证礼包为 `1 万字符`，理论上只够一次完整生成，无法覆盖多轮调音和返工；企业认证礼包展示为 `5 万字符`，更适合本期试制。
- 试听脚本使用体验接口是为了选声，不应作为生产成片的长期依赖。确定音色后，应切换到控制台正式授权的 WebAPI。

## 产品体验配置

体验页：<https://www.xfyun.cn/services/smart-tts>

本轮统一配置：

| 配置 | 值 | 说明 |
| --- | ---: | --- |
| 文本 | 117 字 | 所有音色使用同一技术科普文案 |
| 语速 | 6/10 | 比默认 5 略快，保留术语辨识度 |
| 音量 | 5/10 | 维持默认，后期统一到 -16 LUFS |
| 音高 | 5/10 | 维持默认，避免人为“卡通化” |
| 输出 | 24kHz / 16-bit / mono PCM | 转为 48kHz 双声道 MP3 供网页试听 |
| 后期 | -16 LUFS / -1.5 dBTP | 与 Edge 样音公平比较 |

候选音色：

| 发音人 | API `vcn` | 体验页定位 | 视频适配判断 |
| --- | --- | --- | --- |
| 聆飞逸 | `x6_lingfeiyi_pro` | 青春温暖 | 专业和活泼最均衡，优先试听 |
| 播客男声 | `x6_bokenansheng_pro` | 清朗柔和 | 长视频耐听，适合机制解释 |
| 活泼少年 | `x6_huoposhaonian_pro` | 青春活力 | 节奏鲜明，适合 B 站图解内容 |
| 聆小珊 | `x6_lingxiaoshan_pro` | 亲切自然 | 女声首选，克制、不甜腻 |
| 聆小瑱 | `x6_lingxiaozhen_pro` | 活力四射 | 更适合开场和结论，不宜全片高强度使用 |

## 官方 WebAPI 配置

官方文档：<https://www.xfyun.cn/doc/spark/super%20smart-tts.html>

### 连接与鉴权

- WebSocket 地址：`wss://cbm01.cn-huabei-1.xf-yun.com/v1/private/mcd9m97e6`。
- 鉴权方式一：控制台获取 `APIPassword`，通过请求头 `x-api-key` 传入。
- 鉴权方式二：使用 `APPID + APIKey + APISecret` 生成 HMAC-SHA256 签名 URL。
- 永久凭证只应来自环境变量或本地密钥管理，不进入仓库、浏览器前端、日志和生成物。

### 请求结构

一次性合成时，`header.status` 与 `payload.text.status` 均设为 `2`。核心配置如下：

```json
{
  "header": {
    "app_id": "${XFYUN_APP_ID}",
    "status": 2
  },
  "parameter": {
    "tts": {
      "vcn": "x6_lingfeiyi_pro",
      "speed": 60,
      "volume": 50,
      "pitch": 50,
      "bgs": 0,
      "reg": 0,
      "rdn": 0,
      "rhy": 0,
      "audio": {
        "encoding": "raw",
        "sample_rate": 24000,
        "channels": 1,
        "bit_depth": 16,
        "frame_size": 0
      }
    }
  },
  "payload": {
    "text": {
      "encoding": "utf8",
      "compress": "raw",
      "format": "plain",
      "status": 2,
      "seq": 0,
      "text": "${BASE64_UTF8_TEXT}"
    }
  }
}
```

参数边界：

- `speed`、`volume`、`pitch` 默认均为 `50`；本轮把 `speed` 调到 `60`。
- `encoding` 支持 `raw`、`lame`、`speex`、`opus` 等，官方推荐 `raw` 或 `lame`。
- 采样率支持 `8000`、`16000`、`24000`，本项目采用 `24000`。
- `parameter.oral` 的口语化等级、大模型辅助、书面语保留等参数只适用于文档标注的 `x4` 系列；本轮候选为 `x6`，因此没有错误地附加该配置。
- 接口支持双向流式通信，同一会话可以分段发送文本并流式接收音频；计费按字符统计，字母、数字、标点、空格和换行也分别计数。

## 接入现有视频流水线

```text
script.md
  -> 按场景切分文本
  -> 讯飞超拟人 WebSocket 流式合成
  -> 每场景 24kHz PCM
  -> FFmpeg 响度归一化与 48kHz WAV 转换
  -> 重新计算场景时间轴
  -> 生成或对齐 SRT
  -> HyperFrames 检查、预览、渲染与成片 QA
```

当前 Edge 链路会同时生成 MP3 和 SRT，讯飞超拟人只返回音频流。正式替换时必须补齐字幕时间轴，不能只替换 `narration.wav`：优先按场景合成，再对每个场景做语音识别或强制对齐，最后重建字幕与动画时序。

## 本地命令

```bash
cd /Users/niu/project/AI/技术科普/ai-coding-tutorial/video/ep01
node tools/generate-iflytek-auditions.mjs
```

脚本当前使用官网产品体验的临时签名，只适合短样音。正式成片版本应新增独立的 `XFYUN_*` 环境变量读取逻辑和失败重试、配额预检、SID 审计、逐场景缓存，不应把体验签名接口复制到生产环境。

## 官方来源

- [超拟人语音合成产品体验](https://www.xfyun.cn/services/smart-tts)
- [超拟人语音合成 WebAPI 文档](https://www.xfyun.cn/doc/spark/super%20smart-tts.html)
- [超拟人语音合成控制台](https://console.xfyun.cn/services/uts)
- [WebSocket 通用鉴权说明](https://www.xfyun.cn/doc/spark/general_url_authentication.html)
