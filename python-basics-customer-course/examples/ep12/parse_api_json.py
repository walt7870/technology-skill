from __future__ import annotations

import json
from pathlib import Path

response_file = Path(__file__).with_name("crm_response.json")


def main() -> None:
    payload = json.loads(response_file.read_text(encoding="utf-8"))
    customers = payload.get("data", {}).get("customers", [])

    print(f"接口状态：{payload.get('status')}")
    print(f"客户数量：{len(customers)}")
    for customer in customers:
        print(f"- {customer['name']}｜{customer.get('phone') or '手机号待补'}")


if __name__ == "__main__":
    main()
