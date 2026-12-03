// Jittle Essence product catalogue.
// To use real photos, add an `image` path to any product,
// e.g. image: "images/yara-candy.jpg" — otherwise a placeholder is shown.
const PRODUCTS = [
  // ---------- For Her ----------
  { id: 1,  name: "Lattafa Yara Candy (Pink)", category: "For Her", price: 350, size: "100ml", hue: 42, featured: true,  image: "images/yara-candy.jpeg", description: "Strawberry fizz candy + vanilla. Sweet, girly, everyday favourite." },
  { id: 2,  name: "Lattafa Angham", category: "For Her", price: 380, size: "100ml", hue: 42, featured: false, image: "images/angham.jpeg", description: "Warm vanilla, lavender + spicy praline. Cozy and elegant." },
  { id: 3,  name: "Lattafa Angham Second Song", category: "For Her", price: 380, size: "100ml", hue: 42, featured: false, image: "images/angham-second-song.jpeg", description: "Fresh pear blossom, peony + creamy praline vanilla. New 2026." },
  { id: 4,  name: "Lattafa Eclaire", category: "For Her", price: 350, size: "100ml", hue: 42, featured: false, image: "images/eclaire.jpeg", description: "Caramel milk, honey + vanilla. Soft, sweet gourmand." },
  { id: 5,  name: "Lattafa Hayaati Florence", category: "For Her", price: 200, size: "100ml", hue: 42, featured: false, image: "images/hayaati-florence.jpeg", description: "Candied grapefruit, rose + vanilla. Fresh sweet floral." },
  { id: 6,  name: "Paris Corner Marshmallow Blush", category: "For Her", price: 400, size: "100ml", hue: 42, featured: false, image: "images/marshmallow-blush.jpeg", description: "Strawberry, marshmallow + cream. Soft candy sweetness." },
  { id: 7,  name: "Shamokhi", category: "For Her", price: 300, size: "100ml", hue: 42, featured: false, image: "images/shamokhi.jpeg", description: "Caramel, raspberry + vanilla amber. Warm sweet." },
  { id: 8,  name: "Fragrance World Elysia Apple Rouge", category: "For Her", price: 250, size: "100ml", hue: 42, featured: false, image: "images/elysia-apple-rouge.jpeg", description: "Red apple, berries + sugar. Juicy sweet fruity." },
  { id: 9,  name: "Fragrance World Extremely Unique", category: "For Her", price: 200, size: "100ml", hue: 42, featured: false, image: "images/extremely-unique.jpeg", description: "Watermelon, pineapple + floral musk. Fresh fruity." },
  { id: 10, name: "Fragrance World Hayaati Belle", category: "For Her", price: 200, size: "100ml", hue: 42, featured: false, image: "images/hayaati-belle.jpeg", description: "Pear, peach, jasmine + vanilla tonka. Soft fruity floral." },
  { id: 11, name: "Fragrance World Vanille Bouquet", category: "For Her", price: 180, size: "100ml", hue: 42, featured: false, image: "images/vanille-bouquet.jpeg", description: "Soft clean vanilla, amber + musk. Simple everyday vanilla." },

  // ---------- For Him ----------
  { id: 12, name: "Afnan 9pm", category: "For Him", price: 450, size: "100ml", hue: 42, featured: true,  image: "images/9pm.jpeg", description: "Apple, cinnamon, lavender + vanilla. Sweet party scent." },
  { id: 13, name: "Armaf Club de Nuit Intense Man", category: "For Him", price: 450, size: "100ml", hue: 42, featured: true,  image: "images/club-de-nuit-intense.jpeg", description: "Pineapple, lemon + smoky birch. Bold, long-lasting club scent." },
  { id: 14, name: "Afnan 9pm Rebel", category: "For Him", price: 450, size: "100ml", hue: 42, featured: false, image: "images/9pm-rebel.jpeg", description: "Pineapple, green apple + caramel. Fresh sweet rebel." },
  { id: 15, name: "Lattafa Ramz Silver", category: "For Him", price: 250, size: "100ml", hue: 42, featured: false, image: "images/ramz-silver.jpeg", description: "Pear, mint + vanilla. Fresh clean masculine." },
  { id: 16, name: "Fragrance World Suave", category: "For Him", price: 250, size: "100ml", hue: 42, featured: false, image: "images/suave.jpeg", description: "Pepper, bergamot + woody. Sauvage-style fresh." },
  { id: 17, name: "Fragrance World Aventos Blue For Him", category: "For Him", price: 180, size: "100ml", hue: 42, featured: false, image: "images/aventos-blue.jpeg", description: "Sea water, lemon, apple + cedar. Fresh blue aquatic." },
  { id: 18, name: "Fragrance World Matelot", category: "For Him", price: 160, size: "100ml", hue: 42, featured: false, image: "images/matelot.jpeg", description: "Citrus, spicy + woody musk. Clean everyday." },

  // ---------- Unisex ----------
  { id: 19, name: "Lattafa Khamrah Qahwa", category: "Unisex", price: 400, size: "100ml", hue: 42, featured: true,  image: "images/khamrah-qahwa.jpeg", description: "Coffee, cinnamon + vanilla. Warm spicy sweet." },
  { id: 20, name: "Lattafa Pride Vintage Radio", category: "Unisex", price: 420, size: "100ml", hue: 42, featured: false, image: "images/pride-vintage-radio.jpeg", description: "Smoky wood, plum + vanilla. Deep vintage." },
  { id: 21, name: "Fragrance World Oud Madness", category: "Unisex", price: 270, size: "100ml", hue: 42, featured: false, image: "images/oud-madness.jpeg", description: "Passion fruit, oud + leather. Strong harsh oud." },
  { id: 22, name: "Fragrance World Barakkat Satin Oud", category: "Unisex", price: 250, size: "100ml", hue: 42, featured: false, image: "images/barakkat-satin-oud.jpeg", description: "Rose, smooth oud + vanilla. Soft elegant oud." },
  { id: 23, name: "Lattafa Hayaati Al Maleky", category: "Unisex", price: 220, size: "100ml", hue: 42, featured: false, image: "images/hayaati-al-maleky.jpeg", description: "Nutmeg, pink pepper, incense + vanilla amber. Warm, spicy, smoky and rich." },
];


// Scent family and key notes for each perfume (drafted from the descriptions: check and correct!)
const SCENTS = ["Sweet & Gourmand", "Fresh & Fruity", "Warm & Spicy", "Bold & Smoky"];
const SCENT_DATA = {
  1: ["Sweet & Gourmand", "Strawberry,Candy,Vanilla"], 2: ["Sweet & Gourmand", "Vanilla,Lavender,Spicy praline"],
  3: ["Fresh & Fruity", "Pear blossom,Peony,Praline,Vanilla"], 4: ["Sweet & Gourmand", "Caramel milk,Honey,Vanilla"],
  5: ["Fresh & Fruity", "Candied grapefruit,Rose,Vanilla"], 6: ["Sweet & Gourmand", "Strawberry,Marshmallow,Cream"],
  7: ["Sweet & Gourmand", "Caramel,Raspberry,Vanilla,Amber"], 8: ["Fresh & Fruity", "Red apple,Berries,Sugar"],
  9: ["Fresh & Fruity", "Watermelon,Pineapple,Floral musk"], 10: ["Fresh & Fruity", "Pear,Peach,Jasmine,Vanilla tonka"],
  11: ["Sweet & Gourmand", "Vanilla,Amber,Musk"], 12: ["Sweet & Gourmand", "Apple,Cinnamon,Lavender,Vanilla"],
  13: ["Bold & Smoky", "Pineapple,Lemon,Smoky birch"], 14: ["Fresh & Fruity", "Pineapple,Green apple,Caramel"],
  15: ["Fresh & Fruity", "Pear,Mint,Vanilla"], 16: ["Fresh & Fruity", "Pepper,Bergamot,Woody notes"],
  17: ["Fresh & Fruity", "Sea water,Lemon,Apple,Cedar"], 18: ["Fresh & Fruity", "Citrus,Spice,Woody musk"],
  19: ["Warm & Spicy", "Coffee,Cinnamon,Vanilla"], 20: ["Bold & Smoky", "Smoky wood,Plum,Vanilla"],
  21: ["Bold & Smoky", "Passion fruit,Oud,Leather"], 22: ["Bold & Smoky", "Rose,Oud,Vanilla"],
  23: ["Warm & Spicy", "Nutmeg,Pink pepper,Incense,Vanilla amber"],
};
PRODUCTS.forEach(p => { p.scent = SCENT_DATA[p.id][0]; p.notes = SCENT_DATA[p.id][1].split(","); });
// Full scent pyramid (only where known)
PRODUCTS.find(p => p.id === 23).pyramid = { Top: "Nutmeg, Pink Pepper, Bergamot", Heart: "Cedarwood, Incense, Amber", Base: "Vanilla, Musk, Patchouli" };

// Favourites, saved in the browser
const Favs = {
  list() { try { return JSON.parse(localStorage.getItem("jittle-essence-favs")) || []; } catch { return []; } },
  has(id) { return this.list().includes(id); },
  toggle(id) {
    const l = this.list(), on = !l.includes(id);
    try { localStorage.setItem("jittle-essence-favs", JSON.stringify(on ? [...l, id] : l.filter(x => x !== id))); } catch {}
    return on;
  },
};

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media" data-view="${p.id}">${productMedia(p)}<button class="heart${Favs.has(p.id) ? " on" : ""}" data-fav="${p.id}" aria-label="Save to favourites">${Favs.has(p.id) ? "♥" : "♡"}</button></div>
      <div class="card-body">
        <p class="card-cat">${p.category} · ${p.size}</p>
        <h3 class="card-title" data-view="${p.id}">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}