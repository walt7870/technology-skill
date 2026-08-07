import subprocess
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path


def transcode(src, dst_dir='normalized'):
    src = Path(src)
    dst = Path(dst_dir) / (src.stem + '.wav')
    dst.parent.mkdir(exist_ok=True)
    cmd = ['ffmpeg', '-y', '-i', str(src), '-ar', '16000', '-ac', '1', str(dst)]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr[-500:])
    return dst


def run(paths, workers=3):
    with ThreadPoolExecutor(max_workers=workers) as pool:
        futures = {pool.submit(transcode, p): p for p in paths}
        for fut in as_completed(futures):
            src = futures[fut]
            try:
                print('done', src, '->', fut.result())
            except Exception as exc:
                print('failed', src, exc)
