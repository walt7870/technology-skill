export default {
  "id": "ep12",
  "no": "EP12",
  "title": "批量文件处理实战",
  "subtitle": "跑几个小时，也要能恢复、能跳过、能定位坏文件",
  "scenes": [
    {
      "id": "intro",
      "chapter": "整体定位",
      "title": "批量文件处理的难点不是 for 循环",
      "visual": "close",
      "evidence": "长时间批处理要解决恢复、观测和内存边界。",
      "detail": [
        "讲什么：批量文件流水线",
        "为什么需要：任务会跑很久",
        "工具：checkpoint / ThreadPoolExecutor"
      ],
      "narration": [
        "这一集讲批量文件处理。",
        "它解决的不是怎么遍历目录，而是几十万份文件跑几个小时以后，程序还能恢复、能跳过已完成、能定位坏文件。",
        "核心工具是分批扫描、checkpoint、状态文件和有界并发。"
      ],
      "nodes": [
        "分批扫描",
        "状态文件",
        "坏文件隔离",
        "可恢复"
      ],
      "supports": [
        {
          "title": "分批扫描",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "分批扫描"
          ]
        },
        {
          "title": "状态文件",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "状态文件"
          ]
        },
        {
          "title": "坏文件隔离",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "坏文件隔离"
          ]
        },
        {
          "title": "可恢复",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "可恢复"
          ]
        }
      ]
    },
    {
      "id": "wrong",
      "chapter": "常见错误",
      "title": "一次性把所有路径塞进内存，会把任务表变成新瓶颈",
      "visual": "table",
      "evidence": "批处理最怕任务还没开始，内存和状态就已经失控。",
      "detail": [
        "全量列表",
        "重复处理",
        "坏文件拖垮全局"
      ],
      "narration": [
        "最常见的写法，是先把所有路径读进一个大列表，然后开线程池处理。",
        "小目录没问题，大目录会让内存、进度记录和失败恢复都变得困难。",
        "一旦中途退出，没有 checkpoint，就只能从头开始。"
      ],
      "headers": [
        "错误写法",
        "后果",
        "解决工具"
      ],
      "rows": [
        [
          "list(all_files)",
          "内存上涨",
          "分批生成器"
        ],
        [
          "没有状态",
          "重跑从头开始",
          "checkpoint"
        ],
        [
          "异常直接抛",
          "坏文件中断批次",
          "failed 状态"
        ],
        [
          "结果散写",
          "重复和缺失",
          "单写入者"
        ]
      ],
      "supports": [
        {
          "title": "全量列表",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "全量列表"
          ]
        },
        {
          "title": "重复处理",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "重复处理"
          ]
        },
        {
          "title": "坏文件拖垮全局",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "坏文件拖垮全局"
          ]
        },
        {
          "title": "常见错误",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "常见错误"
          ]
        }
      ]
    },
    {
      "id": "batching",
      "chapter": "分批扫描",
      "title": "扫描器只产生小批次，不持有全量任务",
      "visual": "code",
      "evidence": "分批解决的是内存边界，也给 checkpoint 留出提交点。",
      "detail": [
        "batch_size",
        "生成器",
        "批次提交"
      ],
      "narration": [
        "第一步是分批扫描。",
        "扫描器每次只吐出一小批路径，处理完一批就提交一次状态。",
        "这样内存不会随文件总量增长，checkpoint 也有自然边界。"
      ],
      "code": [
        "def iter_batches(root, size=500):",
        "    batch = []",
        "    for path in Path(root).rglob('*'):",
        "        if path.is_file():",
        "            batch.append(path)",
        "        if len(batch) == size:",
        "            yield batch",
        "            batch = []",
        "    if batch:",
        "        yield batch"
      ],
      "supports": [
        {
          "title": "batch_size",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "batch_size"
          ]
        },
        {
          "title": "生成器",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "生成器"
          ]
        },
        {
          "title": "批次提交",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "批次提交"
          ]
        },
        {
          "title": "分批扫描",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "分批扫描"
          ]
        }
      ]
    },
    {
      "id": "checkpoint",
      "chapter": "Checkpoint",
      "title": "状态文件决定程序能不能继续跑",
      "visual": "table",
      "evidence": "checkpoint 解决的是恢复，不是日志好看。",
      "detail": [
        "done",
        "failed",
        "skipped",
        "attempt"
      ],
      "narration": [
        "第二步是 checkpoint。",
        "状态文件至少要记录 item_id、路径、状态、错误原因和更新时间。",
        "程序重启时先读状态，done 的跳过，failed 的按策略重试，新的任务继续进入队列。"
      ],
      "headers": [
        "状态",
        "含义",
        "下一步"
      ],
      "rows": [
        [
          "pending",
          "等待处理",
          "进入队列"
        ],
        [
          "done",
          "已完成",
          "跳过"
        ],
        [
          "failed",
          "已失败",
          "按策略重试"
        ],
        [
          "skipped",
          "不符合条件",
          "不再处理"
        ]
      ],
      "supports": [
        {
          "title": "done",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "done"
          ]
        },
        {
          "title": "failed",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "failed"
          ]
        },
        {
          "title": "skipped",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "skipped"
          ]
        },
        {
          "title": "attempt",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "attempt"
          ]
        }
      ]
    },
    {
      "id": "executor",
      "chapter": "并发处理",
      "title": "线程池适合等待型文件任务，但提交也要有边界",
      "visual": "code",
      "evidence": "ThreadPoolExecutor 解决等待叠加；as_completed 负责逐个收敛结果。",
      "detail": [
        "max_workers",
        "as_completed",
        "结果归档"
      ],
      "narration": [
        "处理阶段可以用 ThreadPoolExecutor。",
        "注意不要一次提交几十万个 Future，而是按批次提交，配合 as_completed 逐个收敛结果。",
        "每个结果都写进状态表，批次完成后落盘。"
      ],
      "code": [
        "with ThreadPoolExecutor(max_workers=16) as pool:",
        "    futures = {pool.submit(handle_file, p): p for p in batch}",
        "    for fut in as_completed(futures):",
        "        path = futures[fut]",
        "        try:",
        "            mark_done(path, fut.result())",
        "        except Exception as exc:",
        "            mark_failed(path, exc)"
      ],
      "supports": [
        {
          "title": "max_workers",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "max_workers"
          ]
        },
        {
          "title": "as_completed",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "as_completed"
          ]
        },
        {
          "title": "结果归档",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "结果归档"
          ]
        },
        {
          "title": "并发处理",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "并发处理"
          ]
        }
      ]
    },
    {
      "id": "bad-files",
      "chapter": "坏文件隔离",
      "title": "坏文件是任务状态，不是全局失败",
      "visual": "table",
      "evidence": "坏文件隔离解决的是长任务被单点拖垮。",
      "detail": [
        "隔离目录",
        "错误原因",
        "重试次数"
      ],
      "narration": [
        "批量文件里一定会有坏文件。",
        "正确做法不是让它终止全局，而是把错误写成任务状态，并把必要样本复制到隔离目录。",
        "后续排查看错误分类，不要在主流程里反复卡住同一个坏文件。"
      ],
      "headers": [
        "问题",
        "记录",
        "工具"
      ],
      "rows": [
        [
          "打不开",
          "权限/路径",
          "failed 状态"
        ],
        [
          "格式不对",
          "magic/header",
          "隔离目录"
        ],
        [
          "偶发失败",
          "attempt",
          "重试预算"
        ],
        [
          "重复文件",
          "hash/item_id",
          "去重表"
        ]
      ],
      "supports": [
        {
          "title": "隔离目录",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "隔离目录"
          ]
        },
        {
          "title": "错误原因",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "错误原因"
          ]
        },
        {
          "title": "重试次数",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "重试次数"
          ]
        },
        {
          "title": "坏文件隔离",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "坏文件隔离"
          ]
        }
      ]
    },
    {
      "id": "diagnose",
      "chapter": "排查链路",
      "title": "批处理排查要看进度速度和失败分布",
      "visual": "table",
      "evidence": "只显示百分比不够，要知道卡在哪一类文件和哪一段。",
      "detail": [
        "files/sec",
        "failed_rate",
        "RSS",
        "last_checkpoint"
      ],
      "narration": [
        "排查批处理时，先看 files per second 是否下降，再看 failed_rate 是否集中在某类扩展名。",
        "同时观察 RSS、队列长度和 last_checkpoint 时间。",
        "如果进度不动但 CPU 很低，可能卡在 I/O 或外部服务；如果 RSS 持续上涨，说明任务表或结果缓存没有边界。"
      ],
      "headers": [
        "指标",
        "问题信号",
        "处理动作"
      ],
      "rows": [
        [
          "files/sec",
          "持续下降",
          "看 I/O 或下游"
        ],
        [
          "failed_rate",
          "集中升高",
          "隔离坏文件"
        ],
        [
          "RSS",
          "持续上涨",
          "缩小批次"
        ],
        [
          "last_checkpoint",
          "长时间不变",
          "检查 writer"
        ]
      ],
      "supports": [
        {
          "title": "files/sec",
          "body": "用于把失败、等待或资源压力显性化",
          "keywords": [
            "files",
            "sec"
          ]
        },
        {
          "title": "failed_rate",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "failed_rate"
          ]
        },
        {
          "title": "RSS",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "RSS"
          ]
        },
        {
          "title": "last_checkpoint",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "last_checkpoint"
          ]
        }
      ]
    },
    {
      "id": "close",
      "chapter": "收束",
      "title": "批量任务要留下可恢复的状态",
      "visual": "close",
      "evidence": "本集总结：分批控制内存，checkpoint 支持恢复，坏文件隔离保护全局。",
      "detail": [
        "不是一次跑完才算成功",
        "能恢复才是工程化",
        "指标决定下一步优化"
      ],
      "narration": [
        "最后把这一集收回来。",
        "批量文件处理真正要解决的是长时间运行：不要一次持有全量任务，用分批扫描控制内存；不要只写日志，用 checkpoint 支持恢复；不要让坏文件中断全局，用状态表和隔离目录收敛失败。",
        "排查时看 files per second、failed_rate、RSS、队列长度和 last_checkpoint，才能知道该调扫描、处理、写入还是状态落盘。"
      ],
      "nodes": [
        "分批",
        "checkpoint",
        "坏文件",
        "指标"
      ],
      "supports": [
        {
          "title": "分批",
          "body": "排查时先看信号，再决定调参方向",
          "keywords": [
            "分批"
          ]
        },
        {
          "title": "checkpoint",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "checkpoint"
          ]
        },
        {
          "title": "坏文件",
          "body": "对应当前问题的判断点和工具边界",
          "keywords": [
            "坏文件"
          ]
        },
        {
          "title": "指标",
          "body": "落到代码时要配合状态记录和指标",
          "keywords": [
            "指标"
          ]
        }
      ]
    }
  ]
};
