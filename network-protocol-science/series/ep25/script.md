# 第25集｜QUIC 与 HTTP/3：把传输带进用户态

从连接建立、独立 Stream 到连接迁移和丢包恢复

## 01｜HTTP/3 不是把 HTTP/2 直接搬到 UDP

HTTP/3 保留 HTTP 方法、状态码和缓存语义，改变的是传输基础。QUIC 使用 UDP 数据报承载加密的 Packet，在用户态实现连接、可靠传输和多路 Stream。这样协议可以更快演进，也能避免 TCP 单字节流造成的跨 Stream 队头阻塞。

## 02｜客户端用 Initial Packet 发起 QUIC 与 TLS 1.3 握手

QUIC 把 TLS 握手消息放入自己的 CRYPTO Frame。Initial Packet 使用可公开推导的初始密钥保护格式，真正身份仍由服务器证书验证。正常首次连接约一倍 RTT 后即可安全发送应用数据，比先完成 TCP 再完成 TLS 少一段串行等待。

## 03｜QUIC Packet Number、Frame 与 UDP Datagram 是三个边界

UDP 只提供数据报外壳。QUIC Packet 有独立编号空间，Payload 加密后包含 ACK、STREAM、PING 等 Frame。STREAM Frame 带 Stream ID 与 Offset，因此数据可以重组。不能把一个 UDP 数据报简单等同于一个 HTTP 请求，也不能按抓包中的数据报边界解析响应正文。

## 04｜每条 QUIC Stream 拥有自己的有序字节空间

QUIC 仍保证单条 Stream 内有序可靠，但不要求所有 Stream 共用一个全局交付顺序。某个 STREAM Frame 丢失后，只阻塞依赖该 Offset 的 Stream。其他 Stream 的完整数据可以先交给 HTTP/3。共享的拥塞控制仍可能降低整个连接发送速度，因此它不是完全互不影响。

## 05｜QUIC 用 ACK Range 确认 Packet，并重发丢失数据而非原 Packet

接收端通过 ACK Frame 描述收到的 Packet Number 区间。发送端结合往返时延、确认延迟和丢包阈值判断重传。丢失 Packet 中的 STREAM 数据会装入新的 Packet，并获得新编号。QUIC 不把原 Packet 原样重发，这让每次传输尝试都可以被准确区分。

## 06｜QUIC 用 Connection ID 识别连接，不把四元组固定为唯一身份

TCP 连接通常与源地址、源端口、目的地址和目的端口绑定。QUIC 通过 Connection ID 保持连接身份，地址变化后可进行 Path Validation。验证成功后继续已有连接和 Stream，不必重新登录。迁移是否开放仍由端点策略和网络条件决定。

## 07｜恢复会话时，客户端可以在首个 Flight 携带 0-RTT 数据

客户端保存会话恢复信息后，可以在新的 Initial 中提前发送零往返数据，从而减少等待。但服务器尚未证明请求是本次唯一到达，攻击者可能重放先前报文。支付、创建订单等非幂等操作不能仅因协议支持就开放零往返。

## 08｜HTTP/3 依赖 UDP 可达、证书、ALPN 和服务端 QUIC 配置

浏览器常先通过 Alt-Svc 得知 HTTP/3 能力，再尝试 UDP 四四三。企业网络或防火墙阻断 UDP 时，客户端通常回退 HTTP/2。验证时要确认真正协商 h3，并分别观察首连、恢复、丢包和网络切换。qlog 比只看应用耗时更适合分析 QUIC 内部事件。

```bash
curl -I --http3 https://example.com/
openssl s_client -connect example.com:443 -alpn h2
sudo tcpdump -nn 'udp port 443'
```
