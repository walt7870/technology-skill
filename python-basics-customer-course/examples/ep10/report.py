from __future__ import annotations


def print_missing(customers: list[dict]) -> None:
    print("待补手机号：")
    for customer in customers:
        print(f"- {customer['name']}")
