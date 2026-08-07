import asyncio
from time import sleep


def blocking_call(item: str) -> str:
    sleep(0.2)
    return f"{item}:done"


async def run_one(item: str) -> str:
    return await asyncio.to_thread(blocking_call, item)


async def main() -> None:
    results = await asyncio.gather(*(run_one(item) for item in ["a", "b", "c"]))
    print(results)


if __name__ == "__main__":
    asyncio.run(main())

