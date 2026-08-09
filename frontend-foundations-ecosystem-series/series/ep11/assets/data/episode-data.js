window.FRONTEND_EPISODE = {
  "title": "JavaScript 语言基础：值、函数、对象与作用域",
  "duration": 182.16,
  "voice": {
    "provider": "Edge TTS",
    "voice": "zh-CN-YunjianNeural",
    "rate": "-8%",
    "pitch": "-10Hz",
    "pronunciation": "保留 JavaScript、value、function、object、scope、closure、this、prototype、Promise 等术语原始拼写，生成后人工复核。"
  },
  "scenes": [
    {
      "id": "overview",
      "title": "JavaScript 负责页面里的逻辑和状态变化",
      "kicker": "value / function / object",
      "nav": "本期内容",
      "start": 0,
      "end": 24.888,
      "visual": {
        "type": "flow",
        "steps": [
          {
            "title": "值",
            "text": "数据进入程序"
          },
          {
            "title": "函数",
            "text": "逻辑处理数据"
          },
          {
            "title": "对象",
            "text": "组织状态和行为"
          },
          {
            "title": "作用域",
            "text": "决定变量可见性"
          }
        ]
      }
    },
    {
      "id": "values",
      "title": "值有类型，变量只是绑定名字",
      "kicker": "number / string / boolean",
      "nav": "值与类型",
      "start": 24.888,
      "end": 51.768,
      "visual": {
        "type": "compare",
        "items": [
          {
            "title": "原始值",
            "text": "数字、字符串、布尔值更像不可变数据。",
            "tag": "primitive"
          },
          {
            "title": "对象值",
            "text": "数组、函数、普通对象通过引用访问。",
            "tag": "reference"
          }
        ]
      }
    },
    {
      "id": "functions",
      "title": "函数把输入变成输出，也能保留上下文",
      "kicker": "function / return",
      "nav": "函数",
      "start": 51.768,
      "end": 77.736,
      "visual": {
        "type": "code",
        "code": "function formatPrice(value) {\n  return \"¥\" + value.toFixed(2);\n}\n\nbutton.addEventListener(\"click\", onClick);",
        "title": "函数是一等值",
        "points": [
          "可以命名后调用。",
          "可以作为回调传递。",
          "执行时才读取当前输入。"
        ]
      }
    },
    {
      "id": "objects",
      "title": "对象把相关数据和行为放在一起",
      "kicker": "object / array",
      "nav": "对象",
      "start": 77.736,
      "end": 103.656,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "plain object",
            "text": "用键值组织业务数据。",
            "tag": "data"
          },
          {
            "title": "array",
            "text": "用顺序组织列表。",
            "tag": "list"
          },
          {
            "title": "function",
            "text": "既能调用，也能被传递。",
            "tag": "callable"
          }
        ]
      }
    },
    {
      "id": "scope",
      "title": "作用域决定变量从哪里找",
      "kicker": "scope / closure",
      "nav": "作用域",
      "start": 103.656,
      "end": 131.592,
      "visual": {
        "type": "code",
        "code": "function createCounter() {\n  let count = 0;\n  return function add() {\n    count++;\n    return count;\n  };\n}",
        "title": "闭包",
        "points": [
          "add 记住外层 count。",
          "count 不在全局暴露。",
          "多次调用共享同一环境。"
        ]
      }
    },
    {
      "id": "this_proto",
      "title": "this 看调用方式，prototype 负责共享能力",
      "kicker": "this / prototype",
      "nav": "this 与原型",
      "start": 131.592,
      "end": 157.608,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "this",
            "text": "和函数怎么被调用有关。",
            "tag": "call site"
          },
          {
            "title": "arrow",
            "text": "捕获外层 this。",
            "tag": "lexical"
          },
          {
            "title": "prototype",
            "text": "共享方法和查找链。",
            "tag": "lookup"
          }
        ]
      }
    },
    {
      "id": "summary",
      "title": "JavaScript 的核心是值、函数和作用域",
      "kicker": "下一期：DOM",
      "nav": "整体总结",
      "start": 157.608,
      "end": 182.16,
      "visual": {
        "type": "cards",
        "cards": [
          {
            "title": "值",
            "text": "类型和引用。",
            "tag": "value"
          },
          {
            "title": "函数",
            "text": "调用和回调。",
            "tag": "function"
          },
          {
            "title": "作用域",
            "text": "变量查找和闭包。",
            "tag": "scope"
          }
        ]
      }
    }
  ],
  "captions": [
    {
      "sceneId": "overview",
      "start": 0.05,
      "end": 3.315,
      "text": "这一期看 JavaScript 语言基础。"
    },
    {
      "sceneId": "overview",
      "start": 3.315,
      "end": 7.566,
      "text": "我们会讲值和类型、变量绑定、函数调用、对象组织、"
    },
    {
      "sceneId": "overview",
      "start": 7.566,
      "end": 10.932,
      "text": "作用域和闭包，再简单点到 this 和"
    },
    {
      "sceneId": "overview",
      "start": 10.932,
      "end": 12.703,
      "text": "prototype。"
    },
    {
      "sceneId": "overview",
      "start": 12.703,
      "end": 16.358,
      "text": "重点不是背语法清单，而是建立一条思路："
    },
    {
      "sceneId": "overview",
      "start": 16.358,
      "end": 20.975,
      "text": "JavaScript 程序就是值在函数之间流动，"
    },
    {
      "sceneId": "overview",
      "start": 20.975,
      "end": 24.823,
      "text": "状态在对象里组织，变量访问由作用域决定。"
    },
    {
      "sceneId": "values",
      "start": 24.938,
      "end": 28.397,
      "text": "JavaScript 里的值有类型，比如 number、"
    },
    {
      "sceneId": "values",
      "start": 28.397,
      "end": 30.868,
      "text": "string、boolean、null、"
    },
    {
      "sceneId": "values",
      "start": 30.868,
      "end": 33.832,
      "text": "undefined、symbol、bigint，"
    },
    {
      "sceneId": "values",
      "start": 33.832,
      "end": 34.697,
      "text": "还有对象类型。"
    },
    {
      "sceneId": "values",
      "start": 34.697,
      "end": 38.474,
      "text": "let 和 const 创建的是名字到值的绑定。"
    },
    {
      "sceneId": "values",
      "start": 38.474,
      "end": 43.23,
      "text": "原始值通常按值理解，对象值按引用理解。"
    },
    {
      "sceneId": "values",
      "start": 43.23,
      "end": 48.439,
      "text": "很多新手问题，比如对象改了以后另一个变量也变了，"
    },
    {
      "sceneId": "values",
      "start": 48.439,
      "end": 51.695,
      "text": "根源就是没区分变量名和对象值。"
    },
    {
      "sceneId": "functions",
      "start": 51.818,
      "end": 56.238,
      "text": "函数接收参数，执行语句，返回结果。"
    },
    {
      "sceneId": "functions",
      "start": 56.238,
      "end": 62.365,
      "text": "它可以作为值传递给另一个函数，也可以被存在对象里作为方法。"
    },
    {
      "sceneId": "functions",
      "start": 62.365,
      "end": 67.444,
      "text": "回调、事件监听、数组 map 和 Promise 都离不"
    },
    {
      "sceneId": "functions",
      "start": 67.444,
      "end": 69.621,
      "text": "开函数是一等值这个特性。"
    },
    {
      "sceneId": "functions",
      "start": 69.621,
      "end": 75.643,
      "text": "写前端时，很多问题其实是在问：这段逻辑什么时候被调用，"
    },
    {
      "sceneId": "functions",
      "start": 75.643,
      "end": 77.651,
      "text": "调用时拿到哪些值。"
    },
    {
      "sceneId": "objects",
      "start": 77.786,
      "end": 82.128,
      "text": "对象是键和值的集合，数组是有顺序的对象，"
    },
    {
      "sceneId": "objects",
      "start": 82.128,
      "end": 84.95,
      "text": "函数本身也可以被当成对象。"
    },
    {
      "sceneId": "objects",
      "start": 84.95,
      "end": 88.803,
      "text": "前端项目里的用户信息、组件 props、"
    },
    {
      "sceneId": "objects",
      "start": 88.803,
      "end": 93.619,
      "text": "请求配置、DOM 节点引用，都是对象模型的一部分。"
    },
    {
      "sceneId": "objects",
      "start": 93.619,
      "end": 99.555,
      "text": "理解对象以后，再看解构、展开、浅拷贝和不可变更新，"
    },
    {
      "sceneId": "objects",
      "start": 99.555,
      "end": 103.591,
      "text": "才知道它们真正改变的是哪一层引用。"
    },
    {
      "sceneId": "scope",
      "start": 103.706,
      "end": 106.55,
      "text": "JavaScript 使用词法作用域。"
    },
    {
      "sceneId": "scope",
      "start": 106.55,
      "end": 111.237,
      "text": "函数在哪里定义，就能记住那里的外层变量。"
    },
    {
      "sceneId": "scope",
      "start": 111.237,
      "end": 117.276,
      "text": "闭包不是神秘技巧，它只是函数和它能访问的外部环境一起被保"
    },
    {
      "sceneId": "scope",
      "start": 117.276,
      "end": 118.139,
      "text": "留下来。"
    },
    {
      "sceneId": "scope",
      "start": 118.139,
      "end": 123.159,
      "text": "事件回调、计时器、模块私有变量和 React Hooks"
    },
    {
      "sceneId": "scope",
      "start": 123.159,
      "end": 124.593,
      "text": "都大量依赖闭包。"
    },
    {
      "sceneId": "scope",
      "start": 124.593,
      "end": 131.522,
      "text": "调试闭包问题时，要看函数定义位置，而不是只看调用位置。"
    },
    {
      "sceneId": "this_proto",
      "start": 131.642,
      "end": 136.65,
      "text": "this 的值主要由调用方式决定：作为对象方法调用、"
    },
    {
      "sceneId": "this_proto",
      "start": 136.65,
      "end": 141.658,
      "text": "普通函数调用、构造调用、箭头函数捕获外层 this，"
    },
    {
      "sceneId": "this_proto",
      "start": 141.658,
      "end": 142.814,
      "text": "结果都不同。"
    },
    {
      "sceneId": "this_proto",
      "start": 142.814,
      "end": 146.225,
      "text": "prototype 则让多个对象共享方法。"
    },
    {
      "sceneId": "this_proto",
      "start": 146.225,
      "end": 151.449,
      "text": "现代前端更多使用 class、模块和函数式写法，"
    },
    {
      "sceneId": "this_proto",
      "start": 151.449,
      "end": 157.543,
      "text": "但浏览器对象、数组方法和很多库的底层，仍然离不开原型链。"
    },
    {
      "sceneId": "summary",
      "start": 157.658,
      "end": 162.588,
      "text": "这一期把 JavaScript 语言基础收一下：值有类型，"
    },
    {
      "sceneId": "summary",
      "start": 162.588,
      "end": 165.988,
      "text": "变量是绑定；函数是一等值，负责组织逻辑；"
    },
    {
      "sceneId": "summary",
      "start": 165.988,
      "end": 169.389,
      "text": "对象组织状态；作用域和闭包决定变量访问；"
    },
    {
      "sceneId": "summary",
      "start": 169.389,
      "end": 174.319,
      "text": "this 和 prototype 补上调用方式和共享能力。"
    },
    {
      "sceneId": "summary",
      "start": 174.319,
      "end": 178.389,
      "text": "下一期把 JavaScript 放回浏览器里，"
    },
    {
      "sceneId": "summary",
      "start": 178.389,
      "end": 182.105,
      "text": "看 DOM 怎样让脚本读取和修改页面结构。"
    }
  ]
};
