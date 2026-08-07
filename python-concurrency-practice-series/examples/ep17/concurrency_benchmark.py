import statistics
import time
from dataclasses import dataclass

@dataclass
class Result:
    latency: float
    failed: bool = False

def percentile(values, p):
    values = sorted(values)
    index = int((len(values) - 1) * p / 100)
    return values[index]

def execute(worker_count):
    results = []
    for i in range(100):
        started = time.perf_counter()
        time.sleep(0.001)
        results.append(Result(time.perf_counter() - started, failed=(i % 37 == 0)))
    return results

def run_case(name, worker_count):
    started = time.perf_counter()
    results = execute(worker_count)
    elapsed = time.perf_counter() - started
    latencies = [r.latency for r in results]
    return {
        'name': name,
        'throughput': len(results) / elapsed,
        'avg': statistics.mean(latencies),
        'p95': percentile(latencies, 95),
        'errors': sum(r.failed for r in results),
    }

print(run_case('baseline', 1))
