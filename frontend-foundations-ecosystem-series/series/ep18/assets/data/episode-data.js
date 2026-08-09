window.FRONTEND_EPISODE = {
  "title": "TypeScript 静态类型系统：推断、收窄、泛型与类型擦除",
  "duration": 183,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 TypeScript、JavaScript、type inference、narrowing、generic、type erasure、tsc 等术语原始拼写。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "TypeScript 把一部分错误提前到运行前",
      "kicker": "TypeScript",
      "nav": "本期内容",
      "start": 0,
      "end": 28.344,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "源码",
            "text": "写 TS"
          },
          {
            "title": "检查",
            "text": "tsc 发现类型问题"
          },
          {
            "title": "擦除",
            "text": "类型不进入运行时"
          },
          {
            "title": "运行",
            "text": "浏览器执行 JS"
          }
        ]
      }
    },
    {
      "id": "inference",
      "title": "类型推断让常见变量不必反复标注",
      "kicker": "type inference",
      "nav": "类型推断",
      "start": 28.344,
      "end": 52.92,
      "visual": {
        "type": "code",
        "code": "const userName = \"Ada\";\n\nfunction add(a: number, b: number) {\n  return a + b;\n}",
        "title": "推断与边界",
        "points": [
          "变量类型可由初始值推断。",
          "参数边界适合明确标注。",
          "返回值可从表达式推断。"
        ]
      }
    },
    {
      "id": "narrowing",
      "title": "类型收窄让分支里的值更具体",
      "kicker": "narrowing",
      "nav": "类型收窄",
      "start": 52.92,
      "end": 76.248,
      "visual": {
        "type": "code",
        "code": "function print(value: string | number) {\n  if (typeof value === \"string\") {\n    console.log(value.toUpperCase());\n  }\n}",
        "title": "分支里的类型更具体",
        "points": [
          "进入 if 后 value 是 string。",
          "静态检查跟随运行时判断。"
        ]
      }
    },
    {
      "id": "generic",
      "title": "泛型描述可复用结构里的类型关系",
      "kicker": "generic",
      "nav": "泛型",
      "start": 76.248,
      "end": 101.256,
      "visual": {
        "type": "code",
        "code": "function identity<T>(value: T): T {\n  return value;\n}\n\nconst n = identity(42);",
        "title": "保留类型关系",
        "points": [
          "T 由调用位置决定。",
          "输入和输出保持同一类型。"
        ]
      }
    },
    {
      "id": "shape",
      "title": "interface 和 type 都能表达数据形状",
      "kicker": "interface / type",
      "nav": "数据形状",
      "start": 101.256,
      "end": 128.976,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "required",
            "text": "必须出现的字段。",
            "tag": "field"
          },
          {
            "title": "optional",
            "text": "可能不存在的字段。",
            "tag": "?"
          },
          {
            "title": "union",
            "text": "限定状态取值。",
            "tag": "|"
          }
        ]
      }
    },
    {
      "id": "erasure",
      "title": "类型检查发生在运行前，类型会被擦除",
      "kicker": "type erasure",
      "nav": "类型擦除",
      "start": 128.976,
      "end": 156.096,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "TS 类型",
            "text": "开发期检查"
          },
          {
            "title": "编译",
            "text": "类型被移除"
          },
          {
            "title": "JS 运行",
            "text": "真实数据仍要校验"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "TypeScript 是运行前的安全网，不是运行时魔法",
      "kicker": "下一期：Node 与包管理",
      "nav": "整体总结",
      "start": 156.096,
      "end": 183,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "提前发现",
            "text": "运行前诊断。",
            "tag": "check"
          },
          {
            "title": "表达边界",
            "text": "数据和函数形状。",
            "tag": "type"
          },
          {
            "title": "不替代校验",
            "text": "外部数据仍需验证。",
            "tag": "runtime"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 2.228,
      "text": "这一期进入 TypeScript。"
    },
    {
      "sceneId": "overview",
      "start": 2.228,
      "end": 7.347,
      "text": "我们会看类型推断怎样减少标注，类型收窄怎样让分支里的代码"
    },
    {
      "sceneId": "overview",
      "start": 7.347,
      "end": 12.466,
      "text": "更安全，泛型怎样描述可复用结构，接口和类型别名怎样表达数"
    },
    {
      "sceneId": "overview",
      "start": 12.466,
      "end": 17.585,
      "text": "据形状，以及类型擦除为什么说明 TypeScript 最"
    },
    {
      "sceneId": "overview",
      "start": 17.585,
      "end": 21.241,
      "text": "终仍然变成 JavaScript 运行。"
    },
    {
      "sceneId": "overview",
      "start": 21.241,
      "end": 28.292,
      "text": "理解这条边界，后面看工程化诊断和框架类型才不会迷糊。"
    },
    {
      "sceneId": "inference",
      "start": 28.394,
      "end": 31.686,
      "text": "TypeScript 不要求每个地方都写类型。"
    },
    {
      "sceneId": "inference",
      "start": 31.686,
      "end": 36.069,
      "text": "给变量赋一个字符串，它会推断出 string；"
    },
    {
      "sceneId": "inference",
      "start": 36.069,
      "end": 39.118,
      "text": "函数返回数字，它也能推断返回值。"
    },
    {
      "sceneId": "inference",
      "start": 39.118,
      "end": 43.775,
      "text": "好的类型标注通常放在边界上，比如函数参数、"
    },
    {
      "sceneId": "inference",
      "start": 43.775,
      "end": 47.324,
      "text": "接口数据、外部 API 返回值。"
    },
    {
      "sceneId": "inference",
      "start": 47.324,
      "end": 52.841,
      "text": "内部局部变量可以更多依赖推断，让代码保持清爽。"
    },
    {
      "sceneId": "narrowing",
      "start": 52.97,
      "end": 56.954,
      "text": "当一个值可能是 string 或 number，"
    },
    {
      "sceneId": "narrowing",
      "start": 56.954,
      "end": 59.278,
      "text": "直接调用字符串方法会有风险。"
    },
    {
      "sceneId": "narrowing",
      "start": 59.278,
      "end": 63.694,
      "text": "用 typeof、in、判空或自定义守卫判断之后，"
    },
    {
      "sceneId": "narrowing",
      "start": 63.694,
      "end": 68.816,
      "text": "TypeScript 会在分支里把类型收窄到更具体的范围。"
    },
    {
      "sceneId": "narrowing",
      "start": 68.816,
      "end": 75.26,
      "text": "类型收窄的意义，是让代码里的运行时判断和编辑器里的静态信"
    },
    {
      "sceneId": "narrowing",
      "start": 75.26,
      "end": 76.18,
      "text": "息对齐。"
    },
    {
      "sceneId": "generic",
      "start": 76.298,
      "end": 80.444,
      "text": "数组、Promise、请求函数、组件 props，"
    },
    {
      "sceneId": "generic",
      "start": 80.444,
      "end": 84.59,
      "text": "经常需要表达“传进来什么类型，返回也是什么类型”。"
    },
    {
      "sceneId": "generic",
      "start": 84.59,
      "end": 88.544,
      "text": "泛型用一个类型参数保存这种关系。"
    },
    {
      "sceneId": "generic",
      "start": 88.544,
      "end": 91.4,
      "text": "比如 identity<T> 接收 T，"
    },
    {
      "sceneId": "generic",
      "start": 91.4,
      "end": 95.398,
      "text": "返回 T；fetchJson<T> 表示请求结果应该符合"
    },
    {
      "sceneId": "generic",
      "start": 95.398,
      "end": 96.112,
      "text": "某个结构。"
    },
    {
      "sceneId": "generic",
      "start": 96.112,
      "end": 101.193,
      "text": "泛型用得好，公共函数就既灵活又安全。"
    },
    {
      "sceneId": "shape",
      "start": 101.306,
      "end": 106.527,
      "text": "前端经常处理接口返回、表单数据和组件参数。"
    },
    {
      "sceneId": "shape",
      "start": 106.527,
      "end": 110.318,
      "text": "interface 和 type 都能描述对象形状。"
    },
    {
      "sceneId": "shape",
      "start": 110.318,
      "end": 114.415,
      "text": "很多团队用 interface 表示可扩展对象，"
    },
    {
      "sceneId": "shape",
      "start": 114.415,
      "end": 118.511,
      "text": "用 type 表示联合类型、工具类型和组合类型。"
    },
    {
      "sceneId": "shape",
      "start": 118.511,
      "end": 125.134,
      "text": "关键不是争哪个更高级，而是让数据边界清楚：哪些字段必填，"
    },
    {
      "sceneId": "shape",
      "start": 125.134,
      "end": 128.919,
      "text": "哪些可选，哪些值只能取固定集合。"
    },
    {
      "sceneId": "erasure",
      "start": 129.026,
      "end": 132.075,
      "text": "TypeScript 编译后会移除类型标注，"
    },
    {
      "sceneId": "erasure",
      "start": 132.075,
      "end": 134.016,
      "text": "输出 JavaScript。"
    },
    {
      "sceneId": "erasure",
      "start": 134.016,
      "end": 138.968,
      "text": "也就是说，类型系统能帮你在运行前发现很多错误，"
    },
    {
      "sceneId": "erasure",
      "start": 138.968,
      "end": 143.704,
      "text": "但它不会自动验证线上接口真的返回了正确数据。"
    },
    {
      "sceneId": "erasure",
      "start": 143.704,
      "end": 149.601,
      "text": "外部输入、用户输入和网络响应，仍然需要运行时校验。"
    },
    {
      "sceneId": "erasure",
      "start": 149.601,
      "end": 156.027,
      "text": "把静态类型和运行时校验分清，是写可靠前端的基本功。"
    },
    {
      "sceneId": "summary",
      "start": 156.146,
      "end": 160.868,
      "text": "这一期收一下：类型推断减少重复标注；类型收窄让判断后的代"
    },
    {
      "sceneId": "summary",
      "start": 160.868,
      "end": 165.421,
      "text": "码更安全；泛型表达输入和输出的关系；interface"
    },
    {
      "sceneId": "summary",
      "start": 165.421,
      "end": 169.3,
      "text": "和 type 描述数据形状；类型擦除提醒我们，"
    },
    {
      "sceneId": "summary",
      "start": 169.3,
      "end": 174.022,
      "text": "TypeScript 最终会变成 JavaScript。"
    },
    {
      "sceneId": "summary",
      "start": 174.022,
      "end": 177.944,
      "text": "下一期看 Node.js、npm、pnpm、"
    },
    {
      "sceneId": "summary",
      "start": 177.944,
      "end": 182.935,
      "text": "依赖树和 lockfile，理解前端项目的依赖从哪里来。"
    }
  ]
};
