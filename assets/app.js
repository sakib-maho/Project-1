const BOOKMARK_STORAGE_KEY = "signal-atlas:bookmarks";

const state = {
  articles: [],
  filtered: [],
  selectedArticleId: null,
  bookmarks: new Set(JSON.parse(localStorage.getItem(BOOKMARK_STORAGE_KEY) || "[]")),
};

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const meta = document.getElementById("meta");
const grid = document.getElementById("grid");
const gridView = document.getElementById("gridView");
const detailView = document.getElementById("detailView");
const articleDetail = document.getElementById("articleDetail");
const relatedArticles = document.getElementById("relatedArticles");
const backButton = document.getElementById("backButton");
const bookmarkButton = document.getElementById("bookmarkButton");
const articleCount = document.getElementById("articleCount");
const bookmarkCount = document.getElementById("bookmarkCount");
const categoryCount = document.getElementById("categoryCount");
const cardTemplate = document.getElementById("cardTemplate");

async function loadArticles() {
  const response = await fetch("data/articles.json");
  if (!response.ok) {
    throw new Error("Failed to load article data.");
  }
  return response.json();
}

function persistBookmarks() {
  localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify([...state.bookmarks]));
}

function setupCategoryOptions(articles) {
  const categories = [...new Set(articles.map((article) => article.category))].sort();
  categoryCount.textContent = String(categories.length);

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function updateBookmarkCount() {
  bookmarkCount.textContent = String(state.bookmarks.size);
}

function createTagNode(tag) {
  const badge = document.createElement("span");
  badge.className = "tag";
  badge.textContent = tag;
  return badge;
}

function renderGrid() {
  meta.textContent = `${state.filtered.length} article${state.filtered.length === 1 ? "" : "s"} shown`;

  if (!state.filtered.length) {
    grid.innerHTML = '<div class="empty-state">No articles match this search. Try a broader term or switch categories.</div>';
    return;
  }

  const cards = state.filtered.map((article) => {
    const fragment = cardTemplate.content.cloneNode(true);
    fragment.querySelector(".card-category").textContent = article.category;
    fragment.querySelector(".card-title").textContent = article.title;
    fragment.querySelector(".card-summary").textContent = article.summary;

    const bookmarkIndicator = fragment.querySelector(".card-bookmark-indicator");
    bookmarkIndicator.classList.toggle("card-bookmark-indicator--visible", state.bookmarks.has(article.id));

    const tags = fragment.querySelector(".tags");
    tags.replaceChildren(...article.tags.map((tag) => createTagNode(tag)));

    fragment.querySelector(".card-button").addEventListener("click", () => openArticle(article.id));
    return fragment;
  });

  grid.replaceChildren(...cards);
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  state.filtered = state.articles.filter((article) => {
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    const indexText = `${article.title} ${article.summary} ${article.body} ${article.tags.join(" ")}`.toLowerCase();
    const matchesSearch = !query || indexText.includes(query);
    return matchesCategory && matchesSearch;
  });

  renderGrid();
}

function getSelectedArticle() {
  return state.articles.find((article) => article.id === state.selectedArticleId) || null;
}

function getRelatedArticles(article) {
  return state.articles
    .filter((candidate) => candidate.id !== article.id)
    .map((candidate) => {
      const sharedTags = candidate.tags.filter((tag) => article.tags.includes(tag));
      return { candidate, sharedTags };
    })
    .filter((item) => item.sharedTags.length > 0)
    .sort((a, b) => b.sharedTags.length - a.sharedTags.length)
    .slice(0, 3);
}

function renderDetailView() {
  const article = getSelectedArticle();
  if (!article) {
    articleDetail.innerHTML = '<div class="empty-state">Choose an article to inspect its full body and related entries.</div>';
    relatedArticles.innerHTML = "";
    return;
  }

  const paragraphs = article.body.split("\n\n").map((paragraph) => `<p>${paragraph}</p>`).join("");
  articleDetail.innerHTML = `
    <p class="detail-category">${article.category}</p>
    <h2>${article.title}</h2>
    <p class="detail-summary">${article.summary}</p>
    <div class="detail-tags">
      ${article.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
    </div>
    <div class="detail-body">
      ${paragraphs}
    </div>
  `;

  const related = getRelatedArticles(article);
  if (!related.length) {
    relatedArticles.innerHTML = '<div class="empty-state">No related articles found for this entry yet.</div>';
  } else {
    relatedArticles.replaceChildren(
      ...related.map(({ candidate, sharedTags }) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "related-card";
        card.innerHTML = `
          <strong>${candidate.title}</strong>
          <span>${candidate.summary}</span>
          <small>Shared tags: ${sharedTags.join(", ")}</small>
        `;
        card.addEventListener("click", () => openArticle(candidate.id));
        return card;
      }),
    );
  }

  const isBookmarked = state.bookmarks.has(article.id);
  bookmarkButton.textContent = isBookmarked ? "Remove bookmark" : "Bookmark article";
}

function openArticle(articleId) {
  state.selectedArticleId = articleId;
  gridView.classList.add("grid-view--hidden");
  detailView.classList.remove("detail-view--hidden");
  renderDetailView();
}

function showGrid() {
  detailView.classList.add("detail-view--hidden");
  gridView.classList.remove("grid-view--hidden");
}

function toggleBookmark() {
  const article = getSelectedArticle();
  if (!article) {
    return;
  }

  if (state.bookmarks.has(article.id)) {
    state.bookmarks.delete(article.id);
  } else {
    state.bookmarks.add(article.id);
  }

  persistBookmarks();
  updateBookmarkCount();
  renderGrid();
  renderDetailView();
}

async function main() {
  try {
    state.articles = await loadArticles();
    state.filtered = [...state.articles];
    articleCount.textContent = String(state.articles.length);
    setupCategoryOptions(state.articles);
    updateBookmarkCount();
    renderGrid();

    searchInput.addEventListener("input", applyFilters);
    categoryFilter.addEventListener("change", applyFilters);
    backButton.addEventListener("click", showGrid);
    bookmarkButton.addEventListener("click", toggleBookmark);
  } catch (error) {
    meta.textContent = error.message;
  }
}

main();
