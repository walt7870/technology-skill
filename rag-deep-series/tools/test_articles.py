from pathlib import Path
import tempfile
import unittest
from audit_articles import check_article, shell_inputs


class ArticleTests(unittest.TestCase):
    def inspect(self, text, files=()):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            article = root / "articles/example.md"
            article.parent.mkdir()
            article.write_text(text)
            for relative in files:
                target = root / relative
                target.parent.mkdir(parents=True, exist_ok=True)
                target.touch()
            return check_article(article, root)

    def test_real_links_not_code_examples(self):
        result = self.inspect("[ok](next.md)\n\n```text\n[fake](missing.md)\n```\n",
                              ["articles/next.md"])
        self.assertEqual(result["local_links"], ["next.md"])
        self.assertFalse(result["findings"])

    def test_missing_link_and_outside_scope(self):
        result = self.inspect("[missing](absent.md) [outside](../../../outside.md)")
        self.assertEqual(len(result["findings"]), 2)

    def test_json_syntax(self):
        result = self.inspect('```json\n{"a":}\n```\n')
        self.assertEqual(result["findings"][0]["kind"], "invalid_json_example")

    def test_shell_explicit_inputs_not_outputs(self):
        result = self.inspect("```bash\n.venv/bin/python scripts/run.py --output reports/new.json\n"
                              ".venv/bin/python -m pip install -r absent.lock.txt\n```\n",
                              ["ecommerce-rag-customer-service/scripts/run.py"])
        self.assertEqual(result["shell_inputs"], ["scripts/run.py", "absent.lock.txt"])
        self.assertEqual(result["findings"][0]["target"], "absent.lock.txt")

    def test_discovery_and_invalid_quoting(self):
        self.assertEqual(shell_inputs(".venv/bin/python -m unittest discover -s experiments/ep11 -p 'test*.py'"),
                         ["experiments/ep11"])
        result = self.inspect("```bash\n.venv/bin/python 'unterminated\n```\n")
        self.assertEqual(result["findings"][0]["kind"], "invalid_shell_quoting")


if __name__ == "__main__":
    unittest.main()
