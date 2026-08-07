from __future__ import annotations

from datetime import date, datetime

today = date(2026, 8, 2)
customers = [
    {"name": "李雷", "last_contact": "2026-07-30", "amount": "3200.50"},
    {"name": "韩梅梅", "last_contact": "2026-07-10", "amount": "500"},
    {"name": "王芳", "last_contact": "", "amount": "1800"},
]


def parse_date(text: str) -> date | None:
    if not text:
        return None
    return datetime.strptime(text, "%Y-%m-%d").date()


def main() -> None:
    for customer in customers:
        contact_date = parse_date(customer["last_contact"])
        amount = float(customer["amount"])
        if contact_date is None:
            print(f"{customer['name']}：没有联系记录，金额 {amount:.2f}")
            continue

        days = (today - contact_date).days
        status = "超期" if days > 14 else "正常"
        print(f"{customer['name']}：{days} 天未联系，{status}，金额 {amount:.2f}")


if __name__ == "__main__":
    main()
