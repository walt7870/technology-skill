# 第24集｜HTTP/2：Frame、Stream 与多路复用

一条 TCP 连接如何并发承载多组请求响应

## 01｜HTTP/2 保留 HTTP 语义，把线上表达改为二进制帧

HTTP/2 没有改变 GET、POST、状态码和缓存等应用语义。它把 Header 和 Body 拆成不同类型的二进制 Frame，每个 Frame 标记所属 Stream。同一 TCP 连接可以交错传输多个 Stream，减少连接数量并提升并发利用率。

## 02｜TLS 上通常通过 ALPN 协商 h2，随后交换连接 Preface 与 SETTINGS

浏览器常在 TLS ClientHello 中通过 ALPN 提议 h2。握手后客户端发送连接前言，双方交换 SETTINGS。设置可以声明最大并发流、初始窗口、帧大小和 Header 表参数。SETTINGS 作用于整个连接，不应与某个具体请求混淆。

## 03｜所有线上数据被切成带类型、长度、标志和 Stream ID 的 Frame

HTTP/2 帧头固定九字节。Length 描述 Payload，Type 决定解析方式，Flags 表示结束头部块或结束流等状态，Stream ID 决定归属。连接级 Frame 使用零号 Stream。帧可以跨 TCP Segment，也可能多个帧位于同一 Segment，不能按数据包边界解析。

## 04｜每个请求响应占用一个逻辑 Stream，拥有独立状态与编号

客户端发起的 Stream 通常使用奇数编号。HEADERS 开启请求，DATA 承载正文，END_STREAM 表示本方向结束。多个 Stream 的 Frame 可以交错传输，不要求一个响应完整结束后才发送另一个。接收端根据 Stream ID 恢复每组消息。

## 05｜HPACK 用静态表、动态表和索引减少重复 Header

HTTP Header 在多个请求中高度重复。HPACK 让双方维护表，重复字段只发送索引。Cookie、User-Agent 等可显著缩小。动态表状态使编码与解码相互依赖，敏感字段可以标记永不索引。限制 Header 列表和表大小有助于控制内存与攻击面。

## 06｜HTTP/2 在连接和 Stream 两级维护窗口

TCP 已有流量控制，但一个 HTTP/2 Stream 仍可能占满整个连接缓冲。HTTP/2 增加应用层窗口，让接收端分别限制连接总 DATA 和单个 Stream。应用读取后发送 WINDOW_UPDATE。窗口处理错误会让所有流停住，或让单个流长期得不到发送额度。

## 07｜Stream 解决 HTTP 层排队，却无法绕过 TCP 字节流的丢包顺序

HTTP/2 消除了应用消息必须顺序完成的限制，但所有 Frame 最终仍是一个 TCP 字节流。中间一个 Segment 丢失，TCP 必须补齐缺口后才交付后续字节。即使后续字节属于其他 Stream，也会等待。这推动了基于 QUIC 的 HTTP/3。

## 08｜并发流数量、连接窗口、服务端排队和 TCP 丢包共同决定性能

客户端应确认响应实际使用 HTTP/2，而不是只看服务器配置。服务端可以通过 SETTINGS 限制并发 Stream。GOAWAY 用于优雅停止新流，RST_STREAM 只终止单个流。性能分析仍要查看后端处理、流量控制窗口和 TCP 重传。

```bash
curl -v --http2 https://example.com/
nghttp -nv https://example.com/
tshark -r h2.pcap -Y http2
```
