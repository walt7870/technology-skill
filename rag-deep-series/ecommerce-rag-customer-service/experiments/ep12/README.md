# EP12 隔离重建与交付检查

2026-10-04，工程实跑；68次真实HTTP/34生成、30未缓存知识请求、133项隔离测试通过。输入审计通过，但答案语义存在重要错误，不是生产验收。详情见`../../reports/ep12-engineering-review.md`。

## 环境与复核

工程根目录新建`.venv-ep12`，不共享site-packages；复用逐文件校验过的本地模型下载，下载revision见model-config.json。

```bash
python3 -m venv .venv-ep12
.venv-ep12/bin/python -m pip install -r requirements-delivery.lock.txt
.venv-ep12/bin/python -m pip check
.venv-ep12/bin/python -m unittest discover -s experiments/ep12 -p 'test*.py' -v
.venv-ep12/bin/python experiments/ep12/audit.py
```

报告审计不调用模型，逐文件校验可能耗时。查看`ep12-delivery.json`的requests/model_records，不只看summary；输入审计不评价业务语义。
首次已经执行`verify_all.py`、`run.py freeze`和`run.py run`，再次执行会拒绝覆盖；这是保留证据，不删除报告后重跑。新实验建立新版本协议/路径并先冻结输入。
`verify_all.py`在分开的进程里运行各集测试，避免同名模块相互污染；审计会刷新可重建input-audit报告，不修改原始实验生成报告。

## 请求与故障

request.schema.json描述POST /request。身份由可信本机进程签发，不能在body传owner登录；无公网登录、真实订单或退款接口。
run.py启动临时loopback服务、签发合成会话并真实请求后关闭，不把token写入报告；无需手动取得token。旧scripts/server.py是无身份调试路径，不混用。
10类题各3次是已知题重复，不是30道独立评测。重置知识保证未命中请求缓存，OS页缓存未清空；缓存/订单/手工故障与真实生成分别计数。延迟保留失败；没有自动重试或模拟回退。

## 已知交付缺口

十二天更新正确进入输入，但模型把十一天说成超期；缓存也保存了语义错误。引用多带额外方括号导致503，结构合法答复仍可能漏期限/重复追问/新增未激活条件。必须读失败后判断改哪一层，不能称68次请求都业务正确。
Wiki、图/重排/微调与多轮历史仍是独立实验或未集成能力，见工程根delivery-support-matrix.md。远程GitHub与平台发布未授权。
