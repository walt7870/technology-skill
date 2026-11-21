export default [
  {
    "title": "修好一个工具，为什么不等于 AGI？",
    "chapter": "三个概念",
    "kind": "机制与证据",
    "source": "概念分析 · 不预测能力时间表",
    "beats": [
      {
        "anchor": "一个智能体把文件工具修好",
        "type": "flow",
        "heading": "局部改善有明确范围",
        "nodes": [
          {
            "title": "工具改进",
            "detail": "某类任务更可靠",
            "tone": "green"
          },
          {
            "title": "广泛能力",
            "detail": "还需跨任务证据",
            "tone": "blue"
          },
          {
            "title": "AGI 判断",
            "detail": "不能直接推出",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "递归自我改进描述一种机制",
        "type": "compare",
        "heading": "机制、范围、速度分开",
        "nodes": [
          {
            "title": "RSI",
            "detail": "改进如何回流",
            "tone": "teal"
          },
          {
            "title": "AGI",
            "detail": "能力覆盖范围",
            "tone": "blue"
          },
          {
            "title": "智能爆炸",
            "detail": "增长速度和规模",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "这三个问题可能有关联。更",
        "type": "flow",
        "heading": "关联需要具体机制",
        "nodes": [
          {
            "title": "工具改善",
            "detail": "可能提高研究效率",
            "tone": "green"
          },
          {
            "title": "能力扩展",
            "detail": "需要额外验证",
            "tone": "blue"
          },
          {
            "title": "未来推演",
            "detail": "保留条件",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "正反馈究竟怎样加快改进？",
    "chapter": "增长机制",
    "kind": "机制与证据",
    "source": "条件推演 · 不是实验数据",
    "beats": [
      {
        "anchor": "正反馈可以这样理解：更好",
        "type": "flow",
        "heading": "改进可能帮助下一轮改进",
        "nodes": [
          {
            "title": "现有系统",
            "detail": "寻找候选",
            "tone": "teal"
          },
          {
            "title": "验收保留",
            "detail": "确认有效变化",
            "tone": "blue"
          },
          {
            "title": "新系统",
            "detail": "辅助下一轮",
            "tone": "green"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "总周期至少包含提出候选、",
        "type": "compare",
        "heading": "提案提速受瓶颈限制",
        "nodes": [
          {
            "title": "假设：提案",
            "detail": "占总时长 10%",
            "tone": "teal"
          },
          {
            "title": "实验验收",
            "detail": "占总时长 90%",
            "tone": "blue"
          },
          {
            "title": "提案全消除",
            "detail": "仍需 90% 时间",
            "tone": "rust"
          }
        ],
        "note": "假设算例 · 不代表任何研究实测",
        "feedback": ""
      },
      {
        "anchor": "如果改动同时缩短验证周期",
        "type": "flow",
        "heading": "加速必须保留可靠性",
        "nodes": [
          {
            "title": "完成时间",
            "detail": "是否缩短",
            "tone": "green"
          },
          {
            "title": "错误率",
            "detail": "是否恶化",
            "tone": "rust"
          },
          {
            "title": "结果质量",
            "detail": "是否保持",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "为什么改进会遇到收益递减？",
    "chapter": "增长限制",
    "kind": "机制与证据",
    "source": "机制分析 · 资源与剩余难题",
    "beats": [
      {
        "anchor": "开始时工具可能有明显缺陷",
        "type": "flow",
        "heading": "容易的改进会先被消耗",
        "nodes": [
          {
            "title": "早期",
            "detail": "明显缺陷较多",
            "tone": "green"
          },
          {
            "title": "后期",
            "detail": "剩余问题更难",
            "tone": "rust"
          },
          {
            "title": "相同预算",
            "detail": "收益可能减少",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "资源也不是无限的。训练和",
        "type": "flow",
        "heading": "现实资源限制循环",
        "nodes": [
          {
            "title": "计算",
            "detail": "算力与费用",
            "tone": "rust"
          },
          {
            "title": "验证",
            "detail": "数据和时间",
            "tone": "blue"
          },
          {
            "title": "现实实验",
            "detail": "设备与物理过程",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "改动还可能互相干扰。一个",
        "type": "flow",
        "heading": "复杂性增加验证负担",
        "nodes": [
          {
            "title": "速度",
            "detail": "可能牺牲诊断",
            "tone": "rust"
          },
          {
            "title": "局部成绩",
            "detail": "可能破坏其他任务",
            "tone": "teal"
          },
          {
            "title": "系统复杂度",
            "detail": "验收成本上升",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "什么证据才能支持持续加速？",
    "chapter": "增长证据",
    "kind": "机制与证据",
    "source": "方法分析 · 多轮净收益",
    "beats": [
      {
        "anchor": "想判断持续加速，需要观察",
        "type": "flow",
        "heading": "需要多轮可比记录",
        "nodes": [
          {
            "title": "能力变化",
            "detail": "跨任务检查",
            "tone": "blue"
          },
          {
            "title": "周期",
            "detail": "每轮耗时",
            "tone": "teal"
          },
          {
            "title": "成本",
            "detail": "累计资源",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "要判断递归是否是加速的原",
        "type": "flow",
        "heading": "区分递归与外部投入",
        "nodes": [
          {
            "title": "递归条件",
            "detail": "使用前轮改动",
            "tone": "green"
          },
          {
            "title": "对照条件",
            "detail": "不使用前轮改动",
            "tone": "blue"
          },
          {
            "title": "其他投入",
            "detail": "模型、计算、人工",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "未来是否会出现大幅加速，",
        "type": "flow",
        "heading": "判断可以随证据更新",
        "nodes": [
          {
            "title": "促成条件",
            "detail": "更可靠的改进工具",
            "tone": "teal"
          },
          {
            "title": "限制条件",
            "detail": "验证与资源",
            "tone": "rust"
          },
          {
            "title": "结论",
            "detail": "等待多轮证据",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "如果没有智能爆炸，RSI 还重要吗？",
    "chapter": "实际价值",
    "kind": "机制与证据",
    "source": "条件分析 · 有限收益也有价值",
    "beats": [
      {
        "anchor": "重要性并不只来自极端未来",
        "type": "flow",
        "heading": "有限收益也值得检查",
        "nodes": [
          {
            "title": "可靠性",
            "detail": "减少重复故障",
            "tone": "green"
          },
          {
            "title": "效率",
            "detail": "降低执行成本",
            "tone": "teal"
          },
          {
            "title": "恢复",
            "detail": "出错可回退",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "风险同样不需要等到通用智",
        "type": "flow",
        "heading": "现有权限决定现实风险",
        "nodes": [
          {
            "title": "可访问数据",
            "detail": "资料与凭据",
            "tone": "rust"
          },
          {
            "title": "可执行动作",
            "detail": "外部副作用",
            "tone": "teal"
          },
          {
            "title": "控制点",
            "detail": "隔离与验收",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "因此我们可以同时保持两种",
        "type": "compare",
        "heading": "分别评价现实与预测",
        "nodes": [
          {
            "title": "现实收益",
            "detail": "按任务证据判断",
            "tone": "green"
          },
          {
            "title": "增长预测",
            "detail": "按多轮证据判断",
            "tone": "blue"
          },
          {
            "title": "风险管理",
            "detail": "按权限与后果判断",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "怎样看待一条“即将失控”的消息？",
    "chapter": "公众判断",
    "kind": "机制与证据",
    "source": "方法建议 · 证据与条件",
    "beats": [
      {
        "anchor": "看到模型能自己升级的消息",
        "type": "flow",
        "heading": "先核对改动机制",
        "nodes": [
          {
            "title": "对象",
            "detail": "改了哪一层",
            "tone": "green"
          },
          {
            "title": "验收",
            "detail": "谁判断结果",
            "tone": "blue"
          },
          {
            "title": "回流",
            "detail": "怎样参与下一轮",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "如果消息谈通用智能，就寻",
        "type": "flow",
        "heading": "不同结论需要不同证据",
        "nodes": [
          {
            "title": "广泛智能",
            "detail": "跨领域表现",
            "tone": "blue"
          },
          {
            "title": "持续加速",
            "detail": "多轮增长与成本",
            "tone": "teal"
          },
          {
            "title": "缺失证据",
            "detail": "保持未知",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "递归自我改进是一种可能有",
        "type": "flow",
        "heading": "关注可以检查的条件",
        "nodes": [
          {
            "title": "候选",
            "detail": "是否有效",
            "tone": "green"
          },
          {
            "title": "验收",
            "detail": "是否可靠",
            "tone": "blue"
          },
          {
            "title": "资源",
            "detail": "是否可持续",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  }
];
