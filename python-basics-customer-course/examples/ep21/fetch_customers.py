from __future__ import annotations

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
