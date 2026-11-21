# V2 逐集 QA 清单（2026-08-15）

范围：EP00–EP26，状态均为 `QA passed`、`local-only`。

每集均执行：HyperFrames 0.7.54 的 lint、runtime、layout、motion、contrast 检查；首段技术点、末段独立总结或结论、男声缓存配置与 4–6 分钟时长检查；H.264/AAC 编码、黑帧和超过 1.5 秒静音检查。每集抽帧证据位于 `epXX/qa/contact-sheet.jpg` 与 `epXX/qa/frames/`。

| 集数 | 工程 | 结构与男声 | 媒体 | 视觉抽查 |
| --- | --- | --- | --- | --- |
| EP00 | passed | passed | passed | 课程地图 |
| EP01 | passed | passed | passed | 数据结构 |
| EP02 | passed | passed | passed | 运行路径 |
| EP03 | passed | passed | passed | 字段类型 |
| EP04 | passed | passed | passed | 列表与字典 |
| EP05 | passed | passed | passed | 条件分支 |
| EP06 | passed | passed | passed | 批量循环 |
| EP07 | passed | passed | passed | 字符串清洗 |
| EP08 | passed | passed | passed | 数字与日期 |
| EP09 | passed | passed | passed | 函数调用 |
| EP10 | passed | passed | passed | 模块目录树，修复后复核 |
| EP11 | passed | passed | passed | CSV 输入输出 |
| EP12 | passed | passed | passed | JSON 目录树，修复后复核 |
| EP13 | passed | passed | passed | 数据体检 |
| EP14 | passed | passed | passed | 分组统计 |
| EP15 | passed | passed | passed | 订单规则 |
| EP16 | passed | passed | passed | 日报输出树，修复后复核 |
| EP17 | passed | passed | passed | 虚拟环境目录树，修复后复核 |
| EP18 | passed | passed | passed | traceback |
| EP19 | passed | passed | passed | 异常处理 |
| EP20 | passed | passed | passed | 日志链路 |
| EP21 | passed | passed | passed | API 调用链 |
| EP22 | passed | passed | passed | 输入输出目录树，修复后复核 |
| EP23 | passed | passed | passed | 参数配置 |
| EP24 | passed | passed | passed | 交付目录树，修复后复核 |
| EP25 | passed | passed | passed | 类与对象 |
| EP26 | passed | passed | passed | 课程总结 |

## 本次回归

目录树通用组件曾在长标题场景中发生底部裁切。本次将树限制在画面可用高度内、缩紧行距与缩进，并重新渲染 EP10、EP12、EP16、EP17、EP22、EP24；EP22 抽帧确认 `inputs/`、两个输入文件与 `outputs/` 全部可见。
