from dataclasses import dataclass


@dataclass(frozen=True)
class TaskProfile:
    name: str
    waits_for_network: bool = False
    waits_for_disk: bool = False
    calls_rate_limited_api: bool = False
    cpu_heavy: bool = False
    gpu_heavy: bool = False
    many_pipeline_stages: bool = False
    needs_recovery: bool = False


def recommend(profile: TaskProfile) -> list[str]:
    choices: list[str] = []

    if profile.calls_rate_limited_api:
        choices.append("asyncio + Semaphore + timeout + retry backoff")
    elif profile.waits_for_network:
        choices.append("ThreadPoolExecutor or asyncio, depending on library support")

    if profile.waits_for_disk:
        choices.append("bounded ThreadPoolExecutor with batch scanning")

    if profile.cpu_heavy:
        choices.append(
            "ProcessPoolExecutor, external command pool, or native library that releases the GIL"
        )

    if profile.gpu_heavy:
        choices.append("bounded queue + batch scheduling + GPU memory guard")

    if profile.many_pipeline_stages:
        choices.append("producer-consumer pipeline with bounded queues")

    if profile.needs_recovery:
        choices.append("checkpoint + idempotent result writes + failed-task table")

    if not choices:
        choices.append("start with simple sequential code and measure before adding concurrency")

    return choices


if __name__ == "__main__":
    speech_pipeline = TaskProfile(
        name="batch speech transcription",
        waits_for_disk=True,
        calls_rate_limited_api=True,
        cpu_heavy=True,
        many_pipeline_stages=True,
        needs_recovery=True,
    )

    for item in recommend(speech_pipeline):
        print("-", item)
