export default {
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
