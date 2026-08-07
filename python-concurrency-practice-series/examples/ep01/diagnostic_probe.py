from __future__ import annotations

from contextlib import contextmanager
from dataclasses import dataclass
from time import perf_counter, sleep
import os
import resource


@dataclass
class StageStat:
    name: str
    elapsed: float
    rss_mb: float
    ok: bool
    error: str | None = None


def rss_mb() -> float:
    usage = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
    if os.uname().sysname == "Darwin":
        return usage / 1024 / 1024
    return usage / 1024


@contextmanager
def probe(stage: str, sink: list[StageStat]):
    start = perf_counter()
    try:
        yield
    except Exception as exc:
        sink.append(StageStat(stage, perf_counter() - start, rss_mb(), False, type(exc).__name__))
        raise
    else:
        sink.append(StageStat(stage, perf_counter() - start, rss_mb(), True))


def process_one_audio(stats: list[StageStat]) -> None:
    with probe("read", stats):
        sleep(0.03)

    with probe("transcode", stats):
        sum(i * i for i in range(150_000))

    with probe("asr", stats):
        sleep(0.08)

    with probe("write", stats):
        sleep(0.01)


if __name__ == "__main__":
    stats: list[StageStat] = []
    for _ in range(3):
        process_one_audio(stats)

    for item in stats:
        status = "ok" if item.ok else f"failed:{item.error}"
        print(f"{item.name:10s} {item.elapsed:8.4f}s rss={item.rss_mb:7.1f}MB {status}")
