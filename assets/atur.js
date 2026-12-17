/* ---- Atur Beranda: satu tempat untuk menambah olahraga dan liga ke Beranda (prototipe, localStorage) ----
   nobar-fav-sp = olahraga diikuti, nobar-fav-lg = liga diikuti (dipakai juga oleh Kelola favorit).
   Batas: olahraga bebas pilih maksimal 3 (minimal 1, bawaan Sepak bola, E-Sport, Bulutangkis); liga opsional maksimal 4. */
(function () {
  var KS = 'nobar-fav-sp', KL = 'nobar-fav-lg', MAXS = 3, MINS = 1, MAXL = 4;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function ld(k) { try { var a = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function sv(k, a) { try { localStorage.setItem(k, JSON.stringify(a)); } catch (e) { } }
  var bar = $('#spin'), btn = $('#allbtn'), pan = $('#allsp'); if (!bar || !btn || !pan) return;
  var EX = window.SPORT_EXTRA || {}, slug = function (s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var DEF = [['soccer', 'Sepak bola'], ['esport', 'E-Sport'], ['badminton', 'Bulutangkis'], ['volleyball', 'Voli']];
  function tpl(h) { var t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; }
  var liveN = function (hs) { return hs.filter(function (h) { return h.indexOf('is-live') > -1; }).length; };

  /* ---- data olahraga ---- */
  var SP = {}; DEF.forEach(function (d) { SP[d[0]] = { k: d[0], n: d[1], ic: 'assets/sports/' + d[0] + '.svg', def: 0, live: 0 }; });
  $$('.sport').forEach(function (s) { var k = s.dataset.sport === 'volley' ? 'volleyball' : s.dataset.sport; if (SP[k]) SP[k].live = $$('.card.is-live', s).length; });
  $$('.spt', pan).forEach(function (a) { var k = a.dataset.k; SP[k] = { k: k, n: [].filter.call(a.childNodes, function (n) { return n.nodeType === 3; }).map(function (n) { return n.textContent; }).join('').trim(), ic: a.querySelector('img').getAttribute('src'), def: 0, live: liveN(EX[k] || []) }; });

  /* ---- data liga: dikumpulkan dari kartu yang ada di Beranda dan contoh olahraga ---- */
  var LG = {};
  function addCard(h, sp) {
    var el = tpl(h), p = $('.cb p', el); if (!p) return; var parts = p.textContent.split('·'), name = parts[parts.length - 1].trim(); if (!name) return;
    var o = LG[name] || (LG[name] = { n: name, sp: sp, logo: '', cards: [], live: 0 }), im = $('.s img', el); if (im && !o.logo) o.logo = im.getAttribute('src');
    if (!o.cards.some(function (c) { return c === h; })) { o.cards.push(h); if (h.indexOf('is-live') > -1) o.live++; }
  }
  $$('.sport').forEach(function (s) { var k = s.dataset.sport === 'volley' ? 'volleyball' : s.dataset.sport; $$('.card', s).forEach(function (c) { addCard(c.outerHTML, k); }); });
  Object.keys(EX).forEach(function (k) { EX[k].forEach(function (h) { addCard(h, k); }); });
  $$('a[href^="liga.html?l="]').forEach(function (a) {
    var n = decodeURIComponent(a.getAttribute('href').split('l=')[1] || '').trim(), im = a.querySelector('img'); if (!n) return;
    var o = LG[n] || (LG[n] = { n: n, sp: /NBA|EuroLeague|KBL/.test(n) ? 'basketball' : 'soccer', logo: '', cards: [], live: 0 }); if (im && !o.logo) o.logo = im.getAttribute('src');
  });
  Object.keys(LG).forEach(function (n) { LG[n].cards.sort(function (a, b) { return (b.indexOf('is-live') > -1) - (a.indexOf('is-live') > -1); }); });

  /* ---- bagian liga yang diikuti di Beranda ---- */
  var fl = ld(KL).filter(function (n) { return LG[n]; }).sort(function (a, b) { return LG[b].live - LG[a].live; }).slice(0, MAXL);
  var last = $$('.sport').pop(); var prev = last;
  fl.forEach(function (n) {
    var o = LG[n], id = 'l-' + slug(n), ic = o.logo || (SP[o.sp] ? SP[o.sp].ic : 'assets/sports/soccer.svg');
    var c = document.createElement('a'); c.className = 'chip'; c.href = '#' + id; c.dataset.t = id; c.setAttribute('aria-label', n);
    c.innerHTML = '<img src="' + ic + '" alt=""' + (o.logo ? ' style="border-radius:3px;background:#fff;padding:1px"' : '') + '><span class="cl">' + esc(n) + '</span><b class="num">' + o.live + '</b>'; bar.appendChild(c);
    var sec = document.createElement('section'); sec.className = 'blk lgs'; sec.id = id; sec.dataset.lg = n; sec.setAttribute('aria-labelledby', id + '-t');
    sec.innerHTML = '<div class="sh"><h2 id="' + id + '-t"><img src="' + ic + '" alt=""' + (o.logo ? ' class="lgi"' : '') + '>' + esc(n) + '</h2><span class="cnt num"><i></i><b>' + o.live + '</b> live</span><div class="sh-r"><button type="button" class="atur-rm" data-lg="' + esc(n) + '">Hapus</button><a class="more" href="liga.html?l=' + encodeURIComponent(n) + '">Lihat semua <svg class="ico" style="width:12px;height:12px"><use href="#i-arrow"/></svg></a><span class="arrows"><button type="button" class="ar" data-d="-1" aria-label="Sebelumnya"><svg class="ico"><use href="#i-prev"/></svg></button><button type="button" class="ar" data-d="1" aria-label="Berikutnya"><svg class="ico"><use href="#i-next"/></svg></button></span></div></div>' + (o.cards.length ? '<div class="rail">' + o.cards.join('') + '</div>' : '<p class="fve">Belum ada siaran ' + esc(n) + ' saat ini. Kami tampilkan di sini begitu ada.</p>');
    (prev || last).after(sec); prev = sec;
  });
  /* tombol Hapus untuk olahraga tambahan */
  var HOME = (window.HOME_SPORTS || []).slice();
  $$('.sport').forEach(function (s) { var k = s.dataset.sport === 'volley' ? 'volleyball' : s.dataset.sport; if (SP[k] && HOME.length > MINS) { var r = $('.sh-r', s); if (r && !$('.atur-rm', r)) r.insertAdjacentHTML('afterbegin', '<button type="button" class="atur-rm" data-sp="' + k + '">Hapus</button>'); } });

  /* ---- tombol di bar: "Tambah" ---- */
  btn.setAttribute('aria-haspopup', 'dialog'); btn.removeAttribute('aria-controls'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span class="lb">Tambah olahraga / liga</span><span class="lbm">Tambah</span>';
  if (!localStorage.getItem('nobar-atur-seen')) btn.classList.add('pulse');
  var clone = btn.cloneNode(true); btn.parentNode.replaceChild(clone, btn); btn = clone; /* lepas handler lama (panel olahraga lain) */

  /* ---- CTA di akhir bagian olahraga ---- */
  var lastSec = $$('.sport, .lgs').pop();
  if (lastSec) {
    var cta = document.createElement('section'); cta.className = 'blk atur-cta'; cta.setAttribute('aria-label', 'Atur Beranda');
    cta.innerHTML = '<div class="atur-cta-i"><div class="atur-ic">' + ['basketball', 'tennis', 'motosport', 'cricket'].map(function (k) { return '<i><img src="assets/sports/' + k + '.svg" alt=""></i>'; }).join('') + '</div><div class="atur-tx"><b>Mau olahraga atau liga lain di Beranda?</b><span>Basket, tenis, Formula 1, Liga Champions, dan lainnya. Tinggal pilih, langsung muncul.</span></div><button type="button" class="btn btn-red" data-atur>Atur Beranda</button></div>';
    lastSec.after(cta);
  }

  /* ---- sheet ---- */
  var css = '.at{position:fixed;inset:0;z-index:110;display:grid;place-items:center;padding:20px;background:rgba(5,5,5,.74);backdrop-filter:blur(6px);animation:amf .18s ease}.at[hidden]{display:none}'
    + '.at-c{display:flex;flex-direction:column;width:min(620px,100%);height:min(680px,calc(100vh - 40px));background:#161616;border:1px solid #2E2E2E;border-radius:20px;overflow:hidden;box-shadow:0 40px 100px rgba(0,0,0,.6);animation:amu .22s ease}'
    + '.at-h{padding:22px 24px 14px;position:relative}.at-h h2{margin:0 0 4px;font-size:22px;letter-spacing:-.03em}.at-h p{margin:0;color:#9a9a9a;font-size:13.5px}.at-x{position:absolute;right:14px;top:12px;width:34px;height:34px;border-radius:50%;font-size:22px;color:#9a9a9a}.at-x:hover{background:#242424;color:#fff}'
    + '.at-s{display:flex;align-items:center;gap:10px;margin:0 24px 12px;height:44px;padding:0 14px;border-radius:12px;background:#0F0F0F;border:1.5px solid #2E2E2E}.at-s:focus-within{border-color:#F85050}.at-s svg{flex:none;color:#7a7a7a}.at-s input{flex:1;min-width:0;background:none;border:0;outline:0;color:#fff;font:inherit;font-size:14.5px}'
    + '.at-t{display:flex;gap:6px;padding:0 24px 12px}.at-t button{display:flex;align-items:center;gap:8px;padding:9px 16px;border-radius:99px;font-size:13.5px;font-weight:600;color:#9a9a9a;background:#1f1f1f;text-align:center}.at-t button[aria-selected=true]{background:#D90808;color:#fff}.at-t em{font-style:normal;font-size:11.5px;opacity:.85}'
    + '.at-l{flex:1;min-height:0;overflow-y:auto;padding:0 12px;scrollbar-width:thin;border-top:1px solid #2E2E2E}.at-r{display:flex;align-items:center;gap:14px;width:100%;padding:12px;border-radius:12px;text-align:left;cursor:pointer}.at-r:hover{background:#1f1f1f}.at-r[disabled]{cursor:default;opacity:.7}.at-r[disabled]:hover{background:none}'
    + '.at-i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:11px;background:#242424}.at-i img{width:24px;height:24px;object-fit:contain}.at-i.lg img{background:#fff;border-radius:5px;padding:2px}'
    + '.at-n{flex:1;min-width:0;display:grid;gap:2px}.at-n b{font-size:14.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.at-n small{font-size:12px;color:#8a8a8a}.at-n small .lv{color:#F85050;font-weight:600}'
    + '.at-sw{flex:none;position:relative;width:44px;height:26px;border-radius:99px;background:#3a3a3a;transition:background .15s}.at-sw::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .15s}.at-r[aria-checked=true] .at-sw{background:#D90808}.at-r[aria-checked=true] .at-sw::after{transform:translateX(18px)}.at-lock{flex:none;font-size:11.5px;color:#8a8a8a;border:1px solid #2E2E2E;border-radius:99px;padding:4px 10px}'
    + '.at-e{padding:40px 20px;text-align:center;color:#8a8a8a;font-size:14px}'
    + '.at-f{display:flex;align-items:center;gap:14px;padding:14px 24px;border-top:1px solid #2E2E2E;background:#181818}.at-m{flex:1;font-size:13px;color:#9a9a9a}.at-m.warn{color:#E8B84A}.at-f .btn{min-width:130px}'
    + '.atur-rm{font-size:12.5px;font-weight:600;color:#8a8a8a;padding:6px 10px;border-radius:99px}.atur-rm:hover{color:#fff;background:#242424}'
    + '.chip-all{gap:6px}.chip-all.pulse{position:relative}.chip-all.pulse::after{content:"";position:absolute;right:-3px;top:-3px;width:10px;height:10px;border-radius:50%;background:#D90808;box-shadow:0 0 0 0 rgba(217,8,8,.6);animation:atp 1.8s infinite}@keyframes atp{70%{box-shadow:0 0 0 9px rgba(217,8,8,0)}100%{box-shadow:0 0 0 0 rgba(217,8,8,0)}}'
    + '.atur-cta{margin:34px 0}.atur-cta-i{display:flex;align-items:center;gap:22px;padding:22px 26px;border-radius:16px;border:1px dashed #4a4a4a;background:radial-gradient(60% 200% at 0% 50%,rgba(217,8,8,.14),transparent),#161616}.atur-ic{display:flex}.atur-ic i{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#242424;border:2px solid #161616;margin-left:-10px}.atur-ic i:first-child{margin-left:0}.atur-ic img{width:22px;height:22px}'
    + '.atur-tx{flex:1;display:grid;gap:3px}.atur-tx b{font-size:17px;letter-spacing:-.02em}.atur-tx span{font-size:13.5px;color:#9a9a9a}.lgi{background:#fff;border-radius:4px;padding:2px}'
    + '.at-to{position:fixed;left:50%;bottom:90px;transform:translate(-50%,20px);z-index:130;display:flex;align-items:center;gap:14px;padding:12px 18px;border-radius:12px;background:#242424;border:1px solid #3a3a3a;box-shadow:0 12px 40px rgba(0,0,0,.5);font-size:14px;opacity:0;pointer-events:none;transition:all .25s}.at-to.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}.at-to button{color:#F85050;font-weight:700}'
    + '.lgs .sh h2{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lgs .sh .cnt{flex:none}.lgs .sh .sh-r{flex:none}'
    + '@media(max-width:760px){.at{align-items:end;padding:0}.at-c{width:100%;height:88vh;border-radius:22px 22px 0 0}.at-h,.at-s,.at-t,.at-f{padding-left:16px;padding-right:16px}.at-s{margin-left:16px;margin-right:16px}.atur-cta-i{flex-wrap:wrap;padding:18px}.atur-ic{display:none}.atur-cta .btn{width:100%}.at-f .btn{flex:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var root, tab = 'sp', q = '', S0, L0, S, L;
  var MAG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  function build() {
    root = document.createElement('div'); root.className = 'at'; root.hidden = true;
    root.innerHTML = '<div class="at-c" role="dialog" aria-modal="true" aria-labelledby="at-t"><div class="at-h"><h2 id="at-t">Atur Beranda</h2><p>Pilih sampai 3 olahraga (bebas, minimal 1) dan sampai 4 liga (opsional) untuk Beranda kamu.</p><button class="at-x" type="button" data-x aria-label="Tutup">&times;</button></div>'
      + '<label class="at-s">' + MAG + '<input type="search" id="at-q" placeholder="Cari olahraga atau liga" autocomplete="off"></label><div class="at-t" role="tablist"><button type="button" role="tab" data-tab="sp" aria-selected="true">Olahraga <em id="at-c1"></em></button><button type="button" role="tab" data-tab="lg" aria-selected="false">Liga <em id="at-c2"></em></button></div>'
      + '<div class="at-l" id="at-l"></div><div class="at-f"><span class="at-m" id="at-m"></span><button class="btn btn-red" type="button" id="at-ok">Selesai</button></div></div>';
    document.body.appendChild(root);
    root.addEventListener('click', function (e) {
      if (e.target === root || e.target.closest('[data-x]')) { done(); return; }
      var t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; render(); return; }
      var r = e.target.closest('.at-r'); if (r && !r.disabled) toggle(r);
    });
    $('#at-q', root).addEventListener('input', function (e) { q = e.target.value.trim().toLowerCase(); render(); });
    $('#at-ok', root).addEventListener('click', done);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !root.hidden) done(); });
  }
  function msg(t, warn) { var m = $('#at-m', root); m.textContent = t; m.className = 'at-m' + (warn ? ' warn' : ''); }
  function counts() { $('#at-c1', root).textContent = S.length + '/' + MAXS; $('#at-c2', root).textContent = L.length + '/' + MAXL; }
  function summary() { var a = S.filter(function (k) { return S0.indexOf(k) < 0; }).length + L.filter(function (n) { return L0.indexOf(n) < 0; }).length, r = S0.filter(function (k) { return S.indexOf(k) < 0; }).length + L0.filter(function (n) { return L.indexOf(n) < 0; }).length;
    msg(a || r ? (a ? a + ' ditambah' : '') + (a && r ? ', ' : '') + (r ? r + ' dihapus' : '') + '. Tekan Terapkan untuk menyimpan.' : (tab === 'sp' ? 'Pilih 1 sampai ' + MAXS + ' olahraga untuk Beranda.' : 'Liga opsional, maksimal ' + MAXL + '.')); $('#at-ok', root).textContent = a || r ? 'Terapkan' : 'Selesai'; }
  function render() {
    $$('.at-t button', root).forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === tab); });
    var h = '', l = $('#at-l', root);
    if (tab === 'sp') {
      var arr = Object.keys(SP).map(function (k) { return SP[k]; }).filter(function (o) { return !q || o.n.toLowerCase().indexOf(q) > -1; });
      arr.sort(function (a, b) { return ((S.indexOf(b.k) > -1) - (S.indexOf(a.k) > -1)) || (b.live - a.live); });
      h = arr.map(function (o) { var on = S.indexOf(o.k) > -1; return '<button class="at-r" type="button" role="switch" aria-checked="' + on + '" data-k="' + o.k + '"><span class="at-i"><img src="' + o.ic + '" alt=""></span><span class="at-n"><b>' + esc(o.n) + '</b><small>' + (o.live ? '<span class="lv">' + o.live + ' live</span> sekarang' : 'Belum ada yang live') + '</small></span>' + (o.def ? '<span class="at-lock">Selalu tampil</span>' : '<span class="at-sw"></span>') + '</button>'; }).join('');
    } else {
      var ls = Object.keys(LG).map(function (n) { return LG[n]; }).filter(function (o) { return !q || o.n.toLowerCase().indexOf(q) > -1; });
      ls.sort(function (a, b) { return ((L.indexOf(b.n) > -1) - (L.indexOf(a.n) > -1)) || (b.live - a.live) || a.n.localeCompare(b.n); });
      h = ls.map(function (o) { var on = L.indexOf(o.n) > -1, ic = o.logo || (SP[o.sp] ? SP[o.sp].ic : ''); return '<button class="at-r" type="button" role="switch" aria-checked="' + on + '" data-n="' + esc(o.n) + '"><span class="at-i' + (o.logo ? ' lg' : '') + '"><img src="' + ic + '" alt=""></span><span class="at-n"><b>' + esc(o.n) + '</b><small>' + (SP[o.sp] ? SP[o.sp].n : '') + ' &middot; ' + (o.live ? '<span class="lv">' + o.live + ' live</span>' : o.cards.length + ' siaran') + '</small></span><span class="at-sw"></span></button>'; }).join('');
    }
    l.innerHTML = h || '<p class="at-e">Tidak ada yang cocok dengan "' + esc(q) + '".</p>'; counts(); summary();
  }
  function toggle(r) {
    var arr = tab === 'sp' ? S : L, key = tab === 'sp' ? r.dataset.k : r.dataset.n, max = tab === 'sp' ? MAXS : MAXL, i = arr.indexOf(key);
    if (i > -1) { if (tab === 'sp' && arr.length <= MINS) { msg('Minimal ' + MINS + ' olahraga di Beranda. Pilih yang lain dulu sebelum mematikan ini.', true); return; } arr.splice(i, 1); } else { if (arr.length >= max) { msg('Maksimal ' + max + ' ' + (tab === 'sp' ? 'olahraga' : 'liga') + '. Matikan salah satu dulu.', true); return; } arr.push(key); }
    r.setAttribute('aria-checked', i < 0); counts(); summary();
  }
  function open(t) {
    if (window.NobarAuth && !NobarAuth.on()) { NobarAuth.ask("in"); return; }
    if (!root) build(); S0 = HOME.slice(); L0 = ld(KL).filter(function (n) { return LG[n]; }); S = S0.slice(); L = L0.slice();
    tab = t || 'sp'; q = ''; $('#at-q', root).value = ''; root.hidden = false; document.body.style.overflow = 'hidden'; render();
    btn.setAttribute('aria-expanded', 'true'); try { localStorage.setItem('nobar-atur-seen', '1'); } catch (e) { } btn.classList.remove('pulse');
  }
  function done() {
    root.hidden = true; document.body.style.overflow = ''; btn.setAttribute('aria-expanded', 'false');
    var addS = S.filter(function (k) { return S0.indexOf(k) < 0; }), addL = L.filter(function (n) { return L0.indexOf(n) < 0; });
    var changed = addS.length || addL.length || S0.length !== S.length || L0.length !== L.length; if (!changed) return;
    /* simpan: pertahankan olahraga/liga favorit lain yang bukan pilihan Beranda */
    var keepS = [], keepL = ld(KL).filter(function (n) { return !LG[n]; });
    sv(KS, keepS.concat(S)); sv(KL, keepL.concat(L));
    var go = addS.length ? 's-' + addS[0] : addL.length ? 'l-' + slug(addL[0]) : '', nm = addS.length ? SP[addS[0]].n : addL.length ? addL[0] : '';
    try { sessionStorage.setItem('atur-go', go + '|' + (nm ? nm + ' ditambahkan ke Beranda' : 'Beranda diperbarui')); } catch (e) { }
    location.reload();
  }
  var to; function toast(t, undo) { var e = $('.at-to') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'at-to', role: 'status' })); e.innerHTML = '<span></span>' + (undo ? '<button type="button">Urungkan</button>' : ''); e.firstChild.textContent = t; if (undo) e.lastChild.onclick = function () { undo(); }; e.classList.add('on'); clearTimeout(to); to = setTimeout(function () { e.classList.remove('on'); }, 5200); }
  btn.addEventListener('click', function () { open('sp'); });
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-atur]'); if (c) { open('sp'); return; }
    var rm = e.target.closest('.atur-rm'); if (!rm) return;
    var isL = rm.dataset.lg != null, key = isL ? rm.dataset.lg : rm.dataset.sp, K = isL ? KL : KS, a = isL ? ld(K) : HOME.slice(), i = a.indexOf(key); if (i < 0) return;
    if (!isL && a.length <= MINS) { toast('Minimal ' + MINS + ' olahraga di Beranda'); return; }
    a.splice(i, 1); sv(K, a); if (!isL) HOME = a.slice();
    var sec = rm.closest('section'), id = sec.id, chip = $('.chip[data-t="' + id + '"]', bar); sec.remove(); if (chip) chip.remove();
    var nm = isL ? key : (SP[key] ? SP[key].n : key);
    toast(nm + ' dihapus dari Beranda', function () { var b = ld(K); if (b.indexOf(key) < 0) b.push(key); sv(K, b);  try { sessionStorage.setItem('atur-go', id + '|' + nm + ' dikembalikan'); } catch (e) { } location.reload(); });
  });
  window.AturBeranda = { open: open };
  window.addEventListener('load', function () {
    var g; try { g = sessionStorage.getItem('atur-go'); sessionStorage.removeItem('atur-go'); } catch (e) { }
    if (!g) return; var p = g.split('|'), el = p[0] && document.getElementById(p[0]);
    if (el) setTimeout(function () { var y = el.getBoundingClientRect().top + scrollY - 130; scrollTo({ top: y, behavior: 'smooth' }); }, 150);
    toast(p[1] || 'Beranda diperbarui');
  });
})();
