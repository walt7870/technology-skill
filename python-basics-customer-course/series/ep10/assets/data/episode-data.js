window.PY_BASICS_EPISODE = {
  "id": "ep10",
  "no": "EP10",
  "title": "模块：把脚本拆成几份文件",
  "subtitle": "脚本变长后怎样保持清楚",
  "status": "planned",
  "scenes": [
    {
      "id": "scene-01",
      "chapter": "真实问题",
      "title": "先从业务后果进入",
      "visual": "table",
      "nodes": [
        "import",
        "模块边界",
        "入口文件",
        "职责拆分"
      ],
      "narration": [
        "一个脚本里同时放读取、检查、统计和输出，后续改规则时很容易牵动无关代码。",
        "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-02",
      "chapter": "概念定位",
      "title": "把语法放回任务里",
      "visual": "concept-map",
      "nodes": [
        "import",
        "模块边界",
        "入口文件",
        "职责拆分"
      ],
      "narration": [
        "把语法放回任务里，这一段服务于“checks.py 和 report.py”。",
        "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-03",
      "chapter": "最小代码",
      "title": "只保留本集需要的动作",
      "visual": "code",
      "nodes": [
        "import",
        "模块边界",
        "入口文件",
        "职责拆分"
      ],
      "narration": [
        "只保留本集需要的动作，这一段服务于“checks.py 和 report.py”。",
        "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-04",
      "chapter": "数据流向",
      "title": "看清输入、规则和输出",
      "visual": "flow",
      "nodes": [
        "import",
        "模块边界",
        "入口文件",
        "职责拆分"
      ],
      "narration": [
        "看清输入、规则和输出，这一段服务于“checks.py 和 report.py”。",
        "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-05",
      "chapter": "常见误区",
      "title": "先避开会造成返工的写法",
      "visual": "compare",
      "nodes": [
        "import",
        "模块边界",
        "入口文件",
        "职责拆分"
      ],
      "narration": [
        "先避开会造成返工的写法，这一段服务于“checks.py 和 report.py”。",
        "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-06",
      "chapter": "实战改造",
      "title": "放回客户运营案例",
      "visual": "case",
      "nodes": [
        "import",
        "模块边界",
        "入口文件",
        "职责拆分"
      ],
      "narration": [
        "放回客户运营案例，这一段服务于“checks.py 和 report.py”。",
        "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-07",
      "chapter": "验收动作",
      "title": "做出一个能复查的结果",
      "visual": "terminal",
      "nodes": [
        "import",
        "模块边界",
        "入口文件",
        "职责拆分"
      ],
      "narration": [
        "做出一个能复查的结果，这一段服务于“checks.py 和 report.py”。",
        "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-08",
      "chapter": "收束",
      "title": "接到下一步能力",
      "visual": "roadmap",
      "nodes": [
        "checks.py 和 report.py",
        "读写 CSV 文件：进入真实表格"
      ],
      "narration": [
        "接到下一步能力，这一段服务于“checks.py 和 report.py”。",
        "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回客户名单、订单表、日报或文件处理。",
        "这一集收束到 checks.py 和 report.py，下一步进入 读写 CSV 文件：进入真实表格。"
      ]
    }
  ]
};
window.PY_BASICS_TIMELINE = {
  "duration": 203.326,
  "scenes": [
    {
      "id": "scene-01",
      "sceneIndex": 0,
      "start": 0,
      "end": 27.802,
      "duration": 27.802,
      "audioDuration": 27.552
    },
    {
      "id": "scene-02",
      "sceneIndex": 1,
      "start": 27.802,
      "end": 52.292,
      "duration": 24.49,
      "audioDuration": 24.24
    },
    {
      "id": "scene-03",
      "sceneIndex": 2,
      "start": 52.292,
      "end": 77.214,
      "duration": 24.922,
      "audioDuration": 24.672
    },
    {
      "id": "scene-04",
      "sceneIndex": 3,
      "start": 77.214,
      "end": 102.448,
      "duration": 25.234,
      "audioDuration": 24.984
    },
    {
      "id": "scene-05",
      "sceneIndex": 4,
      "start": 102.448,
      "end": 127.874,
      "duration": 25.426,
      "audioDuration": 25.176
    },
    {
      "id": "scene-06",
      "sceneIndex": 5,
      "start": 127.874,
      "end": 152.508,
      "duration": 24.634,
      "audioDuration": 24.384
    },
    {
      "id": "scene-07",
      "sceneIndex": 6,
      "start": 152.508,
      "end": 177.454,
      "duration": 24.946,
      "audioDuration": 24.696
    },
    {
      "id": "scene-08",
      "sceneIndex": 7,
      "start": 177.454,
      "end": 203.326,
      "duration": 25.872,
      "audioDuration": 25.872
    }
  ],
  "captions": [
    {
      "id": "s01_c01_1",
      "sceneIndex": 0,
      "start": 0.05,
      "end": 8.407,
      "text": "一个脚本里同时放读取、检查、统计和输出，后续改规则时很容易牵动无关代"
    },
    {
      "id": "s01_c01_2",
      "sceneIndex": 0,
      "start": 8.407,
      "end": 8.899,
      "text": "码。"
    },
    {
      "id": "s01_c02_1",
      "sceneIndex": 0,
      "start": 8.899,
      "end": 16.68,
      "text": "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回"
    },
    {
      "id": "s01_c02_2",
      "sceneIndex": 0,
      "start": 16.68,
      "end": 20.57,
      "text": "客户名单、订单表、日报或文件处理。"
    },
    {
      "id": "s01_c03",
      "sceneIndex": 0,
      "start": 20.57,
      "end": 27.486,
      "text": "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
    },
    {
      "id": "s02_c01_1",
      "sceneIndex": 1,
      "start": 27.852,
      "end": 31.793,
      "text": "把语法放回任务里，这一段服务于“checks.py 和"
    },
    {
      "id": "s02_c01_2",
      "sceneIndex": 1,
      "start": 31.793,
      "end": 33.399,
      "text": "report.py”。"
    },
    {
      "id": "s02_c02_1",
      "sceneIndex": 1,
      "start": 33.399,
      "end": 41.18,
      "text": "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回"
    },
    {
      "id": "s02_c02_2",
      "sceneIndex": 1,
      "start": 41.18,
      "end": 45.071,
      "text": "客户名单、订单表、日报或文件处理。"
    },
    {
      "id": "s02_c03",
      "sceneIndex": 1,
      "start": 45.071,
      "end": 51.986,
      "text": "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
    },
    {
      "id": "s03_c01_1",
      "sceneIndex": 2,
      "start": 52.342,
      "end": 56.67,
      "text": "只保留本集需要的动作，这一段服务于“checks.py 和"
    },
    {
      "id": "s03_c01_2",
      "sceneIndex": 2,
      "start": 56.67,
      "end": 58.311,
      "text": "report.py”。"
    },
    {
      "id": "s03_c02_1",
      "sceneIndex": 2,
      "start": 58.311,
      "end": 66.092,
      "text": "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回"
    },
    {
      "id": "s03_c02_2",
      "sceneIndex": 2,
      "start": 66.092,
      "end": 69.982,
      "text": "客户名单、订单表、日报或文件处理。"
    },
    {
      "id": "s03_c03",
      "sceneIndex": 2,
      "start": 69.982,
      "end": 76.897,
      "text": "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
    },
    {
      "id": "s04_c01_1",
      "sceneIndex": 3,
      "start": 77.264,
      "end": 81.818,
      "text": "看清输入、规则和输出，这一段服务于“checks.py 和"
    },
    {
      "id": "s04_c01_2",
      "sceneIndex": 3,
      "start": 81.818,
      "end": 83.545,
      "text": "report.py”。"
    },
    {
      "id": "s04_c02_1",
      "sceneIndex": 3,
      "start": 83.545,
      "end": 91.326,
      "text": "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回"
    },
    {
      "id": "s04_c02_2",
      "sceneIndex": 3,
      "start": 91.326,
      "end": 95.216,
      "text": "客户名单、订单表、日报或文件处理。"
    },
    {
      "id": "s04_c03",
      "sceneIndex": 3,
      "start": 95.216,
      "end": 102.132,
      "text": "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
    },
    {
      "id": "s05_c01_1",
      "sceneIndex": 4,
      "start": 102.498,
      "end": 107.243,
      "text": "先避开会造成返工的写法，这一段服务于“checks.py 和"
    },
    {
      "id": "s05_c01_2",
      "sceneIndex": 4,
      "start": 107.243,
      "end": 108.983,
      "text": "report.py”。"
    },
    {
      "id": "s05_c02_1",
      "sceneIndex": 4,
      "start": 108.983,
      "end": 116.764,
      "text": "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回"
    },
    {
      "id": "s05_c02_2",
      "sceneIndex": 4,
      "start": 116.764,
      "end": 120.654,
      "text": "客户名单、订单表、日报或文件处理。"
    },
    {
      "id": "s05_c03",
      "sceneIndex": 4,
      "start": 120.654,
      "end": 127.57,
      "text": "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
    },
    {
      "id": "s06_c01_1",
      "sceneIndex": 5,
      "start": 127.924,
      "end": 131.953,
      "text": "放回客户运营案例，这一段服务于“checks.py 和"
    },
    {
      "id": "s06_c01_2",
      "sceneIndex": 5,
      "start": 131.953,
      "end": 133.594,
      "text": "report.py”。"
    },
    {
      "id": "s06_c02_1",
      "sceneIndex": 5,
      "start": 133.594,
      "end": 141.375,
      "text": "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回"
    },
    {
      "id": "s06_c02_2",
      "sceneIndex": 5,
      "start": 141.375,
      "end": 145.265,
      "text": "客户名单、订单表、日报或文件处理。"
    },
    {
      "id": "s06_c03",
      "sceneIndex": 5,
      "start": 145.265,
      "end": 152.181,
      "text": "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
    },
    {
      "id": "s07_c01_1",
      "sceneIndex": 6,
      "start": 152.558,
      "end": 156.905,
      "text": "做出一个能复查的结果，这一段服务于“checks.py 和"
    },
    {
      "id": "s07_c01_2",
      "sceneIndex": 6,
      "start": 156.905,
      "end": 158.554,
      "text": "report.py”。"
    },
    {
      "id": "s07_c02_1",
      "sceneIndex": 6,
      "start": 158.554,
      "end": 166.335,
      "text": "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回"
    },
    {
      "id": "s07_c02_2",
      "sceneIndex": 6,
      "start": 166.335,
      "end": 170.225,
      "text": "客户名单、订单表、日报或文件处理。"
    },
    {
      "id": "s07_c03",
      "sceneIndex": 6,
      "start": 170.225,
      "end": 177.141,
      "text": "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
    },
    {
      "id": "s08_c01_1",
      "sceneIndex": 7,
      "start": 177.504,
      "end": 181.24,
      "text": "接到下一步能力，这一段服务于“checks.py 和"
    },
    {
      "id": "s08_c01_2",
      "sceneIndex": 7,
      "start": 181.24,
      "end": 182.82,
      "text": "report.py”。"
    },
    {
      "id": "s08_c02_1",
      "sceneIndex": 7,
      "start": 182.82,
      "end": 190.601,
      "text": "核心概念是 import、模块边界、入口文件、职责拆分，它们必须落回"
    },
    {
      "id": "s08_c02_2",
      "sceneIndex": 7,
      "start": 190.601,
      "end": 194.492,
      "text": "客户名单、订单表、日报或文件处理。"
    },
    {
      "id": "s08_c03_1",
      "sceneIndex": 7,
      "start": 194.492,
      "end": 200.222,
      "text": "这一集收束到 checks.py 和 report.py，下一步进入"
    },
    {
      "id": "s08_c03_2",
      "sceneIndex": 7,
      "start": 200.222,
      "end": 203.255,
      "text": ",读写 CSV 文件：进入真实表格。"
    }
  ],
  "voice": {
    "name": "zh-CN-XiaoxiaoNeural",
    "rate": "-8%",
    "pitch": "-6Hz"
  }
};
