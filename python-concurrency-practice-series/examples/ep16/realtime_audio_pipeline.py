import asyncio
from collections import deque

class RingBuffer:
    def __init__(self, max_frames=100):
        self.frames = deque(maxlen=max_frames)
    def push(self, frame):
        self.frames.append(frame)
    def read_latest(self, n):
        return list(self.frames)[-n:]

async def capture(buffer, chunks):
    for i in range(chunks):
        await asyncio.sleep(0.02)
        buffer.push(f'frame-{i}')

async def vad(buffer, out_q):
    for _ in range(10):
        await asyncio.sleep(0.1)
        chunk = buffer.read_latest(5)
        if chunk:
            await out_q.put({'audio': chunk, 'deadline_ms': 500})

async def uploader(in_q):
    while True:
        item = await in_q.get()
        await asyncio.sleep(0.05)
        print('partial result', item['audio'][-1])
        in_q.task_done()

async def main():
    buffer = RingBuffer()
    q = asyncio.Queue(maxsize=4)
    worker = asyncio.create_task(uploader(q))
    await asyncio.gather(capture(buffer, 60), vad(buffer, q))
    await q.join()
    worker.cancel()

asyncio.run(main())
