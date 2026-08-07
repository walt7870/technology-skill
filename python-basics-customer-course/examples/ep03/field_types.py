from __future__ import annotations

from datetime import date


customer = {
    "name": "李雷",
    "phone": "013800000001",
    "city": "上海",
    "order_amount_text": "1200.50",
    "order_count_text": "3",
    "is_vip": True,
    "last_contact": None,
}


field_specs = [
    ("name", customer["name"], "str", "展示客户姓名"),
    ("phone", customer["phone"], "str", "保留前导零和格式"),
    ("city", customer["city"], "str", "筛选和分组"),
    ("order_amount", float(customer["order_amount_text"]), "float", "计算订单金额"),
    ("order_count", int(customer["order_count_text"]), "int", "计算购买次数"),
    ("is_vip", customer["is_vip"], "bool", "判断会员状态"),
    ("last_contact", customer["last_contact"], "None", "表示暂时没有联系记录"),
]


def main() -> None:
    print("客户字段类型说明")
    for field, value, type_name, usage in field_specs:
        print(f"- {field}: {value!r} -> {type_name}，用途：{usage}")

    today = date(2026, 8, 2)
    print()
    print(f"示例日期对象：{today!r}，适合做天数比较")


if __name__ == "__main__":
    main()

