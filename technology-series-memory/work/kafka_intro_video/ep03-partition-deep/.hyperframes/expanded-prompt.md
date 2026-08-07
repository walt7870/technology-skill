# EP02 Expanded Prompt

## Title + Style

Topic 和 Partition 是 Kafka 的骨架. Use the same Kafka series identity: background `#101411`, panels `#18201C` and `#202822`, text `#F2EEE4`, muted `#B9B3A7`, accents `#F25C3B`, `#79D28C`, `#E7B75F`, `#7AA7C7`. Primary Chinese type is `PingFang SC`; technical labels use `JetBrains Mono`.

## Rhythm

hook-explain-build-SLOW-PEAK-resolve across 60 seconds.

## Global Rules

Every scene keeps the graphite grid and top metadata strip. Use Partition lanes as the recurring motif. Messages are small moving capsules; offsets are amber indices; keys are green routing labels.

## Scene Beats

1. Hook: "Topic 只是入口，Partition 才是落盘骨架" lands as the opening thesis.
2. Topic: A business event category appears as a logical container.
3. Partition Log: The Topic splits into P0/P1/P2, each a separate append-only log.
4. Key Routing: Same orderId hashes into the same partition, visually preserving local order.
5. Order Boundary: Single partition ordered; full Topic not globally ordered.
6. Interview Frame: Partition explains storage distribution, parallelism, and ordering boundary.

## Negative Prompt

Avoid treating Topic as one big queue, avoid global-order diagrams, avoid tiny unreadable offset labels, and avoid generic cloud service visuals.
