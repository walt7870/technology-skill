# Kubernetes 为什么是一个分布式控制系统

> 运行机制 · 01｜视频目标时长 8–12 分钟｜实际旁白 483 秒

## 01｜删掉一个 Pod，谁把它救回来？

恢复服务的不是一条预先排好的命令，而是一组持续比较状态的控制器。

先看一个最常见、也最容易被低估的现象。一个 Deployment 有三个副本，我们手工删掉其中一个 Pod。几秒后，一个名字不同的新 Pod 出现，副本数重新回到三。这里并不存在某个中心程序提前记住了“删掉以后再创建”这条命令。真正发生的是：系统保存着三副本这个期望，多个组件分别观察自己负责的对象，并持续修正偏差。理解这个恢复过程，就是理解 Kubernetes 进阶机制的起点。

> 工程证据：实验：kubectl delete pod <name>；同时 watch Deployment、ReplicaSet、Pod 与 Events。

## 02｜对象是状态记录，不是执行脚本

API 对象表达“想要什么”，控制器决定“怎样逐步接近”。

Kubernetes API 中的 Deployment 不是一段按顺序执行的部署脚本。提交对象时，API Server 先完成认证、授权、准入和持久化；对象被保存，只能证明系统接受了这个意图，不能证明容器已经启动。资源对象更像一份带版本的共享状态记录。控制器通过 API 读取它，计算差异，再创建或更新其他对象。这样，客户端、控制器、调度器和节点组件可以在不同时间失败和恢复，而不必共享同一个进程或同一条事务链。

> 工程证据：边界：HTTP 2xx 表示对象请求成功，不表示工作负载 Ready。

## 03｜Spec、Status 与观测代际

Spec 是用户意图，Status 是系统观察；generation 把两者是否同步变成证据。

这种模型首先体现在 Spec 和 Status 的分离。Spec 由用户或上层控制器写入，描述副本、镜像和发布策略。Status 由控制器更新，描述已经观察到什么。每次修改 Spec，metadata.generation 通常递增；控制器处理完这个版本后，应把 observedGeneration 写进状态。只有 observedGeneration 追上 generation，当前 Conditions 才能解释最新意图。否则，一个看似 Ready 的旧状态可能只是上一次配置留下的结果，这也是平台 API 设计必须保留代际信息的原因。

> 工程证据：判断：observedGeneration < generation 时，Status 还不能证明最新 Spec 已生效。

## 04｜Deployment 不会直接创建 Pod

每一级只维护自己的局部不变量，组合后形成完整行为。

Deployment 到 Pod 不是一个控制器包办到底。Deployment 控制器维护发布策略和目标 ReplicaSet；ReplicaSet 控制器维护匹配标签的 Pod 数量；调度器为未绑定 Pod 选择节点；节点上的 kubelet 再通过容器运行时创建 Sandbox 和容器。OwnerReference 和标签选择器把这些对象关系串起来。每一级只负责一个相对简单的不变量，因此它能独立失败、重试和扩展。排障时也必须沿对象链检查，而不是看到 Deployment 可用就直接跳到容器日志。

> 工程证据：控制链：Deployment → ReplicaSet → Pod → Node；不要跨级猜原因。

## 05｜控制器只通过 API 协作

共享事实在 API 中；控制器通常不直接调用另一个控制器。

控制器的关键边界是 API。Deployment 控制器不会远程调用 ReplicaSet 控制器，更不会直接连接某台节点启动容器。它创建 ReplicaSet 对象，新的状态经 API 被其他组件观察。调度器写入 Pod 的 nodeName，kubelet只关注绑定到本节点的 Pod。这样降低了组件之间的时序耦合，但代价是系统只能最终一致：缓存传播、队列等待、调度和节点执行都需要时间。Webhook 或 API Server 一旦变慢，也会同时拖慢许多看似无关的控制循环。

> 工程证据：生产含义：API 延迟是全局控制回路的共同上游信号。

## 06｜事件只是提醒，状态才是事实

Reconcile 根据当前层级状态决策，不依赖“恰好收到一次”事件。

可靠控制器不能把事件当作只能消费一次的业务消息。Watch 可能断开，事件可能重复，队列会合并同一个对象键，本地缓存也可能暂时陈旧。因此 Kubernetes 采用 level-based，也就是层级驱动的调谐：事件只负责提醒某个对象可能需要检查；真正执行时，控制器重新读取当前期望和当前实际状态，再决定现在还缺什么。只要调谐逻辑幂等，重复执行不会重复制造副作用，漏掉一次瞬时边沿也能在后续重同步中恢复。

> 工程证据：心智模型：Queue 中通常是 namespace/name，不是完整操作命令。

## 07｜收敛有时间窗口，也有失败预算

最终一致不等于最终一定成功；它要求可重试、可观察且依赖仍可用。

最终一致常被误解成“等一会儿总会好”。更准确的说法是：在 API 可用、依赖满足、控制器持续运行的前提下，系统会通过重复调谐把偏差压到零。这个过程有传播和重试窗口。镜像拉取失败、配额不足、节点无容量、卷无法挂载，都可能让实际状态长期不能追上期望。成熟的系统需要把重试次数、队列延迟、Conditions、Events 和组件错误暴露出来。没有这些证据，最终一致就会退化成无法解释的等待。

> 工程证据：边界：控制器负责持续尝试，不负责凭空创造节点容量或外部依赖。

## 08｜多个写入者靠版本与字段边界协作

分布式控制的难点不只是断线，还包括多个参与者同时修改同一对象。

同一个对象往往不只有一个写入者。用户修改 Deployment 的镜像，HPA 修改 scale 子资源的副本数，Deployment 控制器更新 Status，准入插件还可能补默认字段。Kubernetes 用 resourceVersion 提供乐观并发：客户端基于旧版本执行 Update，会收到四零九冲突，必须重新读取再计算；Server-Side Apply 再用 managedFields 记录字段所有权，避免不同管理者无声覆盖。好的控制器只写自己负责的字段，并在冲突后重算，而不是粗暴覆盖整份对象。

> 工程证据：排障证据：metadata.resourceVersion、managedFields、409 Conflict 与审计日志。

## 09｜控制平面慢，会让所有收敛同时变慢

共享 API 是解耦中心，也是必须保护的关键路径。

再看一个生产故障。某个 Validating Webhook 的后端只部署一个副本，节点重启后请求不断超时。所有匹配它的写请求都卡在准入阶段，控制器更新对象失败，队列积压；Pod 看起来还在运行，但扩容、发布和故障恢复都开始延迟。如果 failurePolicy 是 Fail，故障会阻止请求；如果是 Ignore，系统继续运行，却可能绕过策略。排查不能只看应用流量，还要观察 API 请求延迟、Webhook 拒绝与超时、控制器队列深度和调谐时延。

> 工程证据：选型边界：同步准入逻辑必须短、可用、可超时，并明确 fail-open / fail-close。

## 10｜用四组证据观察一次收敛

对象、状态、事件、日志分别回答不同问题。

样片实验可以在 Kind 中完成。先创建三副本 Deployment，记录三个对象层级；然后删除一个 Pod，并同时运行四个观察窗口：kubectl get deployment、replicaset、pod 加 watch，kubectl get events 按时间排序，以及控制器或 kubelet 的相关日志。你会看到 ReplicaSet 的期望副本没有变化，Pod 实际数量短暂下降，ReplicaSet 控制器创建替代对象，调度器绑定节点，最后 Ready 副本恢复。实验重点不是记命令，而是把每条证据放回控制链。

> 工程证据：成功标准：能解释每次对象变化由哪一级控制器负责。

## 11｜先定位不一致发生在哪一层

不要问“Kubernetes 为什么没恢复”，要问“哪一级还没有观测或无法执行”。

最后形成一条稳定排障路径。先看 Deployment 的 generation、observedGeneration 和 Conditions，判断发布控制器是否处理最新意图；再看 ReplicaSet 的期望与实际副本；随后看 Pod 是否创建、是否调度、是否通过探针；最后检查节点、运行时、网络和存储事件。当前系列到这里为止，只给源码阅读入口：kube-controller-manager 的控制器注册、Deployment 与 ReplicaSet 模块，以及 client-go 的队列和 Informer。函数级调用链留给后续源码系列。

> 工程证据：源码提示：controller-manager → Deployment/ReplicaSet controllers → client-go cache/workqueue。

## 实验清单

- 固定 Kind 节点镜像与 kubectl 版本。
- 同时记录对象 YAML、Conditions、Events 与组件日志。
- 保存失败前、失败中、恢复后三个时间点。

## 源码阅读提示

本集只定位模块职责、处理流程和关键数据结构，不展开函数级调用链；源码专题后续独立制作。
