from __future__ import annotations

import logging
from pathlib import Path

log_file = Path(__file__).with_name("run.log")

logging.basicConfig(
    filename=log_file,
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s",
)


def main() -> None:
    customers = [{"name": "李雷"}, {"name": ""}]
    logging.info("开始处理客户，数量=%s", len(customers))

    for customer in customers:
        if not customer["name"]:
            logging.warning("跳过缺姓名客户")
            continue
        logging.info("处理客户：%s", customer["name"])

    logging.info("处理完成")
    print(f"日志已写入：{log_file}")


if __name__ == "__main__":
    main()
