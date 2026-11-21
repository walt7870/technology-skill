# RAG实践指南：选对入口，保留证据，再动手

这份指南配合[学习导读](series-guide.md)使用，解决动手时的三个问题：在哪里运行命令、执行后会发生什么、怎样判断结果。所有操作仅用于合成教学资料，不连接真实顾客、订单、退款或公网服务。

## 1. 找到工程，而不是视频目录

以下所说“工程根目录”指`rag-deep-series/ecommerce-rag-customer-service/`，不是`ep02/`等视频工程，也不是`articles/`。终端当前目录必须包含`model-config.json`、`scripts/`、`experiments/`和`requirements-local.lock.txt`。
博客随工程一起阅读；源码尚未发布到GitHub，因此当前没有可提供的远程克隆命令。拿到目录后，先打开其README和`delivery-support-matrix.md`。

实际验证平台是Apple Silicon/macOS与Python3.13.7，MLX本地生成路径未验证Windows/Linux。系统Python版本不符、缺模型、内存不足和依赖不兼容是不同问题，不能靠切换到模拟模式证明真实模式通过。

## 2. 先选择一种学习动作

| 动作 | 例子 | 会产生什么 |
|---|---|---|
| 阅读已有证据 | 打开原始资料、协议和报告 | 不执行模型，帮助理解失败 |
| 结构与数值测试 | `python -m unittest discover` | 运行代码测试；通常有替身或手工故障，不是模型业务成绩 |
| 冻结报告审计 | `experiments/ep11/audit_gated.py` | 检查文件指纹、输入与计算，可刷新派生audit报告；不重写原始答复、不自动裁判语义 |
| 安装/下载 | pip安装、模型download脚本 | 改变本机环境、使用网络与磁盘，不代表实验通过 |
| 启动服务 | `scripts/server.py` | 打开本机端口并加载模型，需要另一个终端发请求 |
| 重新实验 | `run.py`、`rerank.py`、`context.py` | 编码、训练或生成，写报告/权重，不能冒充只读检查 |

不要把一段代码框整体粘贴当作无条件正确的操作顺序。先读它属于哪一类；缺模型时检查下载，端口占用时换端口，不关闭未知服务。重跑产生的新结果必须重新检查，不沿用旧的人工或代理审核标签。

## 3. 准备起步环境与完整实验环境

只学习EP02时，按[本地客服](ep02-local-customer-service.md)安装`requirements-local.lock.txt`并下载固定模型。`.venv/bin/python`表示工程自己的Python，不要求激活虚拟环境，也不等于系统`python3`。

需要完整实验依赖时，可以使用EP12的独立环境。若`.venv-ep12`已存在，先确认它属于这个工程，不重复创建或覆盖：

```bash
python3 -m venv .venv-ep12
.venv-ep12/bin/python -m pip install -r requirements-delivery.lock.txt
.venv-ep12/bin/python -m pip check
```

这是环境安装，不会自动下载所有模型或执行实验。各篇若写`.venv/bin/python`，而你选择了完整环境，则将可执行文件改成`.venv-ep12/bin/python`，后面的脚本参数不变。不要同时混用两个环境的包、模型加载和测量结果。
基础E5/Qwen下载由`scripts/download_models.py`处理；EP06独立重排模型另由`experiments/ep06/download.py`处理。完整锁文件固定依赖，不提供CUDA或跨平台运行保证。

## 4. 不覆盖原始答复的复核路线

先测试，再读原始报告与解释。下面列的是入口，不是一条把所有模型重新运行的批处理。审计脚本可以更新派生检查JSON（例如`reports/ep11-gated-input-audit.json`），所以不是严格无写入操作，但不会重新生成原始答复。将表格中的目录代入：

```bash
.venv-ep12/bin/python -m unittest discover -s tests -p 'test*.py' -v
.venv-ep12/bin/python -m unittest discover -s experiments/ep11 -p 'test*.py' -v
.venv-ep12/bin/python experiments/ep11/audit_gated.py
```

各集测试应分别启动Python进程，不能把全部实验目录合并成一次递归discover；不同集存在同名测试/模块，可能污染导入。

| 分集 | 测试目录 | 阅读或复核入口 |
|---|---|---|
| EP02 | `tests` | `reports/ep02-engineering-review.md`；模型/HTTP冒烟是另一次会写新报告的实验 |
| EP03 | `experiments/ep03` | `reports/ep03-chunking-final.json`；可用`--output`给新实验独立命名 |
| EP04 | `experiments/ep04` | `reports/ep04-embedding-final.json`；run会覆盖固定文件 |
| EP05 | `experiments/ep05` | `reports/ep05-retrieval.json`；run会覆盖，并影响EP06下游输入 |
| EP06 | `experiments/ep06` | `experiments/ep06/audit.py`；生成脚本覆盖各自固定报告 |
| EP07 | `experiments/ep07` | `experiments/ep07/audit.py`；freeze/run/judge拒绝覆盖既有证据 |
| EP08 | `experiments/ep08` | `experiments/ep08/audit.py`；训练与adapter不能在原结果上重写 |
| EP09 | `tests` | `experiments/ep09/audit.py`；不是EP02调试HTTP的权限升级开关 |
| EP10 | `experiments/ep10` | `experiments/ep10/audit.py`；原始图/摘要/多步答复保留失败 |
| EP11 | `experiments/ep11` | `audit.py`、`audit_v2.py`、`audit_v3.py`、`audit_gated.py`位于该目录 |
| EP12 | `experiments/ep12` | `experiments/ep12/audit.py`；verify_all首次报告存在后拒绝重写 |

测试或审计通过后，仍需读取具体问题、证据与原始答案。结构合法而十一天被判超过十二天，是本课程保留的真实生成错误；速度和缓存命中无法证明它已修复。

## 5. 如何安全做新的比较

EP04–06生成脚本会直接写固定报告；EP07–12多数生产脚本会检测旧协议/报告并拒绝覆盖。这两种行为必须区分，不要假设所有脚本都有相同保护。
新比较使用独立工程副本，保留原工程完整资料、原始失败、模型配置和审核记录。复制源码/配置/合成数据与所需基线报告，不复制虚拟环境、模型大文件、凭据、视频或嵌套Git目录；按README重新建环境并取得所需模型。不要照搬旧虚拟环境路径。
在副本记录实验版本、题集、单变量改动与写入路径。需要腾出首次生成目标时，只在副本将明确的旧协议/报告移动到备份目录，先确认其依赖；不删除原工程证据，不使用宽泛的递归删除。
如果下游审计因上游新指纹失败，先确认新数据和代码接线，建立对应的新协议与审核，而不是修改旧报告的指纹让检查变绿。新报告并不自动获得原视频里的结论。

## 6. 先跑一个请求，再扩展能力

EP02启动的是无业务身份的本机调试接口，Trace含完整Prompt，仅用于合成资料。EP09治理入口由可信本机进程签发合成会话，查询前限制对象范围；它不是EP02启动命令上的一个安全参数。
图、重排、训练与Wiki包含独立实验，未全部接入同一个HTTP请求。先按支持矩阵选入口，确认数据、主体、日期与实际模型，再讨论检索和生成质量。任何一个漂亮答复都不能证明系统可直接接真实顾客。

动手的最低产物是一条可检查请求或一份逐题对照：问题 → 当前原文 → 实际候选 → 模型输入 → 原始答复 → 断言复核。能说明失败发生在哪一层，才有依据做下一轮优化。
