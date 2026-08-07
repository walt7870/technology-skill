from __future__ import annotations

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
