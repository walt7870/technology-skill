# Python 并发系列官方来源

> 最后核验：2026-08-01

## 官方文档

- `threading`：https://docs.python.org/3/library/threading.html
- `concurrent.futures`：https://docs.python.org/3/library/concurrent.futures.html
- `asyncio`：https://docs.python.org/3/library/asyncio.html
- `multiprocessing`：https://docs.python.org/3/library/multiprocessing.html
- `queue`：https://docs.python.org/3/library/queue.html
- PEP 703：Making the Global Interpreter Lock Optional in CPython：https://peps.python.org/pep-0703/

## 内容口径

- 默认 CPython 中，GIL 仍然是解释 CPU 密集线程边界的重要事实。
- 线程池仍然适合许多 I/O 等待型任务。
- `asyncio` 适合非阻塞 I/O 和大量等待任务，但同步阻塞调用会拖住事件循环。
- 进程池适合一部分可拆分的 CPU 密集任务，但要计算启动、序列化和内存成本。
- free-threaded CPython 是重要演进方向，但不应把它讲成所有并发问题的自动答案。

