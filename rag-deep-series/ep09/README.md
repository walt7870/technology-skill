# EP09：客服上线前，订单、权限与安全

2026-10-03，rendered / local-only，成片16:50.37，自动检查与最终抽帧通过，完整听感待验收。八场48个语义Cue、141条真实字幕，固定云健配音；输入结果对应合成电商工程ep09-security.json和ep09-input-audit.json。

订单是显式只读路由，不经过LLM自主工具规划。19次真实HTTP/4次模型生成保留有限攻击和回答完整性缺口，不称生产安全验收。

```bash
npm run prepare
npm run build:audio
npm run build
npm test
npm run check
npm run render
npm run qa
```

保留HyperFrames0.7.77与GSAP3.14.2。当前机器固定npx包装器故障时使用已安装CLI路径，不升级工具链；音视频和临时帧不进入Git。
成片与QA状态以qa-report.md及系列production-status.md为准；音频生成成功不等于视频验收，完整听感与独立ASR仍需单列。
