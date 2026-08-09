window.FRONTEND_EPISODE = {
  "title": "前端代码质量工具链：Formatter、Lint、类型检查与测试",
  "duration": 164.328,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 Formatter、Lint、TypeScript、type check、unit test、CI、Prettier、ESLint 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "代码质量工具链把问题分层提前暴露",
      "kicker": "quality pipeline",
      "nav": "本期内容",
      "start": 0,
      "end": 25.224,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "format",
            "text": "统一风格"
          },
          {
            "title": "lint",
            "text": "检查规则"
          },
          {
            "title": "type check",
            "text": "验证类型"
          },
          {
            "title": "test",
            "text": "验证行为"
          }
        ]
      }
    },
    {
      "id": "formatter",
      "title": "Formatter 解决代码长相，不解决业务对错",
      "kicker": "Formatter",
      "nav": "Formatter",
      "start": 25.224,
      "end": 45.984,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "缩进",
            "text": "统一空格和层级。",
            "tag": "shape"
          },
          {
            "title": "换行",
            "text": "稳定代码布局。",
            "tag": "wrap"
          },
          {
            "title": "减少争论",
            "text": "风格自动化。",
            "tag": "team"
          }
        ]
      }
    },
    {
      "id": "lint",
      "title": "Lint 检查规则、坏味道和潜在问题",
      "kicker": "Lint",
      "nav": "Lint",
      "start": 45.984,
      "end": 67.872,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "错误规则",
            "text": "明显问题直接失败。",
            "tag": "error"
          },
          {
            "title": "警告规则",
            "text": "提醒潜在风险。",
            "tag": "warn"
          },
          {
            "title": "团队规则",
            "text": "固化协作约定。",
            "tag": "team"
          }
        ]
      }
    },
    {
      "id": "typecheck",
      "title": "类型检查守住数据和函数边界",
      "kicker": "type check",
      "nav": "类型检查",
      "start": 67.872,
      "end": 93.504,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "参数",
            "text": "传入是否匹配"
          },
          {
            "title": "返回",
            "text": "输出是否符合"
          },
          {
            "title": "对象",
            "text": "字段是否存在"
          },
          {
            "title": "泛型",
            "text": "关系是否保持"
          }
        ]
      }
    },
    {
      "id": "test",
      "title": "测试验证行为，不只是验证代码能编译",
      "kicker": "unit test",
      "nav": "基础测试",
      "start": 93.504,
      "end": 118.032,
      "visual": {
        "type": "code",
        "code": "expect(formatPrice(12)).toBe(\"¥12.00\");",
        "title": "行为断言",
        "points": [
          "给定输入。",
          "期待输出。",
          "失败时提供反馈。"
        ]
      }
    },
    {
      "id": "ci",
      "title": "本地和 CI 要跑同一套关键检查",
      "kicker": "CI",
      "nav": "CI 组合",
      "start": 118.032,
      "end": 141.192,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "本地",
            "text": "快速反馈"
          },
          {
            "title": "提交前",
            "text": "拦截明显问题"
          },
          {
            "title": "CI",
            "text": "统一验证"
          },
          {
            "title": "合并",
            "text": "带证据进入主线"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "质量工具链的关键是职责清楚、反馈稳定",
      "kicker": "下一期：组件与响应式",
      "nav": "整体总结",
      "start": 141.192,
      "end": 164.328,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "格式",
            "text": "长相一致。",
            "tag": "format"
          },
          {
            "title": "规则",
            "text": "风险提前。",
            "tag": "lint"
          },
          {
            "title": "行为",
            "text": "测试给证据。",
            "tag": "test"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 3.423,
      "text": "这一期看前端代码质量工具链。"
    },
    {
      "sceneId": "overview",
      "start": 3.423,
      "end": 6.682,
      "text": "我们会讲 Formatter 负责统一格式，"
    },
    {
      "sceneId": "overview",
      "start": 6.682,
      "end": 10.385,
      "text": "Lint 负责规则和潜在问题，TypeScript"
    },
    {
      "sceneId": "overview",
      "start": 10.385,
      "end": 14.68,
      "text": "type check 负责类型边界，基础测试负责行为反馈，"
    },
    {
      "sceneId": "overview",
      "start": 14.68,
      "end": 18.383,
      "text": "最后看这些检查怎样在本地、提交前和 CI 里组合。"
    },
    {
      "sceneId": "overview",
      "start": 18.383,
      "end": 25.149,
      "text": "重点是分清每类工具的职责，不把所有问题都塞给同一个工具。"
    },
    {
      "sceneId": "formatter",
      "start": 25.274,
      "end": 30.732,
      "text": "Formatter 会统一缩进、换行、引号和尾逗号等代"
    },
    {
      "sceneId": "formatter",
      "start": 30.732,
      "end": 31.541,
      "text": "码样式。"
    },
    {
      "sceneId": "formatter",
      "start": 31.541,
      "end": 37.112,
      "text": "它不理解你的业务逻辑，也不会判断按钮点击是否正确。"
    },
    {
      "sceneId": "formatter",
      "start": 37.112,
      "end": 42.256,
      "text": "把格式交给工具，团队 review 时就能少争“这里要不"
    },
    {
      "sceneId": "formatter",
      "start": 42.256,
      "end": 45.93,
      "text": "要换行”，把注意力放回结构、边界和行为。"
    },
    {
      "sceneId": "lint",
      "start": 46.034,
      "end": 49.671,
      "text": "Lint 可以检查未使用变量、危险写法、"
    },
    {
      "sceneId": "lint",
      "start": 49.671,
      "end": 54.217,
      "text": "Hook 调用规则、可访问性提示和团队自定义约束。"
    },
    {
      "sceneId": "lint",
      "start": 54.217,
      "end": 57.717,
      "text": "它比 Formatter 更接近代码语义，"
    },
    {
      "sceneId": "lint",
      "start": 57.717,
      "end": 59.217,
      "text": "但也不是万能测试。"
    },
    {
      "sceneId": "lint",
      "start": 59.217,
      "end": 63.313,
      "text": "好的 Lint 规则应该能稳定降低风险；"
    },
    {
      "sceneId": "lint",
      "start": 63.313,
      "end": 67.818,
      "text": "过度复杂、误报很多的规则，反而会被团队绕过。"
    },
    {
      "sceneId": "typecheck",
      "start": 67.922,
      "end": 72.119,
      "text": "TypeScript type check 会检查参数、"
    },
    {
      "sceneId": "typecheck",
      "start": 72.119,
      "end": 74.217,
      "text": "返回值、对象字段和泛型关系。"
    },
    {
      "sceneId": "typecheck",
      "start": 74.217,
      "end": 79.706,
      "text": "它能发现很多拼写错误、空值风险和接口不匹配。"
    },
    {
      "sceneId": "typecheck",
      "start": 79.706,
      "end": 84.124,
      "text": "类型检查和 Lint 可以互补：Lint 更关注规则和风"
    },
    {
      "sceneId": "typecheck",
      "start": 84.124,
      "end": 87.437,
      "text": "格，type check 更关注类型关系。"
    },
    {
      "sceneId": "typecheck",
      "start": 87.437,
      "end": 93.442,
      "text": "外部数据仍然要运行时校验，这一点上一期已经打过底。"
    },
    {
      "sceneId": "test",
      "start": 93.554,
      "end": 99.346,
      "text": "测试会用输入和断言验证函数、组件或流程的行为。"
    },
    {
      "sceneId": "test",
      "start": 99.346,
      "end": 105.277,
      "text": "单元测试反馈快，适合纯函数和小逻辑；组件测试能覆盖 UI"
    },
    {
      "sceneId": "test",
      "start": 105.277,
      "end": 110.36,
      "text": "状态；更大的集成和 E2E 测试会留到 EP26"
    },
    {
      "sceneId": "test",
      "start": 110.36,
      "end": 111.207,
      "text": "详细讲。"
    },
    {
      "sceneId": "test",
      "start": 111.207,
      "end": 117.974,
      "text": "这一期只先看它在质量流水线里的位置：提供行为层面的证据。"
    },
    {
      "sceneId": "ci",
      "start": 118.082,
      "end": 121.311,
      "text": "本地开发时可以快速跑 format、lint、"
    },
    {
      "sceneId": "ci",
      "start": 121.311,
      "end": 123.697,
      "text": "type check 和相关测试。"
    },
    {
      "sceneId": "ci",
      "start": 123.697,
      "end": 126.972,
      "text": "提交前可以用 hook 做轻量检查。"
    },
    {
      "sceneId": "ci",
      "start": 126.972,
      "end": 132.366,
      "text": "CI 则应该跑关键命令，避免只在某个人机器上成立。"
    },
    {
      "sceneId": "ci",
      "start": 132.366,
      "end": 138.657,
      "text": "流水线不是越长越好，而是把反馈速度和风险级别匹配起来：越"
    },
    {
      "sceneId": "ci",
      "start": 138.657,
      "end": 141.129,
      "text": "早发现，修复成本越低。"
    },
    {
      "sceneId": "summary",
      "start": 141.242,
      "end": 145.081,
      "text": "这一期收一下：Formatter 统一代码长相；"
    },
    {
      "sceneId": "summary",
      "start": 145.081,
      "end": 149.08,
      "text": "Lint 检查规则和潜在问题；TypeScript"
    },
    {
      "sceneId": "summary",
      "start": 149.08,
      "end": 153.4,
      "text": "type check 守住类型边界；基础测试验证行为；"
    },
    {
      "sceneId": "summary",
      "start": 153.4,
      "end": 156.599,
      "text": "本地、提交前和 CI 应该共享关键检查。"
    },
    {
      "sceneId": "summary",
      "start": 156.599,
      "end": 162.921,
      "text": "下一期进入框架与应用架构批次，从组件化 UI 和响应式更"
    },
    {
      "sceneId": "summary",
      "start": 162.921,
      "end": 164.276,
      "text": "新模型开始。"
    }
  ]
};
