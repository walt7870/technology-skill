from __future__ import annotations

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
