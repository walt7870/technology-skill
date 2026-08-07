import asyncio


async def call_service(item: str) -> str:
    await asyncio.sleep(0.1)
    if item == "bad":
        raise ValueError("bad input")
    return f"{item}:ok"


async def run_one(item: str) -> tuple[str, str, str]:
    try:
        result = await asyncio.wait_for(call_service(item), timeout=1.0)
        return item, "success", result
    except TimeoutError:
        return item, "timeout", ""
    except Exception as exc:
        return item, "failed", repr(exc)


async def main() -> None:
    tasks = [asyncio.create_task(run_one(item)) for item in ["a", "bad", "c"]]
    for task in asyncio.as_completed(tasks):
        print(await task)


if __name__ == "__main__":
    asyncio.run(main())

