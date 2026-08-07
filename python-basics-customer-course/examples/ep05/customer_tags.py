from __future__ import annotations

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
