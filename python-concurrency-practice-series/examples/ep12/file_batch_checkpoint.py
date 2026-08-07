from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
import json
import time

STATE = Path('batch_state.json')

def load_state():
    return json.loads(STATE.read_text()) if STATE.exists() else {}

def save_state(state):
    STATE.write_text(json.dumps(state, ensure_ascii=False, indent=2))

def iter_batches(root, size=100):
    batch = []
    for path in Path(root).rglob('*'):
        if path.is_file():
            batch.append(path)
        if len(batch) >= size:
            yield batch
            batch = []
    if batch:
        yield batch

def handle_file(path):
    time.sleep(0.01)
    return {'bytes': path.stat().st_size}

def run(root='.'):
    state = load_state()
    with ThreadPoolExecutor(max_workers=8) as pool:
        for batch in iter_batches(root, 50):
            todo = [p for p in batch if state.get(str(p), {}).get('status') != 'done']
            futures = {pool.submit(handle_file, p): p for p in todo}
            for fut in as_completed(futures):
                path = futures[fut]
                try:
                    state[str(path)] = {'status': 'done', 'result': fut.result()}
                except Exception as exc:
                    state[str(path)] = {'status': 'failed', 'error': repr(exc)}
            save_state(state)

if __name__ == '__main__':
    run()
