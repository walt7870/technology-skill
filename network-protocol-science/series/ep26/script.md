# 第26集｜WebSocket：从 HTTP 升级到全双工消息

逐字段解释握手、Frame、心跳、背压与断线恢复

## 01｜WebSocket 为一条长连接提供双向消息通道

实时协作、行情和在线控制需要服务器主动推送，频繁轮询会产生重复 Header 与等待。WebSocket 在一条 TCP 连接上建立全双工消息通道。TCP 保证字节可靠有序，但业务消息是否落库、是否重复消费和断线后如何补偿，仍需应用协议负责。

## 02｜客户端先发送 HTTP/1.1 Upgrade 请求

WebSocket 从 HTTP 请求开始，便于复用域名、Cookie、认证和代理入口。客户端携带随机 Key 与版本。服务器接受后返回一零一状态码。此后同一 TCP 连接不再传普通 HTTP 消息，而按 WebSocket Frame 格式双向传输。

## 03｜服务器将客户端 Key 与固定 GUID 组合后计算 SHA-1

Accept 计算用于防止普通 HTTP 服务或缓存误把数据当作 WebSocket，并不是密码认证。WSS 的服务器身份和链路机密性由 TLS 提供。应用仍需校验 Origin、会话身份与权限，不能把成功升级当作业务授权完成。

## 04｜WebSocket 在 TCP 字节流上定义 Message 与 Frame

Text 与 Binary Opcode 表示数据消息，Continuation 用于分片。FIN 表示当前 Frame 是否结束整条 Message。客户端到服务器的 Frame 必须 Mask，以降低中间设备误解释风险；它不提供加密。接收端必须按长度解析，不能把一次 recv 直接当成一条完整消息。

## 05｜Ping、Pong 与 Close 可以穿插在分片消息之间

TCP Keepalive 关注内核连接是否仍可达，WebSocket Ping 更适合测量应用层通道。接收 Ping 应尽快返回 Pong。正常关闭使用 Close 握手，让双方知道最后消息边界。直接断电或网络黑洞不会出现 Close，因此还需要超时和重连策略。

## 06｜发送成功写入用户缓冲，不代表对端已经处理

当生产速度超过网络或客户端消费速度，待发数据会在应用队列与 Socket 缓冲中增长。服务端必须设置单连接队列上限，选择丢弃旧状态、合并更新、暂停上游或关闭慢连接。没有背压策略的广播服务，即使平均吞吐不高，也可能被少量慢客户端耗尽内存。

## 07｜长连接把用户状态绑定到具体网关实例

横向扩容后，某个用户只连接其中一个网关，业务消息必须路由到正确节点。代理要保留 Upgrade Header，并设置合理空闲超时。断线重连应携带最后确认序号，由服务端补发可恢复消息；仅仅重新建立 Socket 会丢失断线窗口中的业务事件。

## 08｜分别验证 HTTP Upgrade、Frame、心跳与业务确认

先检查一零一响应和 Accept，再观察 Frame Opcode、长度和 Close Code。频繁一百零六异常关闭通常表示没有收到合法 Close Frame，需要继续查代理超时、网络中断或进程退出。业务层应记录消息序号与确认位置，才能区分网络重发、服务端重复推送和客户端重复处理。

```bash
websocat -v wss://example.com/socket
curl --http1.1 -i -N -H 'Connection: Upgrade' -H 'Upgrade: websocket' https://example.com/socket
```
