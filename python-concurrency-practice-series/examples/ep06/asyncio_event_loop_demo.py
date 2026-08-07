import asyncio


async def call_api(name: str, delay: float) -> str:
    await asyncio.sleep(delay)
    return f"{name}:done"


async def main() -> None:
    tasks = [
        asyncio.create_task(call_api("a", 0.3)),
        asyncio.create_task(call_api("b", 0.1)),
        asyncio.create_task(call_api("c", 0.2)),
    ]

    for task in asyncio.as_completed(tasks):
        print(await task)


if __name__ == "__main__":
    asyncio.run(main())

