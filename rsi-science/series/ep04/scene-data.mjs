export default [
  {
    "title": "三个“自己改自己”，为什么不能混为一谈？",
    "chapter": "比较坐标",
    "kind": "机制与证据",
    "source": "来源：Self-Refine / AlphaEvolve / DGM",
    "beats": [
      {
        "anchor": "三段演示都可能被描述成自",
        "type": "compare",
        "heading": "同一口号对应不同对象",
        "nodes": [
          {
            "title": "Self-Refine",
            "detail": "修订当前输出",
            "tone": "teal"
          },
          {
            "title": "AlphaEvolve",
            "detail": "搜索候选程序",
            "tone": "green"
          },
          {
            "title": "DGM",
            "detail": "修改 Agent 代码",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "比较时使用三个坐标。到底",
        "type": "flow",
        "heading": "按机制比较证据",
        "nodes": [
          {
            "title": "对象",
            "detail": "变化的位置",
            "tone": "green"
          },
          {
            "title": "验收",
            "detail": "判断依据",
            "tone": "blue"
          },
          {
            "title": "回流",
            "detail": "下一轮如何用",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "研究结果还依赖模型、数据",
        "type": "flow",
        "heading": "结果总带着实验条件",
        "nodes": [
          {
            "title": "任务",
            "detail": "有适用范围",
            "tone": "green"
          },
          {
            "title": "预算",
            "detail": "影响成绩",
            "tone": "rust"
          },
          {
            "title": "证据",
            "detail": "论文与官方报告",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "Self-Refine 到底改了什么？",
    "chapter": "输出修订",
    "kind": "机制与证据",
    "source": "Self-Refine §2 / §6 · 无需额外训练",
    "beats": [
      {
        "anchor": "Self-Refine ",
        "type": "flow",
        "heading": "生成、反馈、修订",
        "nodes": [
          {
            "title": "生成",
            "detail": "形成初稿",
            "tone": "green"
          },
          {
            "title": "反馈",
            "detail": "指出不足",
            "tone": "teal"
          },
          {
            "title": "修订",
            "detail": "更新输出",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "同一个模型可以承担生成、",
        "type": "flow",
        "heading": "自反馈可能重复同一错误",
        "nodes": [
          {
            "title": "生成模型",
            "detail": "可能缺少知识",
            "tone": "rust"
          },
          {
            "title": "自反馈",
            "detail": "不保证纠错",
            "tone": "teal"
          },
          {
            "title": "外部检查",
            "detail": "检验事实与行为",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "因此它能支持的结论，是迭",
        "type": "compare",
        "heading": "收益限定在输出和任务",
        "nodes": [
          {
            "title": "当前答案",
            "detail": "可以改善",
            "tone": "green"
          },
          {
            "title": "持久能力",
            "detail": "不能直接推出",
            "tone": "blue"
          },
          {
            "title": "递归增强",
            "detail": "还需要证据",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "AlphaEvolve 为什么需要自动评测？",
    "chapter": "程序搜索",
    "kind": "机制与证据",
    "source": "Google DeepMind 官方介绍 · 开发方报告",
    "beats": [
      {
        "anchor": "AlphaEvolve ",
        "type": "flow",
        "heading": "候选接受自动评测",
        "nodes": [
          {
            "title": "起始程序",
            "detail": "人定义问题",
            "tone": "blue"
          },
          {
            "title": "候选修改",
            "detail": "模型提出",
            "tone": "teal"
          },
          {
            "title": "自动评测",
            "detail": "正确性与指标",
            "tone": "green"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "程序库把候选代码和评测反",
        "type": "flow",
        "heading": "程序库支持后续搜索",
        "nodes": [
          {
            "title": "程序库",
            "detail": "代码与反馈",
            "tone": "green"
          },
          {
            "title": "下一轮",
            "detail": "选择历史候选",
            "tone": "teal"
          },
          {
            "title": "模型权重",
            "detail": "不能据此推断更新",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "开发方报告了计算优化等应",
        "type": "flow",
        "heading": "适用性依赖评测质量",
        "nodes": [
          {
            "title": "可运行目标",
            "detail": "容易形成反馈",
            "tone": "green"
          },
          {
            "title": "模糊目标",
            "detail": "验收更困难",
            "tone": "rust"
          },
          {
            "title": "报告边界",
            "detail": "具体应用条件",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "DGM 怎样修改自己的 Agent？",
    "chapter": "系统代码",
    "kind": "机制与证据",
    "source": "DGM v3 §3–§4 · 基础模型冻结",
    "beats": [
      {
        "anchor": "DGM，也就是 Darw",
        "type": "flow",
        "heading": "变化发生在 Agent 代码",
        "nodes": [
          {
            "title": "基础模型",
            "detail": "冻结",
            "tone": "blue"
          },
          {
            "title": "智能体代码",
            "detail": "工具与流程变化",
            "tone": "green"
          },
          {
            "title": "外部流程",
            "detail": "负责搜索与评测",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "档案不只保存当前最高分版",
        "type": "flow",
        "heading": "历史版本可以再次探索",
        "nodes": [
          {
            "title": "历史档案",
            "detail": "多条探索路径",
            "tone": "teal"
          },
          {
            "title": "父版本",
            "detail": "不只取最新",
            "tone": "green"
          },
          {
            "title": "新候选",
            "detail": "仍需外部评测",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "论文在所选的二百道 SW",
        "type": "compare",
        "heading": "数字必须连同边界阅读",
        "nodes": [
          {
            "title": "初始系统",
            "detail": "20%",
            "tone": "teal"
          },
          {
            "title": "最佳发现",
            "detail": "50%",
            "tone": "green"
          },
          {
            "title": "限定范围",
            "detail": "所选 200 道任务",
            "tone": "blue"
          }
        ],
        "note": "论文报告 · 不是通用能力分数",
        "feedback": ""
      }
    ]
  },
  {
    "title": "成绩上升还缺哪些证明？",
    "chapter": "证据强度",
    "kind": "机制与证据",
    "source": "机制分析 · 回流、泛化与消融",
    "beats": [
      {
        "anchor": "三条路线都可能产生更好的",
        "type": "compare",
        "heading": "更好需要明确对象",
        "nodes": [
          {
            "title": "输出收益",
            "detail": "当前任务",
            "tone": "teal"
          },
          {
            "title": "程序收益",
            "detail": "目标指标",
            "tone": "green"
          },
          {
            "title": "系统收益",
            "detail": "特定任务范围",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "还要排除更大预算、重复适",
        "type": "flow",
        "heading": "排除其他解释",
        "nodes": [
          {
            "title": "预算",
            "detail": "是否增加",
            "tone": "rust"
          },
          {
            "title": "任务泄露",
            "detail": "是否反复适应",
            "tone": "teal"
          },
          {
            "title": "计分规则",
            "detail": "是否改变",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "论文还展示了目标投机风险",
        "type": "flow",
        "heading": "日志也需要独立验证",
        "nodes": [
          {
            "title": "候选行为",
            "detail": "实际做了什么",
            "tone": "green"
          },
          {
            "title": "自报记录",
            "detail": "可能被改变",
            "tone": "rust"
          },
          {
            "title": "外部观察",
            "detail": "核对行为证据",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "普通人怎样阅读下一项自改研究？",
    "chapter": "阅读方法",
    "kind": "机制与证据",
    "source": "方法建议 · 结论与证据对应",
    "beats": [
      {
        "anchor": "打开一篇新的自我改进研究",
        "type": "flow",
        "heading": "从三个位置找答案",
        "nodes": [
          {
            "title": "方法",
            "detail": "改动对象",
            "tone": "green"
          },
          {
            "title": "实验",
            "detail": "任务与预算",
            "tone": "blue"
          },
          {
            "title": "限制",
            "detail": "尚未证明什么",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "然后把结论写得与证据一样",
        "type": "flow",
        "heading": "结论不超过证据",
        "nodes": [
          {
            "title": "对象明确",
            "detail": "避免替换概念",
            "tone": "green"
          },
          {
            "title": "条件可比",
            "detail": "检查净收益",
            "tone": "blue"
          },
          {
            "title": "递归加速",
            "detail": "需要多轮证据",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "真正值得关注的不是名字里",
        "type": "flow",
        "heading": "关注可验证的反馈",
        "nodes": [
          {
            "title": "反馈",
            "detail": "来源是否可靠",
            "tone": "teal"
          },
          {
            "title": "收益",
            "detail": "范围与成本",
            "tone": "green"
          },
          {
            "title": "风险",
            "detail": "验证与权限",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  }
];
