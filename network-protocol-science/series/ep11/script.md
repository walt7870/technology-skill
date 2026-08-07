# 第11集｜ICMP、Ping、Traceroute 与网络诊断

把控制消息当成协议栈反馈，而不是简单的通断测试

## 01｜ICMP 为 IP 提供错误报告和运行诊断

IP 是尽力而为协议，转发失败时需要一种方式向源端报告原因。ICMP 承担这类控制消息。它可以表示目标不可达、TTL 到期、需要更小数据包，也可以响应 Echo 探测。ICMP 报错本身也可能丢失，因此没有消息不等于没有故障。

## 02｜Ping 发送 Echo Request，并等待 Echo Reply

Ping 通常在 ICMP Payload 中写入序号和时间信息。收到 Reply 后计算往返时延，并统计丢失。不同包的 RTT 波动反映排队、路径变化或主机调度。目标可能限制或禁止 Echo，却仍允许 TCP 服务，因此 Ping 失败不能直接证明业务服务不可用。

## 03｜Destination Unreachable 包含多种具体失败原因

路由器没有路径时可能返回网络不可达。目标主机收到 UDP 数据报却没有监听端口，常返回端口不可达。消息会引用原始包的一部分，让发送主机找到对应 Socket 或探测。防火墙也可能主动返回 administratively prohibited，或者直接静默丢弃。

## 04｜每台路由器减少 TTL，归零后丢包并返回 Time Exceeded

发送端设置初始 TTL。每经过一个三层转发节点，值至少减一。路由器发现 TTL 即将归零时，不再继续转发，而是发送 Time Exceeded。即使路由表暂时形成环路，数据包也会在有限跳数后消失。IPv6 使用 Hop Limit 表达相同作用。

## 05｜逐步增加 TTL，利用每一跳的超时报文暴露路径

Traceroute 从较小 TTL 开始发送探测。第一台路由器让 TTL 到期并返回自己的地址。随后递增 TTL，逐步观察更远节点。Linux 传统实现常用 UDP 高端口，Windows 常用 ICMP，也可以使用 TCP SYN。不同模式可能穿过不同防火墙策略。

## 06｜星号、时延突增和路径变化都需要结合后续跳解释

路由器常优先处理转发，低优先级回应 ICMP。某一跳显示高时延，而后续跳恢复正常，通常只是该设备慢速回答探测，不代表转发变慢。负载均衡还可能让连续探测走不同路径。Traceroute 是观测线索，不是精确拓扑证明。

## 07｜ICMP Fragmentation Needed 与 IPv6 Packet Too Big 保障大包传输

很多安全策略把 ICMP 当成可有可无的 Ping。实际上路径 MTU 发现依赖特定 ICMP 报文。TLS 证书、上传和大响应可能在握手成功后卡住，就是典型后果。正确做法是按类型和速率控制，而不是无差别丢弃所有 ICMP 与 ICMPv6。

## 08｜Ping、Traceroute、TCP 探测和抓包回答不同层次的问题

先测试本地网关，再测试目标 IP 和域名，可以区分局域网、路由与 DNS。业务使用四四三端口时，应补充 TCP 或 HTTPS 探测。抓包观察是否收到 ICMP 错误、TCP RST 或完全无响应。多个工具互相印证，比一句 Ping 不通更有诊断价值。

```bash
ping -c 4 10.0.0.1
tracepath 203.0.113.20
nc -vz 203.0.113.20 443
sudo tcpdump -nn 'icmp or tcp port 443'
```
