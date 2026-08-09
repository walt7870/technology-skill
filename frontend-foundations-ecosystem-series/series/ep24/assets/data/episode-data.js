window.FRONTEND_EPISODE = {
  "title": "Web 渲染架构：CSR、SSR、SSG、Hydration 与 Islands",
  "duration": 174.672,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 CSR、SSR、SSG、Hydration、Islands、HTML、JavaScript、CDN 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "渲染架构决定 HTML 从哪里来、交互何时接上",
      "kicker": "rendering architecture",
      "nav": "本期内容",
      "start": 0,
      "end": 27.264,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "生成 HTML",
            "text": "浏览器、服务器或构建时"
          },
          {
            "title": "传输",
            "text": "网络和缓存"
          },
          {
            "title": "接管",
            "text": "JS 绑定交互"
          },
          {
            "title": "体验",
            "text": "加载与响应"
          }
        ]
      }
    },
    {
      "id": "csr",
      "title": "CSR 把主要渲染工作放在浏览器里",
      "kicker": "CSR",
      "nav": "CSR",
      "start": 27.264,
      "end": 50.928,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "HTML shell",
            "text": "空容器"
          },
          {
            "title": "下载 JS",
            "text": "加载应用"
          },
          {
            "title": "请求数据",
            "text": "获取内容"
          },
          {
            "title": "渲染 UI",
            "text": "客户端生成"
          }
        ]
      }
    },
    {
      "id": "ssr",
      "title": "SSR 在服务器生成首屏 HTML",
      "kicker": "SSR",
      "nav": "SSR",
      "start": 50.928,
      "end": 77.208,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "请求页面",
            "text": "到服务器"
          },
          {
            "title": "生成 HTML",
            "text": "包含内容"
          },
          {
            "title": "浏览器展示",
            "text": "更早可见"
          },
          {
            "title": "Hydration",
            "text": "接上交互"
          }
        ]
      }
    },
    {
      "id": "ssg",
      "title": "SSG 在构建时预生成静态 HTML",
      "kicker": "SSG",
      "nav": "SSG",
      "start": 77.208,
      "end": 101.28,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "构建时",
            "text": "生成 HTML"
          },
          {
            "title": "部署",
            "text": "上传静态资源"
          },
          {
            "title": "CDN",
            "text": "缓存分发"
          },
          {
            "title": "浏览器",
            "text": "直接读取"
          }
        ]
      }
    },
    {
      "id": "hydration",
      "title": "Hydration 让静态 HTML 接上事件和状态",
      "kicker": "Hydration",
      "nav": "Hydration",
      "start": 101.28,
      "end": 126.6,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "可见",
            "text": "HTML 已显示。",
            "tag": "content"
          },
          {
            "title": "加载",
            "text": "JS 下载执行。",
            "tag": "script"
          },
          {
            "title": "可交互",
            "text": "事件和状态接上。",
            "tag": "ready"
          }
        ]
      }
    },
    {
      "id": "islands",
      "title": "Islands 把交互限制在真正需要的区域",
      "kicker": "Islands",
      "nav": "Islands",
      "start": 126.6,
      "end": 150.552,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "文章正文",
            "text": "静态 HTML。",
            "tag": "static"
          },
          {
            "title": "评论框",
            "text": "交互 island。",
            "tag": "interactive"
          },
          {
            "title": "搜索",
            "text": "按需加载。",
            "tag": "lazy"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "渲染架构是在内容、交互和性能之间分配成本",
      "kicker": "下一期：应用层架构",
      "nav": "整体总结",
      "start": 150.552,
      "end": 174.672,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "生成位置",
            "text": "浏览器、服务器、构建时。",
            "tag": "where"
          },
          {
            "title": "接管成本",
            "text": "Hydration 和 JS。",
            "tag": "cost"
          },
          {
            "title": "页面目标",
            "text": "内容与交互权衡。",
            "tag": "goal"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.839,
      "text": "这一期看 Web 渲染架构。"
    },
    {
      "sceneId": "overview",
      "start": 2.839,
      "end": 7.797,
      "text": "我们会讲 CSR 在浏览器生成界面，SSR 在服务器生成"
    },
    {
      "sceneId": "overview",
      "start": 7.797,
      "end": 12.047,
      "text": "首屏 HTML，SSG 在构建时预生成静态页面，"
    },
    {
      "sceneId": "overview",
      "start": 12.047,
      "end": 16.651,
      "text": "Hydration 怎样让静态 HTML 接上交互，"
    },
    {
      "sceneId": "overview",
      "start": 16.651,
      "end": 20.901,
      "text": "Islands 如何只让部分区域变成可交互组件。"
    },
    {
      "sceneId": "overview",
      "start": 20.901,
      "end": 27.192,
      "text": "重点是把“内容、交互、性能、缓存”放在同一张图里看。"
    },
    {
      "sceneId": "csr",
      "start": 27.314,
      "end": 30.13,
      "text": "CSR 是 Client Side Rendering。"
    },
    {
      "sceneId": "csr",
      "start": 30.13,
      "end": 34.998,
      "text": "浏览器拿到基础 HTML 和 JavaScript 后，"
    },
    {
      "sceneId": "csr",
      "start": 34.998,
      "end": 37.78,
      "text": "再请求数据、运行框架、生成界面。"
    },
    {
      "sceneId": "csr",
      "start": 37.78,
      "end": 42.848,
      "text": "它适合交互强、登录后使用的应用，比如管理后台。"
    },
    {
      "sceneId": "csr",
      "start": 42.848,
      "end": 49.449,
      "text": "但首屏依赖脚本下载和执行，内容型页面要特别关注加载体验和"
    },
    {
      "sceneId": "csr",
      "start": 49.449,
      "end": 50.864,
      "text": "搜索可见性。"
    },
    {
      "sceneId": "ssr",
      "start": 50.978,
      "end": 53.903,
      "text": "SSR 是 Server Side Rendering。"
    },
    {
      "sceneId": "ssr",
      "start": 53.903,
      "end": 59.192,
      "text": "服务器收到请求后生成带内容的 HTML 发给浏览器，"
    },
    {
      "sceneId": "ssr",
      "start": 59.192,
      "end": 61.43,
      "text": "用户可以更早看到页面。"
    },
    {
      "sceneId": "ssr",
      "start": 61.43,
      "end": 65.921,
      "text": "随后浏览器下载 JavaScript，把已有 HTML"
    },
    {
      "sceneId": "ssr",
      "start": 65.921,
      "end": 67.585,
      "text": "和组件逻辑连接起来。"
    },
    {
      "sceneId": "ssr",
      "start": 67.585,
      "end": 72.455,
      "text": "SSR 常用于内容和交互都重要的页面，但服务器成本、"
    },
    {
      "sceneId": "ssr",
      "start": 72.455,
      "end": 77.137,
      "text": "缓存策略和 Hydration 开销都要一起考虑。"
    },
    {
      "sceneId": "ssg",
      "start": 77.258,
      "end": 80.265,
      "text": "SSG 是 Static Site Generation。"
    },
    {
      "sceneId": "ssg",
      "start": 80.265,
      "end": 85.638,
      "text": "页面在构建阶段生成 HTML 文件，上线后可以直接由"
    },
    {
      "sceneId": "ssg",
      "start": 85.638,
      "end": 87.085,
      "text": "CDN 提供。"
    },
    {
      "sceneId": "ssg",
      "start": 87.085,
      "end": 91.718,
      "text": "博客、文档、营销页经常适合这种方式。"
    },
    {
      "sceneId": "ssg",
      "start": 91.718,
      "end": 97.892,
      "text": "它的优势是快、稳、便宜；限制是内容更新需要重新构建，"
    },
    {
      "sceneId": "ssg",
      "start": 97.892,
      "end": 101.216,
      "text": "个性化和实时数据要额外设计。"
    },
    {
      "sceneId": "hydration",
      "start": 101.33,
      "end": 105.485,
      "text": "SSR 或 SSG 页面可能先展示 HTML，"
    },
    {
      "sceneId": "hydration",
      "start": 105.485,
      "end": 108.737,
      "text": "但按钮点击、表单状态和组件事件还需要"
    },
    {
      "sceneId": "hydration",
      "start": 108.737,
      "end": 111.266,
      "text": "JavaScript 接管。"
    },
    {
      "sceneId": "hydration",
      "start": 111.266,
      "end": 116.171,
      "text": "Hydration 会把组件逻辑挂到已有 DOM 上，"
    },
    {
      "sceneId": "hydration",
      "start": 116.171,
      "end": 119.078,
      "text": "让页面从静态内容变成可交互应用。"
    },
    {
      "sceneId": "hydration",
      "start": 119.078,
      "end": 125.605,
      "text": "它也可能带来脚本体积和主线程压力，所以要看交互密度和页面"
    },
    {
      "sceneId": "hydration",
      "start": 125.605,
      "end": 126.538,
      "text": "复杂度。"
    },
    {
      "sceneId": "islands",
      "start": 126.65,
      "end": 132.084,
      "text": "Islands 架构常用于内容页面：大部分 HTML 是"
    },
    {
      "sceneId": "islands",
      "start": 132.084,
      "end": 137.518,
      "text": "静态的，只有搜索框、评论、购物车、动态图表这类区域加载客"
    },
    {
      "sceneId": "islands",
      "start": 137.518,
      "end": 138.488,
      "text": "户端组件。"
    },
    {
      "sceneId": "islands",
      "start": 138.488,
      "end": 141.199,
      "text": "这样可以减少 JavaScript 体积和"
    },
    {
      "sceneId": "islands",
      "start": 141.199,
      "end": 142.877,
      "text": "Hydration 成本。"
    },
    {
      "sceneId": "islands",
      "start": 142.877,
      "end": 149.503,
      "text": "它提醒我们：渲染架构不是非黑即白，可以按页面区域分配交"
    },
    {
      "sceneId": "islands",
      "start": 149.503,
      "end": 150.485,
      "text": "互预算。"
    },
    {
      "sceneId": "summary",
      "start": 150.602,
      "end": 154.502,
      "text": "这一期收一下：CSR 主要在浏览器生成界面；"
    },
    {
      "sceneId": "summary",
      "start": 154.502,
      "end": 159.466,
      "text": "SSR 在服务器生成首屏 HTML；SSG 在构建时预生"
    },
    {
      "sceneId": "summary",
      "start": 159.466,
      "end": 164.429,
      "text": "成静态页面；Hydration 让已有 HTML 接上交"
    },
    {
      "sceneId": "summary",
      "start": 164.429,
      "end": 168.152,
      "text": "互；Islands 把交互限制在必要区域。"
    },
    {
      "sceneId": "summary",
      "start": 168.152,
      "end": 174.592,
      "text": "下一期看路由、数据获取、状态管理和表单这些应用层能力。"
    }
  ]
};
