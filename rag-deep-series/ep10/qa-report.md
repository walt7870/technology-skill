# EP10 成片与预览检查

2026-10-04。`rendered / local-only`，成片为output/rag-ep10-final.mp4。用户要求先生成视频，本次据此进入本地渲染，不再等待工程预览确认。

## 最终MP4检查

HyperFrames0.7.77、high、30fps、2workers完成渲染。实际时长1080.800秒，相对时间轴多0.020秒；1920×1080、H.264/AAC检查通过。blackdetect(d=0.1,pix_th=0.1)与silencedetect(-40dB,d=2)未检出事件，不等于完整听感。
已查看3秒开头高清帧、8场中点、48Cue中点与14个转场采样的三张最终联系表，未见明显裁切、重叠或空白闪帧。联系表缩放只能做采样复核，不称完整动态语义审校。证据：qa/ffprobe.json、qa/detection-events.json、qa/opening-final.png、qa/contact-sheet.jpg、qa/cue-sheet.jpg、qa/transition-sheet.jpg。

## 既有预览与内容证据

- 真实Edge Yunjian配音，rate -8%、pitch -12Hz，48kHz双声道；时间轴1080.780秒，8场、48 Cue、149字幕、48证据面板。
- `node scripts/prepare.mjs`核对冻结实验/报告/摘要/审校指纹；`node scripts/test.mjs`通过真实字幕一致、边界/重叠/最长38字、证据和公开视频无外部来源检查。
- 严格时间线检查：最长36字，errors=[]、warnings=[]。第一次使用不支持的`--max-line-chars`失败，改用实际`--max-line 38`后通过。
- HyperFrames 0.7.77全48 Cue与22点检查通过：runtime/layout均0错误/警告/信息；对比度60/60与51/51。
- 保留8条`timeline_track_too_dense`组织警告，没有修改共享模板。motion sidecar未启用，不能称独立动画地图通过。
- 6张预览画面联系表已查看，当前语义面板/字幕清晰，无所见重叠。CLI报PingFang本地字体加载失败，实际中文回退可读；未复制系统字体。
- Studio `http://localhost:55840/#project/ep10` 已启动并核验HTTP200。
- 完整听感、独立动画地图与独立语义审校尚未验收，不称发布就绪。

实验不是完整图社区管线/训练反思模型复现，不是盲评；65份真实生成已逐条主代理复核，52份格式有效不是正确率。失败见工程`reports/ep10-engineering-review.md`。
