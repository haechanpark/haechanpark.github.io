/* HCP Portfolio: project filters + footer year */
(function () {
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.grid .card');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      cards.forEach(function (card) {
        var cats = (card.getAttribute('data-cat') || '').split(' ');
        card.classList.toggle('is-hidden', f !== 'all' && cats.indexOf(f) === -1);
      });
    });
  });
  var yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = new Date().getFullYear();
})();
