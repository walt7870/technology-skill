export default [
  {
    "title": "一次工具改进，怎样传到真实工作？",
    "chapter": "影响路径",
    "kind": "机制与证据",
    "source": "条件推演 · 不宣称行业结果已发生",
    "beats": [
      {
        "anchor": "一个编程助手把错误定位工",
        "type": "flow",
        "heading": "收益沿着流程传播",
        "nodes": [
          {
            "title": "工具行为",
            "detail": "定位错误更明确",
            "tone": "green"
          },
          {
            "title": "工作流程",
            "detail": "减少查找与重试",
            "tone": "teal"
          },
          {
            "title": "业务收益",
            "detail": "还需成本与采用证据",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "研究论文证明某些任务上的",
        "type": "flow",
        "heading": "影响有前提条件",
        "nodes": [
          {
            "title": "可信评测",
            "detail": "确认收益",
            "tone": "blue"
          },
          {
            "title": "可控部署",
            "detail": "限制后果",
            "tone": "teal"
          },
          {
            "title": "净收益",
            "detail": "扣除管理成本",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "同一种自改技术在不同组织",
        "type": "flow",
        "heading": "组织能力影响采用结果",
        "nodes": [
          {
            "title": "数据与测试",
            "detail": "决定可验证性",
            "tone": "green"
          },
          {
            "title": "责任边界",
            "detail": "决定采用方式",
            "tone": "blue"
          },
          {
            "title": "维护能力",
            "detail": "决定长期成本",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "软件开发最可能在哪些地方受益？",
    "chapter": "软件工程",
    "kind": "机制与证据",
    "source": "工程分析 · 工具与算法层",
    "beats": [
      {
        "anchor": "较容易形成闭环的地方，是",
        "type": "compare",
        "heading": "可执行目标容易形成反馈",
        "nodes": [
          {
            "title": "代码修复",
            "detail": "测试验证",
            "tone": "blue"
          },
          {
            "title": "工具诊断",
            "detail": "错误分类",
            "tone": "green"
          },
          {
            "title": "算法优化",
            "detail": "正确性与性能",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "开发者的工作可能更多转向",
        "type": "flow",
        "heading": "候选变多，审查压力也会变",
        "nodes": [
          {
            "title": "生成成本",
            "detail": "可能降低",
            "tone": "green"
          },
          {
            "title": "审查成本",
            "detail": "可能上升",
            "tone": "rust"
          },
          {
            "title": "有效产出",
            "detail": "需要验收",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "复杂系统的收益还受依赖、",
        "type": "flow",
        "heading": "上线仍需要变更管理",
        "nodes": [
          {
            "title": "依赖兼容",
            "detail": "检查运行条件",
            "tone": "teal"
          },
          {
            "title": "版本记录",
            "detail": "能够追查",
            "tone": "blue"
          },
          {
            "title": "部署权限",
            "detail": "明确负责人",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "科研中的反馈为什么更慢？",
    "chapter": "科学研究",
    "kind": "机制与证据",
    "source": "条件分析 · 模拟与现实实验不同",
    "beats": [
      {
        "anchor": "科学研究也可能受益于更好",
        "type": "flow",
        "heading": "提出假设与验证知识分开",
        "nodes": [
          {
            "title": "模型建议",
            "detail": "提出候选方案",
            "tone": "teal"
          },
          {
            "title": "实际测量",
            "detail": "检验假设",
            "tone": "blue"
          },
          {
            "title": "重复验证",
            "detail": "确认可靠性",
            "tone": "green"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "在纯计算问题里，自动评测",
        "type": "flow",
        "heading": "现实实验有物理约束",
        "nodes": [
          {
            "title": "计算验证",
            "detail": "可自动运行",
            "tone": "teal"
          },
          {
            "title": "现实实验",
            "detail": "设备与过程限制",
            "tone": "rust"
          },
          {
            "title": "科学进展",
            "detail": "依赖验证结果",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "还要防止工具对既有数据过",
        "type": "flow",
        "heading": "新数据和独立实验仍关键",
        "nodes": [
          {
            "title": "数据来源",
            "detail": "记录处理步骤",
            "tone": "green"
          },
          {
            "title": "失败实验",
            "detail": "不能只报成功",
            "tone": "rust"
          },
          {
            "title": "独立验证",
            "detail": "检查发现范围",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "企业采用时，先问哪些问题？",
    "chapter": "企业流程",
    "kind": "机制与证据",
    "source": "工程建议 · 数据、收益与责任",
    "beats": [
      {
        "anchor": "企业不应从开放全部代码和",
        "type": "flow",
        "heading": "先限定真实业务权限",
        "nodes": [
          {
            "title": "资料",
            "detail": "允许读取的范围",
            "tone": "blue"
          },
          {
            "title": "动作",
            "detail": "允许执行的范围",
            "tone": "teal"
          },
          {
            "title": "批准",
            "detail": "明确采用负责人",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "计算净收益时，把候选生成",
        "type": "flow",
        "heading": "净收益扣除全部成本",
        "nodes": [
          {
            "title": "任务收益",
            "detail": "时间与质量",
            "tone": "green"
          },
          {
            "title": "验证维护",
            "detail": "持续付出",
            "tone": "rust"
          },
          {
            "title": "事故恢复",
            "detail": "潜在额外成本",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "责任也要明确。谁定义目标",
        "type": "flow",
        "heading": "责任不能留给模糊口号",
        "nodes": [
          {
            "title": "目标定义",
            "detail": "业务负责人",
            "tone": "green"
          },
          {
            "title": "评测维护",
            "detail": "技术与审查",
            "tone": "blue"
          },
          {
            "title": "部署恢复",
            "detail": "明确值守",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "普通用户怎样使用，怎样保护自己？",
    "chapter": "用户选择",
    "kind": "机制与证据",
    "source": "使用建议 · 不猜测产品内部机制",
    "beats": [
      {
        "anchor": "普通用户通常不需要亲自搭",
        "type": "compare",
        "heading": "产品改善可能来自不同机制",
        "nodes": [
          {
            "title": "上下文",
            "detail": "当前信息",
            "tone": "teal"
          },
          {
            "title": "记忆与工具",
            "detail": "可能持久变化",
            "tone": "green"
          },
          {
            "title": "模型训练",
            "detail": "需要独立说明",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "有重要副作用的任务，先让",
        "type": "flow",
        "heading": "按后果安排检查",
        "nodes": [
          {
            "title": "执行前",
            "detail": "预览与核对",
            "tone": "blue"
          },
          {
            "title": "资料",
            "detail": "备份与权限限制",
            "tone": "teal"
          },
          {
            "title": "高影响决定",
            "detail": "需要适当专业判断",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "选择产品时可以关注错误是",
        "type": "flow",
        "heading": "用户需要可控制的工具",
        "nodes": [
          {
            "title": "可解释",
            "detail": "知道为何失败",
            "tone": "green"
          },
          {
            "title": "可恢复",
            "detail": "有撤回入口",
            "tone": "blue"
          },
          {
            "title": "可预测",
            "detail": "版本与费用透明",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "什么变化值得长期关注？",
    "chapter": "观察指标",
    "kind": "机制与证据",
    "source": "条件推演 · 机会与代价一起观察",
    "beats": [
      {
        "anchor": "可以关注三类实际指标：任",
        "type": "flow",
        "heading": "按层次观察实际变化",
        "nodes": [
          {
            "title": "研究结果",
            "detail": "任务与条件",
            "tone": "teal"
          },
          {
            "title": "部署记录",
            "detail": "长期表现",
            "tone": "blue"
          },
          {
            "title": "行业影响",
            "detail": "更广采用证据",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "还要观察谁拥有改进能力，",
        "type": "flow",
        "heading": "社会结论需要社会证据",
        "nodes": [
          {
            "title": "能力获取",
            "detail": "谁能采用",
            "tone": "green"
          },
          {
            "title": "验证成本",
            "detail": "谁来承担",
            "tone": "rust"
          },
          {
            "title": "部署权限",
            "detail": "谁能决定",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "递归自我改进的影响取决于",
        "type": "flow",
        "heading": "从机制追到真实后果",
        "nodes": [
          {
            "title": "反馈质量",
            "detail": "决定选择方向",
            "tone": "green"
          },
          {
            "title": "采用方式",
            "detail": "决定收益与风险",
            "tone": "blue"
          },
          {
            "title": "真实成本",
            "detail": "决定是否值得",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  }
];
