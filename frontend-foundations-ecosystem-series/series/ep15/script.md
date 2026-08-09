# EP15 Fetch 与网络请求：Request、Response、CORS 与错误处理

当前阶段：脚本、博客、真实配音、时间轴、工程和 QA 本地生成

## 01｜Fetch 把前端代码连接到网络数据

这一期看 Fetch 与网络请求。我们会讲 fetch 怎样发 Request，Response 怎样读取 body，HTTP status 和 headers 怎样判断结果，JSON 为什么需要单独解析，CORS 为什么会拦截跨域访问，以及 AbortController 怎样取消请求。网络请求不是一行 await fetch 就结束，关键是知道成功、失败和浏览器安全边界分别在哪里。

## 02｜fetch 返回的是 Response 的 Promise

fetch(url) 会返回一个 Promise，解析后得到 Response 对象。这个 Promise 通常在网络层拿到响应时 fulfilled，即使 HTTP status 是 404 或 500，也不会自动 throw。也就是说 await fetch 成功，只说明请求有响应；业务是否成功，要看 response.ok、status 和响应内容。

## 03｜Request 包含方法、头和请求体

请求不只有 URL。method 决定语义，headers 描述内容类型和认证信息，body 携带提交数据。提交 JSON 时，通常要设置 Content-Type: application/json，并把对象 JSON.stringify 成字符串。文件上传常用 FormData，让浏览器自动处理边界。请求配置要和后端接口约定一致。

## 04｜Response body 只能按一种方式消费

Response 的 body 可以用 json、text、blob、arrayBuffer 等方式读取。常见接口返回 JSON，就用 await response.json()。注意 body 本质上是流，消费过一次就不能再次消费同一个响应体。调试时如果既想看原文又想解析 JSON，可以先 clone 响应，或者在 DevTools Network 面板看响应内容。

## 05｜CORS 是浏览器保护页面的跨域边界

CORS 解决的是浏览器页面能不能读取跨源响应。源由协议、域名和端口组成。当前端请求另一个源时，服务器需要通过 Access-Control-Allow-Origin 等响应头明确允许。复杂请求还会先发 preflight。CORS 报错常发生在浏览器侧，后端日志可能已经有请求，但页面仍然不能读响应。

## 06｜网络错误、HTTP 错误和业务错误要分层处理

错误处理最好分层。网络断开或 DNS 失败，fetch Promise 会 reject；HTTP 404、500 要看 status；业务错误通常在 JSON 里的 code 或 message。搜索框和页面切换时，还可能需要 AbortController 取消旧请求，避免过期响应覆盖新状态。前端请求的难点，往往不是发送，而是处理边界。

## 07｜Fetch 要同时看数据和边界

这一期收一下：fetch 返回 Response 的 Promise；response.ok 和 status 判断 HTTP 结果；body 要用 json、text 或 blob 读取；请求配置包括 method、headers 和 body；CORS 是浏览器跨源读取边界；错误要区分网络、HTTP 和业务层。下一期看浏览器存储，数据怎样留在 Cookie、localStorage、IndexedDB 和 Cache 里。
