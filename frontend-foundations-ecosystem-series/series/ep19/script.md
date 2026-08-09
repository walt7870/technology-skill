# EP19 Node.js 与包管理：npm、pnpm、依赖树和 Lockfile

当前阶段：脚本、博客、真实配音、时间轴、工程和 QA 本地生成

## 01｜Node.js 让前端工具跑在浏览器之外

这一期看 Node.js 与包管理。我们会讲 Node.js 在前端工程里的位置，package.json 记录什么，npm 和 pnpm 怎样从 registry 安装依赖，依赖树和 node_modules 为什么会复杂，lockfile 如何锁住版本，以及脚本命令怎样把开发、构建、检查和测试串起来。

## 02｜Node.js 是浏览器外的 JavaScript 运行时

浏览器负责运行页面里的 JavaScript，Node.js 则让 JavaScript 可以在本地终端、构建服务器和后端环境里运行。前端工程里的 Vite、ESLint、测试工具、脚本生成器，大多依赖 Node.js。它不等于浏览器：没有 DOM，但有文件系统、进程和网络等能力。

## 03｜package.json 是项目的依赖和脚本说明书

package.json 里常见的 dependencies 是运行需要的依赖，devDependencies 是开发和构建需要的依赖。scripts 则把命令变成统一入口，比如 dev、build、lint、test。团队协作时，大家不是靠口头记命令，而是通过 package.json 共享项目约定。

## 04｜包管理器从 registry 解析并安装依赖

当执行 npm install 或 pnpm install，包管理器会根据版本范围到 registry 查找包，再递归解析每个包自己的依赖。一个小工具可能间接带来很多子依赖。pnpm 的存储和链接策略与 npm 不同，但核心问题一样：让项目拿到正确版本的依赖，并能在多人和 CI 环境里复现。

## 05｜lockfile 锁住依赖树的具体版本

版本范围像 ^1.2.0 允许安装兼容的新版本。lockfile 会记录这次解析出来的具体版本、下载地址和完整依赖关系。团队提交 lockfile，CI 再按锁文件安装，就能降低“我这里能跑，你那里不能跑”的概率。更新依赖时，也应该审查 lockfile 变化。

## 06｜scripts 把开发、构建和检查串成统一入口

一个前端项目通常会有 dev 启动开发服务器，build 生成生产产物，lint 检查代码风格和问题，test 跑自动化测试。脚本把这些工具藏在统一命令后面，降低团队使用成本。后面讲 Vite 和代码质量工具链时，我们会继续沿着这些入口往下看。

## 07｜包管理把前端项目变成可复现的工程

这一期收一下：Node.js 承载浏览器外的前端工具；package.json 记录依赖和脚本；npm、pnpm 会解析依赖树并安装包；lockfile 锁住具体版本，支撑团队和 CI 复现；scripts 则把开发、构建、检查和测试统一起来。下一期看 Vite，拆开开发服务器、HMR 和生产打包。
