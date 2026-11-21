# EP08：真实Embedding微调

从工程根目录执行：

```bash
.venv/bin/python -m pip install -r requirements-training.txt
.venv/bin/python -m pip check
.venv/bin/python -m unittest discover -s experiments/ep08 -v
.venv/bin/python experiments/ep08/probe.py
.venv/bin/python experiments/ep08/run.py freeze
.venv/bin/python experiments/ep08/run.py run
.venv/bin/python experiments/ep08/audit.py
```

已有报告/协议/adapter时，probe/freeze/run会拒绝覆盖；阅读冻结结果，不删除旧证据来假装第一次成功。需要新实验时新建独立协议和输出路径，不直接改已冻结run.py。
本机PEFT0.18.0接口失败，当前固定0.20.0；保留原ST/Torch/MLX，不升级基线。真实12步训练、负例梯度、底座指纹、保存重载/禁用检查通过，参数有效变化。训练16题Recall@3从12/16到14/16，新业务未提升；权重仅本机.models，不进入Git。
24规则/32问法由作者手工构造，业务分组但共享条件模式，非盲测。旧EP07只作已知回归。没有生成评测或主HTTP集成；结果见reports/ep08-engineering-review.md。
