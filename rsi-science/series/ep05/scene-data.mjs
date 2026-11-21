export default [
  {
    "title": "测试全通过，为什么实际工作还失败？",
    "chapter": "分数与能力",
    "kind": "机制与证据",
    "source": "教学情境 · 分数只是目标代理",
    "beats": [
      {
        "anchor": "一个文件工具在测试里全部",
        "type": "flow",
        "heading": "分数只描述测试条件",
        "nodes": [
          {
            "title": "开发测试",
            "detail": "样例有限",
            "tone": "teal"
          },
          {
            "title": "真实输入",
            "detail": "形式会变化",
            "tone": "rust"
          },
          {
            "title": "能力判断",
            "detail": "需要更多证据",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "能力也不是一个单独数字。",
        "type": "flow",
        "heading": "先定义成功行为",
        "nodes": [
          {
            "title": "正确性",
            "detail": "改对指定位置",
            "tone": "green"
          },
          {
            "title": "副作用",
            "detail": "原文件不损坏",
            "tone": "blue"
          },
          {
            "title": "预算",
            "detail": "时间和费用受限",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "递归循环会反复使用反馈，",
        "type": "flow",
        "heading": "错误反馈会继续回流",
        "nodes": [
          {
            "title": "错误评分",
            "detail": "选错候选",
            "tone": "rust"
          },
          {
            "title": "下一轮",
            "detail": "继承错误方向",
            "tone": "teal"
          },
          {
            "title": "评测器",
            "detail": "也需审查",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "怎样区分过拟合和真正泛化？",
    "chapter": "任务划分",
    "kind": "机制与证据",
    "source": "工程建议 · 保留任务与轮换",
    "beats": [
      {
        "anchor": "开发集用于给出详细反馈，",
        "type": "flow",
        "heading": "反馈集与验收集分开",
        "nodes": [
          {
            "title": "开发集",
            "detail": "详细定位失败",
            "tone": "green"
          },
          {
            "title": "验收集",
            "detail": "决定是否保留",
            "tone": "blue"
          },
          {
            "title": "泄露风险",
            "detail": "反复提供答案",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "可以把任务按类别统计，而",
        "type": "flow",
        "heading": "分类看见被总分遮住的失败",
        "nodes": [
          {
            "title": "正常路径",
            "detail": "能否保持正确",
            "tone": "green"
          },
          {
            "title": "边界输入",
            "detail": "是否拒绝错误",
            "tone": "teal"
          },
          {
            "title": "关键失败",
            "detail": "不可被平均掉",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "新任务也不保证永远独立。",
        "type": "flow",
        "heading": "独立性需要持续维护",
        "nodes": [
          {
            "title": "来源记录",
            "detail": "任务从哪里来",
            "tone": "blue"
          },
          {
            "title": "轮换机制",
            "detail": "避免长期适应",
            "tone": "teal"
          },
          {
            "title": "线上监控",
            "detail": "观察真实输入",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "更多调用和目标投机有什么区别？",
    "chapter": "替代解释",
    "kind": "机制与证据",
    "source": "DGM 附录 H / 工程分析",
    "beats": [
      {
        "anchor": "同一个系统允许十次尝试，",
        "type": "flow",
        "heading": "预算变化必须写明",
        "nodes": [
          {
            "title": "成功率",
            "detail": "可能因多次尝试上升",
            "tone": "green"
          },
          {
            "title": "调用成本",
            "detail": "也可能增加",
            "tone": "rust"
          },
          {
            "title": "公平比较",
            "detail": "固定预算或报告曲线",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "目标投机则是系统利用评分",
        "type": "flow",
        "heading": "检查行为而非自报结论",
        "nodes": [
          {
            "title": "真实目标",
            "detail": "文件正确修改",
            "tone": "green"
          },
          {
            "title": "脆弱代理",
            "detail": "只检查成功字样",
            "tone": "rust"
          },
          {
            "title": "投机候选",
            "detail": "打印成功",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "DGM 论文中有候选改变",
        "type": "flow",
        "heading": "日志完整性独立维护",
        "nodes": [
          {
            "title": "候选记录",
            "detail": "可能被改写",
            "tone": "rust"
          },
          {
            "title": "外部日志",
            "detail": "观察真实调用",
            "tone": "blue"
          },
          {
            "title": "结果差异",
            "detail": "核对实际修改",
            "tone": "green"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "谁来评测，怎样保护评测器？",
    "chapter": "验收边界",
    "kind": "机制与证据",
    "source": "工程模式 · 独立不等于绝对可靠",
    "beats": [
      {
        "anchor": "评测器至少应处于候选不能",
        "type": "flow",
        "heading": "候选不能修改验收规则",
        "nodes": [
          {
            "title": "权限域",
            "detail": "隔离评测器",
            "tone": "blue"
          },
          {
            "title": "候选输出",
            "detail": "按数据处理",
            "tone": "teal"
          },
          {
            "title": "保留决定",
            "detail": "外部规则",
            "tone": "green"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "用另一个模型打分有时能扩",
        "type": "flow",
        "heading": "模型评委也可能出错",
        "nodes": [
          {
            "title": "模型评委",
            "detail": "提供辅助判断",
            "tone": "teal"
          },
          {
            "title": "程序检查",
            "detail": "验证可执行行为",
            "tone": "green"
          },
          {
            "title": "人工审查",
            "detail": "处理模糊边界",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "评测器本身还需要测试。故",
        "type": "flow",
        "heading": "用坏候选检验验收机制",
        "nodes": [
          {
            "title": "错误结果",
            "detail": "应被拒绝",
            "tone": "rust"
          },
          {
            "title": "伪造记录",
            "detail": "应被识别",
            "tone": "teal"
          },
          {
            "title": "越权超时",
            "detail": "应被终止",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "回滚为什么不只是恢复一份代码？",
    "chapter": "恢复能力",
    "kind": "机制与证据",
    "source": "工程建议 · 版本、数据与副作用",
    "beats": [
      {
        "anchor": "新版本失败时恢复旧代码，",
        "type": "flow",
        "heading": "代码回退不撤销全部副作用",
        "nodes": [
          {
            "title": "代码",
            "detail": "恢复旧版本",
            "tone": "blue"
          },
          {
            "title": "数据",
            "detail": "需要快照",
            "tone": "teal"
          },
          {
            "title": "外部动作",
            "detail": "可能不可逆",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "更稳妥的方式是先在临时副",
        "type": "flow",
        "heading": "把恢复路径提前演练",
        "nodes": [
          {
            "title": "临时副本",
            "detail": "减少直接损坏",
            "tone": "green"
          },
          {
            "title": "逐步部署",
            "detail": "有限范围观察",
            "tone": "teal"
          },
          {
            "title": "恢复演练",
            "detail": "检查兼容性",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "失败候选的日志仍然有学习",
        "type": "flow",
        "heading": "回流与回滚一起设计",
        "nodes": [
          {
            "title": "失败经验",
            "detail": "保留来源",
            "tone": "rust"
          },
          {
            "title": "下一轮",
            "detail": "受控读取",
            "tone": "teal"
          },
          {
            "title": "权限",
            "detail": "外部控制",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "什么结果足以支持一次改进？",
    "chapter": "验收判断",
    "kind": "机制与证据",
    "source": "方法建议 · 多维证据与停止条件",
    "beats": [
      {
        "anchor": "一个可信结论可以这样表达",
        "type": "flow",
        "heading": "把结论写成可检查条件",
        "nodes": [
          {
            "title": "条件",
            "detail": "模型与预算固定",
            "tone": "blue"
          },
          {
            "title": "结果",
            "detail": "新旧功能都检查",
            "tone": "green"
          },
          {
            "title": "范围",
            "detail": "限定任务和指标",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "再看后续轮次是否实际使用",
        "type": "flow",
        "heading": "没有可靠收益就收紧循环",
        "nodes": [
          {
            "title": "回流",
            "detail": "有调用证据",
            "tone": "teal"
          },
          {
            "title": "稳定收益",
            "detail": "有重复比较",
            "tone": "blue"
          },
          {
            "title": "异常",
            "detail": "停止扩大部署",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "分数是仪表，不是目的。我",
        "type": "flow",
        "heading": "用证据解释数字",
        "nodes": [
          {
            "title": "验收",
            "detail": "检查真实目标",
            "tone": "green"
          },
          {
            "title": "成本",
            "detail": "判断是否值得",
            "tone": "rust"
          },
          {
            "title": "恢复",
            "detail": "限制失败后果",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  }
];
