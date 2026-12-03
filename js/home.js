document.addEventListener("DOMContentLoaded", () => {
  // Bestsellers: the first 4 products marked featured: true
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

  // Find your scent: one tile per scent family
  const moods = {
    "Sweet & Gourmand": "Vanilla, caramel and candy-soft sweetness",
    "Fresh & Fruity": "Bright fruit, florals and clean freshness",
    "Warm & Spicy": "Cinnamon, coffee and cosy spice",
    "Bold & Smoky": "Oud, smoke and deep woods",
  };
  document.getElementById("scent-grid").innerHTML = SCENTS.map(s => `
    <a class="scent-card" href="shop.html?scent=${encodeURIComponent(s)}">
      <h3>${s}</h3>
      <p>${moods[s]}</p>
      <span class="link">${PRODUCTS.filter(p => p.scent === s).length} perfumes →</span>
    </a>`).join("");

  // Shop by collection: one tile per category, using the photo of its first perfume
  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map(cat => {
    const sample = PRODUCTS.find(p => p.category === cat);
    const count = PRODUCTS.filter(p => p.category === cat).length;
    const photo = sample.image ? `<img class="category-img" src="${sample.image}" alt="">` : "";
    return `
      <a class="category" href="shop.html?category=${encodeURIComponent(cat)}">
        ${photo}
        <span class="category-name">${cat}</span>
        <span class="category-count">${count} items</span>
      </a>`;
  }).join("");

  // Reviews: the section only appears when js/reviews.js has real reviews in it
  if (REVIEWS.length) {
    document.getElementById("reviews-grid").innerHTML = REVIEWS.map(r =>
      `<blockquote class="review"><p>“${r.text}”</p><footer>${r.name}</footer></blockquote>`).join("");
    document.getElementById("reviews").hidden = false;
  }
});