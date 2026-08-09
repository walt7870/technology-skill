# EP16 浏览器存储：Cookie、localStorage、IndexedDB 与 Cache

当前阶段：脚本、博客、真实配音、时间轴、工程和 QA 本地生成

## 01｜浏览器存储不是一个万能抽屉

这一期看浏览器存储。我们会比较 Cookie、localStorage、sessionStorage、IndexedDB 和 Cache API：它们分别适合什么数据，容量和同步异步有什么差异，安全属性怎样影响登录态，隐私和清理策略为什么会改变持久性。存储选错了，轻则体验混乱，重则带来安全风险。

## 02｜Cookie 会自动随请求发送

Cookie 的特点是会按域名和路径自动随请求发送，所以常用于会话识别。Set-Cookie 可以配置 Expires、Max-Age、Secure、HttpOnly、SameSite 等属性。HttpOnly 能让 JavaScript 读不到 Cookie，降低 XSS 窃取风险；SameSite 能帮助限制跨站请求场景。登录态不要随手放进 localStorage，Cookie 属性往往更合适。

## 03｜localStorage 和 sessionStorage 适合少量非敏感数据

localStorage 会在同源下持久保存，sessionStorage 通常跟随标签页会话。它们 API 简单，适合主题偏好、草稿标记、引导状态这类少量非敏感数据。但它们是同步 API，读写大数据会阻塞主线程；同时 JavaScript 能直接读取，不适合保存访问令牌这类敏感信息。

## 04｜IndexedDB 适合大量结构化数据

IndexedDB 是浏览器内置的异步对象数据库，适合保存大量结构化数据，比如离线文档、消息草稿、复杂列表和本地索引。它的 API 比 localStorage 复杂，但不会用同步读写阻塞主线程，也能按对象仓库和索引组织数据。做真正的离线能力时，IndexedDB 往往绕不开。

## 05｜Cache API 保存的是请求和响应

Cache API 常和 Service Worker 一起使用，用来保存 Request 和 Response。它适合缓存静态资源、接口响应和离线页面，让应用在网络不稳定时仍能加载。它不是替代 IndexedDB 的业务数据库；如果要按字段搜索和编辑业务对象，还是应该考虑 IndexedDB。

## 06｜存储会受到配额、清理和隐私策略影响

浏览器会限制每个来源的存储配额，也可能在空间压力、隐私模式、跟踪防护或用户清理数据时删除本地存储。第三方 Cookie 和跨站存储也受到越来越严格的限制。前端不能把浏览器本地存储当成唯一真相，重要数据要能和服务端同步或恢复。

## 07｜存储方案要按数据性质选择

这一期总结：Cookie 适合随请求发送的会话信息，并依赖 HttpOnly、Secure、SameSite 等安全属性；localStorage 和 sessionStorage 适合少量非敏感状态；IndexedDB 适合大量结构化数据；Cache API 适合请求响应缓存；浏览器存储还受配额和隐私策略影响。下一期看 JavaScript 模块，代码怎样被拆分、依赖和加载。
