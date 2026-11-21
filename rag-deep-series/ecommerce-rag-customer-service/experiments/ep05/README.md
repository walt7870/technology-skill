# EP05 检索实验

在本项目根目录运行：

```bash
.venv/bin/python -m pip install -r requirements-experiments.txt
.venv/bin/python -m pip check
.venv/bin/python -m unittest discover -s experiments/ep05 -p 'test_*.py'
.venv/bin/python experiments/ep05/run.py
```

run.py 会重写 reports/ep05-retrieval.json；正式视频冻结前保留报告指纹。encode.py 在子进程调用已锁定的 E5，主进程只加载 FAISS/NumPy/BM25/jieba，临时向量交换文件自动清理。模型安装/下载遵循项目主 README，不自动切换模拟模式。

依赖：rank-bm25 0.2.2、jieba 0.42.1、faiss-cpu 1.12.0。候选先按 2026-10-03 生效日期过滤。保留 ASCII 连字符型号，中文 jieba HMM=False。
单路最多 10 候选，混合每路最多 5，融合后最多 10；最终均取 Top3。这是相同最大候选预算，不是相同计算工作量。

报告保存资料、黄金证据、所有候选分数、模型版本、代码指纹和 ANN 参数。十二题全部为合成开发题，未生成最终回答，不代表生产效果。

## 已遇到的失败

macOS 上在同一进程导入 Torch 与 FAISS 出现 OMP Error #15（两份 libomp）。已用进程隔离解决；禁止用 KMP_DUPLICATE_LIB_OK 绕过运行时冲突。此方案本机验证，不保证其他操作系统已兼容。

BM25Okapi 使用 log((N-df+0.5)/(df+0.5))，负 IDF 改成 epsilon*mean_idf，不等于 Lucene 正值 IDF。候选按真实词项匹配收集，不能仅用正分数过滤。HNSW 同一图依次运行 efSearch=8/64，单线程，未做重复计时或生产延迟基准。
