def choose_model(task):
    if task.get('waits_on_network'):
        return 'asyncio + Semaphore + timeout'
    if task.get('waits_on_files_or_commands'):
        return 'ThreadPoolExecutor or command pool + Queue'
    if task.get('cpu_python_heavy'):
        return 'ProcessPoolExecutor or free-threaded CPython experiment'
    if task.get('native_library'):
        return 'measure GIL release and internal thread pool first'
    if task.get('gpu_inference'):
        return 'batch queue + GPU metrics'
    return 'measure bottleneck before choosing'

cases = [
    {'waits_on_network': True},
    {'cpu_python_heavy': True},
    {'gpu_inference': True},
]
for case in cases:
    print(case, '=>', choose_model(case))
