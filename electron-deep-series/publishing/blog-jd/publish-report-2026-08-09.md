# Electron 深度科普博客 JD 发布记录

发布时间：2026-08-09（Asia/Shanghai）  
发布目标：部署服务器上的博客目录。  
公开基址：<https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/>

## 发布内容

本次发布使用 `/Users/niu/project/blog/docs/` 当前工作树构建的 VitePress 全站产物，新增并纳入侧栏的 Electron 深度科普系列共 11 页：系列导读和 10 篇单集对应技术文章。部署入口为博客仓库已有的 `dep.sh`，脚本执行 VitePress 构建、压缩、上传，并在远端切换前保留旧 `dist` 备份。

## 构建与远端结果

- `npm run docs:build`：退出码 0。
- 构建产物中 11 个 Electron 页面文件全部存在。
- `./dep.sh`：退出码 0；远端 `/opt/blog` 已完成同步。
- VitePress 当前配置 `cleanUrls=false`，因此单篇公网地址使用 `.html` 后缀；省略后缀的地址返回 404 是站点既有路由行为，不是文章缺失。

## 公网核验

以下 11 个地址均通过 `curl -L` 返回 HTTP 200，并检查到对应页面标题：

1. [系列导读](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/)
2. [01. 启动与运行时](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/01-electron-startup-runtime.html)
3. [02. 多进程模型](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/02-electron-process-model.html)
4. [03. Preload 与 IPC 安全](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/03-electron-preload-ipc-security.html)
5. [04. 生命周期与单实例](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/04-electron-lifecycle-single-instance.html)
6. [05. 构建与发布边界](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/05-electron-forge-build-release.html)
7. [06. ASAR、Unpack 与 Fuse](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/06-electron-asar-unpack-fuses.html)
8. [07. 原生模块与 ABI](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/07-electron-native-module-abi.html)
9. [08. 签名与平台信任](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/08-electron-signing-notarization.html)
10. [09. 自动更新状态机](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/09-electron-auto-update-state-machine.html)
11. [10. 性能测量与优化](https://www.niuwancheng.cn/blog/docs/devlanguage/front/electron-series/10-electron-performance-measurement.html)

博客状态：`published`（已在 JD 目标站点公网核验）。
