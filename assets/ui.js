/* Prototipe: status masuk palsu disimpan di localStorage ('nobar-auth'). Bukan login sungguhan. */
(function () {
  var d = document.documentElement, K = 'nobar-auth';
  function authed() { try { return !!localStorage.getItem(K); } catch (e) { return false; } }
  window.NobarAuth = {
    on: authed,
    login: function () { try { localStorage.setItem(K, '1'); } catch (e) {} },
    logout: function () { try { localStorage.removeItem(K); } catch (e) {} }
  };
  if (authed()) d.setAttribute('data-auth', '1');
  document.addEventListener('DOMContentLoaded', function () {
    var here = (location.pathname.split('/').pop() || 'index.html') + location.search;
    document.querySelectorAll('a[data-login]').forEach(function (a) {
      if (!/login\.html$/.test(location.pathname)) a.href = 'login.html?next=' + encodeURIComponent(here);
    });
    var me = document.querySelector('.me'), menu = document.querySelector('.acct-m');
    if (me && menu) {
      var set = function (o) { menu.hidden = !o; me.setAttribute('aria-expanded', o); };
      me.addEventListener('click', function (e) { e.stopPropagation(); set(menu.hidden); });
      document.addEventListener('click', function (e) { if (!menu.hidden && !menu.contains(e.target)) set(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { set(false); me.focus(); } });
      menu.querySelector('[data-logout]').addEventListener('click', function () { NobarAuth.logout(); location.reload(); });
    }
    document.dispatchEvent(new Event('nobar-ready'));
  });
})();

/* ---- Popup Masuk / Daftar (prototipe, login palsu) ---- */
(function () {
  var css = '.am{position:fixed;inset:0;z-index:120;display:grid;place-items:center;padding:20px;background:rgba(5,5,5,.78);backdrop-filter:blur(8px);animation:amf .18s ease}.am[hidden]{display:none}@keyframes amf{from{opacity:0}}@keyframes amu{from{opacity:0;transform:translateY(14px) scale(.98)}}'
  + '.am-c{position:relative;display:grid;grid-template-columns:.9fr 1.1fr;width:min(880px,100%);max-height:calc(100vh - 40px);background:#161616;border:1px solid #2E2E2E;border-radius:20px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.6);animation:amu .22s ease}'
  + '.am-s{position:relative;padding:36px 32px;display:flex;flex-direction:column;justify-content:space-between;gap:28px;background:radial-gradient(120% 90% at 0% 0%,#a30b0b 0%,#4a0909 45%,#1a0d0d 100%);overflow:hidden}'
  + '.am-s::after{content:"";position:absolute;right:-60px;bottom:-60px;width:260px;height:260px;border-radius:50%;border:34px solid rgba(255,255,255,.06)}'
  + '.am-s img{width:104px;height:auto;position:relative;z-index:1}.am-s h3{font-size:28px;line-height:1.12;letter-spacing:-.03em;font-weight:800;margin:0 0 10px;position:relative;z-index:1}.am-s h3 em{font-style:normal;color:#F5C542}'
  + '.am-s p{margin:0;color:#e8cfcf;font-size:14px;line-height:1.5;position:relative;z-index:1}'
  + '.am-s ul{list-style:none;margin:0;padding:0;display:grid;gap:12px;position:relative;z-index:1}.am-s li{display:flex;align-items:center;gap:12px;font-size:13.5px;color:#f3e3e3}'
  + '.am-s li i{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:9px;background:rgba(255,255,255,.12);font-style:normal}'
  + '.am-m{position:relative;padding:32px 36px 30px;overflow-y:auto}'
  + '.am-x{position:absolute;right:14px;top:12px;width:34px;height:34px;border-radius:50%;font-size:22px;color:#9a9a9a;line-height:1}.am-x:hover{background:#242424;color:#fff}'
  + '.am-tabs{display:inline-flex;padding:4px;border-radius:12px;background:#0F0F0F;border:1px solid #2E2E2E;margin-bottom:22px}.am-tabs button{text-align:center;padding:9px 26px;border-radius:9px;font-size:14px;font-weight:600;color:#9a9a9a}.am-tabs button[aria-selected=true]{background:#D90808;color:#fff}'
  + '.am-m h2{font-size:24px;letter-spacing:-.03em;margin:0 0 4px}.am-sub{color:#9a9a9a;font-size:14px;margin:0 0 20px}'
  + '.am-f[hidden]{display:none}.am-f{display:grid;gap:14px}'
  + '.am-fl{display:grid;gap:7px;font-size:13px;font-weight:600;color:#d5d5d5}'
  + '.am-in{display:flex;align-items:center;gap:10px;height:48px;padding:0 14px;border-radius:12px;background:#0F0F0F;border:1.5px solid #2E2E2E;transition:border-color .15s,box-shadow .15s}.am-in:focus-within{border-color:#F85050;box-shadow:0 0 0 4px rgba(217,8,8,.15)}.am-in.bad{border-color:#D90808}'
  + '.am-in svg{flex:none;color:#7a7a7a}.am-in input{flex:1;min-width:0;height:100%;background:none;border:0;outline:0;color:#fff;font:inherit;font-size:15px}.am-in input::placeholder{color:#6a6a6a}'
  + '.am-eye{font-size:12px;font-weight:600;color:#9a9a9a;padding:6px}.am-eye:hover{color:#fff}'
  + '.am-er{font-size:12.5px;color:#F85050;font-weight:500}.am-er[hidden]{display:none}'
  + '.am-row{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:13px}.am-row a,.am-lnk{color:#F85050;font-weight:600;cursor:pointer;background:none}.am-row a:hover,.am-lnk:hover{text-decoration:underline}'
  + '.am-ck{display:flex;gap:10px;align-items:flex-start;font-size:13px;color:#b5b5b5;line-height:1.45;cursor:pointer}.am-ck input{margin-top:2px;accent-color:#D90808;width:16px;height:16px;flex:none}'
  + '.am-go{display:grid;place-items:center;text-align:center;width:100%;height:50px;border-radius:12px;background:#D90808;color:#fff;font-weight:700;font-size:15px;transition:background .15s,transform .1s}.am-go:hover{background:#ef1a1a}.am-go:active{transform:scale(.99)}.am-go[disabled]{opacity:.7;cursor:progress}'
  + '.am-st{display:flex;gap:4px;margin-top:-4px}.am-st i{flex:1;height:4px;border-radius:9px;background:#2E2E2E}.am-st[data-s="1"] i:nth-child(-n+1){background:#D90808}.am-st[data-s="2"] i:nth-child(-n+2){background:#E8B84A}.am-st[data-s="3"] i:nth-child(-n+3){background:#14803C}.am-st[data-s="4"] i{background:#14803C}'
  + '.am-ft{text-align:center;font-size:13.5px;color:#9a9a9a;margin-top:4px}'
  + '.am-ok{display:grid;justify-items:center;gap:10px;text-align:center;padding:30px 0}.am-ok[hidden]{display:none}.am-ok span{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:#14803C}.am-ok b{font-size:20px}.am-ok p{margin:0;color:#9a9a9a;font-size:14px}'
  + '@media(max-width:760px){.am{align-items:end;padding:0}.am-c{grid-template-columns:1fr;border-radius:22px 22px 0 0;max-height:92vh;width:100%}.am-s{display:none}.am-m{padding:26px 20px 28px}.am-tabs{display:flex}.am-tabs button{flex:1}}';
  var I = {
    u: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    l: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    ok: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>'
  };
  function field(id, label, type, ph, ico, ac, eye) {
    return '<label class="am-fl" for="' + id + '">' + label + '<span class="am-in">' + I[ico] + '<input id="' + id + '" type="' + type + '" placeholder="' + ph + '" autocomplete="' + ac + '">' + (eye ? '<button type="button" class="am-eye" data-eye="' + id + '">Lihat</button>' : '') + '</span><em class="am-er" id="' + id + '-e" hidden></em></label>';
  }
  var html = '<div class="am-c" role="dialog" aria-modal="true" aria-labelledby="am-t"><aside class="am-s"><img src="assets/logo-nobarid.webp" alt="NOBARID"><div><h3>Nonton bareng, <em>makin seru</em></h3><p>Satu akun untuk semua siaran, chat, dan koin hadiah.</p></div>'
    + '<ul><li><i>&#9679;</i>Nonton tanpa batas, gratis</li><li><i>&#9998;</i>Ikut chat bareng host dan penonton</li><li><i>&#9733;</i>Kumpulkan koin, tukar hadiah</li></ul></aside>'
    + '<div class="am-m"><button class="am-x" type="button" data-close aria-label="Tutup">&times;</button>'
    + '<div class="am-tabs" role="tablist"><button type="button" role="tab" data-t="in" aria-selected="true">Masuk</button><button type="button" role="tab" data-t="up" aria-selected="false">Daftar</button></div>'
    + '<h2 id="am-t">Masuk</h2><p class="am-sub" id="am-sub">Lanjut nonton, ikut chat, dan simpan pengingat.</p>'
    + '<form class="am-f" data-f="in" novalidate>' + field('am-u', 'Username', 'text', 'Masukkan username', 'u', 'username') + field('am-p', 'Kata sandi', 'password', 'Masukkan kata sandi', 'l', 'current-password', 1)
    + '<div class="am-row"><label class="am-ck" style="align-items:center"><input type="checkbox" checked>Ingat saya</label><a data-t="fg">Lupa kata sandi?</a></div><button class="am-go" type="submit">Masuk</button><p class="am-ft">Belum punya akun? <a class="am-lnk" data-t="up">Daftar</a></p></form>'
    + '<form class="am-f" data-f="up" novalidate hidden>' + field('am-ru', 'Username', 'text', 'Pilih username', 'u', 'username') + field('am-rp', 'Kata sandi', 'password', 'Minimal 8 karakter', 'l', 'new-password', 1) + '<div class="am-st" id="am-st" data-s="0"><i></i><i></i><i></i><i></i></div>' + field('am-rq', 'Ulangi kata sandi', 'password', 'Ketik ulang kata sandi', 'l', 'new-password')
    + '<label class="am-ck"><input type="checkbox" id="am-ag"><span>Saya setuju dengan <a class="am-lnk" href="pengaturan.html?t=syarat">Syarat dan ketentuan</a></span></label><em class="am-er" id="am-ag-e" hidden>Centang persetujuan dulu</em><button class="am-go" type="submit">Buat akun</button><p class="am-ft">Sudah punya akun? <a class="am-lnk" data-t="in">Masuk</a></p></form>'
    + '<form class="am-f" data-f="fg" novalidate hidden>' + field('am-fu', 'Username', 'text', 'Masukkan username', 'u', 'username') + '<button class="am-go" type="submit">Kirim petunjuk</button><p class="am-ft"><a class="am-lnk" data-t="in">Kembali ke Masuk</a></p></form>'
    + '<div class="am-ok" id="am-ok" hidden><span>' + I.ok + '</span><b id="am-okt">Berhasil masuk</b><p>Sebentar, kami siapkan halamannya.</p></div></div></div>';
  var root, mode = 'in', TX = { in: ['Masuk', 'Lanjut nonton, ikut chat, dan simpan pengingat.'], up: ['Buat akun', 'Gratis. Nonton tanpa batas dan kumpulkan koin.'], fg: ['Lupa kata sandi', 'Kami kirim petunjuk untuk mengatur ulang kata sandi.'] };
  function $(s) { return root.querySelector(s); }
  function set(m) {
    mode = m; root.querySelectorAll('[data-f]').forEach(function (f) { f.hidden = f.getAttribute('data-f') !== m; });
    root.querySelectorAll('.am-tabs [data-t]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-t') === m); });
    $('.am-tabs').style.display = m === 'fg' ? 'none' : '';
    $('#am-t').textContent = TX[m][0]; $('#am-sub').textContent = TX[m][1];
    root.querySelectorAll('.am-er').forEach(function (e) { e.hidden = true; }); root.querySelectorAll('.am-in').forEach(function (e) { e.classList.remove('bad'); });
  }
  function bad(id, msg) { var i = $('#' + id), e = $('#' + id + '-e'); if (msg) { e.textContent = msg; e.hidden = false; i.closest('.am-in').classList.add('bad'); } else { e.hidden = true; i.closest('.am-in').classList.remove('bad'); } return !!msg; }
  function done(t) {
    root.querySelectorAll('[data-f],.am-tabs,#am-t,#am-sub').forEach(function (e) { e.style.display = 'none'; });
    $('#am-okt').textContent = t; $('#am-ok').hidden = false; NobarAuth.login();
    setTimeout(function () { var n = new URLSearchParams(location.search).get('next'); if (/login\.html$|daftar\.html$/.test(location.pathname)) location.href = (n && /^[a-z0-9-]+\.html/i.test(n)) ? n : 'index.html'; else location.reload(); }, 900);
  }
  function open(m) {
    if (!root) {
      root = document.createElement('div'); root.className = 'am'; root.id = 'am'; root.hidden = true; root.innerHTML = html;
      var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); document.body.appendChild(root);
      root.addEventListener('click', function (e) {
        var t = e.target.closest('[data-t]'); if (t) { e.preventDefault(); set(t.getAttribute('data-t')); return; }
        if (e.target === root || e.target.closest('[data-close]')) close();
        var ey = e.target.closest('[data-eye]'); if (ey) { var i = $('#' + ey.getAttribute('data-eye')), s = i.type === 'password'; i.type = s ? 'text' : 'password'; ey.textContent = s ? 'Sembunyi' : 'Lihat'; }
      });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !root.hidden) close(); });
      $('#am-rp').addEventListener('input', function (e) { var v = e.target.value, s = 0; if (v.length) s = 1; if (v.length >= 8) s = 2; if (v.length >= 8 && /\d/.test(v) && /[a-z]/i.test(v)) s = 3; if (s === 3 && v.length >= 11 && /[^a-z0-9]/i.test(v)) s = 4; $('#am-st').setAttribute('data-s', s); });
      root.querySelectorAll('[data-f]').forEach(function (f) {
        f.addEventListener('submit', function (e) {
          e.preventDefault(); var m = f.getAttribute('data-f'), x = false;
          if (m === 'in') { x = bad('am-u', $('#am-u').value.trim() ? '' : 'Username belum diisi') | bad('am-p', $('#am-p').value ? '' : 'Kata sandi belum diisi'); }
          if (m === 'up') { x = bad('am-ru', $('#am-ru').value.trim() ? '' : 'Username belum diisi') | bad('am-rp', $('#am-rp').value.length >= 8 ? '' : 'Minimal 8 karakter') | bad('am-rq', $('#am-rq').value === $('#am-rp').value ? '' : 'Kata sandi tidak sama'); var a = !$('#am-ag').checked; $('#am-ag-e').hidden = !a; x = x || a; }
          if (m === 'fg') { x = bad('am-fu', $('#am-fu').value.trim() ? '' : 'Username belum diisi'); if (!x) { f.querySelector('.am-go').textContent = 'Petunjuk terkirim'; f.querySelector('.am-go').disabled = true; return; } }
          if (x) return;
          var b = f.querySelector('.am-go'); b.disabled = true; b.textContent = 'Memproses...';
          setTimeout(function () { done(m === 'up' ? 'Akun berhasil dibuat' : 'Berhasil masuk'); }, 650);
        });
      });
    }
    set(m || 'in'); root.hidden = false; document.body.style.overflow = 'hidden'; setTimeout(function () { var i = $('[data-f]:not([hidden]) input'); i && i.focus(); }, 50);
  }
  function close() { if (root) { root.hidden = true; document.body.style.overflow = ''; } }
  window.NobarAuth.ask = open; window.NobarAuth.closeAsk = close;
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="login.html"],a[href^="daftar.html"],a[data-login]'); if (!a) return;
    if (/login\.html$|daftar\.html$/.test(location.pathname) && !a.closest('.hd,header,.acct')) return;
    e.preventDefault(); open(/^daftar/.test(a.getAttribute('href') || '') ? 'up' : 'in');
  }, true);
  document.addEventListener('DOMContentLoaded', function () {
    if (/login\.html$|daftar\.html$/.test(location.pathname) && !NobarAuth.on()) open(/daftar/.test(location.pathname) ? 'up' : 'in');
    if (new URLSearchParams(location.search).get('masuk') === '1' && !NobarAuth.on()) open('in');
  });
})();

/* vh-h1: halaman tanpa h1 mendapat judul tersembunyi untuk pembaca layar */
document.addEventListener('DOMContentLoaded', function () { if (!document.querySelector('h1')) { var h = document.createElement('h1'); h.className = 'vh'; h.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)'; h.textContent = document.title.replace(/^NOBARID \| /, '').replace(/ \(prototipe\)$/, ''); var m = document.querySelector('main') || document.body; m.insertBefore(h, m.firstChild); } });

/* ---- Slot iklan (prototipe). Kreatif = CONTOH: strip = ad-02.webp (animasi DRAGON222, dari aset Alfred), kotak = ad-01.webp. Server iklan sungguhan menggantikan isi .adslot ---- */
(function () {
  var P = location.pathname.split('/').pop() || 'index.html';
  var STRIP = '<aside class="adslot ad-strip" data-ad="strip" aria-label="Iklan"><span class="adl">Iklan</span><a href="#" rel="sponsored noopener"><img src="assets/img/ad-02.webp" alt="Iklan DRAGON222" width="800" height="80" loading="lazy"></a></aside>';
  var BOX = '<aside class="adslot ad-box" data-ad="box" aria-label="Iklan"><span class="adl">Iklan</span><a href="index.html" rel="sponsored noopener"><img src="assets/img/ad-01.webp" alt="Iklan aplikasi NOBAR ID" width="300" height="300" loading="lazy"></a></aside>';
  function $(s, r) { return (r || document).querySelector(s); }
  function nth(s, n, r) { return (r || document).querySelectorAll(s)[n] || null; }
  var MAP = {
    'index.html': [function () { return [$('#s-soccer'), 'after', STRIP, 'a1']; }, function () { return [$('#s-volley'), 'after', STRIP, 'a2']; }],
    'live.html': [function () { return [nth('#cg .gh', 1), 'before', STRIP, 'a1']; }],
    'jadwal.html': [function () { return [nth('#list .grp', 2), 'after', STRIP, 'a1']; }],
    'jadwal-detail.html': [function () { return [$('#sd'), 'append', BOX, 'a1']; }],
    'berita.html': [function () { return [$('#top'), 'after', STRIP, 'a1']; }, function () { return [$('.nbody aside.nside'), 'append', BOX, 'a2']; }],
    'berita-detail.html': [function () { return [nth('.prose p', 1), 'after', STRIP, 'a1']; }, function () { return [$('aside.nside'), 'append', BOX, 'a2']; }],
    'nonton.html': [function () { return [$('.nt-i'), 'after', STRIP, 'a1']; }],
    'event.html': [function () { var s = document.querySelectorAll('.e2s2'); return [s[s.length - 1], 'after', STRIP, 'a1']; }]
  };
  function place() {
    (MAP[P] || []).forEach(function (f) {
      var r = f(), ref = r[0]; if (!ref) return;
      var id = r[3]; if (document.querySelector('[data-slot="' + id + '"]')) return;
      var d = document.createElement('div'); d.innerHTML = r[2]; var el = d.firstChild; el.setAttribute('data-slot', id);
      if (r[2] === STRIP && !ref.parentElement.closest('.wrap') && ref.parentElement.tagName !== 'ASIDE') el.classList.add('wrap');
      if (r[1] === 'after') ref.after(el); else if (r[1] === 'before') ref.before(el); else ref.appendChild(el);
    });
  }
  document.addEventListener('click', function (e) { var a = e.target.closest('.adslot a'); if (a && a.getAttribute('href') === '#') e.preventDefault(); });
  document.addEventListener('DOMContentLoaded', function () {
    place();
    ['#cg', '#list', '#nl'].forEach(function (s) { var t = $(s); if (t) new MutationObserver(function () { clearTimeout(window._adt); window._adt = setTimeout(place, 80); }).observe(t, { childList: true }); });
  });
})();

/* ---- Hero: preview otomatis antar pertandingan live (Beranda) ----
   Tanpa video: poster bergerak pelan + bilah waktu, lalu pindah ke siaran berikutnya.
   Jika entri LIVE punya hosts[i].pv (URL video preview muted), video diputar di atas poster, dengan tombol suara. */
window.addEventListener('load', function () {
  var player = document.getElementById('player'); if (!player || typeof LIVE === 'undefined' || typeof paint !== 'function') return;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches, DUR = 9000;
  var bar = document.createElement('div'); bar.className = 'pv-bar'; bar.setAttribute('aria-hidden', 'true'); bar.innerHTML = '<i></i>';
  var tag = document.createElement('span'); tag.className = 'pv-tag'; tag.innerHTML = '<span class="eq"><i></i><i></i><i></i></span>Preview';
  var pause = document.createElement('button'); pause.type = 'button'; pause.className = 'pv-pause'; pause.setAttribute('aria-label', 'Jeda pergantian otomatis');
  pause.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  player.append(bar, tag, pause); player.classList.add('pv');
  var paused = reduce, hold = false, inView = true, timer = null, vid = null;
  function qs() { return document.querySelectorAll('.q'); }
  function restart() {
    clearTimeout(timer); var i = bar.firstChild; i.style.animation = 'none'; void i.offsetWidth;
    player.classList.remove('kb'); void player.offsetWidth; player.classList.add('kb');
    if (paused || hold || !inView || document.hidden) { bar.classList.add('stop'); return; }
    bar.classList.remove('stop'); i.style.animation = 'pvbar ' + DUR + 'ms linear forwards'; timer = setTimeout(next, DUR);
  }
  function video() {
    if (vid) { vid.remove(); vid = null; } var h = LIVE[cur].hosts[host];
    player.classList.toggle('hasv', !!(h && h.pv)); if (!h || !h.pv) return;
    vid = document.createElement('video'); vid.src = h.pv; vid.muted = true; vid.loop = true; vid.autoplay = true; vid.playsInline = true; vid.className = 'pv-v';
    player.insertBefore(vid, player.firstChild.nextSibling); vid.play().catch(function () { });
  }
  function next() {
    cur = (cur + 1) % LIVE.length; host = LIVE[cur].pick; qs().forEach(function (x) { x.setAttribute('aria-pressed', +x.dataset.i === cur); }); paint(); video(); restart();
  }
  function sync() { pause.setAttribute('aria-pressed', paused); pause.innerHTML = paused ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>' : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'; pause.setAttribute('aria-label', paused ? 'Putar pergantian otomatis' : 'Jeda pergantian otomatis'); player.classList.toggle('paused', paused); }
  pause.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); paused = !paused; sync(); restart(); });
  var hero = document.getElementById('hero');
  hero.addEventListener('mouseenter', function () { hold = true; restart(); }); hero.addEventListener('mouseleave', function () { hold = false; restart(); });
  hero.addEventListener('focusin', function () { hold = true; restart(); }); hero.addEventListener('focusout', function () { hold = false; restart(); });
  document.addEventListener('visibilitychange', restart);
  new IntersectionObserver(function (es) { inView = es[0].isIntersecting; restart(); }, { threshold: .35 }).observe(hero);
  /* pilihan manual (antrean atau chip host): ulang bilah waktu dari awal */
  document.addEventListener('click', function (e) { if (e.target.closest('.q,#chan button')) { setTimeout(function () { video(); restart(); }, 0); } });
  sync(); video(); restart();
});

/* ---- Emoji dan stiker untuk live chat (nonton) ---- */
document.addEventListener('DOMContentLoaded', function () {
  var cf = document.getElementById('cf'), ci = document.getElementById('ci'); if (!cf || !ci) return;
  var CAT = [
    ['Muka', '😀😂🤣😍🥰😎🤩🥳😭😤😡🤯😱🥶🥵🤪😜🤤🙄😴🤔🫠🫡🤭😏😬🥹😇🤑🤡💀👻👽🤖😈🥴🤢🤠😵‍💫'],
    ['Bola', '⚽🥅🏆🥇🏟️🧤👟🎯🔥💪👏🙌🫶📣🚩🟨🟥🏃‍♂️🏀🏐🏸🎮🕹️🎉🎊🥁📺🎲🧿🪄'],
    ['Reaksi', '❤️🧡💛💚💙🖤🤍💔💯✨⚡💥🎶👍👎🙏🫵✌️🤞🤝🤌👀🧠💢💦🚀🫂🤙🫰🥂'],
    ['Hewan', '🦅🐯🦁🐺🐻🐼🐸🐵🙈🙉🙊🐔🐧🦆🐢🐍🦈🐙🦄🐲🐶🐱🐷🐴🦊🐨🐹🦖🐝🦋'],
    ['Makan', '🍕🍔🍟🌭🍿🍩🍪🍰🍫🍜🍣🍗🍺🥤☕🧋🍉🍌🌶️🍦🧁🥟🍢🍤']
  ];
  var STK = ['GOOOL! ⚽🔥', 'Gaskeun! 🚀', 'Mantap bang 🔥👏', 'Nyaris! 😱', 'Wasit minggat! 🟥', 'Kocak 🤣🤣', 'Sabar ya 🫂', 'Hidup Garuda! 🦅', 'Auto menang 🏆', 'Jantungan 😵‍💫', 'Merinding 🥶', 'Lapar nonton 🍿'];
  var QK = ['⚽', '🔥', '😂', '😱', '👏', '❤️', '🥳', '😭'];
  var seg = function (s) { return typeof Intl !== 'undefined' && Intl.Segmenter ? Array.from(new Intl.Segmenter('id', { granularity: 'grapheme' }).segment(s), function (x) { return x.segment; }) : Array.from(s); };
  var box = document.createElement('div'); box.className = 'epk'; box.hidden = true;
  box.innerHTML = '<div class="epk-t" role="tablist">' + CAT.map(function (c, i) { return '<button type="button" role="tab" data-c="' + i + '" aria-selected="' + (i === 0) + '">' + c[0] + '</button>'; }).join('') + '<button type="button" role="tab" data-c="s" aria-selected="false">Stiker</button></div><div class="epk-g" id="epg"></div>';
  var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'cemo'; btn.setAttribute('aria-label', 'Buka emoji'); btn.setAttribute('aria-expanded', 'false'); btn.textContent = '😊';
  cf.insertBefore(btn, ci); cf.parentNode.insertBefore(box, cf);
  var quick = document.createElement('div'); quick.className = 'qk'; quick.innerHTML = QK.map(function (e) { return '<button type="button" data-e="' + e + '" aria-label="Kirim ' + e + '">' + e + '</button>'; }).join(''); cf.parentNode.insertBefore(quick, cf);
  function grid(c) {
    var g = box.querySelector('#epg');
    if (c === 's') { g.className = 'epk-g stk'; g.innerHTML = STK.map(function (s) { return '<button type="button" data-s="' + s + '">' + s + '</button>'; }).join(''); }
    else { g.className = 'epk-g'; g.innerHTML = seg(CAT[c][1]).map(function (e) { return '<button type="button" data-e="' + e + '">' + e + '</button>'; }).join(''); }
    box.querySelectorAll('.epk-t button').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-c') == c); });
  }
  function tog(o) { box.hidden = !o; btn.setAttribute('aria-expanded', o); btn.classList.toggle('on', o); if (o && !box.querySelector('#epg').children.length) grid(0); }
  function ins(e) { var a = ci.selectionStart == null ? ci.value.length : ci.selectionStart, b = ci.selectionEnd == null ? a : ci.selectionEnd; ci.value = ci.value.slice(0, a) + e + ci.value.slice(b); var p = a + e.length; ci.focus(); ci.setSelectionRange(p, p); }
  function send(t) { ci.value = t; cf.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true })); }
  btn.addEventListener('click', function () { if (ci.disabled) return; tog(box.hidden); });
  box.addEventListener('click', function (e) {
    var t = e.target.closest('.epk-t [data-c]'); if (t) { grid(t.getAttribute('data-c')); return; }
    var s = e.target.closest('[data-s]'); if (s) { send(s.getAttribute('data-s')); tog(false); return; }
    var m = e.target.closest('[data-e]'); if (m) ins(m.getAttribute('data-e'));
  });
  quick.addEventListener('click', function (e) { var m = e.target.closest('[data-e]'); if (m && !ci.disabled) send(m.getAttribute('data-e')); });
  document.addEventListener('click', function (e) { if (!box.hidden && !box.contains(e.target) && e.target !== btn) tog(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) { tog(false); btn.focus(); } });
});

/* ---- Tab Statistik dan Mini game di panel samping Nonton. SEMUA ANGKA DAN NAMA PEMAIN = CONTOH (prototipe).
   Aturan Mini game "Guess who's win" mengikuti situs NOBAR ID asli. ---- */
document.addEventListener('DOMContentLoaded', function () {
  var c2 = document.querySelector('#c2 .pad'), c3 = document.querySelector('#c3 .pad'); if (!c2 || !c3) return;
  var H = 'Dewa United', A = 'Persita';
  var ROWS = [['Penguasaan bola', 54, 46, '%'], ['Tembakan', 11, 7], ['Tembakan tepat sasaran', 5, 3], ['Tendangan sudut', 6, 4], ['Pelanggaran', 9, 12], ['Kartu kuning', 1, 2]];
  /* kejadian: menit, sisi (h|a|c = tengah), jenis, teks utama, teks kedua */
  var EV = [
    ['62\'', 'c', 'now', 'Pertandingan berlangsung', ''],
    ['61\'', 'a', 'gol', 'E. Wibowo', 'Assist: S. Lubis'], ['58\'', 'a', 'kuning', 'M. Kurnia', 'Pelanggaran keras'],
    ['46\'', 'c', 'ht', 'Babak kedua dimulai', ''],
    ['45+1\'', 'h', 'kuning', 'R. Pratama', 'Protes wasit'], ['45\'', 'c', 'ht', 'Turun minum 1 - 0', ''],
    ['34\'', 'h', 'ganti', 'F. Nugraha', 'Keluar: T. Wijaya'], ['23\'', 'h', 'gol', 'A. Mahendra', 'Assist: D. Saputra'], ['12\'', 'a', 'kuning', 'B. Hartono', 'Pelanggaran'],
    ['0\'', 'c', 'ht', 'Kick-off', '']];
  var SV = {
    gol: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="m12 8 3.5 2.5-1.3 4h-4.4l-1.3-4Z" fill="currentColor"/></svg>',
    kuning: '<i class="evc"></i>', ganti: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20V5m0 0L4 9m4-4 4 4" stroke="#2fbf71"/><path d="M16 4v15m0 0 4-4m-4 4-4-4" stroke="#F85050"/></svg>'
  };
  c2.classList.add('stt');
  c2.innerHTML = '<div class="stt-h"><b>' + H + '</b><span class="num">1 - 1</span><b>' + A + '</b></div><p class="stt-m num">Babak 2 &middot; 62\'</p>'
    + ROWS.map(function (r) { var t = r[1] + r[2] || 1, p = Math.round(r[1] / t * 100), s = r[3] || ''; return '<div class="stt-r"><div class="stt-l"><b class="num">' + r[1] + s + '</b><span>' + r[0] + '</span><b class="num">' + r[2] + s + '</b></div><div class="stt-b"><i style="width:' + p + '%"' + (r[1] >= r[2] ? ' class="lead"' : '') + '></i><i style="width:' + (100 - p) + '%"' + (r[2] > r[1] ? ' class="lead a"' : ' class="a"') + '></i></div></div>'; }).join('')
    + '<h4 class="stt-t">Kejadian penting</h4><div class="tl"><div class="tl-k"><span>' + H + '</span><span>' + A + '</span></div><ol class="tl-l">'
    + EV.map(function (e) {
      if (e[1] === 'c') return '<li class="tl-c' + (e[2] === 'now' ? ' now' : '') + '"><span class="num">' + (e[2] === 'now' ? '<i></i>' : '') + (e[2] === 'now' ? e[3] : e[0] + ' &middot; ' + e[3]) + '</span></li>';
      var box = '<div class="tl-b ' + e[2] + '"><span class="tl-i">' + SV[e[2]] + '</span><span class="tl-t"><b>' + e[3] + '</b>' + (e[4] ? '<small>' + e[4] + '</small>' : '') + '</span></div>';
      return '<li class="tl-r ' + e[1] + '">' + (e[1] === 'h' ? box : '<span></span>') + '<em class="num">' + e[0] + '</em>' + (e[1] === 'a' ? box : '<span></span>') + '</li>';
    }).join('') + '</ol></div><p class="stt-n">Data contoh untuk prototipe. Sumber nyata: TheSports.</p>';

  /* ---- Mini game: Guess who's win (mengikuti versi asli) ---- */
  var ODDS = { h: 1.85, d: 3.4, a: 4.1 }, VOT = { h: 61, d: 18, a: 49 }, COIN = 100, DAILY = 3;
  var K = 'nobar-mg2', today = new Date().toISOString().slice(0, 10), st; try { st = JSON.parse(localStorage.getItem(K) || '{}'); } catch (e) { st = {}; }
  if (st.day !== today) st = { day: today, used: 0 };
  function save() { try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) { } }
  var view = 'guess', pick = st.pick || null, end = Date.now() + (24 * 60 + 10) * 1000;
  var NM = { h: H, d: 'Draw', a: A };
  var TG = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="#fff"/></svg>';
  var CO = '<i class="mgcoin"></i>';
  function tm() { var s = Math.max(0, Math.round((end - Date.now()) / 1000)), p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(Math.floor(s / 3600)) + ':' + p(Math.floor(s % 3600 / 60)) + ':' + p(s % 60); }
  var TUT = ['Pastikan akun kamu sudah <b>Terverifikasi</b> di menu profil.', 'Masuk ke Live Stream Room paling cepat <b>30 menit sebelum pertandingan dimulai</b> untuk melihat panel prediksi.', 'Klik tombol <b>"Prediksi 1X2"</b> dan pasang tebakanmu (1, X, atau 2) sebelum pertandingan resmi dimulai (<i>kick-off</i>).', 'Tunggu pertandingan selesai, dan koin hadiah akan otomatis masuk ke saldo akun jika tebakanmu benar.'];
  var RUL = ['Akun wajib berstatus <b>Verified</b> agar panel prediksi bisa muncul.', 'Opsi tebakan hanya berlaku untuk hasil akhir <b>Full Time 1X2</b> (1 = Home Menang, X = Seri, 2 = Away Menang).', 'Panel prediksi hanya dibuka <b>30 menit sebelum kick-off</b> dan akan otomatis ditutup tepat saat <b>pertandingan dimulai (kick-off)</b>.', 'Jatah prediksi dibatasi maksimal <b>3 kali tebakan per hari</b> untuk setiap pengguna.', 'Jika tebakan benar, hadiah dihitung sebesar <b>100 Koin dikali angka Odds pertandingan</b>.'];
  function render() {
    var tot = VOT.h + VOT.d + VOT.a + (st.sent ? 1 : 0), v = { h: VOT.h, d: VOT.d, a: VOT.a }; if (st.sent) v[st.sent]++;
    var pc = { h: Math.round(v.h / tot * 100), d: Math.round(v.d / tot * 100) }; pc.a = 100 - pc.h - pc.d;
    c3.classList.add('mgm');
    var body = '';
    if (view === 'guess') {
      var done = !!st.sent, left = DAILY - st.used;
      body = '<div class="mg-g">' + ['h', 'd', 'a'].map(function (k) { return '<button type="button" class="mg-k' + (k === 'd' ? ' d' : '') + (pick === k ? ' on' : '') + '" data-p="' + k + '"' + (done ? ' disabled' : '') + '><span class="mg-av">' + (k === 'd' ? '&#129309;' : '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="9" r="3.4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>') + '</span><b>' + NM[k] + '</b><span class="mg-o num">' + ODDS[k].toFixed(2) + '</span><small class="num">' + v[k] + '</small></button>'; }).join('') + '</div>'
        + '<p class="mg-cm">Community Prediction (<span class="num">' + tot + '</span> voters)</p><div class="mg-bar"><i class="h" style="width:' + pc.h + '%"></i><i class="d" style="width:' + pc.d + '%"></i><i class="a" style="width:' + pc.a + '%"></i></div><div class="mg-pc num"><span class="h">' + pc.h + '%</span><span class="d">' + pc.d + '%</span><span class="a">' + pc.a + '%</span></div>'
        + (done ? '<div class="mg-done"><b>Prediksi terkirim</b><span>Tebakanmu: <em>' + NM[st.sent] + '</em>. Jika benar, kamu dapat <b class="num">' + Math.round(COIN * ODDS[st.sent]) + '</b> koin (' + COIN + ' x ' + ODDS[st.sent].toFixed(2) + ').</span></div>'
          : '<button type="button" class="mg-send" data-send' + (pick && left > 0 ? '' : ' disabled') + '>Kirim Prediksi</button><p class="mg-l">' + (left > 0 ? 'Sisa jatah hari ini: <b class="num">' + left + '</b> dari ' + DAILY + ' tebakan' : 'Jatah tebakan hari ini sudah habis') + '</p>')
        + '<p class="stt-n">Demo: panel ditampilkan terbuka. Di produksi panel dibuka 30 menit sebelum kick-off dan ditutup saat kick-off. Odds dan jumlah voters CONTOH.</p>';
    } else body = '<ul class="mg-lst">' + (view === 'tut' ? TUT : RUL).map(function (t, i) { return '<li>' + (view === 'tut' ? '<b class="mg-n num">' + (i + 1) + '</b>' : '') + '<span>' + (view === 'tut' ? '<strong>Langkah ' + (i + 1) + ':</strong> ' : '') + t + '</span></li>'; }).join('') + '</ul>';
    c3.innerHTML = '<div class="mg-h"><span class="mg-ic">' + TG + '</span><div class="mg-tt"><b>Guess who\'s win</b><small>Mini game tebak hasil pertandingan</small></div><div class="mg-ch"><span class="mg-co num">' + CO + COIN + '</span><span class="mg-tm num" id="mg-tm"><i></i>' + tm() + '</span></div></div>'
      + '<div class="mg-tabs" role="tablist"><button type="button" role="tab" data-v="guess" aria-selected="' + (view === 'guess') + '">Guess</button><button type="button" role="tab" data-v="tut" aria-selected="' + (view === 'tut') + '">Tutorial</button><button type="button" role="tab" data-v="rul" aria-selected="' + (view === 'rul') + '">Rules</button></div>' + body;
  }
  render(); setInterval(function () { var e = document.getElementById('mg-tm'); if (e) e.innerHTML = '<i></i>' + tm(); }, 1000);
  c3.addEventListener('click', function (e) {
    var v = e.target.closest('[data-v]'); if (v) { view = v.dataset.v; render(); return; }
    var p = e.target.closest('[data-p]'), s = e.target.closest('[data-send]'); if (!p && !s) return;
    if (!NobarAuth.on()) { NobarAuth.ask('in'); return; }
    if (p) { pick = p.dataset.p; render(); }
    if (s && pick && st.used < DAILY && !st.sent) { st.sent = pick; st.used++; save(); render(); }
  });
});

/* Kartu pertandingan akan datang: klik membuka halaman Nonton dalam mode hitung mundur (seperti premiere YouTube).
   Jam dibaca dari badge ("Hari ini 19:00 WIB", "Besok 15:00 WIB") dan dihitung dalam WIB (UTC+7). */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.card'); if (!a || e.target.closest('.bell')) return;
    var b = a.querySelector('.bd-time'); if (!b) return;
    var m = /(Hari ini|Besok|Lusa)?\s*(\d{1,2}):(\d{2})/.exec(b.textContent); if (!m) return;
    var off = m[1] === 'Besok' ? 1 : m[1] === 'Lusa' ? 2 : 0;
    var w = new Date(Date.now() + 7 * 36e5);
    var at = Date.UTC(w.getUTCFullYear(), w.getUTCMonth(), w.getUTCDate() + off, +m[2] - 7, +m[3]);
    var h3 = a.querySelector('.cb h3'), title = h3 ? h3.textContent.trim() : (a.getAttribute('aria-label') || '').replace(/,\s*siaran NOBAR ID$/, '');
    var p = a.querySelector('.cb p'), pb = p && p.querySelector('b'), host = pb ? pb.textContent.trim() : 'NOBAR ID';
    var lg = '', pt = p ? p.textContent.split('\u00b7') : [], em = a.querySelector('.tb em'), gsp = a.querySelector('.gsp');
    if (pt.length > 1) lg = pt.slice(1).join('\u00b7').trim(); else if (em) lg = em.textContent.trim();
    var sp = gsp ? gsp.textContent.trim() : '';
    var av = a.querySelector('.cb .av') || a.querySelector('.avs img'), ph = a.querySelector('.th .ph');
    var q = new URLSearchParams({ up: 1, at: at, t: title, lg: lg, sp: sp, h: host, tm: b.textContent.trim() });
    if (av) q.set('av', av.getAttribute('src')); else if (host === 'NOBAR ID') q.set('av', 'assets/img/avatar-04.webp'); if (ph) q.set('img', ph.getAttribute('src'));
    a.setAttribute('href', 'nonton.html?' + q.toString());
  }, true);
})();
