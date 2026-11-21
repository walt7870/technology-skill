# EP12 成片、预览与内容检查

2026-10-04，`rendered / local-only`，修复版成片为output/rag-ep12-final.mp4。完整听感和独立审校未验收，不称发布就绪。

## 修复版最终MP4检查

HyperFrames0.7.77/high/30fps/4workers完成修复版渲染。实际时长1311.300秒，与真实时间轴一致；1920×1080、H.264/AAC检查通过。blackdetect(d=0.1,pix_th=0.1)与silencedetect(-40dB,d=2)均无事件。此前两处异常时间点26/52.35秒已从修复版高清抽帧查看，讲解图示恢复。
已查看3秒开头高清帧、8场中点、48Cue中点、14个转场采样的三张最终联系表，以及197.472秒安装命令和547.272秒长错误答复高清帧，未见明显裁切、重叠或空白闪帧。缩放联系表只代表采样复核，不称完整动态语义审校。证据：qa/ffprobe.json、qa/detection-events.json、qa/opening-final.png、qa/repaired-boundary-26.png、qa/repaired-boundary-52.png、qa/contact-sheet.jpg、qa/cue-sheet.jpg、qa/transition-sheet.jpg、qa/install-final.png、qa/update-error-final.png。最后两个重点画面对应未改动的后续片段，亦已在修复版场/Cue采样中复核。

## 首次渲染发现与修复

用户明确要求先生成视频后，本次已进行HyperFrames0.7.77/high/30fps渲染。首次MP4时长1311.300秒，编码通过，但blackdetect检出25.866667–26.166667及52.266667–52.5秒异常。实际抽帧显示标题仍在、主要讲解面板消失；不是将深色背景误判后直接放行。
定位到index.html的visual-s00-c0与visual-s00-c1带data-hidden=""。移除恰好这两个标记，保留其余Studio ID/属性、音频、脚本与时间轴；共享verifyLesson新增必需面板不能隐藏的检查。失败快照被回归检查拒绝，全系列其他11集未发现同类标记。修复后3/26/26.2/52.35/52.55秒定点检查通过，runtime/layout无错误或警告，对比度61/61；这次--at覆盖samples网格，不冒称本轮22点检查。
首版视频保留为output/rag-ep12-hidden-opening-before-20261004.mp4，源码快照为qa/hidden-opening-before-20261004.html，检测/编码证据为qa/hidden-opening-detection-events.json与qa/hidden-opening-ffprobe.json，原始检测日志为qa/hidden-opening-detection.txt。qa/black-candidate-26.png与qa/black-candidate-52.png保留故障画面。修复版已重新完成最终QA，不沿用失败版结果。

- 修订后时间轴1311.300秒（21:51.300）、8场/48 Cue/155字幕/48证据面板。两段修订分别处理不自然数字表达、将视频制作材料改为客服工程交接状态；仅重配对应两段，其余46段复用匹配指纹音频。
- prepare核对EP12冻结代码与实测报告指纹；test通过字幕原话、边界/重叠、稳定ID、实测数字和无外部来源表达检查。
- 严格时间线最长36字，无错误或警告。
- 修订后全48 Cue与22点HyperFrames0.7.77检查通过：runtime/layout各0错误/警告/信息；对比度58/58和69/69。
- 沿用8条轨道密度组织警告；motion sidecar未启用，不称独立动画地图通过。
- 开头和8场中点9张预览联系表已查看，所见字幕与当前语义面板对应，无明显重叠/裁切。另在197.472/547.272秒抽取安装命令与长错误答复，关键联系表已查看，文字可读、换行无所见裁切。耐久文件为qa/preview-contact-sheet.jpg、qa/critical-contact-sheet.jpg、qa/opening-preview.png与qa/update-error-preview.png；非最终MP4抽帧。
- PingFang SC本地加载报告失败，实际中文回退可读；未复制系统字体。
- Studio已启动，http://localhost:55842/本轮HTTP200；项目入口#project/ep12。额度命令在锁定CLI不支持，额度未知；本轮不升级视频工具。

内容事实：隔离新venv/新进程，逐文件校验后复用模型下载；133结构/数值/替身测试与六个报告审计通过；68真实HTTP/34生成/72编码批次，30未缓存请求含12个503。所有34份原始输出已逐条主代理阅读，输入审计通过不等于语义通过。保留11天错判超12天、未激活新增条件、缓存错答、引用方括号、澄清漏期限等失败。
10类问题各3次是已知重复，组合题不是严格不可约多证据任务；HTTP无历史、Wiki门禁未集成。故障注入与自然模型失败分别计数。p50/p95含失败、单客户端、小样本，非SLA；进程RSS非整机/GPU峰值。未实现数值规则计算，不把下一步建议当成果。

2026-10-04独立中文ASR诊断已完成：136分段、12个待听感Cue；末段结束时间超过源时间轴2.760秒，原始识别保留，不据此认定音频污染。当前源音频/时间轴/转写/比较器指纹及疑点重算审计通过，见../qa/asr-artifact-audit.json与../qa/asr-review-ep09-ep12.md。此项不是完整听感，也不是最终MP4语音验收。

待验：完整听感、独立动画地图与独立人类语义审校。工程预览确认已由用户先生成视频的明确要求替代。技术课程的错误诊断讲解可用，不称客服已生产可用。
