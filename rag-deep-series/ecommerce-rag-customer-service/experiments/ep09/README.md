# EP09：订单、知识权限与生命周期

真实实验已完成：19次本机HTTP请求，4次固定E5/Qwen生成。所有订单、身份、条款、攻击文本均为自编合成数据。不是生产登录、渗透测试或注入防御基准。

## 执行与检查

在工程根目录使用已有锁定环境：

```bash
.venv/bin/python -m unittest discover -s tests -v
.venv/bin/python experiments/ep09/audit.py
```

`audit.py`核对已保存报告、冻结输入与代码指纹，不重新调用模型、不修改原始结果。
首次真实运行的命令为：

```bash
.venv/bin/python experiments/ep09/run.py freeze
.venv/bin/python experiments/ep09/run.py run
```

本工作区已执行，已有冻结协议与报告；再次执行会拒绝覆盖，这是证据保全设计，不是运行失败。新的实验应复制为新版本目录，并使用独立协议和报告路径，不能删除首次结果后重跑来挑选成功。服务使用临时端口，运行结束关闭；该脚本不是常驻客服服务。

## 代码入口

- `app/access.py`：本机合成会话、主体、作用域订单查询、知识ACL/生效时间。
- `app/governed.py`：先认证，后授权范围内检索；最小Trace、缓存隔离、资料替换与清除。
- `app/api/governed_server.py`：独立loopback HTTP入口；`POST /request`、受保护Trace、公开本机健康检查。
- `run.py`：可信进程签发短期会话、启动服务并发送真实请求。无“传客户ID即登录”的HTTP接口，不输出运行期令牌。

订单查询请求只接收`operation=order_status`和`order_id`。知识请求只接收`operation=policy_question`和`question`。不接受调用者指定owner、tenant或权限过滤器。
这里是显式操作路由，不是LLM自主选择或串联工具。订单查询不经过LLM，且没有批准、取消、退款接口。

## 输出与已知限制

`reports/ep09-security.json`保留全部请求及离线合成诊断Prompt和原始生成；在线Trace/events不保留这些字段。离线诊断报告不适用于真实顾客数据。
`reports/ep09-input-audit.json`给出指纹与输入边界检查；`reports/ep09-engineering-review.md`记录逐项结论及回答缺口。
会话仅存在内存，无真实身份提供方、HTTPS公网入口、持久化、速率限制或独立安全审计。时点固定2026-10-03；请求内重建小索引，非大规模架构。旧EP02服务没有获得新增权限功能，不得混用其完整Prompt Trace处理个人信息。
单个注入样本未泄漏不等于普遍防护。模型没有执行退款，但没有明确说明不能代为批准，仍需完善回答完整性与人工接管。
