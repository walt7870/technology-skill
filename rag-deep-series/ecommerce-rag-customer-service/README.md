# 电商智能客服：可检查的 RAG 教学工程

合成商品与店铺政策，区分两个运行模式：

- `local`：真实 multilingual-e5-small + 本地量化 Qwen3，经精确向量检索后生成结构化答复。
- `simulation`：96 维哈希向量 + 模板输出，只用于无依赖观察数据流，不代表语义检索和 LLM 效果。

默认 CLI 使用 `local`。模型缺失或输出格式不合法会报错，不静默退回模拟模式。
真实模型的开发验收看 `reports/ep02-local-smoke-v8.json`、`reports/ep02-local-http-v8.json` 与 `reports/ep02-engineering-review.md`。旧报告保留失败和调整过程；仅有代码或模型下载不证明效果通过。

## 本机准备

当前依赖锁针对 Apple Silicon、Python 3.13.7、macOS 26.6.2。MLX 本地生成适配器不是 Windows/Linux 通用方案；概念与 Python 核心模块可迁移，但这些平台尚无经过验收的生成适配器。
安装和模型下载需要联网；下载后用本地路径加载模型，不向外部模型服务发送顾客问题。首次模型下载无需配置付费 API。
预计模型约 3 GiB，依赖约 1.3 GiB；下载前保留至少 8 GiB 磁盘空间。运行内存以本机实测为准。

在本目录执行：

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-local.lock.txt
.venv/bin/python -m pip check
.venv/bin/python scripts/download_models.py
.venv/bin/python -m unittest discover -s tests -v
.venv/bin/python scripts/verify_local.py
.venv/bin/python scripts/verify_http_local.py
```

`venv` 隔离项目依赖；`pip check` 检查依赖约束；下载脚本只取 `model-config.json` 中的固定 revision 和必要文件。
`verify_local.py` 保留每一道开发冒烟题的成功与失败，包括向量长度、模型配置、输入、输出和引用。它不是生产级留出评测，也不是统计性能证明。
`verify_http_local.py` 启动真实模型临时本机服务，验证请求、Trace 与错误参数后关闭。两份生成报告的人工复核字段表示生成时状态；后续代理逐题断言复核另记在工程验收报告，不冒称独立人类审校。

## 运行问答

```bash
.venv/bin/python scripts/demo.py --mode local --output reports/demo-local.json
.venv/bin/python scripts/server.py --mode local --port 8091
```

另开终端调用服务：

```bash
curl -s http://127.0.0.1:8091/health
curl -s -X POST http://127.0.0.1:8091/chat \
  -H 'Content-Type: application/json' \
  -d '{"question":"杯子拆封了还能退吗？","top_k":3}'
```

用返回的 `trace_id` 查询 `GET /traces/<trace_id>`，检查候选、来源元数据、上下文、答案和耗时。
健康接口会显示真实 backend 和模式，不把模拟服务包装成模型服务。
候选检索接口为 `POST /search`；重新导入固定本地合成数据为 `POST /ingest`。
每次请求问题限制 2000 字符、Top-K 为 1–20、JSON 请求体最多 16 KiB；Trace 只保留最近 100 次于内存。

只想观察模拟流程时：

```bash
python3 scripts/demo.py --mode simulation
python3 scripts/server.py --mode simulation --port 8092
python3 -m unittest discover -s tests -v
```

## 一次请求经过什么

```text
文件正文与元数据分离
  → 按段落/固定字符切块，保留原文跨度
  → passage 前缀 + 真实 Embedding + 归一化
  → 内存精确索引

顾客问题
  → query 前缀 + 同一个 Embedding
  → 排除未生效/失效政策，精确内积排序
  → Top-K 候选，选择前两个作为证据
  → 证据与问题组成 Prompt
  → 本地 LLM 生成 JSON
  → 校验状态与引用 ID，保留 Trace
```

当前问题时点固定为 `2026-10-03`；政策时间区间为 `[effective_from, effective_to)`。旧政策保留，但不适用于当前请求。
Python `search(..., as_of="2025-12-31")` 可以演示历史政策；HTTP 暂不开放历史时点选择。
原文跨度单位是 Unicode 字符，不是字节或 tokens。商品文档跨度指向格式化后的商品文本，政策跨度指向原 Markdown 文件。

## 模型设置

Embedding：384 维，最多 512 tokens，CPU，`query: `/`passage: `，归一化后内积排序。
生成：Apple MLX、Qwen3-4B-Instruct-2507 4bit，贪心解码，最多 768 个新 tokens。
模型的 repo/revision 与下载范围见 `model-config.json`；环境锁见 `requirements-local.lock.txt`。
相似度不是正确概率，不复用模拟版的 0.18 阈值。真实模式依赖证据约束和模型输出校验，仍可能答错。
引用 ID 校验只能证明引用来自给定证据，不能自动证明答案每句话被证据支持；必须复核重要断言。

## 模块

`ingestion.py` 管正文、元数据和切块；`retrieval.py` 管索引和排序；`generation.py` 管输入合同；`local_models.py` 管真实模型加载和输出；`service.py` 管完整请求和 Trace；`api/server.py` 提供本机 HTTP。

## 当前边界与排错

- 不连接真实电商、支付、库存或物流；不接真实订单，不自动退款。
- 任何含“订单”的问题目前都走未接工具提示，属于保守演示路由；它会限制泛订单政策问法，不是完整意图识别。
- 所有商品与政策都是合成设定，不代表法律或真实商家承诺。
- 无身份认证、多租户、完整安全防护、持久化或完整生产评测。Host/Origin 检查与 loopback 绑定不等于业务授权。
- `/traces` 含原始问题和 Prompt，只适合合成数据演示，不输入个人信息，不将端口暴露到公网。
- 两条证据、固定切块和小语料是基线选择，不是经过调参的最优配置。

模型缺失：执行下载脚本。依赖冲突：检查是否使用本目录 `.venv` 和锁文件。
端口占用：换 `--port`，不停止未知服务。输出不合法：请求返回 503，保留失败，不用模板遮掩。
找错资料：先查看 Trace 中的候选与有效版本，再判断是解析、召回、证据选择还是生成问题。

## 系列与仓库

EP09新增独立治理路径，见`experiments/ep09/README.md`。它用合成会话和作用域只读订单演示授权；19次真实HTTP与4次真实生成已核查，保留回答完整性缺口。旧8091调试入口和上文“无身份”边界保持不变，不能据此将旧服务当作安全客服。新路径也不是生产登录或公网服务。

EP02 真实基线；EP03 切块；EP04 模型配置；EP05 混合检索；EP06 重排；EP07 评测；EP08 微调；EP09 权限；EP10 图/多步；EP11 Wiki；EP12 交付。后续功能在真实实现前不写成已支持。
模型权重、虚拟环境、媒体和凭据不进入 Git。远程 GitHub 目标尚未确认，本目录没有虚构的仓库地址。
模型与依赖许可说明见 THIRD_PARTY.md。
