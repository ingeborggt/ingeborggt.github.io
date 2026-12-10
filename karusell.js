// Bildekarusell for presentasjonen «Møt Ingrid»
(function () {
  var slides = document.querySelectorAll('.slide-img');
  var prev = document.querySelector('.arr[data-dir="-1"]');
  var next = document.querySelector('.arr[data-dir="1"]');
  var idx = document.querySelector('.count .idx');
  if (!slides.length || !prev || !next) return;
  var i = 0, n = slides.length;
  function show() {
    slides.forEach(function (s, k) { s.hidden = k !== i; });
    idx.textContent = i + 1;
    prev.setAttribute('aria-disabled', i === 0 ? 'true' : 'false');
    next.setAttribute('aria-disabled', i === n - 1 ? 'true' : 'false');
    prev.classList.toggle('on', i > 0);
    next.classList.toggle('on', i < n - 1);
  }
  function go(d) {
    var j = i + d;
    if (j < 0 || j >= n) return;
    i = j; show();
    var img = slides[i]; if (img.loading === 'lazy') img.loading = 'eager';
  }
  prev.addEventListener('click', function () { go(-1); });
  next.addEventListener('click', function () { go(1); });
  show();
})();
