# 图文协同规划

## 总原则

视频让客户先看懂“这个语法解决什么业务动作”，文章负责把代码、输入输出、迁移清单和常见报错补完整。

每集文章固定包含：

1. 对应视频入口。
2. 本集解决的真实问题。
3. 视频核心判断。
4. 完整可运行代码。
5. 输入数据和预期输出。
6. 修改成客户自己场景的清单。
7. 常见错误与排查。
8. 读完之后能完成什么。

课程导读额外承担两件事：在 EP00 解释 27 集的学习地图，在 EP26 把全部能力收束为第一个可交付工具的项目路线。

## 分集配套

| 集数 | 视频重点 | 文章补充 | 示例代码 |
| ---: | --- | --- | --- |
| EP00 | 课程地图与能力边界 | 从运行到交付的六段路径和学习方法 | 课程路线图 |
| EP01 | 表格行如何变成变量、字典、列表 | CSV 示例和字段命名 | `customer_list_check.py` |
| EP02 | 运行脚本的最短路径 | Windows/macOS 命令差异 | `hello_customer.py` |
| EP03 | 类型和业务字段的对应 | 类型转换和空值处理 | `field_types.py` |
| EP04 | 列表字典承载表格结构 | 嵌套取值和默认值 | `customer_records.py` |
| EP05 | 业务规则写成 if | 多条件组合表 | `customer_tags.py` |
| EP06 | for 循环处理整批数据 | 计数、追加、跳过 | `batch_check.py` |
| EP07 | 字符串清洗 | 标准化映射表 | `normalize_source.py` |
| EP08 | 日期金额计算 | 日期格式和金额异常 | `overdue_check.py` |
| EP09 | 函数复用规则 | 函数命名和测试样例 | `checks.py` |
| EP10 | 模块拆分 | 推荐目录结构 | `main.py`、`report.py` |
| EP11 | CSV 读写 | 编码、表头、缺列 | `csv_cleaning.py` |
| EP12 | JSON 解析 | 嵌套字段和默认值 | `parse_api_json.py` |
| EP13 | 表格体检 | xlsx/csv 输入差异 | `table_health_check.py` |
| EP14 | 分组统计 | Top N 和排序 | `group_summary.py` |
| EP15 | 订单异常检查 | 状态标准化 | `order_check.py` |
| EP16 | 生成日报 | 模板和输出路径 | `daily_report.py` |
| EP17 | 虚拟环境依赖 | `requirements.txt` | `requirements.txt` |
| EP18 | 报错阅读 | 常见错误库 | `broken_examples/` |
| EP19 | 异常处理 | 坏数据记录 | `safe_parse.py` |
| EP20 | 日志 | 日志级别和文件 | `run_with_logging.py` |
| EP21 | API 调用 | 状态码、超时、token | `fetch_customers.py` |
| EP22 | 批量文件 | 输入输出目录隔离 | `batch_files.py` |
| EP23 | 参数配置 | 命令帮助和默认值 | `cli_tool.py` |
| EP24 | 客户交付 | README 和验收清单 | `delivery_package/` |
| EP25 | 类与对象 | 字典加函数与对象边界的选择 | `Customer` 示例 |
| EP26 | 全课程总结 | 客户名单检查器的七步项目路线 | `run.py` 项目骨架 |

## 发布节奏建议

- 第一批样片：EP01、EP05、EP11、EP24。验证基础讲法、规则讲法、文件讲法和交付闭环。
- 第一阶段上线：EP01-EP08。让客户先完成数据表达和批量规则。
- 第二阶段上线：EP09-EP16。进入文件、报表和业务实战。
- 第三阶段上线：EP17-EP24。补环境、报错、API、自动化和交付。
