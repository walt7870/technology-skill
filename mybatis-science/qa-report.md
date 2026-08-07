# MyBatis 科普视频 QA 报告

## 交付概况

- 标题：MyBatis 是怎么把一个接口变成 SQL 的？
- 场景：12
- 语义字幕：62
- 成片时长：282.368 秒（约 4 分 42 秒）
- 视频：1920x1080、H.264、30fps
- 音频：AAC、48kHz、双声道
- 文件大小：59,502,065 字节
- 发布状态：仅本地生成，未上传、未排期、未发布

## 内容覆盖

1. Mapper 接口调用为何能执行 SQL
2. MyBatis 与直接 JDBC 的职责差异
3. MapperProxy、SqlSession、Executor、StatementHandler 调用链
4. Configuration 与 MappedStatement 的启动期准备
5. namespace 与方法名定位映射语句
6. 动态 SQL、BoundSql、`#{}`、`${}` 与 TypeHandler
7. SIMPLE、REUSE、BATCH 与 JDBC 执行
8. ResultSet、ResultMap 与对象映射
9. DefaultSqlSession 线程安全边界与 SqlSessionTemplate
10. 一级缓存与二级缓存的作用域和事务边界
11. N+1、文本拼接、超大结果集与执行计划
12. 完整心智模型与适用边界

## 自动检查

- `check_timeline.py --strict-short-line`：通过
  - 字幕无重叠
  - 字幕未跨场景
  - 最长字幕 35 个字符
  - 无孤立标点或短尾行
- `hyperframes check --json`：通过
  - 运行时错误：0
  - 布局错误：0
  - 对比度错误/警告：0
  - 仅保留一个非阻塞维护性警告：单文件合成代码为 433 行
- `hyperframes inspect --json --samples 22`：通过
  - 错误：0
  - 警告：0
  - 信息项：0
- `check_video.sh`：通过
  - H.264 / 1920x1080 / 30fps
  - AAC / 48kHz / 双声道
  - 黑帧段：0
  - 长静音段：0

## 视觉抽帧验收

- 已检查开场画面。
- 已检查 12 个场景中点。
- 已检查 11 个场景转场。
- 已按原始分辨率复核高密度画面：
  - 参数与动态 SQL
  - ResultMap 与 TypeHandler
  - 生产风险诊断面板
- 未发现：
  - 标题或标签溢出
  - 字幕遮挡主图
  - 中英文技术标识被裁切
  - 连线穿过文字
  - 重复目录
  - 转场间隙残留字幕
  - 意外黑屏或空白画布

## 技术校准来源

- MyBatis 3 Java API：https://mybatis.org/mybatis-3/java-api
- MyBatis Mapper XML：https://mybatis.org/mybatis-3/sqlmap-xml.html
- MyBatis Configuration：https://mybatis.org/mybatis-3/configuration
- MyBatis-Spring SqlSession：https://mybatis.org/spring/sqlsession.html
- MyBatis-Spring Transactions：https://mybatis.org/spring/transactions.html

## 已知限制

- HyperFrames 技能附带的 animation-map 辅助脚本无法从当前技能安装目录识别已安装的 `@hyperframes/producer` 版本，因此未生成动画映射 JSON。核心 HyperFrames 检查、22 点布局检查、成片抽帧和转场检查均已完成。
- 成片未包含背景音乐，保留纯净讲解声与技术图，以便后续按发布平台风格再决定是否加入低音量 BGM。
