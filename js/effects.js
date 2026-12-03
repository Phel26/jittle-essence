// Visual effects shared by both pages: hero slideshow and scroll reveal.
document.addEventListener("DOMContentLoaded", () => {
  // Hero: fade between the perfume photos every 5 seconds
  const slides = document.querySelectorAll(".hero-slide");
  if (slides.length > 1) {
    let current = 0;
    setInterval(() => {
      slides[current].classList.remove("active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("active");
    }, 5000);
  }

  // Scroll reveal: fade sections in as they come into view
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".section-head, .perks-grid, .about, .category-grid, .brands")
      .forEach(el => { el.classList.add("reveal"); observer.observe(el); });
  }
});