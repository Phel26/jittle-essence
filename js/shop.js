document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("product-grid");
  const search = document.getElementById("search");
  const sort = document.getElementById("sort");
  const filters = document.getElementById("filters");
  const resultCount = document.getElementById("result-count");
  const FAV = "♥ Favourites";

  // Start from the address, e.g. shop.html?category=For%20Her&scent=Warm%20%26%20Spicy
  const params = new URLSearchParams(location.search);
  let activeCategory = CATEGORIES.includes(params.get("category")) ? params.get("category") : "All";
  let activeScent = SCENTS.includes(params.get("scent")) ? params.get("scent") : "Any";

  filters.innerHTML = ["All", ...CATEGORIES, FAV].map(c => `<button class="chip" data-category="${c}">${c}</button>`).join("");
  const scentBox = document.createElement("div");
  scentBox.className = "chips scent-chips";
  scentBox.innerHTML = ["Any", ...SCENTS].map(s => `<button class="chip chip-scent" data-scent="${s}">${s === "Any" ? "Any scent" : s}</button>`).join("");
  document.querySelector(".toolbar").after(scentBox);

  function render() {
    const term = search.value.trim().toLowerCase();
    const list = PRODUCTS.filter(p =>
      (activeCategory === "All" || (activeCategory === FAV ? Favs.has(p.id) : p.category === activeCategory)) &&
      (activeScent === "Any" || p.scent === activeScent) &&
      [p.name, p.description, ...p.notes].some(t => t.toLowerCase().includes(term))
    );
    const sorters = {
      featured: (a, b) => b.featured - a.featured || a.id - b.id,
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name),
    };
    list.sort(sorters[sort.value]);

    filters.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.category === activeCategory));
    scentBox.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.scent === activeScent));
    resultCount.textContent = `${list.length} ${list.length === 1 ? "item" : "items"}`;
    const empty = activeCategory === FAV ? "No favourites yet. Tap ♡ on a perfume to save it." : "No products match your search.";
    grid.innerHTML = list.length ? list.map(productCard).join("") : `<p class="no-results">${empty}</p>`;
  }

  function syncUrl() {
    const url = new URL(location);
    const set = (k, v, none) => (v === none ? url.searchParams.delete(k) : url.searchParams.set(k, v));
    set("category", activeCategory === FAV ? "All" : activeCategory, "All");
    set("scent", activeScent, "Any");
    history.replaceState(null, "", url);
  }

  filters.addEventListener("click", e => {
    const chip = e.target.closest("[data-category]");
    if (!chip) return;
    activeCategory = chip.dataset.category;
    syncUrl(); render();
  });
  scentBox.addEventListener("click", e => {
    const chip = e.target.closest("[data-scent]");
    if (!chip) return;
    activeScent = chip.dataset.scent;
    syncUrl(); render();
  });
  document.addEventListener("favs-changed", () => { if (activeCategory === FAV) render(); });
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  render();
});