from __future__ import annotations

import csv
from pathlib import Path

base = Path(__file__).parent
input_file = base / "customers.csv"
output_file = base / "missing_customers.csv"


def main() -> None:
    with input_file.open("r", encoding="utf-8", newline="") as file:
        rows = list(csv.DictReader(file))

    missing = [row for row in rows if not row["phone"] or not row["city"]]

    with output_file.open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=["name", "missing"])
        writer.writeheader()
        for row in missing:
            fields = []
            if not row["phone"]:
                fields.append("phone")
            if not row["city"]:
                fields.append("city")
            writer.writerow({"name": row["name"], "missing": "|".join(fields)})

    print(f"已输出：{output_file.name}，{len(missing)} 行")


if __name__ == "__main__":
    main()
