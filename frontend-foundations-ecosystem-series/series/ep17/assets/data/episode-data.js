window.FRONTEND_EPISODE = {
  "title": "JavaScript 模块系统：import、export、依赖图与加载策略",
  "duration": 191.328,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 ESM、import、export、dependency graph、dynamic import、bundle、tree shaking、CommonJS 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "模块系统让前端代码从脚本变成依赖图",
      "kicker": "ESM / import",
      "nav": "本期内容",
      "start": 0,
      "end": 28.896,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "拆分",
            "text": "每个文件一个模块"
          },
          {
            "title": "导出",
            "text": "export 暴露能力"
          },
          {
            "title": "导入",
            "text": "import 建立依赖"
          },
          {
            "title": "加载",
            "text": "浏览器或打包器处理图"
          }
        ]
      }
    },
    {
      "id": "export",
      "title": "export 暴露能力，import 使用能力",
      "kicker": "export / import",
      "nav": "导出导入",
      "start": 28.896,
      "end": 54.024,
      "visual": {
        "type": "code",
        "code": "// price.js\nexport function formatPrice(value) {\n  return \"¥\" + value.toFixed(2);\n}\n\n// app.js\nimport { formatPrice } from \"./price.js\";",
        "title": "显式接口",
        "points": [
          "export 暴露函数。",
          "import 建立依赖。",
          "路径和名称都清楚。"
        ]
      }
    },
    {
      "id": "scope",
      "title": "模块有自己的作用域，并且只执行一次",
      "kicker": "module scope",
      "nav": "模块作用域",
      "start": 54.024,
      "end": 84.36,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "private",
            "text": "顶层变量默认模块内私有。",
            "tag": "scope"
          },
          {
            "title": "once",
            "text": "模块通常只初始化一次。",
            "tag": "instance"
          },
          {
            "title": "side effect",
            "text": "顶层副作用要谨慎。",
            "tag": "risk"
          }
        ]
      }
    },
    {
      "id": "graph",
      "title": "import 会形成模块依赖图",
      "kicker": "dependency graph",
      "nav": "依赖图",
      "start": 84.36,
      "end": 111.24,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "main.js",
            "text": "入口模块"
          },
          {
            "title": "router.js",
            "text": "页面路由"
          },
          {
            "title": "api.js",
            "text": "请求封装"
          },
          {
            "title": "ui.js",
            "text": "界面组件"
          }
        ]
      }
    },
    {
      "id": "dynamic",
      "title": "dynamic import 用 Promise 按需加载模块",
      "kicker": "dynamic import",
      "nav": "动态导入",
      "start": 111.24,
      "end": 136.488,
      "visual": {
        "type": "code",
        "code": "button.addEventListener(\"click\", async () => {\n  const { openEditor } = await import(\"./editor.js\");\n  openEditor();\n});",
        "title": "按需加载",
        "points": [
          "点击后再加载模块。",
          "返回 Promise。",
          "适合大而非首屏代码。"
        ]
      }
    },
    {
      "id": "bundler",
      "title": "打包器基于模块图做转换和优化",
      "kicker": "bundle / tree shaking",
      "nav": "打包器",
      "start": 136.488,
      "end": 164.28,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "transform",
            "text": "转换 TS、CSS 和资源。",
            "tag": "compile"
          },
          {
            "title": "bundle",
            "text": "合并或拆分输出文件。",
            "tag": "output"
          },
          {
            "title": "tree shaking",
            "text": "移除未使用导出。",
            "tag": "optimize"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "模块系统是现代前端工程的骨架",
      "kicker": "下一期：TypeScript 与 Node",
      "nav": "整体总结",
      "start": 164.28,
      "end": 191.328,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "接口",
            "text": "import/export。",
            "tag": "API"
          },
          {
            "title": "图",
            "text": "dependency graph。",
            "tag": "graph"
          },
          {
            "title": "工程",
            "text": "打包、分割、优化。",
            "tag": "tooling"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 3.437,
      "text": "这一期看 JavaScript 模块系统。"
    },
    {
      "sceneId": "overview",
      "start": 3.437,
      "end": 7.719,
      "text": "我们会讲 ESM 的 import 和 export，"
    },
    {
      "sceneId": "overview",
      "start": 7.719,
      "end": 11.843,
      "text": "模块作用域和只执行一次，浏览器怎样按依赖图加载模块，"
    },
    {
      "sceneId": "overview",
      "start": 11.843,
      "end": 15.491,
      "text": "dynamic import 怎样做按需加载，"
    },
    {
      "sceneId": "overview",
      "start": 15.491,
      "end": 18.821,
      "text": "打包工具为什么要分析依赖图，以及 tree"
    },
    {
      "sceneId": "overview",
      "start": 18.821,
      "end": 21.676,
      "text": "shaking 为什么依赖静态结构。"
    },
    {
      "sceneId": "overview",
      "start": 21.676,
      "end": 25.334,
      "text": "理解模块，是进入 TypeScript、"
    },
    {
      "sceneId": "overview",
      "start": 25.334,
      "end": 28.809,
      "text": "Vite 和框架工程化之前的关键一步。"
    },
    {
      "sceneId": "export",
      "start": 28.946,
      "end": 32.866,
      "text": "ESM 用 export 暴露变量、函数或类，"
    },
    {
      "sceneId": "export",
      "start": 32.866,
      "end": 35.934,
      "text": "用 import 从另一个模块导入。"
    },
    {
      "sceneId": "export",
      "start": 35.934,
      "end": 42.333,
      "text": "命名导出适合多个明确能力，默认导出适合一个主要能力。"
    },
    {
      "sceneId": "export",
      "start": 42.333,
      "end": 47.659,
      "text": "模块接口越清楚，文件之间的依赖就越容易维护。"
    },
    {
      "sceneId": "export",
      "start": 47.659,
      "end": 52.492,
      "text": "不要让模块偷偷依赖全局变量，现代工程更鼓励显式"
    },
    {
      "sceneId": "export",
      "start": 52.492,
      "end": 53.963,
      "text": "import。"
    },
    {
      "sceneId": "scope",
      "start": 54.074,
      "end": 57.203,
      "text": "ESM 模块有自己的作用域。"
    },
    {
      "sceneId": "scope",
      "start": 57.203,
      "end": 61.663,
      "text": "文件顶层的变量默认只在模块内可见，不会像传统"
    },
    {
      "sceneId": "scope",
      "start": 61.663,
      "end": 65.11,
      "text": "script 那样挂到全局对象上。"
    },
    {
      "sceneId": "scope",
      "start": 65.11,
      "end": 69.144,
      "text": "同一个模块被多个地方 import 时，"
    },
    {
      "sceneId": "scope",
      "start": 69.144,
      "end": 74.187,
      "text": "模块代码通常只执行一次，导入方共享同一份模块实例。"
    },
    {
      "sceneId": "scope",
      "start": 74.187,
      "end": 80.476,
      "text": "这解释了为什么模块可以保存内部状态，也提醒我们不要随意在"
    },
    {
      "sceneId": "scope",
      "start": 80.476,
      "end": 84.295,
      "text": "模块顶层放会造成隐式副作用的逻辑。"
    },
    {
      "sceneId": "graph",
      "start": 84.41,
      "end": 88.917,
      "text": "一个入口模块 import 其他模块，其他模块再"
    },
    {
      "sceneId": "graph",
      "start": 88.917,
      "end": 92.485,
      "text": "import 更多模块，就形成依赖图。"
    },
    {
      "sceneId": "graph",
      "start": 92.485,
      "end": 99.115,
      "text": "浏览器原生加载 ESM 时，会解析这张图并按依赖顺序执行。"
    },
    {
      "sceneId": "graph",
      "start": 99.115,
      "end": 105.677,
      "text": "打包器也从入口出发，分析依赖图，把代码转换、合并或拆分。"
    },
    {
      "sceneId": "graph",
      "start": 105.677,
      "end": 111.18,
      "text": "现代前端构建的很多能力，本质上都来自这张图。"
    },
    {
      "sceneId": "dynamic",
      "start": 111.29,
      "end": 115.356,
      "text": "import() 是动态导入，会返回 Promise。"
    },
    {
      "sceneId": "dynamic",
      "start": 115.356,
      "end": 121.185,
      "text": "它适合路由切换、弹层编辑器、图表库这类不一定马上用到"
    },
    {
      "sceneId": "dynamic",
      "start": 121.185,
      "end": 122.082,
      "text": "的代码。"
    },
    {
      "sceneId": "dynamic",
      "start": 122.082,
      "end": 126.911,
      "text": "打包工具通常会把动态导入拆成单独 chunk，"
    },
    {
      "sceneId": "dynamic",
      "start": 126.911,
      "end": 128.59,
      "text": "等需要时再加载。"
    },
    {
      "sceneId": "dynamic",
      "start": 128.59,
      "end": 134.078,
      "text": "按需加载能改善首屏体积，但也要处理加载中、"
    },
    {
      "sceneId": "dynamic",
      "start": 134.078,
      "end": 136.43,
      "text": "失败和预加载策略。"
    },
    {
      "sceneId": "bundler",
      "start": 136.538,
      "end": 141.025,
      "text": "打包器会读取模块图，处理 TypeScript、"
    },
    {
      "sceneId": "bundler",
      "start": 141.025,
      "end": 145.699,
      "text": "CSS、图片等资源，再输出浏览器能高效加载的文件。"
    },
    {
      "sceneId": "bundler",
      "start": 145.699,
      "end": 148.724,
      "text": "tree shaking 依赖 ESM 的静态"
    },
    {
      "sceneId": "bundler",
      "start": 148.724,
      "end": 152.276,
      "text": "import/export，尝试移除没有被使用的导出。"
    },
    {
      "sceneId": "bundler",
      "start": 152.276,
      "end": 158.71,
      "text": "代码分割、路径别名、开发服务器热更新，也都建立在模块图和"
    },
    {
      "sceneId": "bundler",
      "start": 158.71,
      "end": 160.319,
      "text": "转换流水线上。"
    },
    {
      "sceneId": "bundler",
      "start": 160.319,
      "end": 164.218,
      "text": "下一阶段讲 Vite 时会继续展开。"
    },
    {
      "sceneId": "summary",
      "start": 164.33,
      "end": 169.011,
      "text": "这一期收一下：ESM 用 import 和 export"
    },
    {
      "sceneId": "summary",
      "start": 169.011,
      "end": 173.691,
      "text": "建立明确接口；模块有自己的作用域，并且通常只初始化一次；"
    },
    {
      "sceneId": "summary",
      "start": 173.691,
      "end": 178.372,
      "text": "入口文件会展开成依赖图；dynamic import 支"
    },
    {
      "sceneId": "summary",
      "start": 178.372,
      "end": 181.883,
      "text": "持按需加载；打包器基于模块图做转换、打包、"
    },
    {
      "sceneId": "summary",
      "start": 181.883,
      "end": 185.059,
      "text": "代码分割和 tree shaking。"
    },
    {
      "sceneId": "summary",
      "start": 185.059,
      "end": 189.189,
      "text": "下一期进入工程化批次，从 TypeScript、"
    },
    {
      "sceneId": "summary",
      "start": 189.189,
      "end": 191.254,
      "text": "Node 和包管理开始。"
    }
  ]
};
