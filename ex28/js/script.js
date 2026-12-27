if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const trinh = document.getElementById('trinh');
  trinh.removeAttribute('data-bs-autoplay');
  import('https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js')
    .then(({ Carousel }) => Carousel.getOrCreateInstance(trinh, { autoplay: false }));
}
