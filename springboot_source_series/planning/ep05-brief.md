# EP05｜application.yml 加载源码

## 本集要回答的问题

Spring Boot 为什么能在多个默认目录、外部目录和 Profile 文件之间找到配置，并把它们按确定顺序合并进 `Environment`。

## 小白先行的讲解顺序

1. 先用三个端口值制造一个可验证的问题：包内 `application.yml`、外部配置、`prod` 配置谁生效。
2. 先建立“位置 → 资源 → 文档 → PropertySource”的全局模型，不把 YAML 误解成一次文件读取。
3. 接回 EP04 的 `ConfigDataEnvironmentPostProcessor.processAndApply()`，说明它在启动全链路中的位置。
4. 把源码主链压缩为四段：初始导入、无 Profile 处理、确定 Profile、带 Profile 处理并应用。
5. 展开默认搜索位置，并解释包外配置为何可以覆盖包内配置。
6. 区分 `spring.config.location` 的替换语义和 `spring.config.additional-location` 的追加语义。
7. 解释 Resolver 负责“找到候选资源”，Loader 负责“读成 PropertySource”，避免把职责混在一起。
8. 解释 `application-{profile}` 和 YAML 多文档激活，不把 Profile 说成独立容器。
9. 用端口值合并例子还原最终命中过程，并给出日志/Actuator 的验证方法。
10. 回收完整链路，过渡到 EP06 的 ApplicationContext 创建。

## 源码基线

- `ConfigDataEnvironmentPostProcessor.postProcessEnvironment()`
- `ConfigDataEnvironment.processAndApply()`
- `StandardConfigDataLocationResolver`
- `StandardConfigDataLoader`
- Spring Boot 4.1.0 默认搜索位置与 Profile 规则

## 画面和验收约束

- 片名页只出现一次，之后按语义单向进入正文。
- 不使用左侧目录、扫描线或贯穿内容区的装饰竖线。
- 术语第一次出现时必须先给中文含义，再补类名。
- 转场只允许位置或缩放的单调变化，不允许父子层重复改透明度。
- 开场和全部九处场景边界都按 0.1 秒密度抽帧检查。
