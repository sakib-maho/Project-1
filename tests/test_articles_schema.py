import json
from pathlib import Path
import unittest


class ArticlesSchemaTests(unittest.TestCase):
    def test_articles_have_expected_fields(self) -> None:
        data = json.loads(Path("data/articles.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(data), 8)

        required_keys = {"id", "title", "category", "summary", "body", "tags"}
        for entry in data:
            self.assertEqual(required_keys, set(entry.keys()))
            self.assertIsInstance(entry["id"], int)
            self.assertIsInstance(entry["title"], str)
            self.assertIsInstance(entry["category"], str)
            self.assertIsInstance(entry["summary"], str)
            self.assertIsInstance(entry["body"], str)
            self.assertIsInstance(entry["tags"], list)
            self.assertTrue(entry["title"].strip())
            self.assertGreaterEqual(len(entry["body"].split("\n\n")), 2)
            self.assertGreaterEqual(len(entry["tags"]), 3)

    def test_frontend_mentions_detail_related_and_bookmarks(self) -> None:
        script = Path("assets/app.js").read_text(encoding="utf-8").lower()
        self.assertIn("localstorage", script)
        self.assertIn("bookmark", script)
        self.assertIn("related", script)
        self.assertIn("back to articles", Path("index.html").read_text(encoding="utf-8").lower())


if __name__ == "__main__":
    unittest.main()
