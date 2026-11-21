# DeepSeek Harness 单集资料核验

核验日期：2026-11-08（Asia/Shanghai）。本地制作，尚未发布。

## 官方资料

- [项目 README](https://github.com/deepseek-ai/deepseek-harness/blob/fcc0ad462172522aaf5c93a7b2e01f6b9f0b0159/README.md)：DeepSeek 开源 Agent Harness，命令名 `dsh`，基于 Cordis，采用 everything-is-a-plugin；当前是开发者预览版，可能发生不兼容变更。
- [架构文档](https://github.com/deepseek-ai/deepseek-harness/blob/fcc0ad462172522aaf5c93a7b2e01f6b9f0b0159/docs/architecture.md)：模型适配器、工具注册、会话日志及 Agent Loop 都是插件；profile 与 bundle 组合运行时；一次 step 包括模型请求及其工具调用，一个 turn 可以包含多个 step；会话事件保存持久事实。
- [安全说明](https://github.com/deepseek-ai/deepseek-harness/blob/fcc0ad462172522aaf5c93a7b2e01f6b9f0b0159/SAFETY.md)：项目未经安全审计；沙箱和审批可降低风险，但不能保证隔离，建议最小权限与隔离环境。

## 拟定讲解范围

从“让 Agent 修改项目并运行测试”这一示意任务出发，解释 Harness 怎样连接模型、工具、会话日志和反馈循环，再解释插件、profile 与 bundle 的组合关系。示例为机制示意，不声称实际运行或测试结果。最后交代开发者预览和权限边界。

画面计划采用逐步生长的可编辑流程图：请求经过模型、工具权限、执行结果和下一轮请求；同一对象在镜头中延续。旁白和字幕使用真实音频边界对齐，不模拟逐字时间戳。

## 状态

`rendered`、`local-only`。脚本、语音、时间轴和试片已生成；尚未执行 DeepSeek Harness 项目代码。完整听审及关键转场复核仍待完成，不标记 `QA passed`。
