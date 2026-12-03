// Product pop-up and favourites hearts, shared by both pages.
const modal = document.createElement("div");
modal.className = "modal";
modal.hidden = true;
document.addEventListener("DOMContentLoaded", () => document.body.appendChild(modal));

function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  const pyramid = p.pyramid
    ? `<dl class="pyramid">${Object.entries(p.pyramid).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`
    : `<div class="notes">${p.notes.map(n => `<span>${n}</span>`).join("")}</div>`;
  const on = Favs.has(p.id);
  modal.innerHTML = `
    <div class="modal-box" role="dialog" aria-label="${p.name}">
      <button class="icon-btn modal-close" data-modal-close aria-label="Close">✕</button>
      <div class="modal-media">${productMedia(p)}</div>
      <div class="modal-info">
        <p class="card-cat">${p.category} · ${p.size}</p>
        <h2>${p.name}</h2>
        <p class="modal-scent">${p.scent}</p>
        <p>${p.description}</p>
        ${pyramid}
        <div class="modal-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="heart${on ? " on" : ""}" data-fav="${p.id}" aria-label="Save to favourites">${on ? "♥" : "♡"}</button>
          <button class="btn" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </div>`;
  modal.hidden = false;
}

document.addEventListener("click", e => {
  const fav = e.target.closest("[data-fav]");
  if (fav) {
    const id = Number(fav.dataset.fav), on = Favs.toggle(id);
    document.querySelectorAll(`[data-fav="${id}"]`).forEach(b => { b.classList.toggle("on", on); b.textContent = on ? "♥" : "♡"; });
    document.dispatchEvent(new Event("favs-changed"));
    return;
  }
  if (e.target === modal || e.target.closest("[data-modal-close]")) { modal.hidden = true; return; }
  const view = e.target.closest("[data-view]");
  if (view && !e.target.closest("button")) openModal(Number(view.dataset.view));
});
document.addEventListener("keydown", e => { if (e.key === "Escape") modal.hidden = true; });