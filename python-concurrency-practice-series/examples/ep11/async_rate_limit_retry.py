import asyncio
import random

class Retryable(Exception):
    pass

async def fake_call(item):
    await asyncio.sleep(0.05)
    if random.random() < 0.15:
        raise Retryable('429 or timeout')
    return {'id': item, 'status': 'done'}

async def call_with_retry(item, sem, attempts=3):
    for attempt in range(1, attempts + 1):
        try:
            async with sem:
                async with asyncio.timeout(1):
                    return await fake_call(item)
        except Retryable as exc:
            if attempt == attempts:
                return {'id': item, 'status': 'failed', 'error': str(exc), 'attempt': attempt}
            await asyncio.sleep(0.1 * 2 ** (attempt - 1))

async def main():
    sem = asyncio.Semaphore(8)
    results = await asyncio.gather(*(call_with_retry(i, sem) for i in range(30)))
    print(results[:5], '...', len(results))

asyncio.run(main())
