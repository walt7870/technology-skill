window.FRONTEND_EPISODE = {
  "title": "Fetch 与网络请求：Request、Response、CORS 与错误处理",
  "duration": 192.456,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 Fetch、Request、Response、HTTP、JSON、CORS、AbortController、status、headers 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "Fetch 把前端代码连接到网络数据",
      "kicker": "fetch / HTTP",
      "nav": "本期内容",
      "start": 0,
      "end": 28.536,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "Request",
            "text": "URL、method、headers"
          },
          {
            "title": "Network",
            "text": "浏览器发起 HTTP"
          },
          {
            "title": "Response",
            "text": "status、headers、body"
          },
          {
            "title": "Parse",
            "text": "JSON 或文本解析"
          }
        ]
      }
    },
    {
      "id": "basic",
      "title": "fetch 返回的是 Response 的 Promise",
      "kicker": "Promise / Response",
      "nav": "基本用法",
      "start": 28.536,
      "end": 53.784,
      "visual": {
        "type": "code",
        "code": "const response = await fetch(\"/api/user\");\nif (!response.ok) {\n  throw new Error(\"HTTP \" + response.status);\n}\nconst data = await response.json();",
        "title": "读取响应",
        "points": [
          "先拿 Response。",
          "再检查 ok 和 status。",
          "最后解析 body。"
        ]
      }
    },
    {
      "id": "request",
      "title": "Request 包含方法、头和请求体",
      "kicker": "method / headers / body",
      "nav": "请求配置",
      "start": 53.784,
      "end": 81.024,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "method",
            "text": "GET、POST、PUT、DELETE。",
            "tag": "intent"
          },
          {
            "title": "headers",
            "text": "内容类型和认证信息。",
            "tag": "metadata"
          },
          {
            "title": "body",
            "text": "提交 JSON 或 FormData。",
            "tag": "payload"
          }
        ]
      }
    },
    {
      "id": "response",
      "title": "Response body 只能按一种方式消费",
      "kicker": "json / text / blob",
      "nav": "响应解析",
      "start": 81.024,
      "end": 108.504,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "response.json()",
            "text": "把 JSON 文本解析成对象。",
            "tag": "data"
          },
          {
            "title": "response.text()",
            "text": "按纯文本读取 body。",
            "tag": "debug"
          }
        ]
      }
    },
    {
      "id": "cors",
      "title": "CORS 是浏览器保护页面的跨域边界",
      "kicker": "CORS / origin",
      "nav": "CORS",
      "start": 108.504,
      "end": 135.456,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "页面源",
            "text": "https://app.example"
          },
          {
            "title": "接口源",
            "text": "https://api.example"
          },
          {
            "title": "CORS 头",
            "text": "服务器声明允许"
          },
          {
            "title": "读取响应",
            "text": "浏览器放行给 JS"
          }
        ]
      }
    },
    {
      "id": "errors",
      "title": "网络错误、HTTP 错误和业务错误要分层处理",
      "kicker": "AbortController",
      "nav": "错误与取消",
      "start": 135.456,
      "end": 163.272,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "network",
            "text": "请求没拿到响应。",
            "tag": "reject"
          },
          {
            "title": "HTTP",
            "text": "status 不在成功范围。",
            "tag": "status"
          },
          {
            "title": "business",
            "text": "响应成功但业务失败。",
            "tag": "code"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "Fetch 要同时看数据和边界",
      "kicker": "下一期：浏览器存储",
      "nav": "整体总结",
      "start": 163.272,
      "end": 192.456,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "请求",
            "text": "URL、method、headers、body。",
            "tag": "Request"
          },
          {
            "title": "响应",
            "text": "status、headers、body。",
            "tag": "Response"
          },
          {
            "title": "边界",
            "text": "CORS、错误、取消。",
            "tag": "safety"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.961,
      "text": "这一期看 Fetch 与网络请求。"
    },
    {
      "sceneId": "overview",
      "start": 2.961,
      "end": 5.968,
      "text": "我们会讲 fetch 怎样发 Request，"
    },
    {
      "sceneId": "overview",
      "start": 5.968,
      "end": 8.975,
      "text": "Response 怎样读取 body，HTTP"
    },
    {
      "sceneId": "overview",
      "start": 8.975,
      "end": 12.113,
      "text": "status 和 headers 怎样判断结果，"
    },
    {
      "sceneId": "overview",
      "start": 12.113,
      "end": 15.774,
      "text": "JSON 为什么需要单独解析，CORS 为什么会拦截跨域"
    },
    {
      "sceneId": "overview",
      "start": 15.774,
      "end": 19.565,
      "text": "访问，以及 AbortController 怎样取消请求。"
    },
    {
      "sceneId": "overview",
      "start": 19.565,
      "end": 24.112,
      "text": "网络请求不是一行 await fetch 就结束，"
    },
    {
      "sceneId": "overview",
      "start": 24.112,
      "end": 28.478,
      "text": "关键是知道成功、失败和浏览器安全边界分别在哪里。"
    },
    {
      "sceneId": "basic",
      "start": 28.586,
      "end": 32.056,
      "text": "fetch(url) 会返回一个 Promise，"
    },
    {
      "sceneId": "basic",
      "start": 32.056,
      "end": 34.555,
      "text": "解析后得到 Response 对象。"
    },
    {
      "sceneId": "basic",
      "start": 34.555,
      "end": 37.54,
      "text": "这个 Promise 通常在网络层拿到响应时"
    },
    {
      "sceneId": "basic",
      "start": 37.54,
      "end": 41.067,
      "text": "fulfilled，即使 HTTP status 是"
    },
    {
      "sceneId": "basic",
      "start": 41.067,
      "end": 44.052,
      "text": "404 或 500，也不会自动 throw。"
    },
    {
      "sceneId": "basic",
      "start": 44.052,
      "end": 47.123,
      "text": "也就是说 await fetch 成功，"
    },
    {
      "sceneId": "basic",
      "start": 47.123,
      "end": 49.887,
      "text": "只说明请求有响应；业务是否成功，要看"
    },
    {
      "sceneId": "basic",
      "start": 49.887,
      "end": 53.726,
      "text": "response.ok、status 和响应内容。"
    },
    {
      "sceneId": "request",
      "start": 53.834,
      "end": 56.093,
      "text": "请求不只有 URL。"
    },
    {
      "sceneId": "request",
      "start": 56.093,
      "end": 60.494,
      "text": "method 决定语义，headers 描述内容类型和认"
    },
    {
      "sceneId": "request",
      "start": 60.494,
      "end": 63.009,
      "text": "证信息，body 携带提交数据。"
    },
    {
      "sceneId": "request",
      "start": 63.009,
      "end": 66.713,
      "text": "提交 JSON 时，通常要设置 Content-Type:"
    },
    {
      "sceneId": "request",
      "start": 66.713,
      "end": 69.395,
      "text": "application/json，并把对象"
    },
    {
      "sceneId": "request",
      "start": 69.395,
      "end": 71.949,
      "text": "JSON.stringify 成字符串。"
    },
    {
      "sceneId": "request",
      "start": 71.949,
      "end": 76.909,
      "text": "文件上传常用 FormData，让浏览器自动处理边界。"
    },
    {
      "sceneId": "request",
      "start": 76.909,
      "end": 80.944,
      "text": "请求配置要和后端接口约定一致。"
    },
    {
      "sceneId": "response",
      "start": 81.074,
      "end": 83.999,
      "text": "Response 的 body 可以用 json、"
    },
    {
      "sceneId": "response",
      "start": 83.999,
      "end": 87.274,
      "text": "text、blob、arrayBuffer 等方式读取。"
    },
    {
      "sceneId": "response",
      "start": 87.274,
      "end": 90.157,
      "text": "常见接口返回 JSON，就用 await"
    },
    {
      "sceneId": "response",
      "start": 90.157,
      "end": 92.464,
      "text": "response.json()。"
    },
    {
      "sceneId": "response",
      "start": 92.464,
      "end": 97.675,
      "text": "注意 body 本质上是流，消费过一次就不能再次消费同一"
    },
    {
      "sceneId": "response",
      "start": 97.675,
      "end": 98.605,
      "text": "个响应体。"
    },
    {
      "sceneId": "response",
      "start": 98.605,
      "end": 101.826,
      "text": "调试时如果既想看原文又想解析 JSON，"
    },
    {
      "sceneId": "response",
      "start": 101.826,
      "end": 105.851,
      "text": "可以先 clone 响应，或者在 DevTools"
    },
    {
      "sceneId": "response",
      "start": 105.851,
      "end": 108.428,
      "text": "Network 面板看响应内容。"
    },
    {
      "sceneId": "cors",
      "start": 108.554,
      "end": 113.232,
      "text": "CORS 解决的是浏览器页面能不能读取跨源响应。"
    },
    {
      "sceneId": "cors",
      "start": 113.232,
      "end": 116.737,
      "text": "源由协议、域名和端口组成。"
    },
    {
      "sceneId": "cors",
      "start": 116.737,
      "end": 119.26,
      "text": "当前端请求另一个源时，服务器需要通过"
    },
    {
      "sceneId": "cors",
      "start": 119.26,
      "end": 123.044,
      "text": "Access-Control-Allow-Origin"
    },
    {
      "sceneId": "cors",
      "start": 123.044,
      "end": 124.305,
      "text": "等响应头明确允许。"
    },
    {
      "sceneId": "cors",
      "start": 124.305,
      "end": 127.417,
      "text": "复杂请求还会先发 preflight。"
    },
    {
      "sceneId": "cors",
      "start": 127.417,
      "end": 133.133,
      "text": "CORS 报错常发生在浏览器侧，后端日志可能已经有请求，"
    },
    {
      "sceneId": "cors",
      "start": 133.133,
      "end": 135.378,
      "text": "但页面仍然不能读响应。"
    },
    {
      "sceneId": "errors",
      "start": 135.506,
      "end": 137.779,
      "text": "错误处理最好分层。"
    },
    {
      "sceneId": "errors",
      "start": 137.779,
      "end": 141.461,
      "text": "网络断开或 DNS 失败，fetch Promise 会"
    },
    {
      "sceneId": "errors",
      "start": 141.461,
      "end": 144.354,
      "text": "reject；HTTP 404、500 要看"
    },
    {
      "sceneId": "errors",
      "start": 144.354,
      "end": 147.904,
      "text": "status；业务错误通常在 JSON 里的 code"
    },
    {
      "sceneId": "errors",
      "start": 147.904,
      "end": 149.219,
      "text": "或 message。"
    },
    {
      "sceneId": "errors",
      "start": 149.219,
      "end": 151.885,
      "text": "搜索框和页面切换时，还可能需要"
    },
    {
      "sceneId": "errors",
      "start": 151.885,
      "end": 155.795,
      "text": "AbortController 取消旧请求，"
    },
    {
      "sceneId": "errors",
      "start": 155.795,
      "end": 157.928,
      "text": "避免过期响应覆盖新状态。"
    },
    {
      "sceneId": "errors",
      "start": 157.928,
      "end": 163.2,
      "text": "前端请求的难点，往往不是发送，而是处理边界。"
    },
    {
      "sceneId": "summary",
      "start": 163.322,
      "end": 166.87,
      "text": "这一期收一下：fetch 返回 Response 的"
    },
    {
      "sceneId": "summary",
      "start": 166.87,
      "end": 170.69,
      "text": "Promise；response.ok 和 status"
    },
    {
      "sceneId": "summary",
      "start": 170.69,
      "end": 173.965,
      "text": "判断 HTTP 结果；body 要用 json、"
    },
    {
      "sceneId": "summary",
      "start": 173.965,
      "end": 177.922,
      "text": "text 或 blob 读取；请求配置包括 method、"
    },
    {
      "sceneId": "summary",
      "start": 177.922,
      "end": 181.743,
      "text": "headers 和 body；CORS 是浏览器跨源读取"
    },
    {
      "sceneId": "summary",
      "start": 181.743,
      "end": 184.608,
      "text": "边界；错误要区分网络、HTTP 和业务层。"
    },
    {
      "sceneId": "summary",
      "start": 184.608,
      "end": 187.939,
      "text": "下一期看浏览器存储，数据怎样留在 Cookie、"
    },
    {
      "sceneId": "summary",
      "start": 187.939,
      "end": 191.27,
      "text": "localStorage、IndexedDB 和"
    },
    {
      "sceneId": "summary",
      "start": 191.27,
      "end": 192.38,
      "text": "Cache 里。"
    }
  ]
};
