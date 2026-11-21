# EP10 关系、摘要与多步检索

从工程根目录执行。固定E5与MLX Qwen，NetworkX 3.7；依赖见`requirements-graph.txt`。合成数据、手工图和共享模板，不是生产评测或论文复现。

```bash
.venv/bin/python -m unittest discover -s experiments/ep10 -p 'test_*.py'
.venv/bin/python experiments/ep10/audit.py
```

首次运行顺序为`run.py freeze`→`run.py summarize`→逐条核查摘要、保存`reports/ep10-summary-review.json`→`run.py run`。现有冻结协议和原始报告已经存在；命令有拒绝覆盖保护，不要删除报告以求好看成绩。新实验应复制为新版本并重新记录所有更改。

真实运行已完成：3次预摘要+65次在线生成。52份满足输出格式与输入内引用合同；这不是正确率。全部输出逐条主代理复核，独立人类审校待做。
结果与失败见`reports/ep10-engineering-review.md`；完整输入/原始输出在`reports/ep10-retrieval.json`。审计只核验输入、指纹、组合完整性、解析和指标，不自动判断语义。

重要失败：局部窗口被当作整个集合；摘要总数正确但配送列举漏项；多步未取得规则正文且一份引用未提供的规则；图答案事实正确但部分缺商品关系引用；未知商品空拒答被解析器拒收。未据此调提示重跑，没有集成主HTTP入口。
