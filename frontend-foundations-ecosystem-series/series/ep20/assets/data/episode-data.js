window.FRONTEND_EPISODE = {
  "title": "Vite 构建流水线：原生 ESM、HMR、转换与打包",
  "duration": 163.104,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 Vite、ESM、dev server、HMR、transform、bundle、Rollup、chunk 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "Vite 把开发请求和生产构建分成两条路径",
      "kicker": "Vite",
      "nav": "本期内容",
      "start": 0,
      "end": 23.064,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "dev server",
            "text": "按需模块请求"
          },
          {
            "title": "transform",
            "text": "转换源码"
          },
          {
            "title": "HMR",
            "text": "热更新变化"
          },
          {
            "title": "build",
            "text": "输出生产资源"
          }
        ]
      }
    },
    {
      "id": "dev",
      "title": "开发服务器用原生 ESM 按需服务源码",
      "kicker": "dev server",
      "nav": "开发服务器",
      "start": 23.064,
      "end": 45.912,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "浏览器",
            "text": "请求 main.ts"
          },
          {
            "title": "import",
            "text": "继续请求模块"
          },
          {
            "title": "Vite",
            "text": "按需转换返回"
          }
        ]
      }
    },
    {
      "id": "prebundle",
      "title": "依赖预构建把第三方包整理成更适合开发的形态",
      "kicker": "pre-bundle",
      "nav": "依赖预构建",
      "start": 45.912,
      "end": 65.4,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "格式统一",
            "text": "转换成开发期 ESM。",
            "tag": "format"
          },
          {
            "title": "减少请求",
            "text": "整理第三方依赖。",
            "tag": "speed"
          },
          {
            "title": "缓存复用",
            "text": "依赖不常变化。",
            "tag": "cache"
          }
        ]
      }
    },
    {
      "id": "hmr",
      "title": "HMR 让变化模块就地更新",
      "kicker": "HMR",
      "nav": "HMR",
      "start": 65.4,
      "end": 88.872,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "保存文件",
            "text": "源码变化"
          },
          {
            "title": "定位模块",
            "text": "模块图更新"
          },
          {
            "title": "推送消息",
            "text": "浏览器接收"
          },
          {
            "title": "局部替换",
            "text": "状态尽量保留"
          }
        ]
      }
    },
    {
      "id": "transform",
      "title": "转换管线处理 TypeScript、CSS 和静态资源",
      "kicker": "transform",
      "nav": "转换管线",
      "start": 88.872,
      "end": 109.848,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "TS",
            "text": "去掉类型或转语法。",
            "tag": "code"
          },
          {
            "title": "CSS",
            "text": "预处理和模块化。",
            "tag": "style"
          },
          {
            "title": "assets",
            "text": "图片字体生成 URL。",
            "tag": "file"
          }
        ]
      }
    },
    {
      "id": "build",
      "title": "生产构建输出可缓存、可部署的资源",
      "kicker": "bundle",
      "nav": "生产构建",
      "start": 109.848,
      "end": 134.28,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "模块图",
            "text": "从入口分析"
          },
          {
            "title": "打包",
            "text": "合并与分割"
          },
          {
            "title": "压缩",
            "text": "减少体积"
          },
          {
            "title": "输出",
            "text": "带 hash 文件"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "Vite 的核心是围绕模块图组织反馈和产物",
      "kicker": "下一期：代码质量工具链",
      "nav": "整体总结",
      "start": 134.28,
      "end": 163.104,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "开发",
            "text": "按需 + HMR。",
            "tag": "dev"
          },
          {
            "title": "转换",
            "text": "代码与资源处理。",
            "tag": "pipe"
          },
          {
            "title": "生产",
            "text": "打包和缓存产物。",
            "tag": "build"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 3.043,
      "text": "这一期看 Vite 构建流水线。"
    },
    {
      "sceneId": "overview",
      "start": 3.043,
      "end": 7.885,
      "text": "我们会讲原生 ESM 开发服务器怎样按需返回模块，"
    },
    {
      "sceneId": "overview",
      "start": 7.885,
      "end": 13.309,
      "text": "依赖预构建为什么能加速启动，HMR 如何只更新变化模块，"
    },
    {
      "sceneId": "overview",
      "start": 13.309,
      "end": 17.183,
      "text": "转换管线怎样处理 TypeScript、"
    },
    {
      "sceneId": "overview",
      "start": 17.183,
      "end": 21.444,
      "text": "CSS 和资源，以及生产构建为什么还要打包、"
    },
    {
      "sceneId": "overview",
      "start": 21.444,
      "end": 22.994,
      "text": "压缩和代码分割。"
    },
    {
      "sceneId": "dev",
      "start": 23.114,
      "end": 28.906,
      "text": "传统开发模式常常先把项目打成一个大包，再启动页面。"
    },
    {
      "sceneId": "dev",
      "start": 28.906,
      "end": 34.165,
      "text": "Vite 的开发服务器更多利用浏览器原生 ESM：入口加"
    },
    {
      "sceneId": "dev",
      "start": 34.165,
      "end": 38.484,
      "text": "载后，浏览器沿着 import 发起模块请求，"
    },
    {
      "sceneId": "dev",
      "start": 38.484,
      "end": 40.55,
      "text": "服务器按需转换并返回。"
    },
    {
      "sceneId": "dev",
      "start": 40.55,
      "end": 45.849,
      "text": "项目越大，按需模型越能减少首次启动压力。"
    },
    {
      "sceneId": "prebundle",
      "start": 45.962,
      "end": 51.047,
      "text": "很多第三方包体积大、文件多，格式也不完全统一。"
    },
    {
      "sceneId": "prebundle",
      "start": 51.047,
      "end": 56.708,
      "text": "Vite 会在开发前对依赖做预构建，把常见依赖转换成浏览"
    },
    {
      "sceneId": "prebundle",
      "start": 56.708,
      "end": 61.156,
      "text": "器更容易加载的 ESM，并减少大量零散请求。"
    },
    {
      "sceneId": "prebundle",
      "start": 61.156,
      "end": 65.327,
      "text": "这样页面启动和后续更新都更稳定。"
    },
    {
      "sceneId": "hmr",
      "start": 65.45,
      "end": 68.375,
      "text": "HMR 是 Hot Module Replacement。"
    },
    {
      "sceneId": "hmr",
      "start": 68.375,
      "end": 73.219,
      "text": "开发时文件变化后，Vite 会定位受影响模块，"
    },
    {
      "sceneId": "hmr",
      "start": 73.219,
      "end": 75.535,
      "text": "把更新消息推给浏览器。"
    },
    {
      "sceneId": "hmr",
      "start": 75.535,
      "end": 80.623,
      "text": "框架插件接到更新后，可以尽量保留页面状态，"
    },
    {
      "sceneId": "hmr",
      "start": 80.623,
      "end": 82.804,
      "text": "只替换组件或样式。"
    },
    {
      "sceneId": "hmr",
      "start": 82.804,
      "end": 88.796,
      "text": "HMR 的价值不是炫技，而是缩短修改到反馈的时间。"
    },
    {
      "sceneId": "transform",
      "start": 88.922,
      "end": 93.124,
      "text": "Vite 在开发和构建中都会经过转换管线。"
    },
    {
      "sceneId": "transform",
      "start": 93.124,
      "end": 96.319,
      "text": "TypeScript 要去掉类型，现代"
    },
    {
      "sceneId": "transform",
      "start": 96.319,
      "end": 99.682,
      "text": "JavaScript 可能要转换兼容性，"
    },
    {
      "sceneId": "transform",
      "start": 99.682,
      "end": 104.054,
      "text": "CSS 可能经过预处理或模块化，图片和字体会变成可引"
    },
    {
      "sceneId": "transform",
      "start": 104.054,
      "end": 104.727,
      "text": "用资源。"
    },
    {
      "sceneId": "transform",
      "start": 104.727,
      "end": 109.782,
      "text": "插件系统让这些转换在统一流水线里协作。"
    },
    {
      "sceneId": "build",
      "start": 109.898,
      "end": 112.768,
      "text": "生产构建通常会基于 Rollup 打包，"
    },
    {
      "sceneId": "build",
      "start": 112.768,
      "end": 115.926,
      "text": "输出带 hash 的 JavaScript、"
    },
    {
      "sceneId": "build",
      "start": 115.926,
      "end": 117.361,
      "text": "CSS 和资源文件。"
    },
    {
      "sceneId": "build",
      "start": 117.361,
      "end": 122.334,
      "text": "代码会被压缩，模块会被合并或拆分成 chunk。"
    },
    {
      "sceneId": "build",
      "start": 122.334,
      "end": 126.125,
      "text": "动态导入可以变成按需加载的分包。"
    },
    {
      "sceneId": "build",
      "start": 126.125,
      "end": 132.581,
      "text": "最终产物进入 CDN、缓存和监控链路，这也是后面交付章节"
    },
    {
      "sceneId": "build",
      "start": 132.581,
      "end": 134.195,
      "text": "要展开的内容。"
    },
    {
      "sceneId": "summary",
      "start": 134.33,
      "end": 139.717,
      "text": "这一期收一下：Vite 开发服务器利用原生 ESM 按需"
    },
    {
      "sceneId": "summary",
      "start": 139.717,
      "end": 143.757,
      "text": "返回模块；依赖预构建让第三方包更适合开发；"
    },
    {
      "sceneId": "summary",
      "start": 143.757,
      "end": 147.796,
      "text": "HMR 缩短修改到反馈的路径；转换管线处理"
    },
    {
      "sceneId": "summary",
      "start": 147.796,
      "end": 152.991,
      "text": "TypeScript、CSS 和资源；生产构建再打包、"
    },
    {
      "sceneId": "summary",
      "start": 152.991,
      "end": 155.684,
      "text": "压缩、分包并输出可部署文件。"
    },
    {
      "sceneId": "summary",
      "start": 155.684,
      "end": 159.56,
      "text": "下一期看 Formatter、Lint、"
    },
    {
      "sceneId": "summary",
      "start": 159.56,
      "end": 163.048,
      "text": "类型检查和测试怎样一起守住代码质量。"
    }
  ]
};
