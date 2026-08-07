from __future__ import annotations

import csv
from pathlib import Path


DATA_FILE = Path(__file__).with_name("customers.csv")


def load_customers(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8", newline="") as file:
        return list(csv.DictReader(file))


def find_incomplete_customers(customers: list[dict[str, str]]) -> list[dict[str, str]]:
    incomplete = []

    for customer in customers:
        if not customer["phone"] or not customer["city"]:
            incomplete.append(customer)

    return incomplete


def count_by_source(customers: list[dict[str, str]]) -> dict[str, int]:
    source_count: dict[str, int] = {}

    for customer in customers:
        source = customer["source"] or "未知来源"
        source_count[source] = source_count.get(source, 0) + 1

    return source_count


def main() -> None:
    customers = load_customers(DATA_FILE)
    incomplete = find_incomplete_customers(customers)
    source_count = count_by_source(customers)

    print("需要补信息的客户：")
    for customer in incomplete:
        missing = []
        if not customer["phone"]:
            missing.append("手机号")
        if not customer["city"]:
            missing.append("城市")

        print(f"- {customer['name']}：缺{','.join(missing)}")

    print()
    print("客户来源统计：")
    for source, count in source_count.items():
        print(f"- {source}：{count} 人")


if __name__ == "__main__":
    main()

