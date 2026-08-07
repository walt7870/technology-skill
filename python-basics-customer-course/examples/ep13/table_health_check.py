from __future__ import annotations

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
