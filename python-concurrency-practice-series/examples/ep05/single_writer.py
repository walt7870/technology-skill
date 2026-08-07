from queue import Queue
from threading import Thread

STOP = object()


def writer(results: Queue, output: list[str]) -> None:
    while True:
        item = results.get()
        try:
            if item is STOP:
                return
            output.append(item)
        finally:
            results.task_done()


def main() -> list[str]:
    results: Queue = Queue()
    output: list[str] = []
    thread = Thread(target=writer, args=(results, output))
    thread.start()

    for item in ["a", "b", "c"]:
        results.put(f"processed:{item}")

    results.put(STOP)
    results.join()
    thread.join()
    return output


if __name__ == "__main__":
    print(main())

