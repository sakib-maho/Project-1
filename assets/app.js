const state = {
  articles: [],
  filtered: [],
};

async function loadArticles() {
  const response = await fetch("data/articles.json");
  if (!response.ok) {
    throw new Error("Failed to load article data.");
  }
  return response.json();
}

function setupCategoryOptions(articles) {
  const categories = new Set(articles.map((article) => article.category));
  const categoryFilter = document.getElementById("categoryFilter");
  [...categories].sort().forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function render() {
  const grid = document.getElementById("grid");
  const meta = document.getElementById("meta");
  const template = document.getElementById("cardTemplate");

  grid.innerHTML = "";
  meta.textContent = `${state.filtered.length} article(s) shown`;

  state.filtered.forEach((article) => {
    const fragment = template.content.cloneNode(true);
    fragment.querySelector(".card-title").textContent = article.title;
    fragment.querySelector(".card-summary").textContent = article.summary;
    const tags = fragment.querySelector(".tags");
    article.tags.forEach((tag) => {
      const badge = document.createElement("span");
      badge.className = "tag";
      badge.textContent = tag;
      tags.appendChild(badge);
    });
    grid.appendChild(fragment);
  });
}

function applyFilters() {
  const searchInput = document.getElementById("searchInput").value.trim().toLowerCase();
  const categoryFilter = document.getElementById("categoryFilter").value;

  state.filtered = state.articles.filter((article) => {
    const matchesCategory = categoryFilter === "all" || article.category === categoryFilter;
    const indexText = `${article.title} ${article.summary} ${article.tags.join(" ")}`.toLowerCase();
    const matchesSearch = searchInput === "" || indexText.includes(searchInput);
    return matchesCategory && matchesSearch;
  });

  render();
}

async function main() {
  try {
    state.articles = await loadArticles();
    state.filtered = [...state.articles];
    setupCategoryOptions(state.articles);
    render();

    document.getElementById("searchInput").addEventListener("input", applyFilters);
    document.getElementById("categoryFilter").addEventListener("change", applyFilters);
  } catch (error) {
    const meta = document.getElementById("meta");
    meta.textContent = error.message;
  }
}

main();
