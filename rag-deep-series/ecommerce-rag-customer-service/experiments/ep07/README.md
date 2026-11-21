# EP07 分层评测

新合成语料30段、14题：3开发/3验证/8测试。按随行杯、玻璃杯、刻字杯业务组隔离；原文组与所有问法不跨切分。不是独立人类标注、盲测或真实客服分布。

在工程根目录执行：

```bash
.venv/bin/python -m unittest discover -s experiments/ep07 -p 'test_*.py'
.venv/bin/python experiments/ep07/run.py freeze
.venv/bin/python experiments/ep07/run.py run
.venv/bin/python experiments/ep07/run_typed.py freeze
.venv/bin/python experiments/ep07/run_typed.py run
```

首次freeze已生成，不能覆盖；复现时保留现有证据，在复制的工程中只移走对应生成报告/冻结记录后运行，不能删除原始失败来冒充第一次成功。模型和依赖复用基线，不接付费API。

固定真实E5排名，用同一真实Qwen与系统提示比较Top1/Top3。唯一上下文变量是证据数量，增加token不等于等计算量。报告保存实际messages，黄金ID/行为/断言不送入模型。

二元相关性：Recall为找回黄金数/黄金总数；RR为首个相关结果倒数排名；nDCG按`1/log2(rank+1)`折扣、同K理想排名归一化。命中一份、找全多份、排序是不同检查。无黄金的材质未知题不算Recall/MRR/nDCG，单独评拒答。

首轮28份引用都是字符串（材质未知Top3答复还为空），严格格式0/28通过。保留ep07-evaluation.json，不把正确文字偷偷转成可接受数组。
明确数组/非空答复后回归写入ep07-evaluation-typed.json。此前已经看过所有测试结果，因此后续的test标签仅是原切分名称，不再证明未见题泛化；后续优化必须换新最终测试组。

语义支持度、完整性、引用支持由逐断言审查另记；只匹配关键词或status字段不能验收答案。主代理审核不冒称独立人类审校。模型裁判是后续演示，不自动采信。
