export default [
  {
    "title": "“自己升级三次”，先别被次数说服",
    "chapter": "判断入口",
    "kind": "机制与证据",
    "source": "虚构消息示例 · 不对应具体产品",
    "beats": [
      {
        "anchor": "假设一条消息写着，智能体",
        "type": "compare",
        "heading": "数字和次数还不是解释",
        "nodes": [
          {
            "title": "三次升级",
            "detail": "改动位置未知",
            "tone": "teal"
          },
          {
            "title": "成绩翻倍",
            "detail": "测试条件未知",
            "tone": "blue"
          },
          {
            "title": "未来预测",
            "detail": "增长证据未知",
            "tone": "rust"
          }
        ],
        "note": "虚构示例 · 不是实际研究结果",
        "feedback": ""
      },
      {
        "anchor": "一个实用方法是提出四问：",
        "type": "flow",
        "heading": "四问对应四段证据",
        "nodes": [
          {
            "title": "改动",
            "detail": "对象与差异",
            "tone": "green"
          },
          {
            "title": "验收",
            "detail": "标准与任务",
            "tone": "blue"
          },
          {
            "title": "回流及净收益",
            "detail": "后续使用与成本",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "阅读时还要区分论文结果、",
        "type": "flow",
        "heading": "先识别消息的来源",
        "nodes": [
          {
            "title": "原始研究",
            "detail": "方法与实验",
            "tone": "blue"
          },
          {
            "title": "开发方报告",
            "detail": "具体应用说明",
            "tone": "teal"
          },
          {
            "title": "宣传转述",
            "detail": "可能省略条件",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "第一问：到底是哪一部分变了？",
    "chapter": "改动对象",
    "kind": "机制与证据",
    "source": "概念检查 · 输出、程序、训练与权重",
    "beats": [
      {
        "anchor": "如果只是把回答重写一遍，",
        "type": "compare",
        "heading": "明确变化的位置",
        "nodes": [
          {
            "title": "输出与记忆",
            "detail": "内容发生变化",
            "tone": "teal"
          },
          {
            "title": "工具程序",
            "detail": "系统行为变化",
            "tone": "green"
          },
          {
            "title": "训练与权重",
            "detail": "模型参数变化",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "寻找版本差异、代码补丁、",
        "type": "flow",
        "heading": "用差异记录检查变化",
        "nodes": [
          {
            "title": "父版本",
            "detail": "稳定起点",
            "tone": "blue"
          },
          {
            "title": "改动差异",
            "detail": "明确变化内容",
            "tone": "green"
          },
          {
            "title": "运行配置",
            "detail": "模型与工具版本",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "最后确认变化是谁决定并执",
        "type": "flow",
        "heading": "人工参与位置需要说明",
        "nodes": [
          {
            "title": "提出候选",
            "detail": "模型或人",
            "tone": "teal"
          },
          {
            "title": "执行修改",
            "detail": "工具或人",
            "tone": "green"
          },
          {
            "title": "采用版本",
            "detail": "外部批准",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "第二问：分数是谁测出来的？",
    "chapter": "验收证据",
    "kind": "机制与证据",
    "source": "方法检查 · 独立任务与预算",
    "beats": [
      {
        "anchor": "先找成功定义和测试任务。",
        "type": "flow",
        "heading": "指标对应真实目标",
        "nodes": [
          {
            "title": "成功定义",
            "detail": "什么算完成",
            "tone": "green"
          },
          {
            "title": "任务来源",
            "detail": "是否独立",
            "tone": "blue"
          },
          {
            "title": "测量指标",
            "detail": "是否反映目标",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "再看旧版本和新版本条件是",
        "type": "flow",
        "heading": "比较条件必须写明",
        "nodes": [
          {
            "title": "模型与权限",
            "detail": "保持可比",
            "tone": "blue"
          },
          {
            "title": "尝试次数",
            "detail": "是否增加",
            "tone": "rust"
          },
          {
            "title": "时间费用",
            "detail": "是否完整报告",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "还要确认评测能否被候选影",
        "type": "flow",
        "heading": "寻找可以复核的验收",
        "nodes": [
          {
            "title": "外部测试",
            "detail": "检查行为",
            "tone": "blue"
          },
          {
            "title": "失败案例",
            "detail": "报告边界",
            "tone": "rust"
          },
          {
            "title": "重复结果",
            "detail": "观察波动",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "第三问：改动怎样参与下一轮？",
    "chapter": "递归回流",
    "kind": "机制与证据",
    "source": "机制检查 · 调用记录与对照",
    "beats": [
      {
        "anchor": "第一轮产生新工具，第二轮",
        "type": "flow",
        "heading": "先后发生不等于回流",
        "nodes": [
          {
            "title": "前轮改动",
            "detail": "新增诊断",
            "tone": "green"
          },
          {
            "title": "后轮调用",
            "detail": "读取详细反馈",
            "tone": "teal"
          },
          {
            "title": "后轮决策",
            "detail": "改变修改方法",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "调用记录能证明使用了改动",
        "type": "flow",
        "heading": "存在与有效分开检查",
        "nodes": [
          {
            "title": "回流记录",
            "detail": "证明被使用",
            "tone": "teal"
          },
          {
            "title": "对照条件",
            "detail": "不使用新改动",
            "tone": "blue"
          },
          {
            "title": "收益比较",
            "detail": "判断额外效果",
            "tone": "green"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "如果每次只是把同一个请求",
        "type": "compare",
        "heading": "按真实机制命名",
        "nodes": [
          {
            "title": "相同请求",
            "detail": "重试",
            "tone": "rust"
          },
          {
            "title": "当前输出",
            "detail": "修订",
            "tone": "teal"
          },
          {
            "title": "后续改进",
            "detail": "检查真实回流",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "第四问：净收益能延续到哪里？",
    "chapter": "收益边界",
    "kind": "机制与证据",
    "source": "方法检查 · 新任务、成本与风险",
    "beats": [
      {
        "anchor": "净收益不只看最好分数，还",
        "type": "flow",
        "heading": "收益包含成本和失败",
        "nodes": [
          {
            "title": "新任务",
            "detail": "检查适用范围",
            "tone": "blue"
          },
          {
            "title": "总资源",
            "detail": "时间与费用",
            "tone": "rust"
          },
          {
            "title": "失败代价",
            "detail": "实际后果",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "如果消息宣称持续加速，就",
        "type": "compare",
        "heading": "扩大结论需要扩大证据",
        "nodes": [
          {
            "title": "局部改进",
            "detail": "具体任务结果",
            "tone": "green"
          },
          {
            "title": "通用能力",
            "detail": "跨领域证据",
            "tone": "blue"
          },
          {
            "title": "持续加速",
            "detail": "多轮成本与周期",
            "tone": "rust"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "还要看权限、恢复与责任。",
        "type": "flow",
        "heading": "研究收益不替代部署检查",
        "nodes": [
          {
            "title": "权限",
            "detail": "限制真实动作",
            "tone": "rust"
          },
          {
            "title": "恢复",
            "detail": "可停止与回退",
            "tone": "blue"
          },
          {
            "title": "责任",
            "detail": "采用决定有归属",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  },
  {
    "title": "四问之后，怎样形成一个准确结论？",
    "chapter": "完整判断",
    "kind": "机制与证据",
    "source": "实践方法 · 已知、未知与下一步",
    "beats": [
      {
        "anchor": "回到那条虚构消息。如果我",
        "type": "flow",
        "heading": "结论与证据保持同宽",
        "nodes": [
          {
            "title": "已知",
            "detail": "工具与局部收益",
            "tone": "green"
          },
          {
            "title": "未知",
            "detail": "第二轮影响",
            "tone": "rust"
          },
          {
            "title": "判断",
            "detail": "不越过证据边界",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "若四问都有记录，我们就能",
        "type": "flow",
        "heading": "完整证据仍有范围",
        "nodes": [
          {
            "title": "改动与验收",
            "detail": "对象、结果明确",
            "tone": "green"
          },
          {
            "title": "回流",
            "detail": "后续调用明确",
            "tone": "teal"
          },
          {
            "title": "净收益",
            "detail": "范围与成本明确",
            "tone": "blue"
          }
        ],
        "note": "",
        "feedback": ""
      },
      {
        "anchor": "递归自我改进不是一句自己",
        "type": "flow",
        "heading": "把消息还原成证据路径",
        "nodes": [
          {
            "title": "改动",
            "detail": "发生了什么",
            "tone": "green"
          },
          {
            "title": "验收与回流",
            "detail": "如何被检查和使用",
            "tone": "blue"
          },
          {
            "title": "收益与代价",
            "detail": "值得相信到哪里",
            "tone": "teal"
          }
        ],
        "note": "",
        "feedback": ""
      }
    ]
  }
];
