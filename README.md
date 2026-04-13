# Encyclopedia Web App

Interactive front-end encyclopedia project built with vanilla HTML, CSS, and JavaScript.
The app loads local JSON data and provides real-time search + category filtering for article browsing.

## Features

- Responsive article grid layout
- Search by title, summary, or tags
- Category filter dropdown
- Local JSON data source (`data/articles.json`)
- Schema test to validate article dataset quality

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6)
- Python `unittest` for data checks

## Run Locally

```bash
git clone https://github.com/sakib-maho/encyclopedia-web-app.git
cd encyclopedia-web-app
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Run Tests

```bash
python3 -m unittest discover -s tests -p \"test_*.py\"
```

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

## License

MIT License. See `LICENSE`.
