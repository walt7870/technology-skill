# EP11 成片与预览检查

2026-10-04，`rendered / local-only`，成片为output/rag-ep11-final.mp4。用户要求先生成视频，本次据此进入本地渲染，不再等待工程预览确认。

## 最终MP4检查

HyperFrames0.7.77、high、30fps、2workers完成渲染。实际时长1091.800秒，相对时间轴多0.028秒；1920×1080、H.264/AAC检查通过。blackdetect(d=0.1,pix_th=0.1)与silencedetect(-40dB,d=2)未检出事件，不等于完整听感。
已查看3秒开头高清帧、8场中点、48Cue中点与14个转场采样的三张最终联系表，未见明显裁切、重叠或空白闪帧。联系表缩放只能做采样复核，不称完整动态语义审校。证据：qa/ffprobe.json、qa/detection-events.json、qa/opening-final.png、qa/contact-sheet.jpg、qa/cue-sheet.jpg、qa/transition-sheet.jpg。

## 既有预览与内容证据

- 当前配音时间轴1091.772秒（18:11.772）；8场、48 Cue、142字幕、48证据面板。Edge Yunjian -8%/-12Hz，沿用既有音频流程。
- 本轮composition构建与test通过：字幕原话一致、边界/重叠、稳定ID、真实报告数量及保留语义失败。
- 严格时间线检查通过：最长36字，errors=[]、warnings=[]。
- 措辞修订后HyperFrames 0.7.77全48 Cue与22点检查重跑通过，runtime/layout均0错误/警告/信息；对比度63/63与57/57。当前报告为 `qa/check-wording-full-cue.json`、`qa/check-wording-22.json`；之前报告是旧时间轴证据。
- 保留8条轨道密度组织警告；motion sidecar未启用，不称独立动画地图通过。
- 开头和8场中点共9张预览已抽取，联系表已查看；所见字幕与当前证据对应，无明显重叠或裁切。CLI报告PingFang SC加载失败，实际中文回退可读，未复制系统字体。
- 联系表：`qa/preview-contact-sheet.jpg`；开头高清帧`qa/opening-preview.png`。已移到耐久QA目录；这是HTML预览抽样，不是最终MP4抽帧。
- Studio已启动，`http://localhost:55841/`本轮返回HTTP200；项目入口`#project/ep11`。
- 当前CLI不支持usage命令，额度未知；本轮不升级项目锁定版本。

内容已核对当前源稿与工程报告：7提案+三轮72问答+18门禁生成=97次真实生成；门禁9次程序拒绝不计模型调用。23/24与18/18仅是格式合格，不是业务正确率。四类可信题ID门禁不是任意自由文本分类；独立模块没有接入主HTTP。删除是查询撤除，不是物理擦除；手工故障不计自然模型失败。

## 口语歧义修订与独立转写

旧稿“旧十天和新十二天”容易连读，旧ASR识别为“90天核心12天”。这不证明原配音错误，但源措辞有可改进的歧义。s01-c0改为“旧版规定十天，新版规定十二天”，s03-c0与s06-c1同步明确版本。仅三段重配音，其余45段按指纹复用；实验报告和代码未改变。源稿、字幕、章节和画面已按新真实时间轴重建。
旧音频/时间轴/三段Cue保存在 `qa/wording-before-20261004/`，旧转写保存在 `qa/asr-before-wording-clarification/`。新增三处中点预览及联系表 `qa/wording-preview/contact-sheet.jpg` 已查看，字幕与对应版本/有效期/撤除面板一致，无明显裁切或重叠；字体探测仍报告PingFang SC失败，中文回退可读。原9张预览仅作为旧时间轴记录，不冒充当前成片证据。
新配音本地中文medium-q5_0转写已完成并阅读全文，260分段、14个待听感Cue，无时间越界。改动处识别到旧版10天、新版12天及失效十天旧规则；这只是独立转写观察，未完成人耳听感。详见 `../qa/asr-review-ep09-ep12.md`。

待验：完整听感、独立动画地图及独立人类语义审校。ASR诊断已完成，不作为这些门禁的替代；未上传，不称发布就绪。
