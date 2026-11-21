export default [
  {
    "title": "工具说“失败”，下一步该改哪里？",
    "chapter": "问题与起点",
    "kind": "机制与证据",
    "source": "教学示意 · 不声称实验复现",
    "beats": [
      {
        "anchor": "一个助手要把配置文件里的",
        "type": "flow",
        "heading": "失败信息决定下一步",
        "nodes": [
          {
            "title": "任务",
            "detail": "替换配置地址",
            "tone": "green"
          },
          {
            "title": "工具",
            "detail": "只返回失败",
            "tone": "rust"
          },
          {
            "title": "助手",
            "detail": "继续猜测",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "我们把旧工具叫作稳定版本",
        "type": "flow",
        "heading": "把目标改成可检查的行为",
        "nodes": [
          {
            "title": "不存在",
            "detail": "返回路径错误",
            "tone": "rust"
          },
          {
            "title": "不匹配",
            "detail": "返回内容错误",
            "tone": "teal"
          },
          {
            "title": "不唯一",
            "detail": "拒绝直接写入",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "这里讨论的是有限范围的工",
        "type": "flow",
        "heading": "先固定系统边界",
        "nodes": [
          {
            "title": "模型",
            "detail": "冻结权重",
            "tone": "blue"
          },
          {
            "title": "改动对象",
            "detail": "文件工具",
            "tone": "green"
          },
          {
            "title": "结论",
            "detail": "限定任务范围",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "怎样把一次建议变成可追溯候选？",
    "chapter": "候选管理",
    "kind": "机制与证据",
    "source": "工程模式 · 父版本、补丁与任务记录",
    "beats": [
      {
        "anchor": "助手可以读取工具代码和公",
        "type": "flow",
        "heading": "建议先成为候选",
        "nodes": [
          {
            "title": "父版本",
            "detail": "保留稳定起点",
            "tone": "blue"
          },
          {
            "title": "补丁",
            "detail": "明确改动差异",
            "tone": "green"
          },
          {
            "title": "配置",
            "detail": "记录模型与预算",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "假设候选增加了三种错误分",
        "type": "flow",
        "heading": "开发与验收分开",
        "nodes": [
          {
            "title": "开发样例",
            "detail": "允许读取反馈",
            "tone": "green"
          },
          {
            "title": "保留任务",
            "detail": "限制答案泄露",
            "tone": "blue"
          },
          {
            "title": "轮换",
            "detail": "避免反复适应",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "补丁还没有运行时，只能说",
        "type": "flow",
        "heading": "提出候选还不等于改进",
        "nodes": [
          {
            "title": "建议",
            "detail": "有修改理由",
            "tone": "teal"
          },
          {
            "title": "运行",
            "detail": "还需验证",
            "tone": "rust"
          },
          {
            "title": "验收",
            "detail": "外部证据",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "沙箱究竟要限制什么？",
    "chapter": "执行边界",
    "kind": "机制与证据",
    "source": "工程模式 · 权限、网络、时间与资源",
    "beats": [
      {
        "anchor": "候选进入一个隔离的临时工",
        "type": "flow",
        "heading": "隔离靠执行权限",
        "nodes": [
          {
            "title": "临时目录",
            "detail": "测试文件",
            "tone": "green"
          },
          {
            "title": "凭据",
            "detail": "不进入候选",
            "tone": "rust"
          },
          {
            "title": "评测器",
            "detail": "候选不可改",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "运行还要有时间、内存、调",
        "type": "flow",
        "heading": "预算也是实验条件",
        "nodes": [
          {
            "title": "时间",
            "detail": "到限即停止",
            "tone": "rust"
          },
          {
            "title": "调用",
            "detail": "次数固定",
            "tone": "teal"
          },
          {
            "title": "资源",
            "detail": "内存与费用",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "沙箱失败时，外部控制程序",
        "type": "flow",
        "heading": "控制程序在候选之外",
        "nodes": [
          {
            "title": "候选",
            "detail": "执行受限",
            "tone": "green"
          },
          {
            "title": "控制程序",
            "detail": "终止与记录",
            "tone": "blue"
          },
          {
            "title": "上线",
            "detail": "另做审查",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "通过测试就能替换稳定版本吗？",
    "chapter": "外部验收",
    "kind": "机制与证据",
    "source": "教学示意 · 新功能、回归与成本",
    "beats": [
      {
        "anchor": "外部评测至少检查三件事。",
        "type": "flow",
        "heading": "验收需要三条证据",
        "nodes": [
          {
            "title": "新功能",
            "detail": "错误分类正确",
            "tone": "green"
          },
          {
            "title": "旧功能",
            "detail": "没有回归",
            "tone": "blue"
          },
          {
            "title": "成本",
            "detail": "保持可接受",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "为了公平比较，旧版本和候",
        "type": "flow",
        "heading": "比较条件保持一致",
        "nodes": [
          {
            "title": "相同任务",
            "detail": "前后对照",
            "tone": "blue"
          },
          {
            "title": "固定预算",
            "detail": "模型与次数",
            "tone": "teal"
          },
          {
            "title": "重复运行",
            "detail": "报告波动",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "通过的候选也不必立刻替换",
        "type": "flow",
        "heading": "验收与部署是两道门",
        "nodes": [
          {
            "title": "通过候选",
            "detail": "有限范围使用",
            "tone": "green"
          },
          {
            "title": "真实输入",
            "detail": "继续观察",
            "tone": "teal"
          },
          {
            "title": "异常",
            "detail": "回退旧版本",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "第二轮怎样体现递归回流？",
    "chapter": "递归证据",
    "kind": "机制与证据",
    "source": "机制示意 · 详细反馈参与后续候选",
    "beats": [
      {
        "anchor": "第一轮之后，新的工具可以",
        "type": "flow",
        "heading": "第二轮读取第一轮改动",
        "nodes": [
          {
            "title": "新诊断",
            "detail": "匹配两次",
            "tone": "teal"
          },
          {
            "title": "新决策",
            "detail": "按配置键定位",
            "tone": "green"
          },
          {
            "title": "新候选",
            "detail": "再次外部验收",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "但是回流发生，不代表收益",
        "type": "flow",
        "heading": "回流与收益分别检查",
        "nodes": [
          {
            "title": "调用记录",
            "detail": "证明使用反馈",
            "tone": "teal"
          },
          {
            "title": "新任务",
            "detail": "检查泛化",
            "tone": "blue"
          },
          {
            "title": "对照条件",
            "detail": "检查额外收益",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "版本档案保存通过和失败的",
        "type": "flow",
        "heading": "档案记录路径与失败",
        "nodes": [
          {
            "title": "可靠版本",
            "detail": "可重新探索",
            "tone": "green"
          },
          {
            "title": "失败记录",
            "detail": "避免相同错误",
            "tone": "rust"
          },
          {
            "title": "记忆输入",
            "detail": "不授予新权限",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "开发者怎样开始，何时应该停止？",
    "chapter": "实践选择",
    "kind": "机制与证据",
    "source": "工程建议 · 范围有限且可回滚",
    "beats": [
      {
        "anchor": "一个合适的起点，是行为清",
        "type": "flow",
        "heading": "先选择可验收对象",
        "nodes": [
          {
            "title": "小工具",
            "detail": "边界清楚",
            "tone": "green"
          },
          {
            "title": "测试",
            "detail": "可以自动检查",
            "tone": "blue"
          },
          {
            "title": "预算",
            "detail": "先设停止条件",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "循环必须有停止条件。连续",
        "type": "flow",
        "heading": "没有收益就停止",
        "nodes": [
          {
            "title": "无可靠收益",
            "detail": "停止探索",
            "tone": "rust"
          },
          {
            "title": "越权与异常",
            "detail": "立即隔离",
            "tone": "blue"
          },
          {
            "title": "总成本",
            "detail": "决定是否值得",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "判断一个循环是否成立，沿",
        "type": "flow",
        "heading": "让每个环节留下证据",
        "nodes": [
          {
            "title": "改动",
            "detail": "补丁与父版本",
            "tone": "green"
          },
          {
            "title": "验收",
            "detail": "结果和成本",
            "tone": "blue"
          },
          {
            "title": "回流",
            "detail": "第二轮调用",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  }
];
