(function () {
  var host = location.hostname;
  if (host === 'cdswgg.cn') { location.replace('https://www.cdswgg.cn' + location.pathname + location.search); return; }

  /* 首页英雄区 */
  var hero = document.querySelector('.hero');
  if (hero) {
    var panes = [].slice.call(hero.querySelectorAll('.hpane'));
    var imgs = [].slice.call(hero.querySelectorAll('.himg'));
    var idxs = [].slice.call(hero.querySelectorAll('.hindex button'));
    var bars = [].slice.call(hero.querySelectorAll('.hbar i'));
    var cnt = hero.querySelector('.hcnt b');
    var cur = 0, timer = null, N = panes.length;

    function show(n) {
      cur = (n + N) % N;
      panes.forEach(function (el, i) { el.classList.toggle('on', i === cur); });
      imgs.forEach(function (el, i) { el.classList.toggle('on', i === cur); });
      idxs.forEach(function (el, i) { el.classList.toggle('on', i === cur); });
      bars.forEach(function (el, i) { el.classList.toggle('on', i === cur); });
      if (cnt) cnt.textContent = ('0' + (cur + 1)).slice(-2);
    }
    function play() { stop(); timer = setInterval(function () { show(cur + 1); }, 7000); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    idxs.forEach(function (b, i) {
      b.addEventListener('click', function () { show(i); play(); });
      b.addEventListener('mouseenter', function () { show(i); });
    });
    var prev = hero.querySelector('.prev'), next = hero.querySelector('.next');
    if (prev) prev.addEventListener('click', function () { show(cur - 1); play(); });
    if (next) next.addEventListener('click', function () { show(cur + 1); play(); });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);

    var sx = 0;
    hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; stop(); }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
      play();
    });
    show(0); play();
  }

  /* 栏目页幻灯 */
  var ph = document.querySelector('.phead');
  if (ph) {
    var slides = [].slice.call(ph.querySelectorAll('.slide'));
    if (slides.length > 1) {
      var dots = [].slice.call(ph.querySelectorAll('.pdots i'));
      var k = 0, t2 = setInterval(function () { go(k + 1); }, 6000);
      function go(n) {
        k = (n + slides.length) % slides.length;
        slides.forEach(function (s, i) { s.classList.toggle('on', i === k); });
        dots.forEach(function (d, i) { d.classList.toggle('on', i === k); });
      }
      var pp = ph.querySelector('.pPrev'), pn = ph.querySelector('.pNext');
      if (pp) pp.addEventListener('click', function () { go(k - 1); });
      if (pn) pn.addEventListener('click', function () { go(k + 1); });
      dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    }
  }

  /* 看图 */
  var lb = document.getElementById('lb');
  if (lb) {
    var pic = lb.querySelector('img');
    document.querySelectorAll('.gal img, .rows .im img, .caserow .im img, .artrow .im img, .row .im img').forEach(function (img) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function (e) {
        e.preventDefault();
        pic.src = img.currentSrc || img.src;
        lb.classList.add('on');
      });
    });
    lb.addEventListener('click', function () { lb.classList.remove('on'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('on'); });
  }
})();
