from __future__ import annotations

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
