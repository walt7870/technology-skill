from __future__ import annotations


def missing_phone(customer: dict) -> bool:
    return not customer.get("phone")
