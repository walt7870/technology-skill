import asyncio
import time

async def run_model(batch):
    await asyncio.sleep(0.03 + 0.005 * len(batch))
    return [f'result:{x}' for x in batch]

async def batcher(queue, batch_size=8, max_wait_ms=25):
    while True:
        item = await queue.get()
        batch = [item]
        deadline = time.perf_counter() + max_wait_ms / 1000
        while len(batch) < batch_size:
            timeout = max(0, deadline - time.perf_counter())
            if timeout == 0:
                break
            try:
                batch.append(await asyncio.wait_for(queue.get(), timeout))
            except asyncio.TimeoutError:
                break
        print(await run_model(batch))
        for _ in batch:
            queue.task_done()

async def main():
    queue = asyncio.Queue(maxsize=64)
    worker = asyncio.create_task(batcher(queue))
    for i in range(20):
        await queue.put(i)
    await queue.join()
    worker.cancel()

asyncio.run(main())
