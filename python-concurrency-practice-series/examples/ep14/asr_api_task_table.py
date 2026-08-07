import asyncio
from dataclasses import dataclass, asdict

@dataclass
class Task:
    id: str
    path: str
    attempt: int = 0
    status: str = 'pending'
    charged: bool = False
    cost: float = 0.0

async def fake_api(task):
    await asyncio.sleep(0.05)
    return {'text': f'transcript for {task.path}', 'cost': 0.01}

async def transcribe(task, sem):
    task.attempt += 1
    task.status = 'running'
    try:
        async with sem:
            async with asyncio.timeout(2):
                result = await fake_api(task)
        task.status = 'done'
        task.charged = True
        task.cost += result['cost']
    except Exception:
        task.status = 'failed'
    return task

async def main():
    sem = asyncio.Semaphore(5)
    tasks = [Task(str(i), f'audio-{i}.wav') for i in range(20)]
    done = await asyncio.gather(*(transcribe(t, sem) for t in tasks))
    print([asdict(x) for x in done[:3]])

asyncio.run(main())
