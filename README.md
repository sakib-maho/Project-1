# Signal Atlas Encyclopedia Web App

Signal Atlas is a compact front-end knowledge base that turns local JSON content into a polished reading experience. Instead of a thin article grid, the app now supports article drill-down, related-content discovery, and persistent bookmarks for returning to useful entries.

## Highlights

- Search across article title, summary, body, and tags
- Filter by category
- Open a full detail view for each article
- Browse related articles based on shared tags
- Save bookmarks with `localStorage`
- Return from detail view back to the main article grid
- Render all article content from structured JSON

## Dataset

The dataset includes 9 articles spanning multiple technical categories. Each entry contains:

- `id`
- `title`
- `category`
- `summary`
- `body`
- `tags`

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- JSON for article content
- Python `unittest` for schema and feature validation

## Project Structure

```text
encyclopedia-web-app/
├── index.html
├── assets/
│   ├── app.js
│   └── styles.css
├── data/
│   └── articles.json
└── tests/
    └── test_articles_schema.py
```

## Running Locally

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Running Tests

```bash
python3 -m unittest discover -s tests -q
```

The test suite validates the richer article schema and checks that the front-end includes bookmarks, related-article logic, and the detail-view workflow.

## Why This Version Is Stronger

The project now behaves like a real mini knowledge base rather than a simple searchable list. Readers can move between overview and detail contexts, keep reusable references bookmarked, and discover adjacent topics through shared tags.

## License

Released under the MIT License. See `LICENSE` for details.
