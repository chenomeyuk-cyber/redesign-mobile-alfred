/* Beranda ringkas: potong keramaian. Dipakai oleh index-ringkas.html saja. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function run() {
    /* 1. Live score dihapus dari Beranda (hero sudah punya antrean + tautan skor lengkap, lengkapnya di Jadwal) */
    var ls = $('section.ls'); if (ls) ls.remove();
    /* 2. satu iklan saja */
    $$('.adslot').slice(1).forEach(function (a) { a.remove(); });
    /* 3. kartu: baris bawah cukup nama host, tanpa nama liga */
    $$('.sport .card .cb p, .lgs .card .cb p').forEach(function (p) {
      var b = p.querySelector('b'); if (b && !p.dataset.r) { p.dataset.r = 1; p.innerHTML = ''; p.appendChild(b); }
    });
    /* 4. Liga populer pindah ke bawah semua section olahraga */
    var lg = $('section[aria-labelledby="liga-t"]');
    var last = $$('.sport, .lgs, .atur-cta').pop();
    if (lg && last && lg.previousElementSibling !== last) { last.after(lg); }
  }
  /* 5. Siaran favoritmu: satu baris saja */
  function compact() {
    var root = $('#fvh'); if (!root || root.hidden) return;
    var n = $('.fvn', root);
    if (n && !n.classList.contains('fvx')) {
      n.className = 'fvx';
      n.innerHTML = '<span>Ikuti liga atau tim favorit supaya siarannya naik ke atas Beranda.</span><a class="fvt" href="favorit.html">Pilih favorit</a>';
    }
    var h = $('.sh', root); if (h) h.hidden = true;
    var rooms = $('.fvrooms', root); if (rooms) rooms.remove();
  }
  run(); compact();
  var root = $('#fvh');
  if (root) new MutationObserver(function () { compact(); }).observe(root, { childList: true });
  window.addEventListener('load', function () { run(); compact(); });
})();

/* ---- pangkas bagian bawah ---- */
(function () {
  function trim() {
    var $ = function (s) { return document.querySelector(s); };
    /* Siaran ulang dan highlight pindah ke halaman Siaran; di Beranda cukup satu tautan */
    var rp = $('section[aria-label="Siaran ulang dan highlight"]');
    if (rp) rp.remove();
    var host = $('section[aria-labelledby="host-t"]');
    if (host && !host.querySelector('.rpl')) {
      host.insertAdjacentHTML('beforeend', '<a class="rpl" href="live.html?t=end"><span>Ketinggalan pertandingan? Tonton siaran ulang dan highlight</span><svg class="ico" style="width:14px;height:14px"><use href="#i-arrow"/></svg></a>');
    }
  }
  trim();
  window.addEventListener('load', trim);
})();
