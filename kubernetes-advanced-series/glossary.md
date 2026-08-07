# 统一术语表

| 中文口径 | 英文 / 对象 | 统一解释 |
| --- | --- | --- |
| 期望状态 | desired state | 用户通过 API 对象声明希望系统达到的状态 |
| 实际状态 | observed/current state | 控制器从 API、节点或外部系统观察到的状态 |
| 调谐 | reconciliation | 比较期望状态与实际状态，并执行使二者收敛的动作 |
| 控制循环 | control loop | 持续观察、比较、执行和重试的闭环，不等同于一次事件回调 |
| 层级驱动 | level-based | 根据当前状态做决定，不依赖每个历史事件都被处理一次 |
| 资源版本 | resourceVersion | API 服务端用于并发控制与 Watch 的不透明版本标识，不能按数值排序 |
| 代际 | generation | 资源期望配置变化时递增的版本，用于判断状态是否对应最新 Spec |
| 已观察代际 | observedGeneration | 控制器声明自己已经处理到的 generation |
| 状态条件 | Conditions | 用类型、真假、原因、消息和转换时间表达资源当前判断 |
| 准入 | admission | 认证授权之后、持久化之前的修改或校验阶段 |
| 扩展 API | API extension | CRD 或聚合 API 等向 Kubernetes API 增加能力的方式 |
| 自定义资源定义 | CRD | 注册新资源类型、版本和结构的 API 对象 |
| 自定义资源 | CR | 按 CRD 创建的具体资源实例 |
| Operator | Operator pattern | 用自定义资源与控制器编码领域运维知识的模式 |
| 最终处理器 | finalizer | 删除对象前要求控制器完成清理的键，不是待执行函数名 |
| 所有者引用 | ownerReference | 描述资源依赖关系并驱动垃圾回收的元数据 |
| 数据面 | data plane | 实际承载业务流量、存储 I/O 或代理处理的路径 |
| 控制面 | control plane | 保存期望状态并计算、下发控制决策的组件集合 |
| 版本偏差 | version skew | 同一集群不同组件允许存在的次版本差异 |
| 漂移 | drift | 实际集群状态与 Git 或声明来源不一致 |
| 故障域 | failure domain | 可能同时失效的一组节点、机架、可用区或依赖 |
| 就绪 | Ready | 能否进入服务或被上层认为可用，不等同于进程仍存活 |

## 叙述约束

- 不把事件驱动说成“每个事件只处理一次”；控制器必须容忍重复、合并和丢失后的重新列表。
- 不把 `resourceVersion` 说成全局可比较数字。
- 不把 PVC 说成备份或容灾。
- 不把 Secret 默认说成加密保险箱。
- 不把 Operator SDK、Kubebuilder、OLM 和 Operator 模式混为一谈。
- 不把 Ingress、Gateway API、API Gateway 和 Service Mesh 混为一谈。
