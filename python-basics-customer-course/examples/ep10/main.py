from __future__ import annotations

from checks import missing_phone
from report import print_missing

customers = [
    {"name": "李雷", "phone": "13800000001"},
    {"name": "韩梅梅", "phone": ""},
]


def main() -> None:
    missing = [customer for customer in customers if missing_phone(customer)]
    print_missing(missing)


if __name__ == "__main__":
    main()
