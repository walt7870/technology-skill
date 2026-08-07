export default {
  "id": "ep21",
  "no": "EP21",
  "title": "调用 API：从系统拿客户数据",
  "subtitle": "接口返回结果怎样进入检查流程",
  "status": "planned",
  "scenes": [
    {
      "id": "scene-01",
      "chapter": "真实问题",
      "title": "先从业务后果进入",
      "visual": "table",
      "nodes": [
        "HTTP",
        "headers",
        "status code",
        "JSON",
        "超时"
      ],
      "narration": [
        "客户数据来自 CRM 接口，不再手工导出，脚本要看状态码、解析 JSON，并保护访问凭证。",
        "核心概念是 HTTP、headers、status code、JSON、超时，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-02",
      "chapter": "概念定位",
      "title": "把语法放回任务里",
      "visual": "concept-map",
      "nodes": [
        "HTTP",
        "headers",
        "status code",
        "JSON",
        "超时"
      ],
      "narration": [
        "把语法放回任务里，这一段服务于“拉取客户接口样例”。",
        "核心概念是 HTTP、headers、status code、JSON、超时，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-03",
      "chapter": "最小代码",
      "title": "只保留本集需要的动作",
      "visual": "code",
      "nodes": [
        "HTTP",
        "headers",
        "status code",
        "JSON",
        "超时"
      ],
      "narration": [
        "只保留本集需要的动作，这一段服务于“拉取客户接口样例”。",
        "核心概念是 HTTP、headers、status code、JSON、超时，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-04",
      "chapter": "数据流向",
      "title": "看清输入、规则和输出",
      "visual": "flow",
      "nodes": [
        "HTTP",
        "headers",
        "status code",
        "JSON",
        "超时"
      ],
      "narration": [
        "看清输入、规则和输出，这一段服务于“拉取客户接口样例”。",
        "核心概念是 HTTP、headers、status code、JSON、超时，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-05",
      "chapter": "常见误区",
      "title": "先避开会造成返工的写法",
      "visual": "compare",
      "nodes": [
        "HTTP",
        "headers",
        "status code",
        "JSON",
        "超时"
      ],
      "narration": [
        "先避开会造成返工的写法，这一段服务于“拉取客户接口样例”。",
        "核心概念是 HTTP、headers、status code、JSON、超时，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-06",
      "chapter": "实战改造",
      "title": "放回客户运营案例",
      "visual": "case",
      "nodes": [
        "HTTP",
        "headers",
        "status code",
        "JSON",
        "超时"
      ],
      "narration": [
        "放回客户运营案例，这一段服务于“拉取客户接口样例”。",
        "核心概念是 HTTP、headers、status code、JSON、超时，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-07",
      "chapter": "验收动作",
      "title": "做出一个能复查的结果",
      "visual": "terminal",
      "nodes": [
        "HTTP",
        "headers",
        "status code",
        "JSON",
        "超时"
      ],
      "narration": [
        "做出一个能复查的结果，这一段服务于“拉取客户接口样例”。",
        "核心概念是 HTTP、headers、status code、JSON、超时，它们必须落回客户名单、订单表、日报或文件处理。",
        "运行示例后，输出要能被客户复查，而不是只证明代码没有报错。"
      ]
    },
    {
      "id": "scene-08",
      "chapter": "收束",
      "title": "接到下一步能力",
      "visual": "roadmap",
      "nodes": [
        "拉取客户接口样例",
        "批量文件自动化：处理整个文件夹"
      ],
      "narration": [
        "接到下一步能力，这一段服务于“拉取客户接口样例”。",
        "核心概念是 HTTP、headers、status code、JSON、超时，它们必须落回客户名单、订单表、日报或文件处理。",
        "这一集收束到 拉取客户接口样例，下一步进入 批量文件自动化：处理整个文件夹。"
      ]
    }
  ]
};
