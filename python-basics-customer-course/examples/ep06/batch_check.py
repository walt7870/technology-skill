from __future__ import annotations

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
