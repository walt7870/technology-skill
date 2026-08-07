# Kubernetes 进阶系列制作计划

## 第一阶段：运行机制

1. Kubernetes 为什么是一个分布式控制系统
2. 一次 Kubernetes API 请求经历了什么
3. etcd、resourceVersion 与 API 一致性
4. 控制器怎样持续发现变化
5. Pod 从提交到运行的完整生命周期

## 第二阶段：生产数据面与版本治理

6. Kubernetes 网络数据面
7. Kubernetes 存储数据面
8. 高可用不是简单增加副本
9. 资源管理、弹性与容量规划
10. Kubernetes 版本是怎样产生的
11. 生产集群的版本规划与升级

## 第三阶段：CRD 与 Operator

12. Kubernetes 的扩展体系
13. 如何设计一个真正可用的 CRD
14. CRD 版本演进与兼容
15. Operator 的运行模型
16. 生产级 Reconcile 的设计
17. Operator 案例与生命周期管理

## 第四阶段：生态与平台化

18. Gateway API 与下一代流量入口
19. Cilium、eBPF 与 Kubernetes 网络演进
20. Istio 服务网格深入
21. GitOps 与持续交付控制循环
22. 策略、安全与软件供应链
23. Kubernetes 可观测体系
24. 从 Kubernetes 集群到内部开发平台

## 批次与验收

- 样片：EP01、EP15，验证原理叙述与 Operator 叙述的密度。
- 第一批：EP01–EP06。
- 第二批：EP07–EP12。
- 第三批：EP13–EP18。
- 第四批：EP19–EP24。
- 每集必须包含真实工程问题、机制图、完整控制流或数据流、实验入口、故障路径、边界判断和源码阅读提示。
- 当前系列不展开函数级源码；源码提示只给组件、模块、关键对象和后续阅读入口。
