/* Redesign mobile: judul section yang kepanjangan bergerak pelan (marquee) supaya terbaca utuh, tidak terpotong. */
(function () {
  if (!window.matchMedia('(max-width:720px)').matches) return;
  var st = document.createElement('style');
  st.textContent = '.sh h2{min-width:0;flex:0 1 auto;overflow:hidden}'
    + '.mq{display:block;min-width:0;overflow:hidden;white-space:nowrap}'
    + '.mq>span{display:inline-block;will-change:transform}'
    + '.mq.run>span{animation:mqm var(--t,6s) ease-in-out infinite alternate}'
    + '@keyframes mqm{0%,16%{transform:translateX(0)}84%,100%{transform:translateX(calc(var(--d,0px)*-1))}}'
    + '@media (prefers-reduced-motion:reduce){.mq.run>span{animation:none}.mq{text-overflow:ellipsis}}';
  document.head.appendChild(st);

  function wrap(h) {
    if (h.querySelector('.mq')) return;
    var t = [].filter.call(h.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); })[0];
    if (!t) return;
    var mq = document.createElement('span'), in_ = document.createElement('span');
    mq.className = 'mq'; in_.textContent = t.textContent.trim(); mq.appendChild(in_);
    h.replaceChild(mq, t);
  }
  function measure(h) {
    var mq = h.querySelector('.mq'); if (!mq) return;
    var s = mq.firstChild; mq.classList.remove('run');
    var d = s.scrollWidth - mq.clientWidth;
    if (d > 2) { mq.style.setProperty('--d', d + 'px'); mq.style.setProperty('--t', Math.max(3.5, d / 22 + 2) + 's'); mq.classList.add('run'); }
  }
  function all() {
    var hs = document.querySelectorAll('.sh h2');
    [].forEach.call(hs, wrap);
    /* ukur setelah tata letak selesai */
    requestAnimationFrame(function () { [].forEach.call(hs, measure); });
  }
  all();
  window.addEventListener('load', all);
  window.addEventListener('resize', function () { clearTimeout(window._mq); window._mq = setTimeout(all, 150); });
  /* section yang ditambah belakangan (Atur Beranda, tab) */
  new MutationObserver(function () { clearTimeout(window._mq2); window._mq2 = setTimeout(all, 200); }).observe(document.body, { childList: true, subtree: true });
})();

/* Banner Beranda (HP): titik penunjuk dan geser otomatis tiap 5 detik */
(function () {
  var t = document.getElementById('bnm-t'), d = document.getElementById('bnm-d');
  if (!t || !d) return;
  var dots = d.children, n = t.children.length, timer, hold = false;
  function idx() { return Math.round(t.scrollLeft / t.clientWidth); }
  function mark() { var i = idx(); for (var k = 0; k < dots.length; k++) dots[k].className = k === i ? 'on' : ''; }
  t.addEventListener('scroll', function () { clearTimeout(t._m); t._m = setTimeout(mark, 60); }, { passive: true });
  function go() { if (hold || t.clientWidth === 0) return; t.scrollTo({ left: ((idx() + 1) % n) * t.clientWidth, behavior: 'smooth' }); }
  function start() { clearInterval(timer); timer = setInterval(go, 5000); }
  ['touchstart', 'pointerdown'].forEach(function (e) { t.addEventListener(e, function () { hold = true; }, { passive: true }); });
  ['touchend', 'pointerup', 'pointercancel'].forEach(function (e) { t.addEventListener(e, function () { hold = false; start(); }, { passive: true }); });
  start();
})();

/* Beranda HP: hanya siaran live tanpa host (NOBAR ID). Siaran berhost dibuka lewat profil host di bagian Host.
   Antrean "Sedang tayang sekarang" disembunyikan lewat m.css. Hitungan live dihitung ulang setelah dipangkas. */
(function () {
  if (!window.matchMedia('(max-width:720px)').matches) return;
  function keep(c) { return c.classList.contains('is-live') && !!c.querySelector('.th.gen'); }
  function slim(c) {
    if (!c.querySelector('.cb')) return;
    /* semua kartu tanpa host: tanpa baris bawah. Gambar kartu memuat liga, tim, dan penonton. */
    var h = c.querySelector('.cb h3'), cb = c.querySelector('.cb'), p = c.querySelector('.cb p');
    if (h) c.setAttribute('aria-label', h.textContent + ', siaran NOBAR ID');
    var th = c.querySelector('.th.gen.sc');
    if (th) {
      /* sepak bola: susunan sama dengan olahraga lain (liga, tim rata kiri), logo tim kecil di samping nama */
      var ts = th.querySelectorAll('.gm3 .t'), top = th.querySelector('.gtop');
      var lg = p ? p.textContent.split('\u00b7').slice(1).join('\u00b7').trim() : '';
      if (ts.length === 2 && top) {
        var row = function (t) { return '<div class="tr"><img src="' + t.querySelector('img').getAttribute('src') + '" alt=""><b>' + t.querySelector('b').textContent + '</b></div>'; };
        var esc = lg.replace(/&/g, '&amp;').replace(/</g, '&lt;');
        top.insertAdjacentHTML('beforeend', '<span class="gsp">Sepak bola</span>');
        th.querySelector('.gm3').outerHTML = '<div class="tb"><em>' + esc + '</em>' + row(ts[0]) + '<i>vs</i>' + row(ts[1]) + '</div>';
        th.insertAdjacentHTML('afterbegin', '<img class="wm" src="assets/sports/soccer.svg" alt="">');
        th.className = 'th gen tx';
      }
    }
    if (cb) cb.remove();
  }
  function prune() {
    document.querySelectorAll('.sport').forEach(function (s) {
      var rail = s.querySelector('.rail');
      if (rail) {
        [].slice.call(rail.querySelectorAll('a.card')).forEach(function (c) {
          if (!keep(c)) { c.remove(); return; }
          slim(c);
        });
        if (!rail.querySelector('a.card')) {
          rail.remove();
          s.insertAdjacentHTML('beforeend', '<p class="fve">Belum ada siaran live tanpa host. Lihat siaran berhost di profil Host.</p>');
        }
      }
      var n = s.querySelectorAll('.card.is-live').length;
      var b = s.querySelector('[data-n]'); if (b) b.textContent = n;
      var c = document.querySelector('[data-c="' + s.dataset.sport + '"]'); if (c) c.textContent = n;
    });
    document.querySelectorAll('[data-tot]').forEach(function (e) { e.textContent = document.querySelectorAll('.sport .card.is-live').length; });
  }
  prune();
  /* halaman lain (Siaran, Olahraga, Liga, Nonton): kartu tanpa host memakai tampilan seragam yang sama, tanpa baris bawah. Kartu berhost tidak disentuh. */
  document.querySelectorAll('a.card').forEach(function (c) { if (c.querySelector('.th.gen')) slim(c); });
  /* Siaran favoritmu: sama, hanya live tanpa host, tampilan kartu seragam */
  function favs() {
    document.querySelectorAll('#fvh .fvrooms > a.card').forEach(function (c) { if (!keep(c)) c.remove(); else slim(c); });
  }
  favs();
  var fv = document.getElementById('fvh');
  if (fv) new MutationObserver(favs).observe(fv, { childList: true });
})();

/* Pratinjau HP di desktop: mouse bisa "seret" seperti jari.
   Seret ke atas/bawah menggulir halaman, seret ke kiri/kanan menggeser kartu (rail, banner, chip). Ada inersia dan klik tetap jalan kalau cuma klik.
   Hanya aktif untuk mouse; di HP asli (sentuh) tidak melakukan apa-apa. */
(function () {
  if (!window.matchMedia('(max-width:720px)').matches) return;
  var st = document.createElement('style');
  st.textContent = 'html.seret,html.seret *{cursor:grabbing!important;user-select:none!important;-webkit-user-select:none!important}'
    + '@media (hover:hover) and (pointer:fine){a,img{-webkit-user-drag:none}}';
  document.head.appendChild(st);

  var d = null, moved = false, raf = 0;
  function hScroller(el) {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      var o = getComputedStyle(el).overflowX;
      if ((o === 'auto' || o === 'scroll') && el.scrollWidth > el.clientWidth + 2) return el;
    }
    return null;
  }
  function vScroller(el) {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      var o = getComputedStyle(el).overflowY;
      if ((o === 'auto' || o === 'scroll') && el.scrollHeight > el.clientHeight + 2) return el;
    }
    return document.scrollingElement || document.documentElement;
  }
  /* html punya scroll-behavior:smooth; selama menyeret harus 'auto', kalau tidak tiap gerakan jadi animasi tertinggal */
  function snapOff(el, off) {
    if (!el) return;
    if (el === document.scrollingElement) { document.documentElement.style.scrollBehavior = off ? 'auto' : ''; return; }
    if (off) { el._st = el.style.scrollSnapType; el.style.scrollSnapType = 'none'; el.style.scrollBehavior = 'auto'; }
    else { el.style.scrollSnapType = el._st || ''; el.style.scrollBehavior = ''; }
  }

  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    cancelAnimationFrame(raf);
    d = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), vx: 0, vy: 0, axis: null, h: hScroller(e.target), v: vScroller(e.target) };
    moved = false;
  });
  document.addEventListener('pointermove', function (e) {
    if (!d || e.pointerType !== 'mouse') return;
    if (!(e.buttons & 1)) { end(); return; }
    var dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.axis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      d.axis = (Math.abs(dx) > Math.abs(dy) && d.h) ? 'x' : 'y';
      moved = true; document.documentElement.classList.add('seret');
      snapOff(d.axis === 'x' ? d.h : d.v, true);
    }
    var now = performance.now(), dt = Math.max(1, now - d.t), mx = e.clientX - d.lx, my = e.clientY - d.ly;
    d.vx = mx / dt; d.vy = my / dt; d.lx = e.clientX; d.ly = e.clientY; d.t = now;
    if (d.axis === 'x') d.h.scrollLeft -= mx; else d.v.scrollTop -= my;
    e.preventDefault();
  });
  function end() {
    if (!d) return;
    var s = d; d = null;
    document.documentElement.classList.remove('seret');
    if (!s.axis) return;
    var el = s.axis === 'x' ? s.h : s.v, v = s.axis === 'x' ? s.vx : s.vy;
    if (performance.now() - s.t > 80) v = 0;
    (function step() {
      if (Math.abs(v) < 0.02) { snapOff(el, false); return; }
      if (s.axis === 'x') el.scrollLeft -= v * 16; else el.scrollTop -= v * 16;
      v *= 0.92; raf = requestAnimationFrame(step);
    })();
  }
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);
  document.documentElement.addEventListener('pointerleave', end);
  window.addEventListener('blur', end);
  document.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  document.addEventListener('dragstart', function (e) { e.preventDefault(); });
})();

/* tes diagnosa menu bawah: ?nb=1 mematikan blur */
if (/[?&]nb=1/.test(location.search)) document.documentElement.classList.add('nb-solid');
