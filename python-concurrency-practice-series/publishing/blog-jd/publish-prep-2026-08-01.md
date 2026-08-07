# Python 并发实战系列博客发布准备记录

日期：2026-08-01

## 发布范围

- 系列：Python 并发实战：从基础模型到语音工程
- 博客仓库：`/Users/niu/project/blog/docs`
- 博客源码目录：`/Users/niu/project/blog/docs/docs/devlanguage/python/`
- 构建产物目录：`/Users/niu/project/blog/docs/.vitepress/dist`
- 预期线上入口：`https://niuwancheng.cn/blog/docs/devlanguage/python/concurrency-series/`

## 已完成

- 已生成 Python 专区首页：`docs/devlanguage/python/index.md`
- 已生成并发系列首页：`docs/devlanguage/python/concurrency-series/index.md`
- 已生成 19 篇系列文章：EP00 到 EP18。
- 已接入 VitePress 侧边栏：`.vitepress/sidebar.ts`
- 已清理本地-only 视频、脚本、输出路径描述，避免把本地文件路径发布到博客。
- 已保留视频入口占位：B 站合集定时发布后回填正式链接。
- 已补充配套示例代码块，当前博客中包含 17 处 `配套示例代码`。

## 本地校验

- `npm run docs:build`：通过。
- 构建产物存在：
  - `.vitepress/dist/docs/devlanguage/python/concurrency-series/index.html`
  - `.vitepress/dist/docs/devlanguage/python/concurrency-series/14-asr-tts-api-concurrency.html`
- 本地预览校验：
  - `http://127.0.0.1:4173/blog/docs/devlanguage/python/` 返回 200。
  - `http://127.0.0.1:4173/blog/docs/devlanguage/python/concurrency-series/` 返回 200。

## jd 服务器发布状态

线上发布未执行，原因是 SSH 登录未通过：

- `ssh jd ...` 返回：`Permission denied (publickey,password).`
- `ssh vspjd ...` 返回：`Could not resolve hostname vspjd`
- 博客仓库自带发布脚本 `dep.sh` 使用 `root@117.72.10.198`，2026-08-02 复核返回：
  `Connection closed by 117.72.10.198 port 22`

因此没有改动 jd 服务器上的 `/opt/blog/dist` 或任何远程文件。

## 2026-08-02 线上 404 排查

- `https://niuwancheng.cn/blog/` 返回 200，线上博客服务本身可访问。
- `https://niuwancheng.cn/blog/docs/devlanguage/python/concurrency-series/` 返回 404。
- `https://niuwancheng.cn/blog/docs/devlanguage/python/concurrency-series/index.html` 返回 404。
- 本地重新执行 `npm run docs:build` 通过。
- 本地构建产物中存在 20 个系列 HTML：系列首页 + EP00 到 EP18。

结论：404 是线上 `/opt/blog/dist` 尚未更新导致，不是本地博客页面生成失败，也不是 clean URL 路由差异。

## 2026-08-02 SSH 阻塞根因与发布结果

- 网络端口检查：`nc -vz -w 5 117.72.10.198 22` 成功，说明不是 22 端口不可达。
- `ssh -vvv root@117.72.10.198 ...` 曾出现：`Exceeded MaxStartups`。
- 服务端有效配置：
  - `maxstartups 10:30:100`
  - `logingracetime 120`
  - `permitrootlogin yes`
  - `pubkeyauthentication yes`
- 服务端日志出现：
  - `beginning MaxStartups throttling`
  - `drop connection #10 ... past MaxStartups`
- 同一时间日志里有大量来自外部 IP 的 `[preauth]`、invalid user、root 尝试连接记录。

结论：此前 `Connection closed by 117.72.10.198 port 22` 是 sshd `MaxStartups` 被未认证连接打满后的临时丢连接，不是本机 key、网络端口或博客脚本本身的问题。

连接恢复后执行：

```bash
cd /Users/niu/project/blog/docs
./dep.sh
```

发布已完成。验证结果：

- `https://niuwancheng.cn/blog/docs/devlanguage/python/concurrency-series/` 返回 200。
- `https://niuwancheng.cn/blog/docs/devlanguage/python/` 返回 200。
- `https://niuwancheng.cn/blog/docs/devlanguage/python/concurrency-series/14-asr-tts-api-concurrency.html` 返回 200。
- 远端 `/opt/blog/dist/docs/devlanguage/python/concurrency-series/` 存在 20 个 HTML 文件。
- EP14 页面未检出 `output/`、`本地视频`、`本地脚本`、`完整示例见` 等本地-only 残留。

## 恢复 SSH 后的发布步骤

1. 优先使用博客仓库固定脚本：`cd /Users/niu/project/blog/docs && ./dep.sh`
2. 发布脚本会执行：
   - 重新构建 `.vitepress/dist`
   - 打包 `.vitepress/dist.zip`
   - 上传到 `root@117.72.10.198:/opt/tmpfile/`
   - 备份当前 `/opt/blog/dist`
   - 同步新 dist，并保留 7 天内旧 assets，降低缓存 HTML 引用旧资源时的 404 风险。
3. 如需手动发布，应先在远端记录当前版本，用于回滚，例如：
   `cp -a /opt/blog/dist /opt/tmpfile/rollback-pre-python-concurrency-YYYYMMDD-HHMMSS`
4. 校验线上 URL：
   - `https://niuwancheng.cn/blog/docs/devlanguage/python/`
   - `https://niuwancheng.cn/blog/docs/devlanguage/python/concurrency-series/`
   - 任意一篇正文页，例如 EP14。
5. B 站视频定时发布完成后，回填合集或单集链接，再重新构建发布。
