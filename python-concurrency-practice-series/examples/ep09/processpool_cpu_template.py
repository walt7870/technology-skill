from concurrent.futures import ProcessPoolExecutor


def cpu_heavy(n: int) -> int:
    total = 0
    for value in range(n):
        total += value * value
    return total


def main() -> None:
    inputs = [500_000, 600_000, 700_000, 800_000]
    with ProcessPoolExecutor(max_workers=4) as pool:
        for result in pool.map(cpu_heavy, inputs):
            print(result)


if __name__ == "__main__":
    main()

