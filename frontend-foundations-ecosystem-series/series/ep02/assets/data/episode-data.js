window.FRONTEND_EPISODE = {
  "title": "浏览器导航流程：URL、DNS、HTTP、DOM 与渲染管线",
  "duration": 194.448,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 URL、DNS、HTTP、HTML、CSS、JavaScript、DOM、CSSOM、rendering pipeline、cache 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "一次页面打开，会穿过网络、解析、执行和渲染",
      "kicker": "navigation",
      "nav": "本期内容",
      "start": 0,
      "end": 23.424,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "URL",
            "text": "确定目标"
          },
          {
            "title": "network",
            "text": "请求资源"
          },
          {
            "title": "parse",
            "text": "解析 HTML/CSS"
          },
          {
            "title": "render",
            "text": "绘制页面"
          }
        ]
      }
    },
    {
      "id": "url",
      "title": "URL 先告诉浏览器要找哪个资源",
      "kicker": "URL",
      "nav": "URL",
      "start": 23.424,
      "end": 48.072,
      "visual": {
        "type": "code",
        "code": "https://example.com/products?id=42#reviews",
        "title": "URL 结构",
        "points": [
          "https 是协议。",
          "example.com 是主机。",
          "路径和查询定位资源。"
        ]
      }
    },
    {
      "id": "dns",
      "title": "DNS 和连接建立把域名变成可访问的网络目标",
      "kicker": "DNS / TCP / TLS",
      "nav": "DNS/连接",
      "start": 48.072,
      "end": 72.144,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "domain",
            "text": "输入域名"
          },
          {
            "title": "DNS",
            "text": "解析 IP"
          },
          {
            "title": "TLS",
            "text": "建立安全连接"
          },
          {
            "title": "request",
            "text": "发送请求"
          }
        ]
      }
    },
    {
      "id": "http",
      "title": "HTTP 请求和响应决定浏览器拿到什么",
      "kicker": "HTTP",
      "nav": "HTTP",
      "start": 72.144,
      "end": 93.792,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "status",
            "text": "请求结果。",
            "tag": "200"
          },
          {
            "title": "headers",
            "text": "缓存、安全、类型。",
            "tag": "meta"
          },
          {
            "title": "body",
            "text": "HTML 或资源内容。",
            "tag": "data"
          }
        ]
      }
    },
    {
      "id": "parse",
      "title": "HTML 解析生成 DOM，CSS 解析生成 CSSOM",
      "kicker": "DOM / CSSOM",
      "nav": "解析",
      "start": 93.792,
      "end": 115.32,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "HTML text",
            "text": "标记文本"
          },
          {
            "title": "DOM",
            "text": "结构树"
          },
          {
            "title": "CSS",
            "text": "样式规则"
          },
          {
            "title": "CSSOM",
            "text": "样式树"
          }
        ]
      }
    },
    {
      "id": "render",
      "title": "渲染管线把结构和样式变成屏幕像素",
      "kicker": "rendering pipeline",
      "nav": "渲染管线",
      "start": 115.32,
      "end": 139.056,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "style",
            "text": "计算样式"
          },
          {
            "title": "layout",
            "text": "计算位置"
          },
          {
            "title": "paint",
            "text": "绘制像素"
          },
          {
            "title": "composite",
            "text": "合成上屏"
          }
        ]
      }
    },
    {
      "id": "timing",
      "title": "页面可见、可用和完全加载不是同一件事",
      "kicker": "timing",
      "nav": "时机",
      "start": 139.056,
      "end": 165.84,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "DOMContentLoaded",
            "text": "DOM 解析完成。",
            "tag": "parse"
          },
          {
            "title": "load",
            "text": "依赖资源完成。",
            "tag": "resource"
          },
          {
            "title": "interactive",
            "text": "用户能顺畅操作。",
            "tag": "UX"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "浏览器导航是一条从地址到像素的流水线",
      "kicker": "下一期：HTML/CSS/JavaScript 分工",
      "nav": "整体总结",
      "start": 165.84,
      "end": 194.448,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "地址",
            "text": "URL"
          },
          {
            "title": "网络",
            "text": "DNS/HTTP"
          },
          {
            "title": "解析",
            "text": "DOM/CSSOM"
          },
          {
            "title": "像素",
            "text": "渲染上屏"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.934,
      "text": "这一期看浏览器导航流程。"
    },
    {
      "sceneId": "overview",
      "start": 2.934,
      "end": 7.121,
      "text": "我们会从输入 URL 开始，讲浏览器怎样查缓存、"
    },
    {
      "sceneId": "overview",
      "start": 7.121,
      "end": 11.134,
      "text": "解析 DNS、建立连接、发送 HTTP 请求，"
    },
    {
      "sceneId": "overview",
      "start": 11.134,
      "end": 14.798,
      "text": "拿到 HTML 后怎样继续发现 CSS 和"
    },
    {
      "sceneId": "overview",
      "start": 14.798,
      "end": 19.683,
      "text": "JavaScript，怎样构建 DOM 和 CSSOM，"
    },
    {
      "sceneId": "overview",
      "start": 19.683,
      "end": 23.347,
      "text": "最后怎样布局、绘制、合成，把页面显示出来。"
    },
    {
      "sceneId": "url",
      "start": 23.474,
      "end": 28.349,
      "text": "一个 URL 里通常包含协议、主机名、路径、"
    },
    {
      "sceneId": "url",
      "start": 28.349,
      "end": 30.122,
      "text": "查询参数和片段。"
    },
    {
      "sceneId": "url",
      "start": 30.122,
      "end": 34.317,
      "text": "协议决定使用 HTTP 还是 HTTPS，"
    },
    {
      "sceneId": "url",
      "start": 34.317,
      "end": 39.51,
      "text": "主机名决定访问哪个站点，路径和查询参数决定具体资源。"
    },
    {
      "sceneId": "url",
      "start": 39.51,
      "end": 44.02,
      "text": "浏览器会先判断缓存、Service Worker、"
    },
    {
      "sceneId": "url",
      "start": 44.02,
      "end": 47.989,
      "text": "历史记录和安全策略，再决定是否发起网络请求。"
    },
    {
      "sceneId": "dns",
      "start": 48.122,
      "end": 52.534,
      "text": "浏览器需要把域名解析成 IP 地址，这一步由"
    },
    {
      "sceneId": "dns",
      "start": 52.534,
      "end": 53.737,
      "text": "DNS完成。"
    },
    {
      "sceneId": "dns",
      "start": 53.737,
      "end": 58.989,
      "text": "随后会建立连接，HTTPS 还需要 TLS 握手来协"
    },
    {
      "sceneId": "dns",
      "start": 58.989,
      "end": 59.797,
      "text": "商加密。"
    },
    {
      "sceneId": "dns",
      "start": 59.797,
      "end": 66.835,
      "text": "现代浏览器会复用连接，也会受到缓存、预连接和网络状态影响。"
    },
    {
      "sceneId": "dns",
      "start": 66.835,
      "end": 72.08,
      "text": "网络慢时，页面还没开始解析就已经在等待。"
    },
    {
      "sceneId": "http",
      "start": 72.194,
      "end": 77.118,
      "text": "浏览器发出 HTTP 请求后，服务器返回状态码、"
    },
    {
      "sceneId": "http",
      "start": 77.118,
      "end": 78.76,
      "text": "响应头和响应体。"
    },
    {
      "sceneId": "http",
      "start": 78.76,
      "end": 82.516,
      "text": "状态码告诉请求结果，Content-Type 告诉浏览器"
    },
    {
      "sceneId": "http",
      "start": 82.516,
      "end": 85.735,
      "text": "如何解析，Cache-Control 影响缓存，"
    },
    {
      "sceneId": "http",
      "start": 85.735,
      "end": 88.149,
      "text": "Set-Cookie 可能写入凭据。"
    },
    {
      "sceneId": "http",
      "start": 88.149,
      "end": 93.733,
      "text": "拿到 HTML 后，浏览器才正式进入页面解析阶段。"
    },
    {
      "sceneId": "parse",
      "start": 93.842,
      "end": 98.074,
      "text": "HTML 会被解析成 DOM 树，CSS 会被解析成"
    },
    {
      "sceneId": "parse",
      "start": 98.074,
      "end": 99.05,
      "text": "CSSOM。"
    },
    {
      "sceneId": "parse",
      "start": 99.05,
      "end": 103.52,
      "text": "DOM 描述页面结构，CSSOM 描述样式规则。"
    },
    {
      "sceneId": "parse",
      "start": 103.52,
      "end": 107.401,
      "text": "JavaScript 可能读取或修改 DOM，"
    },
    {
      "sceneId": "parse",
      "start": 107.401,
      "end": 108.751,
      "text": "也可能阻塞解析。"
    },
    {
      "sceneId": "parse",
      "start": 108.751,
      "end": 115.245,
      "text": "浏览器要把结构和样式合起来，才能知道每个元素应该长什么样。"
    },
    {
      "sceneId": "render",
      "start": 115.37,
      "end": 119.69,
      "text": "浏览器会根据 DOM 和 CSSOM 计算渲染树，"
    },
    {
      "sceneId": "render",
      "start": 119.69,
      "end": 123.146,
      "text": "确定元素尺寸和位置，这叫 layout。"
    },
    {
      "sceneId": "render",
      "start": 123.146,
      "end": 128.146,
      "text": "接着把背景、文字、边框等画出来，这叫 paint。"
    },
    {
      "sceneId": "render",
      "start": 128.146,
      "end": 131.719,
      "text": "最后把不同图层合成到屏幕上。"
    },
    {
      "sceneId": "render",
      "start": 131.719,
      "end": 138.988,
      "text": "动画、滚动、图片加载和字体加载，都可能让渲染管线再次运行。"
    },
    {
      "sceneId": "timing",
      "start": 139.106,
      "end": 142.369,
      "text": "浏览器会触发 DOMContentLoaded、"
    },
    {
      "sceneId": "timing",
      "start": 142.369,
      "end": 143.865,
      "text": "load 等不同事件。"
    },
    {
      "sceneId": "timing",
      "start": 143.865,
      "end": 147.852,
      "text": "DOMContentLoaded 表示 HTML 已解析"
    },
    {
      "sceneId": "timing",
      "start": 147.852,
      "end": 150.7,
      "text": "完，load 表示页面依赖资源加载完成。"
    },
    {
      "sceneId": "timing",
      "start": 150.7,
      "end": 154.995,
      "text": "用户真正关心的还有主要内容什么时候出现、"
    },
    {
      "sceneId": "timing",
      "start": 154.995,
      "end": 158.431,
      "text": "按钮什么时候能点、交互是否卡顿。"
    },
    {
      "sceneId": "timing",
      "start": 158.431,
      "end": 164.85,
      "text": "后面性能章节会用 LCP、INP、CLS 等指标继续看这"
    },
    {
      "sceneId": "timing",
      "start": 164.85,
      "end": 165.767,
      "text": "些体验。"
    },
    {
      "sceneId": "summary",
      "start": 165.89,
      "end": 170.46,
      "text": "这一期收一下：URL 定位资源；DNS 和连接建立找到服"
    },
    {
      "sceneId": "summary",
      "start": 170.46,
      "end": 174.377,
      "text": "务器；HTTP 响应带回 HTML 和资源信息；"
    },
    {
      "sceneId": "summary",
      "start": 174.377,
      "end": 178.946,
      "text": "HTML、CSS 和 JavaScript 进入解析和执"
    },
    {
      "sceneId": "summary",
      "start": 178.946,
      "end": 183.19,
      "text": "行；DOM、CSSOM、layout、paint 和"
    },
    {
      "sceneId": "summary",
      "start": 183.19,
      "end": 186.78,
      "text": "composite 共同生成画面；页面可见、"
    },
    {
      "sceneId": "summary",
      "start": 186.78,
      "end": 189.065,
      "text": "可用和完全加载有不同时间点。"
    },
    {
      "sceneId": "summary",
      "start": 189.065,
      "end": 194.391,
      "text": "下一期看 HTML、CSS、JavaScript 的分工。"
    }
  ]
};
