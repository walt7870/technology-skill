# 第30集｜MQTT、CoAP 与物联网通信

从受限设备、发布订阅到 QoS、会话与低功耗网络

## 01｜物联网协议首先面对低带宽、低功耗和间歇连接

传感器可能只有很少内存，通过蜂窝窄带或低功耗无线周期上线。传统长报文和频繁握手会直接消耗电量。物联网通信必须同时考虑消息大小、在线时长、网关拓扑、离线补偿和设备长期安全更新。

## 02｜MQTT 通过 Broker 在 Publisher 与 Subscriber 之间路由 Topic

设备建立到 Broker 的长连接，把消息发布到层次化 Topic。Broker 按订阅规则向多个消费者分发。生产者与消费者在时间和地址上解耦，适合遥测和控制。Broker 也成为容量、安全和可用性的核心，需要集群、持久化和权限治理。

## 03｜MQTT QoS 描述协议传输尝试，不直接等于业务只处理一次

QoS 零适合高频可丢遥测。QoS 一通过确认和重发提高到达概率，因此消费者可能收到 DUP 消息。QoS 二增加四步状态交换，避免一次 MQTT 会话中的重复交付，但数据库写入和下游调用仍需业务幂等，不能据此宣称端到端绝对一次。

## 04｜Keep Alive、Clean Start 与 Session Expiry 决定断线后的状态

短暂断网后是否保留订阅和未确认消息，由会话参数决定。Retained Message 让新订阅者立即得到某 Topic 的最新值，不是历史消息队列。Will Message 在设备异常离线时由 Broker 发布，常用于在线状态，但网络抖动与会话接管仍需业务解释。

## 05｜CoAP 把轻量 REST 语义放在 UDP 上

CoAP 支持 GET、PUT、POST、DELETE 和响应码，便于把设备能力表达为资源。Confirmable 消息要求 ACK，Non-confirmable 消息减少交互。Observe 允许订阅资源变化，Block-Wise 将较大内容分块。它不是把完整 HTTP 文本直接塞进 UDP。

## 06｜设备网与互联网常通过边缘网关连接

受限设备未必直接访问公网 Broker。边缘网关可以收集局域网 CoAP 或专用协议，聚合后通过 MQTT 或 HTTPS 上云。断网时网关缓存数据并执行本地规则。协议转换必须保留时间戳、设备身份和去重键，避免恢复后产生错误顺序。

## 07｜设备安全始于唯一身份、最小权限和可轮换密钥

MQTT 常运行在 TLS 上，CoAP 可结合 DTLS 或对象安全机制。Broker ACL 应限制设备只能发布和订阅自己的命名空间。凭证需要安全写入、轮换和吊销。设备无法安全更新固件时，再强的传输加密也无法修复长期漏洞。

## 08｜按在线设备、上报频率、Payload 与 QoS 计算 Broker 和链路负载

一百万设备每十分钟上报一次，平均速率约每秒一千六百六十七条，但断网恢复时可能在一分钟内集中重连。压测应模拟随机上线、TLS、QoS、慢消费者和磁盘持久化。监控连接数、重传、队列、存储延迟和消息端到端时延。

```bash
mosquitto_pub -h broker -t factory/a/temp -q 1 -m '23.4'
mosquitto_sub -h broker -t 'factory/+/temp' -v
coap-client -m get coap://device.local/sensors/temp
```
