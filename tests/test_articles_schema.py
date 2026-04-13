import json
from pathlib import Path
import unittest


class ArticlesSchemaTests(unittest.TestCase):
    def test_articles_have_expected_fields(self) -> None:
        data = json.loads(Path("data/articles.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(data), 5)

        required_keys = {"id", "title", "category", "summary", "tags"}
        for entry in data:
            self.assertEqual(required_keys, set(entry.keys()))
            self.assertIsInstance(entry["id"], int)
            self.assertIsInstance(entry["title"], str)
            self.assertIsInstance(entry["category"], str)
            self.assertIsInstance(entry["summary"], str)
            self.assertIsInstance(entry["tags"], list)
            self.assertTrue(entry["title"].strip())


if __name__ == "__main__":
    unittest.main()
