// Minimal JS (optional)
// - keeps the page purely static
// - reserved for future smooth-scroll or analytics hooks

(function () {
  // Smooth scroll for in-page anchors (only if you add #links later)
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute('href');
    if (!id || id.length < 2) return;
    var el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
