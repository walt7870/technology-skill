from __future__ import annotations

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
