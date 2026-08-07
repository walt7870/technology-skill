from concurrent.futures import ThreadPoolExecutor, as_completed


def handle_one(item: str) -> tuple[str, int]:
    return item, len(item)


def run_batch(items: list[str], max_workers: int = 8) -> list[tuple[str, int]]:
    results: list[tuple[str, int]] = []
    errors: list[tuple[str, Exception]] = []

    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        future_to_item = {pool.submit(handle_one, item): item for item in items}

        for future in as_completed(future_to_item):
            item = future_to_item[future]
            try:
                results.append(future.result())
            except Exception as exc:
                errors.append((item, exc))

    if errors:
        for item, exc in errors[:5]:
            print(f"failed: {item}: {exc}")
        raise RuntimeError(f"{len(errors)} tasks failed")

    return results


if __name__ == "__main__":
    print(run_batch(["a.wav", "b.wav", "c.wav"], max_workers=2))

