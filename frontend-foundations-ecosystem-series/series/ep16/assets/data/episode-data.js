window.FRONTEND_EPISODE = {
  "title": "浏览器存储：Cookie、localStorage、IndexedDB 与 Cache",
  "duration": 184.896,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 Cookie、localStorage、sessionStorage、IndexedDB、Cache API、SameSite、HttpOnly、quota 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "浏览器存储不是一个万能抽屉",
      "kicker": "Cookie / Storage",
      "nav": "本期内容",
      "start": 0,
      "end": 25.44,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "小而敏感",
            "text": "登录态通常交给 Cookie 和服务端策略。",
            "tag": "Cookie"
          },
          {
            "title": "大而结构化",
            "text": "离线数据和索引更适合 IndexedDB。",
            "tag": "IndexedDB"
          }
        ]
      }
    },
    {
      "id": "cookie",
      "title": "Cookie 会自动随请求发送",
      "kicker": "Cookie / HttpOnly",
      "nav": "Cookie",
      "start": 25.44,
      "end": 55.56,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "自动发送",
            "text": "请求会带上匹配 Cookie。",
            "tag": "HTTP"
          },
          {
            "title": "HttpOnly",
            "text": "阻止 JS 直接读取。",
            "tag": "XSS"
          },
          {
            "title": "SameSite",
            "text": "限制跨站发送场景。",
            "tag": "CSRF"
          }
        ]
      }
    },
    {
      "id": "webstorage",
      "title": "localStorage 和 sessionStorage 适合少量非敏感数据",
      "kicker": "localStorage / sessionStorage",
      "nav": "Web Storage",
      "start": 55.56,
      "end": 81.432,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "localStorage",
            "text": "同源持久保存，关闭页面后仍在。",
            "tag": "persistent"
          },
          {
            "title": "sessionStorage",
            "text": "跟随当前标签页会话。",
            "tag": "tab session"
          }
        ]
      }
    },
    {
      "id": "indexeddb",
      "title": "IndexedDB 适合大量结构化数据",
      "kicker": "IndexedDB",
      "nav": "IndexedDB",
      "start": 81.432,
      "end": 107.232,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "object store",
            "text": "按仓库存储对象。",
            "tag": "table-like"
          },
          {
            "title": "index",
            "text": "按字段查询数据。",
            "tag": "query"
          },
          {
            "title": "async",
            "text": "不阻塞主线程。",
            "tag": "performance"
          }
        ]
      }
    },
    {
      "id": "cache",
      "title": "Cache API 保存的是请求和响应",
      "kicker": "Cache API",
      "nav": "Cache API",
      "start": 107.232,
      "end": 130.92,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "Request",
            "text": "资源请求"
          },
          {
            "title": "Cache",
            "text": "匹配缓存响应"
          },
          {
            "title": "Network",
            "text": "必要时走网络"
          },
          {
            "title": "Response",
            "text": "返回页面可用内容"
          }
        ]
      }
    },
    {
      "id": "privacy",
      "title": "存储会受到配额、清理和隐私策略影响",
      "kicker": "quota / privacy",
      "nav": "隐私与配额",
      "start": 130.92,
      "end": 155.832,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "quota",
            "text": "每个来源有容量限制。",
            "tag": "limit"
          },
          {
            "title": "cleanup",
            "text": "用户或浏览器可能清理。",
            "tag": "lifecycle"
          },
          {
            "title": "privacy",
            "text": "第三方和跨站更受限制。",
            "tag": "policy"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "存储方案要按数据性质选择",
      "kicker": "下一期：模块系统",
      "nav": "整体总结",
      "start": 155.832,
      "end": 184.896,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "会话",
            "text": "Cookie。",
            "tag": "auth"
          },
          {
            "title": "偏好",
            "text": "Web Storage。",
            "tag": "settings"
          },
          {
            "title": "离线",
            "text": "IndexedDB 和 Cache。",
            "tag": "offline"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.595,
      "text": "这一期看浏览器存储。"
    },
    {
      "sceneId": "overview",
      "start": 2.595,
      "end": 6.439,
      "text": "我们会比较 Cookie、localStorage、"
    },
    {
      "sceneId": "overview",
      "start": 6.439,
      "end": 10.283,
      "text": "sessionStorage、IndexedDB 和"
    },
    {
      "sceneId": "overview",
      "start": 10.283,
      "end": 13.388,
      "text": "Cache API：它们分别适合什么数据，"
    },
    {
      "sceneId": "overview",
      "start": 13.388,
      "end": 17.084,
      "text": "容量和同步异步有什么差异，安全属性怎样影响登录态，"
    },
    {
      "sceneId": "overview",
      "start": 17.084,
      "end": 19.597,
      "text": "隐私和清理策略为什么会改变持久性。"
    },
    {
      "sceneId": "overview",
      "start": 19.597,
      "end": 25.371,
      "text": "存储选错了，轻则体验混乱，重则带来安全风险。"
    },
    {
      "sceneId": "cookie",
      "start": 25.49,
      "end": 30.625,
      "text": "Cookie 的特点是会按域名和路径自动随请求发送，"
    },
    {
      "sceneId": "cookie",
      "start": 30.625,
      "end": 32.6,
      "text": "所以常用于会话识别。"
    },
    {
      "sceneId": "cookie",
      "start": 32.6,
      "end": 35.588,
      "text": "Set-Cookie 可以配置 Expires、"
    },
    {
      "sceneId": "cookie",
      "start": 35.588,
      "end": 38.576,
      "text": "Max-Age、Secure、HttpOnly、"
    },
    {
      "sceneId": "cookie",
      "start": 38.576,
      "end": 40.195,
      "text": "SameSite 等属性。"
    },
    {
      "sceneId": "cookie",
      "start": 40.195,
      "end": 43.934,
      "text": "HttpOnly 能让 JavaScript 读不到"
    },
    {
      "sceneId": "cookie",
      "start": 43.934,
      "end": 47.817,
      "text": "Cookie，降低 XSS 窃取风险；SameSite"
    },
    {
      "sceneId": "cookie",
      "start": 47.817,
      "end": 49.543,
      "text": "能帮助限制跨站请求场景。"
    },
    {
      "sceneId": "cookie",
      "start": 49.543,
      "end": 53.145,
      "text": "登录态不要随手放进 localStorage，"
    },
    {
      "sceneId": "cookie",
      "start": 53.145,
      "end": 55.494,
      "text": "Cookie 属性往往更合适。"
    },
    {
      "sceneId": "webstorage",
      "start": 55.61,
      "end": 58.756,
      "text": "localStorage 会在同源下持久保存，"
    },
    {
      "sceneId": "webstorage",
      "start": 58.756,
      "end": 62.176,
      "text": "sessionStorage 通常跟随标签页会话。"
    },
    {
      "sceneId": "webstorage",
      "start": 62.176,
      "end": 67.025,
      "text": "它们 API 简单，适合主题偏好、草稿标记、"
    },
    {
      "sceneId": "webstorage",
      "start": 67.025,
      "end": 70.111,
      "text": "引导状态这类少量非敏感数据。"
    },
    {
      "sceneId": "webstorage",
      "start": 70.111,
      "end": 74.497,
      "text": "但它们是同步 API，读写大数据会阻塞主线程；"
    },
    {
      "sceneId": "webstorage",
      "start": 74.497,
      "end": 78.31,
      "text": "同时 JavaScript 能直接读取，"
    },
    {
      "sceneId": "webstorage",
      "start": 78.31,
      "end": 81.361,
      "text": "不适合保存访问令牌这类敏感信息。"
    },
    {
      "sceneId": "indexeddb",
      "start": 81.482,
      "end": 86.395,
      "text": "IndexedDB 是浏览器内置的异步对象数据库，"
    },
    {
      "sceneId": "indexeddb",
      "start": 86.395,
      "end": 91.111,
      "text": "适合保存大量结构化数据，比如离线文档、消息草稿、"
    },
    {
      "sceneId": "indexeddb",
      "start": 91.111,
      "end": 93.076,
      "text": "复杂列表和本地索引。"
    },
    {
      "sceneId": "indexeddb",
      "start": 93.076,
      "end": 97.183,
      "text": "它的 API 比 localStorage 复杂，"
    },
    {
      "sceneId": "indexeddb",
      "start": 97.183,
      "end": 101.948,
      "text": "但不会用同步读写阻塞主线程，也能按对象仓库和索引组织数据。"
    },
    {
      "sceneId": "indexeddb",
      "start": 101.948,
      "end": 107.179,
      "text": "做真正的离线能力时，IndexedDB 往往绕不开。"
    },
    {
      "sceneId": "cache",
      "start": 107.282,
      "end": 110.278,
      "text": "Cache API 常和 Service Worker"
    },
    {
      "sceneId": "cache",
      "start": 110.278,
      "end": 113.495,
      "text": "一起使用，用来保存 Request 和 Response。"
    },
    {
      "sceneId": "cache",
      "start": 113.495,
      "end": 118.293,
      "text": "它适合缓存静态资源、接口响应和离线页面，"
    },
    {
      "sceneId": "cache",
      "start": 118.293,
      "end": 121.892,
      "text": "让应用在网络不稳定时仍能加载。"
    },
    {
      "sceneId": "cache",
      "start": 121.892,
      "end": 125.636,
      "text": "它不是替代 IndexedDB 的业务数据库；"
    },
    {
      "sceneId": "cache",
      "start": 125.636,
      "end": 129.218,
      "text": "如果要按字段搜索和编辑业务对象，还是应该考虑"
    },
    {
      "sceneId": "cache",
      "start": 129.218,
      "end": 130.846,
      "text": "IndexedDB。"
    },
    {
      "sceneId": "privacy",
      "start": 130.97,
      "end": 136.629,
      "text": "浏览器会限制每个来源的存储配额，也可能在空间压力、"
    },
    {
      "sceneId": "privacy",
      "start": 136.629,
      "end": 142.061,
      "text": "隐私模式、跟踪防护或用户清理数据时删除本地存储。"
    },
    {
      "sceneId": "privacy",
      "start": 142.061,
      "end": 147.482,
      "text": "第三方 Cookie 和跨站存储也受到越来越严格的限制。"
    },
    {
      "sceneId": "privacy",
      "start": 147.482,
      "end": 154.112,
      "text": "前端不能把浏览器本地存储当成唯一真相，重要数据要能和服务"
    },
    {
      "sceneId": "privacy",
      "start": 154.112,
      "end": 155.77,
      "text": "端同步或恢复。"
    },
    {
      "sceneId": "summary",
      "start": 155.882,
      "end": 159.667,
      "text": "这一期总结：Cookie 适合随请求发送的会话信息，"
    },
    {
      "sceneId": "summary",
      "start": 159.667,
      "end": 162.579,
      "text": "并依赖 HttpOnly、Secure、"
    },
    {
      "sceneId": "summary",
      "start": 162.579,
      "end": 166.511,
      "text": "SameSite 等安全属性；localStorage"
    },
    {
      "sceneId": "summary",
      "start": 166.511,
      "end": 170.442,
      "text": "和 sessionStorage 适合少量非敏感状态；"
    },
    {
      "sceneId": "summary",
      "start": 170.442,
      "end": 173.354,
      "text": "IndexedDB 适合大量结构化数据；"
    },
    {
      "sceneId": "summary",
      "start": 173.354,
      "end": 177.43,
      "text": "Cache API 适合请求响应缓存；浏览器存储还受配额"
    },
    {
      "sceneId": "summary",
      "start": 177.43,
      "end": 178.595,
      "text": "和隐私策略影响。"
    },
    {
      "sceneId": "summary",
      "start": 178.595,
      "end": 183.697,
      "text": "下一期看 JavaScript 模块，代码怎样被拆分、"
    },
    {
      "sceneId": "summary",
      "start": 183.697,
      "end": 184.831,
      "text": "依赖和加载。"
    }
  ]
};
