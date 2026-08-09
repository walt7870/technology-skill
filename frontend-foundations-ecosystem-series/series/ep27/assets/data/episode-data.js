window.FRONTEND_EPISODE = {
  "title": "Web 性能工程：加载、渲染、交互与 Core Web Vitals",
  "duration": 158.088,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 Core Web Vitals、LCP、INP、CLS、Waterfall、Long Task、bundle、cache 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "性能工程把用户等待拆成可定位的链路",
      "kicker": "performance",
      "nav": "本期内容",
      "start": 0,
      "end": 24.072,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "加载",
            "text": "网络和资源"
          },
          {
            "title": "渲染",
            "text": "布局和绘制"
          },
          {
            "title": "交互",
            "text": "主线程响应"
          },
          {
            "title": "指标",
            "text": "体验证据"
          }
        ]
      }
    },
    {
      "id": "loading",
      "title": "加载性能先看关键资源什么时候到达",
      "kicker": "Waterfall",
      "nav": "加载路径",
      "start": 24.072,
      "end": 47.64,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "HTML",
            "text": "发现资源"
          },
          {
            "title": "CSS",
            "text": "影响渲染"
          },
          {
            "title": "JS",
            "text": "下载执行"
          },
          {
            "title": "image",
            "text": "影响内容可见"
          }
        ]
      }
    },
    {
      "id": "rendering",
      "title": "渲染性能受样式、布局、绘制和合成影响",
      "kicker": "rendering",
      "nav": "渲染路径",
      "start": 47.64,
      "end": 72.96,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "style",
            "text": "计算样式。",
            "tag": "CSS"
          },
          {
            "title": "layout",
            "text": "计算位置尺寸。",
            "tag": "box"
          },
          {
            "title": "paint",
            "text": "绘制像素。",
            "tag": "draw"
          }
        ]
      }
    },
    {
      "id": "interaction",
      "title": "交互卡顿常常来自主线程 Long Task",
      "kicker": "Long Task",
      "nav": "交互响应",
      "start": 72.96,
      "end": 93.744,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "click",
            "text": "用户输入"
          },
          {
            "title": "main thread",
            "text": "被长任务占用"
          },
          {
            "title": "delay",
            "text": "响应变慢"
          },
          {
            "title": "split",
            "text": "拆分和延后"
          }
        ]
      }
    },
    {
      "id": "vitals",
      "title": "Core Web Vitals 用用户视角衡量关键体验",
      "kicker": "LCP / INP / CLS",
      "nav": "核心指标",
      "start": 93.744,
      "end": 115.032,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "LCP",
            "text": "主要内容出现。",
            "tag": "load"
          },
          {
            "title": "INP",
            "text": "交互响应。",
            "tag": "input"
          },
          {
            "title": "CLS",
            "text": "布局稳定。",
            "tag": "stable"
          }
        ]
      }
    },
    {
      "id": "evidence",
      "title": "性能优化要先量测，再定位，再验证",
      "kicker": "measure",
      "nav": "优化证据",
      "start": 115.032,
      "end": 135.36,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "measure",
            "text": "量测指标"
          },
          {
            "title": "diagnose",
            "text": "定位瓶颈"
          },
          {
            "title": "change",
            "text": "做优化"
          },
          {
            "title": "verify",
            "text": "复测确认"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "性能工程是从证据出发改善真实体验",
      "kicker": "下一期：前端安全",
      "nav": "整体总结",
      "start": 135.36,
      "end": 158.088,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "加载",
            "text": "资源路径。",
            "tag": "load"
          },
          {
            "title": "交互",
            "text": "主线程。",
            "tag": "input"
          },
          {
            "title": "验证",
            "text": "指标复测。",
            "tag": "proof"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.758,
      "text": "这一期看 Web 性能工程。"
    },
    {
      "sceneId": "overview",
      "start": 2.758,
      "end": 6.741,
      "text": "我们会讲加载路径怎样从 DNS、网络和资源开始，"
    },
    {
      "sceneId": "overview",
      "start": 6.741,
      "end": 11.387,
      "text": "渲染路径怎样受到 CSS、JavaScript 和图片影"
    },
    {
      "sceneId": "overview",
      "start": 11.387,
      "end": 15.204,
      "text": "响，交互为什么会被 Long Task 卡住，"
    },
    {
      "sceneId": "overview",
      "start": 15.204,
      "end": 19.021,
      "text": "Core Web Vitals 里的 LCP、"
    },
    {
      "sceneId": "overview",
      "start": 19.021,
      "end": 23.335,
      "text": "INP、CLS 分别观察什么，以及优化时怎样用证据定"
    },
    {
      "sceneId": "overview",
      "start": 23.335,
      "end": 23.999,
      "text": "位瓶颈。"
    },
    {
      "sceneId": "loading",
      "start": 24.122,
      "end": 27.813,
      "text": "Network Waterfall 能看到 HTML、"
    },
    {
      "sceneId": "loading",
      "start": 27.813,
      "end": 31.368,
      "text": "CSS、JavaScript、图片和字体的请求顺序。"
    },
    {
      "sceneId": "loading",
      "start": 31.368,
      "end": 35.392,
      "text": "阻塞渲染的 CSS、过大的 bundle、"
    },
    {
      "sceneId": "loading",
      "start": 35.392,
      "end": 38.65,
      "text": "没有命中缓存的图片，都会影响首屏。"
    },
    {
      "sceneId": "loading",
      "start": 38.65,
      "end": 45.016,
      "text": "优化加载时，先问哪些资源是关键路径，哪些可以延后、"
    },
    {
      "sceneId": "loading",
      "start": 45.016,
      "end": 47.563,
      "text": "压缩、缓存或预加载。"
    },
    {
      "sceneId": "rendering",
      "start": 47.69,
      "end": 52.205,
      "text": "浏览器要计算样式、布局、绘制和合成。"
    },
    {
      "sceneId": "rendering",
      "start": 52.205,
      "end": 56.838,
      "text": "频繁读取布局再写样式，可能触发布局抖动。"
    },
    {
      "sceneId": "rendering",
      "start": 56.838,
      "end": 62.449,
      "text": "大面积阴影、滤镜和复杂动画也会增加绘制成本。"
    },
    {
      "sceneId": "rendering",
      "start": 62.449,
      "end": 69.183,
      "text": "性能优化不是永远少写 CSS，而是理解哪些变化会影响布局，"
    },
    {
      "sceneId": "rendering",
      "start": 69.183,
      "end": 72.898,
      "text": "哪些可以交给合成层更平滑地处理。"
    },
    {
      "sceneId": "interaction",
      "start": 73.01,
      "end": 77.983,
      "text": "JavaScript 执行、样式布局和渲染调度都要占用"
    },
    {
      "sceneId": "interaction",
      "start": 77.983,
      "end": 78.72,
      "text": "主线程。"
    },
    {
      "sceneId": "interaction",
      "start": 78.72,
      "end": 84.25,
      "text": "一个很长的任务会阻塞输入响应，让用户感觉卡顿。"
    },
    {
      "sceneId": "interaction",
      "start": 84.25,
      "end": 88.291,
      "text": "拆分长任务、减少同步计算、延迟非关键逻辑、"
    },
    {
      "sceneId": "interaction",
      "start": 88.291,
      "end": 93.68,
      "text": "使用 Web Worker，都是降低交互阻塞的常见方向。"
    },
    {
      "sceneId": "vitals",
      "start": 93.794,
      "end": 98.835,
      "text": "LCP 关注主要内容什么时候显示出来，INP 关注交互响"
    },
    {
      "sceneId": "vitals",
      "start": 98.835,
      "end": 103.336,
      "text": "应是否及时，CLS 关注页面是否发生意外布局移动。"
    },
    {
      "sceneId": "vitals",
      "start": 103.336,
      "end": 107.263,
      "text": "它们分别对应加载、交互和稳定性。"
    },
    {
      "sceneId": "vitals",
      "start": 107.263,
      "end": 111.731,
      "text": "一个页面可能 LCP 很好但 INP 很差，"
    },
    {
      "sceneId": "vitals",
      "start": 111.731,
      "end": 114.98,
      "text": "也可能视觉稳定性差到让用户误点。"
    },
    {
      "sceneId": "evidence",
      "start": 115.082,
      "end": 119.238,
      "text": "可以用 Lighthouse、Performance 面"
    },
    {
      "sceneId": "evidence",
      "start": 119.238,
      "end": 122.355,
      "text": "板、真实用户监控和构建分析报告一起看问题。"
    },
    {
      "sceneId": "evidence",
      "start": 122.355,
      "end": 127.177,
      "text": "实验室数据方便复现，真实用户数据能看到设备、"
    },
    {
      "sceneId": "evidence",
      "start": 127.177,
      "end": 128.931,
      "text": "网络和地区差异。"
    },
    {
      "sceneId": "evidence",
      "start": 128.931,
      "end": 135.29,
      "text": "优化后要回到同一指标验证，不要只凭感觉说页面更快。"
    },
    {
      "sceneId": "summary",
      "start": 135.41,
      "end": 139.955,
      "text": "这一期收一下：加载性能看关键资源；渲染性能看样式、"
    },
    {
      "sceneId": "summary",
      "start": 139.955,
      "end": 144.5,
      "text": "布局、绘制和合成；交互卡顿常常来自主线程 Long"
    },
    {
      "sceneId": "summary",
      "start": 144.5,
      "end": 149.408,
      "text": "Task；Core Web Vitals 用 LCP、"
    },
    {
      "sceneId": "summary",
      "start": 149.408,
      "end": 153.226,
      "text": "INP、CLS 观察关键体验；优化要量测、"
    },
    {
      "sceneId": "summary",
      "start": 153.226,
      "end": 154.862,
      "text": "定位、修改、验证。"
    },
    {
      "sceneId": "summary",
      "start": 154.862,
      "end": 158.027,
      "text": "下一期看 Web 前端安全。"
    }
  ]
};
