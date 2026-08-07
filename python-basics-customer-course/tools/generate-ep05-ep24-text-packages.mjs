import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const episodes = [
  {
    no: "05",
    title: "条件判断：把业务规则写清楚",
    subtitle: "缺资料、高价值、需回访怎样变成 if",
    problem: "销售主管口头说“超过 7 天没联系就提醒”，脚本必须把这句话变成稳定规则。",
    concepts: ["if", "elif", "else", "比较", "布尔值"],
    artifact: "客户标签规则",
    next: "循环：让同一条规则跑完整张表",
    example: {
      files: {
        "customer_tags.py": `from __future__ import annotations

customers = [
    {"name": "李雷", "phone": "13800000001", "level": "VIP", "days_since_contact": 3, "amount": 3200},
    {"name": "韩梅梅", "phone": "", "level": "普通", "days_since_contact": 12, "amount": 500},
    {"name": "王芳", "phone": "13900000003", "level": "VIP", "days_since_contact": 18, "amount": 1800},
]


def tag_customer(customer: dict) -> list[str]:
    tags = []

    if not customer["phone"]:
        tags.append("资料待补")

    if customer["level"] == "VIP" or customer["amount"] >= 3000:
        tags.append("高价值")

    if customer["days_since_contact"] > 7:
        tags.append("需要回访")
    else:
        tags.append("联系正常")

    return tags


def main() -> None:
    for customer in customers:
        print(f"{customer['name']}：{', '.join(tag_customer(customer))}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "06",
    title: "循环：一条规则跑完整张表",
    subtitle: "为什么检查一行之后就能检查一批",
    problem: "同一条缺资料规则要检查 2000 行，人工逐行看会漏，循环让规则按同一标准跑完。",
    concepts: ["for", "累计", "计数", "列表追加"],
    artifact: "批量检查结果",
    next: "字符串清洗：处理空格、别名和格式",
    example: {
      files: {
        "batch_check.py": `from __future__ import annotations

customers = [
    {"name": "李雷", "phone": "13800000001", "city": "上海"},
    {"name": "韩梅梅", "phone": "", "city": "杭州"},
    {"name": "王芳", "phone": "13900000003", "city": ""},
    {"name": "赵强", "phone": "", "city": ""},
]


def main() -> None:
    incomplete = []
    complete_count = 0

    for customer in customers:
        if customer["phone"] and customer["city"]:
            complete_count += 1
        else:
            incomplete.append(customer)

    print(f"完整客户：{complete_count} 位")
    print(f"待补客户：{len(incomplete)} 位")
    for customer in incomplete:
        print(f"- {customer['name']}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "07",
    title: "字符串清洗：空格、大小写和格式",
    subtitle: "表格字段为什么看着一样实际不一样",
    problem: "来源字段里同时出现“官网”“ 官网”“网站”和“Web”，统计结果会被拆散。",
    concepts: ["strip", "replace", "split", "in", "标准化映射"],
    artifact: "来源字段标准化",
    next: "数字和日期：计算金额、天数和超期",
    example: {
      files: {
        "normalize_source.py": `from __future__ import annotations

raw_sources = ["官网", " 官网 ", "网站", "Web", "展会", "展会-上海", "转介绍"]

source_aliases = {
    "官网": "官网",
    "网站": "官网",
    "web": "官网",
    "展会": "展会",
    "转介绍": "转介绍",
}


def normalize_source(source: str) -> str:
    text = source.strip().lower()
    if "-" in text:
        text = text.split("-", 1)[0]
    return source_aliases.get(text, "其他")


def main() -> None:
    for source in raw_sources:
        print(f"{source!r} -> {normalize_source(source)}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "08",
    title: "数字和日期：金额、天数和超期",
    subtitle: "订单金额和最近联系时间怎样计算",
    problem: "最近联系时间超过 14 天的客户需要提醒，订单金额也要进入分层规则。",
    concepts: ["int", "float", "datetime", "日期差", "格式转换"],
    artifact: "超期客户清单",
    next: "函数：把重复规则变成可复用步骤",
    example: {
      files: {
        "overdue_check.py": `from __future__ import annotations

from datetime import date, datetime

today = date(2026, 8, 2)
customers = [
    {"name": "李雷", "last_contact": "2026-07-30", "amount": "3200.50"},
    {"name": "韩梅梅", "last_contact": "2026-07-10", "amount": "500"},
    {"name": "王芳", "last_contact": "", "amount": "1800"},
]


def parse_date(text: str) -> date | None:
    if not text:
        return None
    return datetime.strptime(text, "%Y-%m-%d").date()


def main() -> None:
    for customer in customers:
        contact_date = parse_date(customer["last_contact"])
        amount = float(customer["amount"])
        if contact_date is None:
            print(f"{customer['name']}：没有联系记录，金额 {amount:.2f}")
            continue

        days = (today - contact_date).days
        status = "超期" if days > 14 else "正常"
        print(f"{customer['name']}：{days} 天未联系，{status}，金额 {amount:.2f}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "09",
    title: "函数：把重复规则变成可复用步骤",
    subtitle: "同一条规则怎样在多张表里复用",
    problem: "缺资料检查在客户表、订单表和回访表里反复出现，复制代码会让规则越来越难改。",
    concepts: ["def", "参数", "返回值", "单一职责"],
    artifact: "is_incomplete_customer",
    next: "模块：把脚本拆成几份文件",
    example: {
      files: {
        "checks.py": `from __future__ import annotations


def is_incomplete_customer(customer: dict) -> bool:
    return not customer.get("name") or not customer.get("phone")


def need_followup(customer: dict) -> bool:
    return customer.get("days_since_contact", 0) > 7


def main() -> None:
    customers = [
        {"name": "李雷", "phone": "13800000001", "days_since_contact": 3},
        {"name": "韩梅梅", "phone": "", "days_since_contact": 12},
    ]

    for customer in customers:
        print(customer["name"], {
            "资料不完整": is_incomplete_customer(customer),
            "需要回访": need_followup(customer),
        })


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "10",
    title: "模块：把脚本拆成几份文件",
    subtitle: "脚本变长后怎样保持清楚",
    problem: "一个脚本里同时放读取、检查、统计和输出，后续改规则时很容易牵动无关代码。",
    concepts: ["import", "模块边界", "入口文件", "职责拆分"],
    artifact: "checks.py 和 report.py",
    next: "读写 CSV 文件：进入真实表格",
    example: {
      files: {
        "checks.py": `from __future__ import annotations


def missing_phone(customer: dict) -> bool:
    return not customer.get("phone")
`,
        "report.py": `from __future__ import annotations


def print_missing(customers: list[dict]) -> None:
    print("待补手机号：")
    for customer in customers:
        print(f"- {customer['name']}")
`,
        "main.py": `from __future__ import annotations

from checks import missing_phone
from report import print_missing

customers = [
    {"name": "李雷", "phone": "13800000001"},
    {"name": "韩梅梅", "phone": ""},
]


def main() -> None:
    missing = [customer for customer in customers if missing_phone(customer)]
    print_missing(missing)


if __name__ == "__main__":
    main()
`
      }
    },
    run: "main.py"
  },
  {
    no: "11",
    title: "读写 CSV 文件",
    subtitle: "怎样从真实表格文件读取和输出",
    problem: "客户发来的 CSV 需要被脚本读取，检查后还要输出一份待补信息名单。",
    concepts: ["csv", "路径", "编码", "表头", "写入文件"],
    artifact: "清洗后 CSV",
    next: "JSON：理解系统接口常见数据形态",
    example: {
      files: {
        "customers.csv": `name,phone,city,source
李雷,13800000001,上海,官网
韩梅梅,,杭州,展会
王芳,13900000003,,官网
`,
        "csv_cleaning.py": `from __future__ import annotations

import csv
from pathlib import Path

base = Path(__file__).parent
input_file = base / "customers.csv"
output_file = base / "missing_customers.csv"


def main() -> None:
    with input_file.open("r", encoding="utf-8", newline="") as file:
        rows = list(csv.DictReader(file))

    missing = [row for row in rows if not row["phone"] or not row["city"]]

    with output_file.open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=["name", "missing"])
        writer.writeheader()
        for row in missing:
            fields = []
            if not row["phone"]:
                fields.append("phone")
            if not row["city"]:
                fields.append("city")
            writer.writerow({"name": row["name"], "missing": "|".join(fields)})

    print(f"已输出：{output_file.name}，{len(missing)} 行")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "12",
    title: "JSON：系统接口常见的数据形态",
    subtitle: "JSON 和字典、列表是什么关系",
    problem: "系统导出的客户数据不是表格，而是一段 JSON，脚本要知道怎样取出客户列表。",
    concepts: ["json", "嵌套结构", "dict/list 映射", "默认值"],
    artifact: "接口样例解析",
    next: "Excel/表格实战入口：先做数据体检",
    example: {
      files: {
        "crm_response.json": `{
  "status": "ok",
  "data": {
    "customers": [
      {"name": "李雷", "phone": "13800000001", "city": "上海"},
      {"name": "韩梅梅", "phone": "", "city": "杭州"}
    ]
  }
}
`,
        "parse_api_json.py": `from __future__ import annotations

import json
from pathlib import Path

response_file = Path(__file__).with_name("crm_response.json")


def main() -> None:
    payload = json.loads(response_file.read_text(encoding="utf-8"))
    customers = payload.get("data", {}).get("customers", [])

    print(f"接口状态：{payload.get('status')}")
    print(f"客户数量：{len(customers)}")
    for customer in customers:
        print(f"- {customer['name']}｜{customer.get('phone') or '手机号待补'}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "13",
    title: "Excel/表格实战入口",
    subtitle: "客户交来的 xlsx/csv 应该先检查什么",
    problem: "客户交来的表头可能叫“手机号”“电话”或“mobile”，脚本必须先判断数据是否可用。",
    concepts: ["表头", "空值", "重复行", "字段映射"],
    artifact: "数据体检报告",
    next: "分组统计：从明细生成管理视图",
    example: {
      files: {
        "table_health_check.py": `from __future__ import annotations

rows = [
    {"姓名": "李雷", "电话": "13800000001", "城市": "上海"},
    {"姓名": "韩梅梅", "电话": "", "城市": "杭州"},
    {"姓名": "李雷", "电话": "13800000001", "城市": "上海"},
]

field_map = {"姓名": "name", "电话": "phone", "城市": "city"}
required_headers = set(field_map)


def main() -> None:
    headers = set(rows[0])
    missing_headers = required_headers - headers
    empty_phone = [row for row in rows if not row["电话"]]
    seen = set()
    duplicates = []

    for row in rows:
        key = (row["姓名"], row["电话"])
        if key in seen:
            duplicates.append(row)
        seen.add(key)

    print(f"缺失表头：{sorted(missing_headers) or '无'}")
    print(f"空手机号：{len(empty_phone)} 行")
    print(f"重复记录：{len(duplicates)} 行")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "14",
    title: "分组统计：按来源、城市、销售汇总",
    subtitle: "怎样从明细变成管理能看的小表",
    problem: "运营要看不同来源客户数量、城市分布和销售负责量，明细表需要汇总成小报表。",
    concepts: ["dict 累计", "set", "排序", "Top N"],
    artifact: "来源/城市统计",
    next: "订单检查：金额、状态和异常",
    example: {
      files: {
        "group_summary.py": `from __future__ import annotations

customers = [
    {"name": "李雷", "city": "上海", "source": "官网", "owner": "张三"},
    {"name": "韩梅梅", "city": "杭州", "source": "展会", "owner": "李四"},
    {"name": "王芳", "city": "上海", "source": "官网", "owner": "张三"},
]


def count_by(rows: list[dict], field: str) -> dict[str, int]:
    result: dict[str, int] = {}
    for row in rows:
        key = row.get(field) or "未知"
        result[key] = result.get(key, 0) + 1
    return result


def main() -> None:
    for field in ["source", "city", "owner"]:
        print(f"{field} 统计：")
        for key, count in sorted(count_by(customers, field).items(), key=lambda item: item[1], reverse=True):
            print(f"- {key}: {count}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "15",
    title: "订单检查：金额、状态和异常",
    subtitle: "订单表里哪些规则适合自动查",
    problem: "已付款订单金额为 0，取消订单仍被计入日报，都会让经营数据失真。",
    concepts: ["数字比较", "状态枚举", "异常清单", "规则表"],
    artifact: "异常订单名单",
    next: "生成日报：把多个结果合成一个输出",
    example: {
      files: {
        "order_check.py": `from __future__ import annotations

orders = [
    {"order_id": "A1001", "customer": "李雷", "amount": 1200.5, "status": "paid"},
    {"order_id": "A1002", "customer": "韩梅梅", "amount": 0, "status": "paid"},
    {"order_id": "A1003", "customer": "王芳", "amount": 800, "status": "cancelled"},
]


def find_order_issues(order: dict) -> list[str]:
    issues = []
    if order["status"] == "paid" and order["amount"] <= 0:
        issues.append("已付款金额异常")
    if order["status"] == "cancelled" and order["amount"] > 0:
        issues.append("取消订单仍有金额")
    if order["status"] not in {"paid", "pending", "cancelled"}:
        issues.append("未知状态")
    return issues


def main() -> None:
    for order in orders:
        issues = find_order_issues(order)
        if issues:
            print(f"{order['order_id']}｜{order['customer']}：{', '.join(issues)}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "16",
    title: "生成日报：把多个结果合成一个输出",
    subtitle: "脚本怎样产出日报文本和文件",
    problem: "每天手工复制客户统计、异常订单和待回访名单，既慢又容易漏。",
    concepts: ["字符串模板", "文件写入", "输出目录", "日期命名"],
    artifact: "每日客户运营日报",
    next: "虚拟环境和依赖：让客户电脑也能复现",
    example: {
      files: {
        "daily_report.py": `from __future__ import annotations

from pathlib import Path

output_dir = Path(__file__).parent / "outputs"
output_dir.mkdir(exist_ok=True)
report_file = output_dir / "daily-report-2026-08-02.txt"

summary = {
    "new_customers": 18,
    "missing_info": 3,
    "overdue_followup": 5,
    "order_issues": 2,
}


def build_report(data: dict[str, int]) -> str:
    return f"""客户运营日报
新增客户：{data['new_customers']}
待补资料：{data['missing_info']}
超期回访：{data['overdue_followup']}
异常订单：{data['order_issues']}
"""


def main() -> None:
    report = build_report(summary)
    report_file.write_text(report, encoding="utf-8")
    print(report)
    print(f"已写入：{report_file}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "17",
    title: "虚拟环境和依赖",
    subtitle: "为什么客户电脑和开发电脑结果不同",
    problem: "开发电脑能运行，客户电脑提示找不到库，往往是环境和依赖没有被固定。",
    concepts: ["venv", "pip", "requirements.txt", "复现环境"],
    artifact: "独立运行环境",
    next: "常见报错怎么读",
    example: {
      files: {
        "requirements.txt": `# 本期前半段示例只使用 Python 标准库
# 后续如果引入第三方库，把库名和版本写在这里
`,
        "env_check.py": `from __future__ import annotations

import sys
from pathlib import Path


def main() -> None:
    print(f"Python 版本：{sys.version.split()[0]}")
    print(f"解释器路径：{sys.executable}")
    print(f"requirements 是否存在：{Path(__file__).with_name('requirements.txt').exists()}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "18",
    title: "常见报错怎么读",
    subtitle: "报错信息怎样定位文件、行号和原因",
    problem: "脚本报错后客户只看到一屏英文，不知道应该看文件、行号还是最后一行异常类型。",
    concepts: ["traceback", "异常类型", "行号", "最小复现"],
    artifact: "报错排查卡片",
    next: "异常处理：让脚本遇到坏数据不断掉",
    example: {
      files: {
        "error_examples.py": `from __future__ import annotations

examples = {
    "FileNotFoundError": "文件路径不对或文件不存在",
    "KeyError": "字典里没有这个字段名",
    "ValueError": "值的格式不能转换成目标类型",
    "TypeError": "值的类型不支持当前操作",
}


def main() -> None:
    print("常见报错阅读卡片：")
    for error, meaning in examples.items():
        print(f"- {error}: {meaning}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "19",
    title: "异常处理：让脚本遇到坏数据不断掉",
    subtitle: "坏行、缺列、格式错怎样处理",
    problem: "一行日期格式错误不应该让整批任务全部失败，但关键字段缺失又必须被记录。",
    concepts: ["try", "except", "raise", "坏数据记录"],
    artifact: "坏数据记录表",
    next: "日志：给别人运行时留下线索",
    example: {
      files: {
        "safe_parse.py": `from __future__ import annotations

from datetime import datetime

rows = [
    {"name": "李雷", "last_contact": "2026-07-30"},
    {"name": "韩梅梅", "last_contact": "2026/07/xx"},
    {"name": "王芳", "last_contact": ""},
]


def parse_contact(row: dict) -> tuple[datetime | None, str | None]:
    text = row.get("last_contact", "")
    if not text:
        return None, "缺少联系日期"
    try:
        return datetime.strptime(text, "%Y-%m-%d"), None
    except ValueError:
        return None, f"日期格式错误：{text}"


def main() -> None:
    bad_rows = []
    for row in rows:
        value, error = parse_contact(row)
        if error:
            bad_rows.append({"name": row["name"], "error": error})
        else:
            print(f"{row['name']}：{value.date()}")

    print("坏数据：")
    for row in bad_rows:
        print(f"- {row['name']}：{row['error']}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "20",
    title: "日志：给别人运行时留下线索",
    subtitle: "脚本跑完为什么要留下记录",
    problem: "客户说“昨天跑了”，但没人知道处理了多少行、跳过了哪些坏数据、输出在哪里。",
    concepts: ["logging", "INFO", "WARNING", "ERROR", "日志文件"],
    artifact: "运行日志",
    next: "调用 API：从系统拿客户数据",
    example: {
      files: {
        "run_with_logging.py": `from __future__ import annotations

import logging
from pathlib import Path

log_file = Path(__file__).with_name("run.log")

logging.basicConfig(
    filename=log_file,
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
)


def main() -> None:
    customers = [{"name": "李雷"}, {"name": ""}]
    logging.info("开始处理客户，数量=%s", len(customers))

    for customer in customers:
        if not customer["name"]:
            logging.warning("跳过缺姓名客户")
            continue
        logging.info("处理客户：%s", customer["name"])

    logging.info("处理完成")
    print(f"日志已写入：{log_file}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "21",
    title: "调用 API：从系统拿客户数据",
    subtitle: "接口返回结果怎样进入检查流程",
    problem: "客户数据来自 CRM 接口，不再手工导出，脚本要看状态码、解析 JSON，并保护访问凭证。",
    concepts: ["HTTP", "headers", "status code", "JSON", "超时"],
    artifact: "拉取客户接口样例",
    next: "批量文件自动化：处理整个文件夹",
    example: {
      files: {
        "fetch_customers.py": `from __future__ import annotations

# 为了让示例离线可运行，这里模拟一次 API 响应。
response = {
    "status_code": 200,
    "json": {
        "customers": [
            {"name": "李雷", "phone": "13800000001"},
            {"name": "韩梅梅", "phone": ""},
        ]
    },
}


def main() -> None:
    if response["status_code"] != 200:
        raise RuntimeError(f"接口失败：{response['status_code']}")

    customers = response["json"]["customers"]
    print(f"接口客户数量：{len(customers)}")
    for customer in customers:
        print(f"- {customer['name']}｜{customer.get('phone') or '手机号待补'}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "22",
    title: "批量文件自动化",
    subtitle: "一个文件夹里几十个文件怎样统一处理",
    problem: "每天收到多个城市的日报文件，人工改名和汇总容易漏文件、覆盖文件。",
    concepts: ["pathlib", "glob", "文件命名", "输入输出隔离"],
    artifact: "批量改名/汇总脚本",
    next: "参数配置：不改代码也能换文件",
    example: {
      files: {
        "batch_files.py": `from __future__ import annotations

from pathlib import Path

base = Path(__file__).parent
input_dir = base / "inputs"
output_dir = base / "outputs"
input_dir.mkdir(exist_ok=True)
output_dir.mkdir(exist_ok=True)

for city in ["shanghai", "hangzhou", "shenzhen"]:
    (input_dir / f"{city}.txt").write_text(f"{city} daily report", encoding="utf-8")


def main() -> None:
    for index, file in enumerate(sorted(input_dir.glob("*.txt")), start=1):
        target = output_dir / f"report-{index:02d}-{file.name}"
        target.write_text(file.read_text(encoding="utf-8"), encoding="utf-8")
        print(f"{file.name} -> {target.name}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
  {
    no: "23",
    title: "参数配置：不改代码也能换文件",
    subtitle: "同事怎样指定输入文件和输出目录",
    problem: "客户每次换文件都要打开代码改路径，既危险又容易改坏脚本。",
    concepts: ["argparse", "输入路径", "输出路径", "默认值"],
    artifact: "命令行参数版脚本",
    next: "交付一个客户可用小工具",
    example: {
      files: {
        "customers.csv": `name,phone
李雷,13800000001
韩梅梅,
`,
        "cli_tool.py": `from __future__ import annotations

import argparse
import csv
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="检查客户手机号")
    parser.add_argument("--input", default="customers.csv", help="输入 CSV 文件")
    parser.add_argument("--output", default="missing.csv", help="输出 CSV 文件")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    base = Path(__file__).parent
    input_file = base / args.input
    output_file = base / args.output

    with input_file.open("r", encoding="utf-8", newline="") as file:
        rows = list(csv.DictReader(file))

    missing = [row for row in rows if not row["phone"]]

    with output_file.open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=["name"])
        writer.writeheader()
        writer.writerows({"name": row["name"]} for row in missing)

    print(f"已输出：{output_file.name}")


if __name__ == "__main__":
    main()
`
      }
    },
    runArgs: ["--output", "missing-out.csv"]
  },
  {
    no: "24",
    title: "交付一个客户可用小工具",
    subtitle: "脚本交付前要检查哪些东西",
    problem: "脚本能在开发电脑上跑，不代表客户知道怎么使用、怎么判断结果、遇到错误找谁。",
    concepts: ["README", "示例数据", "验收清单", "版本说明"],
    artifact: "完整交付包",
    next: "整期结束：从会运行到能交付",
    example: {
      files: {
        "delivery_check.py": `from __future__ import annotations

from pathlib import Path

required = ["README.md", "customers.csv", "run.py", "outputs"]
base = Path(__file__).parent / "delivery_package"
base.mkdir(exist_ok=True)
(base / "outputs").mkdir(exist_ok=True)
(base / "README.md").write_text("运行：python run.py\\n输出：outputs/\\n", encoding="utf-8")
(base / "customers.csv").write_text("name,phone\\n李雷,13800000001\\n", encoding="utf-8")
(base / "run.py").write_text("print('客户工具运行完成')\\n", encoding="utf-8")


def main() -> None:
    print("交付包检查：")
    for item in required:
        exists = (base / item).exists()
        print(f"- {item}: {'OK' if exists else '缺失'}")


if __name__ == "__main__":
    main()
`
      }
    }
  },
];

const sceneTitles = [
  ["真实问题", "先从业务后果进入"],
  ["概念定位", "把语法放回任务里"],
  ["最小代码", "只保留本集需要的动作"],
  ["数据流向", "看清输入、规则和输出"],
  ["常见误区", "先避开会造成返工的写法"],
  ["实战改造", "放回客户运营案例"],
  ["验收动作", "做出一个能复查的结果"],
  ["收束", "接到下一步能力"],
];

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function write(file, content) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, content.trimStart(), "utf-8");
}

function scriptFor(ep) {
  const conceptText = ep.concepts.join("、");
  return `# EP${ep.no}｜${ep.title}

## 视频定位

- 副标题：${ep.subtitle}
- 受众：正在把 Python 用到客户名单、订单表、日报或文件自动化里的业务用户。
- 目标：围绕“${ep.artifact}”讲清 ${conceptText}。
- 口播体量：约 5 至 8 分钟。
- 发布状态：local-only，未制作音频与视频。

## 分场口播

### 01｜真实问题｜先从业务后果进入

视觉关键词：${ep.problem}

${ep.problem}

Python 在这里不是为了展示语法，而是为了把这条业务要求变成可重复执行的步骤。

只要输入、规则和输出被拆清楚，同一套逻辑就能交给脚本稳定运行。

### 02｜概念定位｜把语法放回任务里

视觉关键词：${conceptText} 与客户数据处理流程连线。

这一集用到的核心概念是 ${conceptText}。

这些词不需要孤立背诵。它们分别负责表达数据、组织规则、控制流程或留下结果。

判断一个概念有没有学会，要看能不能把它用回客户名单、订单检查或日报输出。

### 03｜最小代码｜只保留本集需要的动作

视觉关键词：核心代码片段，输入在左，规则在中间，输出在右。

先写最小代码，不急着做完整工具。

最小代码只证明一件事：给定一小组样例数据，规则能得到可读结果。

这一步越清楚，后面扩展到文件、参数、日志和交付时越稳。

### 04｜数据流向｜看清输入、规则和输出

视觉关键词：输入数据 -> 检查规则 -> ${ep.artifact}。

任何客户脚本都可以先画成三段：输入是什么，规则是什么，输出是什么。

输入可能是一张表、一段 JSON 或一个文件夹。规则来自业务要求。输出要能让人复核。

本集最终产物是：${ep.artifact}。

### 05｜常见误区｜先避开会造成返工的写法

视觉关键词：错误写法和推荐写法对比。

初学时最容易犯的错，是把能跑通的一小段代码直接复制很多份。

短期看省事，长期看会让规则分散，字段名混乱，报错难查。

所以每集都要保留一个边界：这段代码解决什么，不解决什么，遇到坏数据怎么反馈。

### 06｜实战改造｜放回客户运营案例

视觉关键词：客户名单、订单表、日报结果中的对应位置高亮。

把代码放回贯穿案例后，目标就更具体了。

客户运营团队需要检查缺失字段、标记回访优先级、汇总来源城市，最后生成日报。

这一集的能力会成为后续自动检查和报表输出的一块积木。

### 07｜验收动作｜做出一个能复查的结果

视觉关键词：终端输出、生成文件或检查清单。

本集结束时，不能只说“理解了概念”。

更好的验收是运行示例脚本，看到明确输出，并知道如何把字段名、规则或文件名改成自己的场景。

能复查，才算进入可交付的方向。

### 08｜收束｜接到下一步能力

视觉关键词：${ep.artifact} 被放入整期路线图，下一集“${ep.next}”点亮。

${ep.title} 的关键，不是把 ${conceptText} 讲完，而是让客户多掌握一个稳定动作：${ep.artifact}。

这个动作完成后，下一步进入：${ep.next}。

## 结尾承接

下一步进入 ${ep.next}。
`;
}

function storyboardFor(ep) {
  return `# EP${ep.no} 分镜与画面设计

## 基本参数

- 标题：${ep.title}
- 预计时长：5 至 8 分钟
- 视觉核心：围绕“输入 -> 规则 -> ${ep.artifact}”组织画面。

## 分场设计

| 场景 | 画面主体 | 关键同步点 | 备注 |
| ---: | --- | --- | --- |
${sceneTitles.map((scene, index) => `| ${String(index + 1).padStart(2, "0")} | ${scene[0]} | ${scene[1]} | 与本集产物“${ep.artifact}”对齐 |`).join("\n")}

## 字幕与画面约束

- 代码窗口只展示本集核心片段，完整代码放文章。
- 底部字幕最多两行，避开代码和表格主体。
- 混排词如 ${ep.concepts.map((item) => "`" + item + "`").join("、")} 不拆行。
- 连接线只连接结构关系，不穿过文字。
`;
}

function videoDataFor(ep) {
  const scenes = sceneTitles.map((scene, index) => ({
    id: `scene-${String(index + 1).padStart(2, "0")}`,
    chapter: scene[0],
    title: scene[1],
    visual: ["table", "concept-map", "code", "flow", "compare", "case", "terminal", "roadmap"][index],
    nodes: index === 7 ? [ep.artifact, ep.next] : ep.concepts,
    narration: [
      index === 0 ? ep.problem : `${scene[1]}，这一段服务于“${ep.artifact}”。`,
      `核心概念是 ${ep.concepts.join("、")}，它们必须落回客户名单、订单表、日报或文件处理。`,
      index === 7 ? `这一集收束到 ${ep.artifact}，下一步进入 ${ep.next}。` : `运行示例后，输出要能被客户复查，而不是只证明代码没有报错。`,
    ],
  }));

  return `export default ${JSON.stringify({
    id: `ep${ep.no}`,
    no: `EP${ep.no}`,
    title: ep.title,
    subtitle: ep.subtitle,
    status: "planned",
    scenes,
  }, null, 2)};
`;
}

function articleFor(ep) {
  const mainFile = ep.run || Object.keys(ep.example.files).find((file) => file.endsWith(".py")) || Object.keys(ep.example.files)[0];
  const runLine = mainFile.endsWith(".py")
    ? `python3 examples/ep${ep.no}/${mainFile}${ep.runArgs ? " " + ep.runArgs.join(" ") : ""}`
    : `ls examples/ep${ep.no}`;

  return `# ${ep.title}

> 对应视频：EP${ep.no}《${ep.title}》  
> 本地脚本：\`series/ep${ep.no}/script.md\`  
> 示例代码：\`examples/ep${ep.no}/${mainFile}\`  
> 最后核验：2026-08-02

这篇文章是 EP${ep.no} 的实践版。视频负责讲清“${ep.subtitle}”，文章补充完整代码、运行方式、迁移清单和常见错误。

## 这篇解决什么问题

${ep.problem}

本集产物是：**${ep.artifact}**。

## 视频核心判断

${ep.concepts.map((concept) => `- \`${concept}\` 要服务于真实客户数据处理。`).join("\n")}

判断是否学会，不看能不能背概念，而看能不能运行脚本并得到可复查输出。

## 运行示例

\`\`\`bash
cd /Users/niu/project/AI/技术科普/python-basics-customer-course
${runLine}
\`\`\`

运行后检查三件事：

- 输入数据是否符合本集假设。
- 规则输出是否能解释。
- 文件或终端结果是否方便客户复核。

## 代码文件

本集示例位于：

\`\`\`text
examples/ep${ep.no}/
${Object.keys(ep.example.files).map((file) => `  ${file}`).join("\n")}
\`\`\`

## 修改成自己的场景

1. 先替换样例数据，不急着改规则。
2. 确认字段名和客户真实表头一致。
3. 一次只改一条规则，运行后看输出。
4. 把异常、空值或跳过记录写清楚。
5. 如果要交给同事运行，把命令和预期输出写进 README。

## 常见误区

| 误区 | 后果 | 修正 |
| --- | --- | --- |
| 只追求脚本能跑 | 输出不可复查 | 同时输出数量、名单或文件路径 |
| 直接套用字段名 | 客户表头不一致时报错 | 先做字段说明或字段映射 |
| 把坏数据静默跳过 | 结果看似正常但漏处理 | 坏数据要记录原因 |
| 一次改很多规则 | 出错后难定位 | 每次只改一个规则点 |

## 读完之后能完成什么

你应该能运行本集示例，并把它改成自己的客户名单、订单表、日报或文件处理场景。

下一篇进入：${ep.next}。
`;
}

function productionCardFor(ep) {
  return `# EP${ep.no} 制作卡

- 标题：${ep.title}
- 副标题：${ep.subtitle}
- 目标时长：5 至 8 分钟
- 目标观众：正在把 Python 基础能力用到客户数据处理里的业务用户
- 核心判断：${ep.concepts.join("、")} 必须服务于“${ep.artifact}”，不能停留在语法名词。
- 开场证据：${ep.problem}
- 结尾动作：观众能运行示例，并得到“${ep.artifact}”。

## 画面风格

- 从真实客户数据或文件现场进入。
- 中段展示最小代码和数据流。
- 结尾展示终端输出、生成文件或检查清单。

## 关键风险

- 不使用制作元话语。
- 不把代码堆成文档朗读。
- 不把规划状态误写成已渲染或已发布。
`;
}

for (const ep of episodes) {
  const epId = `ep${ep.no}`;
  write(path.join(root, "series", epId, "script.md"), scriptFor(ep));
  write(path.join(root, "series", epId, "storyboard.md"), storyboardFor(ep));
  write(path.join(root, "series", epId, "video-data.mjs"), videoDataFor(ep));
  write(path.join(root, "articles", `${ep.no}-${slug(ep.title)}.md`), articleFor(ep));
  write(path.join(root, "production-cards", `${epId}.md`), productionCardFor(ep));

  for (const [file, content] of Object.entries(ep.example.files)) {
    write(path.join(root, "examples", epId, file), content);
  }
}

function slug(title) {
  const map = {
    "条件判断：把业务规则写清楚": "customer-rules-if",
    "循环：一条规则跑完整张表": "batch-loop",
    "字符串清洗：空格、大小写和格式": "string-cleaning",
    "数字和日期：金额、天数和超期": "numbers-dates-overdue",
    "函数：把重复规则变成可复用步骤": "functions-reusable-rules",
    "模块：把脚本拆成几份文件": "modules-split-script",
    "读写 CSV 文件": "csv-read-write",
    "JSON：系统接口常见的数据形态": "json-api-shape",
    "Excel/表格实战入口": "table-health-check",
    "分组统计：按来源、城市、销售汇总": "group-summary",
    "订单检查：金额、状态和异常": "order-check",
    "生成日报：把多个结果合成一个输出": "daily-report",
    "虚拟环境和依赖": "venv-dependencies",
    "常见报错怎么读": "read-traceback",
    "异常处理：让脚本遇到坏数据不断掉": "exception-handling",
    "日志：给别人运行时留下线索": "logging",
    "调用 API：从系统拿客户数据": "api-fetch-customers",
    "批量文件自动化": "batch-files",
    "参数配置：不改代码也能换文件": "argparse-config",
    "交付一个客户可用小工具": "delivery-package",
  };
  return map[title] || title.toLowerCase().replace(/\s+/g, "-");
}

console.log(`Generated ${episodes.length} episode text packages.`);

