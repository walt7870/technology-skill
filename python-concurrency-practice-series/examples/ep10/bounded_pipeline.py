from __future__ import annotations

import queue
import threading
import time
from dataclasses import dataclass
from pathlib import Path
from typing import Callable, Iterable


SENTINEL = object()


@dataclass(frozen=True)
class AudioJob:
    path: Path
    attempt: int = 1


@dataclass(frozen=True)
class StageResult:
    path: Path
    status: str
    detail: str


def scan_files(paths: Iterable[Path], output: queue.Queue[AudioJob | object]) -> None:
    for path in paths:
        output.put(AudioJob(path))
    output.put(SENTINEL)


def worker(
    name: str,
    input_queue: queue.Queue[AudioJob | object],
    output_queue: queue.Queue[AudioJob | StageResult | object],
    handler: Callable[[AudioJob], AudioJob | StageResult],
    worker_count_next: int = 1,
) -> None:
    while True:
        item = input_queue.get()
        try:
            if item is SENTINEL:
                for _ in range(worker_count_next):
                    output_queue.put(SENTINEL)
                return
            result = handler(item)
            output_queue.put(result)
        except Exception as exc:
            output_queue.put(StageResult(item.path, "failed", f"{name}: {exc!r}"))
        finally:
            input_queue.task_done()


def transcode(job: AudioJob) -> AudioJob:
    time.sleep(0.05)
    return AudioJob(job.path.with_suffix(".wav"), job.attempt)


def call_asr(job: AudioJob) -> StageResult:
    time.sleep(0.08)
    if "bad" in job.path.name:
        return StageResult(job.path, "failed", "asr rejected bad audio")
    return StageResult(job.path, "success", "transcript-id")


def writer(input_queue: queue.Queue[StageResult | object], stop_count: int) -> None:
    stopped = 0
    while True:
        item = input_queue.get()
        try:
            if item is SENTINEL:
                stopped += 1
                if stopped >= stop_count:
                    return
                continue
            print(f"{item.status:7s} {item.path.name:14s} {item.detail}")
        finally:
            input_queue.task_done()


def main() -> None:
    source_files = [Path(f"audio_{index}.mp3") for index in range(6)] + [Path("bad_audio.mp3")]

    scan_to_transcode: queue.Queue[AudioJob | object] = queue.Queue(maxsize=3)
    transcode_to_asr: queue.Queue[AudioJob | StageResult | object] = queue.Queue(maxsize=2)
    asr_to_write: queue.Queue[StageResult | object] = queue.Queue(maxsize=8)

    threads = [
        threading.Thread(target=scan_files, args=(source_files, scan_to_transcode), name="scanner"),
        threading.Thread(
            target=worker,
            args=("transcode", scan_to_transcode, transcode_to_asr, transcode, 2),
            name="transcode-0",
        ),
        threading.Thread(target=worker, args=("asr", transcode_to_asr, asr_to_write, call_asr), name="asr-0"),
        threading.Thread(target=worker, args=("asr", transcode_to_asr, asr_to_write, call_asr), name="asr-1"),
        threading.Thread(target=writer, args=(asr_to_write, 2), name="writer"),
    ]

    for thread in threads:
        thread.start()
    for thread in threads:
        thread.join()


if __name__ == "__main__":
    main()
