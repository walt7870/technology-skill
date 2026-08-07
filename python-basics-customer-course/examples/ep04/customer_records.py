from __future__ import annotations


customers = [
    {
        "name": "李雷",
        "phone": "13800000001",
        "city": "上海",
        "source": "官网",
        "level": "VIP",
        "last_order": {"order_id": "A1001", "amount": 1200.5, "status": "paid"},
    },
    {
        "name": "韩梅梅",
        "phone": "",
        "city": "杭州",
        "source": "展会",
    },
    {
        "name": "王芳",
        "phone": "13900000003",
        "city": "",
        "source": "官网",
        "level": "普通",
    },
]


def describe_customer(customer: dict) -> str:
    name = customer["name"]
    city = customer.get("city") or "城市待补"
    level = customer.get("level", "普通")
    phone = customer.get("phone") or "手机号待补"
    return f"{name}｜{city}｜{level}｜{phone}"


def main() -> None:
    print("第一位客户姓名：")
    print(customers[0]["name"])

    print()
    print("客户结构列表：")
    for customer in customers:
        print("-", describe_customer(customer))

    print()
    print("最近订单示例：")
    first_order = customers[0]["last_order"]
    print(f"- 订单号：{first_order['order_id']}，金额：{first_order['amount']}")


if __name__ == "__main__":
    main()

