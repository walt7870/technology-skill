# EP06 候选、改写与上下文实验

2026-10-03。真实模型实验已运行；视频未制作，所有问题为合成开发题。

在本工程根目录执行：

```bash
.venv/bin/python experiments/ep06/download.py
.venv/bin/python -m unittest discover -s experiments/ep06 -p 'test_*.py'
.venv/bin/python experiments/ep06/rerank.py
.venv/bin/python experiments/ep06/rewrite.py --variant initial
.venv/bin/python experiments/ep06/rewrite.py --variant explicit
.venv/bin/python experiments/ep06/context.py --variant initial
.venv/bin/python experiments/ep06/context.py --variant structured
.venv/bin/python experiments/ep06/audit.py
```

重跑会覆盖相应报告；正式制作先冻结输入SHA与代码指纹。早期 ep06-rewrite.json、ep06-context.json 是历史首轮失败报告，不替换当前 explicit/structured 文件。基线 app/model-config.json 不变，重排模型配置独立保存。

## 重排

固定 mmarco-mMiniLMv2-L12-H384-v1 revision 1427fd652930e4ba29e8149678df786c240d8825，CPU、512输入上限、batch8、Identity原始logit。模型卡列出中文与Apache-2.0，不把语言支持当效果保证。
输入取EP05冻结报告；dense和hybrid各自在自己的同一候选集合内对照，不称两路候选完全相同。Recall/RR/nDCG均限Top3；均值RR称MRR@3，不能与全排名MRR混用。
单次predict计时未预热重复，且首轮与视频渲染有资源竞争，不能作稳定性能结论。模型不是E5，不加E5任务前缀；分数是Identity logit，不是概率。

## 改写

真实Qwen、temperature0、max384tokens，六个多轮开发案例。初轮把型号放字段却不放query，解析器拒绝，不默默补字。explicit提示要求完整型号进入query后五个案例槽位符合期望，但无历史“它能退吗”仍未由模型请求澄清。
routing.py用保守规则把“空历史+开头指代”转澄清，原始模型输出保留。它不是完整对话指代解析器，不处理所有非空但无关历史；字段校验也不能证明语义忠实或授权安全。
实际检索用E5子进程与NumPy精确内积，不导入FAISS。缺失参照题不强行构造黄金资料。原问句与改写句均留排名，不能把只有成功的改写截图成通用效果。

## 上下文

同一拆封题，真实Qwen tokenizer计数。逐项预算保留完整正文、不切断条件，按完全相同的规范化文本去重；没有近重复算法或事实压缩模型。
structured预算64只留opened，35个实际证据tokens，黄金覆盖0.5；预算160留三条，逐项计费116、合并JSON实际110、覆盖1。完整Prompt另为243/326tokens，预算不是总模型输入上限。
初轮引用方括号造成非法ID，structured JSON明确id字段后四次输出格式均合法。但仅opened的回答仍编造照片/视频要求；完整证据答复也需要逐断言核查。不能用格式通过替代事实审校。
incomplete-summary-demo是人工故意删除条件的教学反例，不是自动压缩实测。当前三个可重复实验尚未接入主HTTP服务，不称客服功能已整体上线。
输入完整性检查通过：188个问题/正文对的实际有效长度与未截断长度一致，最大73tokens，低于512。当前报告输入SHA和代码指纹一致、候选集合未变、证据预算与空历史澄清路由已验证；这不是对答案事实的自动证明。
