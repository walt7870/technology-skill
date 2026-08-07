from __future__ import annotations


def is_incomplete_customer(customer: dict) -> bool:
    return not customer.get("name") or not customer.get("phone")


def need_followup(customer: dict) -> bool:
    return customer.get("days_since_contact", 0) > 7


def main() -> None:
    customers = [
        {"name": "李雷", "phone": "13800000001", "days_since_contact": 3},
        {"name": "韩梅梅", "phone": "", "days_since_contact": 12},
    ]

    for customer in customers:
        print(customer["name"], {
            "资料不完整": is_incomplete_customer(customer),
            "需要回访": need_followup(customer),
        })


if __name__ == "__main__":
    main()
