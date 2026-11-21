# EP11 本机LLM Wiki维护实验

结构化claim为权威派生结构，再生成主体与日期限定的Markdown视图。原始资料版本只导入一次，改变内容须新ID；所有参考保存版本/跨度/原文指纹。模型只能提出草稿，可信审校接口才记录批准。

```bash
.venv/bin/python -m unittest discover -s experiments/ep11 -p 'test_*.py' -v
.venv/bin/python experiments/ep11/run.py freeze
.venv/bin/python experiments/ep11/run.py propose
```

既有协议/报告有拒绝覆盖保护，不要删除首轮结果。7条合成资料已冻结；7份真实提案逐条主代理审校，拒3、显式修订2，非独立人类验收。
新增配件、十天→十二天更新、同期八天冲突、撤除和跨客户权限已在真实模型生命周期中演练：首轮24生成，v2/v3各24已知题回归，门禁重放18生成+9程序拒绝；14结构/故障测试和4必要证据门禁测试通过。草稿回填/混合权限/遗漏条件另外是手工故障测试，不是新增真实模型事件。

```bash
.venv/bin/python experiments/ep11/audit.py
.venv/bin/python experiments/ep11/audit_v2.py
.venv/bin/python experiments/ep11/audit_v3.py
.venv/bin/python experiments/ep11/audit_gated.py
```

格式分别2/24、7/24、23/24、门禁生成18/18，不是答案正确率。所有事实/条件/状态失败保留，详见`reports/ep11-engineering-review.md`。门禁只支持四个可信教学题意图，回归复用已选证据没有重新跑E5，不是主HTTP端到端或自由文本分类。

可信角色由本机实验提供，不是HTTP用户自报身份。原文与派生页权限取所有来源的交集；混合公共/私有不会公共化。原文归档保留，withdraw仅撤回新查询可见性；不声称擦除报告/备份。
Lint检查未审、结构化冲突、孤链与错误链接，不证明自然语言事实正确。精确quote也不是语义审校。没有独立人类仲裁或生产安全验收。
