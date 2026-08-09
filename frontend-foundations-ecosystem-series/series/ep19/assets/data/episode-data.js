window.FRONTEND_EPISODE = {
  "title": "Node.js 与包管理：npm、pnpm、依赖树和 Lockfile",
  "duration": 169.176,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 Node.js、npm、pnpm、package.json、node_modules、lockfile、dependency tree、registry 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "Node.js 让前端工具跑在浏览器之外",
      "kicker": "Node.js",
      "nav": "本期内容",
      "start": 0,
      "end": 24.504,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "package.json",
            "text": "声明项目和依赖"
          },
          {
            "title": "registry",
            "text": "下载包"
          },
          {
            "title": "lockfile",
            "text": "锁定解析结果"
          },
          {
            "title": "scripts",
            "text": "执行工程任务"
          }
        ]
      }
    },
    {
      "id": "runtime",
      "title": "Node.js 是浏览器外的 JavaScript 运行时",
      "kicker": "runtime",
      "nav": "运行时",
      "start": 24.504,
      "end": 48.432,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "Browser",
            "text": "DOM、渲染、用户交互。",
            "tag": "page"
          },
          {
            "title": "Node.js",
            "text": "文件、进程、工具脚本。",
            "tag": "tool"
          },
          {
            "title": "CI",
            "text": "自动安装、检查和构建。",
            "tag": "pipeline"
          }
        ]
      }
    },
    {
      "id": "package",
      "title": "package.json 是项目的依赖和脚本说明书",
      "kicker": "package.json",
      "nav": "package.json",
      "start": 48.432,
      "end": 71.592,
      "visual": {
        "type": "code",
        "code": "\"scripts\": {\n  \"dev\": \"vite\",\n  \"build\": \"vite build\",\n  \"test\": \"vitest\"\n}",
        "title": "脚本入口",
        "points": [
          "命令被固定在项目里。",
          "CI 和本地使用同一入口。"
        ]
      }
    },
    {
      "id": "install",
      "title": "包管理器从 registry 解析并安装依赖",
      "kicker": "npm / pnpm",
      "nav": "安装依赖",
      "start": 71.592,
      "end": 96.312,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "声明",
            "text": "依赖版本范围"
          },
          {
            "title": "解析",
            "text": "计算依赖树"
          },
          {
            "title": "下载",
            "text": "从 registry 获取"
          },
          {
            "title": "链接",
            "text": "写入 node_modules"
          }
        ]
      }
    },
    {
      "id": "lockfile",
      "title": "lockfile 锁住依赖树的具体版本",
      "kicker": "lockfile",
      "nav": "Lockfile",
      "start": 96.312,
      "end": 120.024,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "版本范围",
            "text": "^1.2.0 表示允许兼容更新。",
            "tag": "range"
          },
          {
            "title": "锁定结果",
            "text": "lockfile 记录具体版本。",
            "tag": "lock"
          },
          {
            "title": "可复现",
            "text": "CI 按锁文件安装。",
            "tag": "repeat"
          }
        ]
      }
    },
    {
      "id": "scripts",
      "title": "scripts 把开发、构建和检查串成统一入口",
      "kicker": "npm scripts",
      "nav": "脚本流水线",
      "start": 120.024,
      "end": 143.592,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "dev",
            "text": "本地开发"
          },
          {
            "title": "lint",
            "text": "代码检查"
          },
          {
            "title": "test",
            "text": "自动验证"
          },
          {
            "title": "build",
            "text": "生产产物"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "包管理把前端项目变成可复现的工程",
      "kicker": "下一期：Vite 构建流水线",
      "nav": "整体总结",
      "start": 143.592,
      "end": 169.176,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "运行工具",
            "text": "Node.js。",
            "tag": "runtime"
          },
          {
            "title": "管理依赖",
            "text": "npm / pnpm。",
            "tag": "package"
          },
          {
            "title": "保证复现",
            "text": "lockfile。",
            "tag": "CI"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 3.328,
      "text": "这一期看 Node.js 与包管理。"
    },
    {
      "sceneId": "overview",
      "start": 3.328,
      "end": 6.978,
      "text": "我们会讲 Node.js 在前端工程里的位置，"
    },
    {
      "sceneId": "overview",
      "start": 6.978,
      "end": 11.421,
      "text": "package.json 记录什么，npm 和 pnpm"
    },
    {
      "sceneId": "overview",
      "start": 11.421,
      "end": 14.912,
      "text": "怎样从 registry 安装依赖，依赖树和"
    },
    {
      "sceneId": "overview",
      "start": 14.912,
      "end": 18.086,
      "text": "node_modules 为什么会复杂，"
    },
    {
      "sceneId": "overview",
      "start": 18.086,
      "end": 22.53,
      "text": "lockfile 如何锁住版本，以及脚本命令怎样把开发、"
    },
    {
      "sceneId": "overview",
      "start": 22.53,
      "end": 24.434,
      "text": "构建、检查和测试串起来。"
    },
    {
      "sceneId": "runtime",
      "start": 24.554,
      "end": 27.932,
      "text": "浏览器负责运行页面里的 JavaScript，"
    },
    {
      "sceneId": "runtime",
      "start": 27.932,
      "end": 32.045,
      "text": "Node.js 则让 JavaScript 可以在本地终"
    },
    {
      "sceneId": "runtime",
      "start": 32.045,
      "end": 34.395,
      "text": "端、构建服务器和后端环境里运行。"
    },
    {
      "sceneId": "runtime",
      "start": 34.395,
      "end": 38.33,
      "text": "前端工程里的 Vite、ESLint、测试工具、"
    },
    {
      "sceneId": "runtime",
      "start": 38.33,
      "end": 41.446,
      "text": "脚本生成器，大多依赖 Node.js。"
    },
    {
      "sceneId": "runtime",
      "start": 41.446,
      "end": 46.354,
      "text": "它不等于浏览器：没有 DOM，但有文件系统、"
    },
    {
      "sceneId": "runtime",
      "start": 46.354,
      "end": 48.362,
      "text": "进程和网络等能力。"
    },
    {
      "sceneId": "package",
      "start": 48.482,
      "end": 50.638,
      "text": "package.json 里常见的"
    },
    {
      "sceneId": "package",
      "start": 50.638,
      "end": 53.427,
      "text": "dependencies 是运行需要的依赖，"
    },
    {
      "sceneId": "package",
      "start": 53.427,
      "end": 56.978,
      "text": "devDependencies 是开发和构建需要的依赖。"
    },
    {
      "sceneId": "package",
      "start": 56.978,
      "end": 61.225,
      "text": "scripts 则把命令变成统一入口，比如 dev、"
    },
    {
      "sceneId": "package",
      "start": 61.225,
      "end": 63.839,
      "text": "build、lint、test。"
    },
    {
      "sceneId": "package",
      "start": 63.839,
      "end": 67.778,
      "text": "团队协作时，大家不是靠口头记命令，而是通过"
    },
    {
      "sceneId": "package",
      "start": 67.778,
      "end": 71.529,
      "text": "package.json 共享项目约定。"
    },
    {
      "sceneId": "install",
      "start": 71.642,
      "end": 74.606,
      "text": "当执行 npm install 或 pnpm"
    },
    {
      "sceneId": "install",
      "start": 74.606,
      "end": 77.301,
      "text": "install，包管理器会根据版本范围到"
    },
    {
      "sceneId": "install",
      "start": 77.301,
      "end": 80.939,
      "text": "registry 查找包，再递归解析每个包自己的依赖。"
    },
    {
      "sceneId": "install",
      "start": 80.939,
      "end": 85.015,
      "text": "一个小工具可能间接带来很多子依赖。"
    },
    {
      "sceneId": "install",
      "start": 85.015,
      "end": 89.205,
      "text": "pnpm 的存储和链接策略与 npm 不同，"
    },
    {
      "sceneId": "install",
      "start": 89.205,
      "end": 93.205,
      "text": "但核心问题一样：让项目拿到正确版本的依赖，"
    },
    {
      "sceneId": "install",
      "start": 93.205,
      "end": 96.252,
      "text": "并能在多人和 CI 环境里复现。"
    },
    {
      "sceneId": "lockfile",
      "start": 96.362,
      "end": 100.945,
      "text": "版本范围像 ^1.2.0 允许安装兼容的新版本。"
    },
    {
      "sceneId": "lockfile",
      "start": 100.945,
      "end": 105.184,
      "text": "lockfile 会记录这次解析出来的具体版本、"
    },
    {
      "sceneId": "lockfile",
      "start": 105.184,
      "end": 107.303,
      "text": "下载地址和完整依赖关系。"
    },
    {
      "sceneId": "lockfile",
      "start": 107.303,
      "end": 111.618,
      "text": "团队提交 lockfile，CI 再按锁文件安装，"
    },
    {
      "sceneId": "lockfile",
      "start": 111.618,
      "end": 115.415,
      "text": "就能降低“我这里能跑，你那里不能跑”的概率。"
    },
    {
      "sceneId": "lockfile",
      "start": 115.415,
      "end": 119.953,
      "text": "更新依赖时，也应该审查 lockfile 变化。"
    },
    {
      "sceneId": "scripts",
      "start": 120.074,
      "end": 124.034,
      "text": "一个前端项目通常会有 dev 启动开发服务器，"
    },
    {
      "sceneId": "scripts",
      "start": 124.034,
      "end": 128.854,
      "text": "build 生成生产产物，lint 检查代码风格和问题，"
    },
    {
      "sceneId": "scripts",
      "start": 128.854,
      "end": 130.92,
      "text": "test 跑自动化测试。"
    },
    {
      "sceneId": "scripts",
      "start": 130.92,
      "end": 136.776,
      "text": "脚本把这些工具藏在统一命令后面，降低团队使用成本。"
    },
    {
      "sceneId": "scripts",
      "start": 136.776,
      "end": 142.337,
      "text": "后面讲 Vite 和代码质量工具链时，我们会继续沿着这些"
    },
    {
      "sceneId": "scripts",
      "start": 142.337,
      "end": 143.529,
      "text": "入口往下看。"
    },
    {
      "sceneId": "summary",
      "start": 143.642,
      "end": 148.082,
      "text": "这一期收一下：Node.js 承载浏览器外的前端工具；"
    },
    {
      "sceneId": "summary",
      "start": 148.082,
      "end": 151.536,
      "text": "package.json 记录依赖和脚本；"
    },
    {
      "sceneId": "summary",
      "start": 151.536,
      "end": 154.825,
      "text": "npm、pnpm 会解析依赖树并安装包；"
    },
    {
      "sceneId": "summary",
      "start": 154.825,
      "end": 159.429,
      "text": "lockfile 锁住具体版本，支撑团队和 CI 复现；"
    },
    {
      "sceneId": "summary",
      "start": 159.429,
      "end": 163.705,
      "text": "scripts 则把开发、构建、检查和测试统一起来。"
    },
    {
      "sceneId": "summary",
      "start": 163.705,
      "end": 169.099,
      "text": "下一期看 Vite，拆开开发服务器、HMR 和生产打包。"
    }
  ]
};
