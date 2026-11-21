import copy
import unittest

from dataset import batches, dataset, validate


class DatasetTests(unittest.TestCase):
    def test_sizes_and_groups(self):
        data = dataset()
        self.assertEqual(len(data["documents"]), 24)
        self.assertEqual(len(data["cases"]), 32)
        self.assertEqual(len(validate(data)), 12)
        self.assertEqual([len(b) for b in batches(data)], [4, 4, 4, 4])

    def test_group_leak_rejected(self):
        data = dataset()
        clone = copy.deepcopy(data["cases"][0])
        clone.update(id="leaked", split="test")
        data["cases"].append(clone)
        with self.assertRaises(ValueError):
            validate(data)

    def test_false_negative_rejected(self):
        data = dataset()
        data["cases"][0]["negative_id"] = data["cases"][0]["gold_id"]
        with self.assertRaises(ValueError):
            validate(data)

    def test_duplicate_id_rejected(self):
        data = dataset()
        data["documents"].append(data["documents"][0])
        with self.assertRaises(ValueError):
            validate(data)


if __name__ == "__main__":
    unittest.main()
