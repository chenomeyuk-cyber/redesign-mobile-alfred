/* Favorit liga dan tim (prototipe, disimpan di localStorage).
   Aturan: favorit LIGA = semua pertandingan liga itu masuk favorit. Favorit TIM = hanya pertandingan tim itu.
   Dipakai Jadwal, Detail, Beranda, Live, dan halaman Kelola favorit. */
(function () {
  var KL = 'nobar-fav-lg', KT = 'nobar-fav-tm';
  function ld(k) { try { var a = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  var L = ld(KL), T = ld(KT);
  function sv() { try { localStorage.setItem(KL, JSON.stringify(L)); localStorage.setItem(KT, JSON.stringify(T)); } catch (e) {} }
  function tg(a, n) { var i = a.indexOf(n); if (i < 0) { a.push(n); sv(); return true; } a.splice(i, 1); sv(); return false; }
  var STAR = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var NF = {
    star: STAR,
    leagues: function () { return L.slice(); },
    teams: function () { return T.slice(); },
    hasL: function (n) { return L.indexOf(n) > -1; },
    hasT: function (n) { return T.indexOf(n) > -1; },
    toggleL: function (n) { return tg(L, n); },
    toggleT: function (n) { return tg(T, n); },
    count: function () { return L.length + T.length; },
    /* alasan sebuah pertandingan jadi favorit: 'tm' (salah satu tim) | 'lg' (liganya) | '' */
    why: function (lg, teams) { for (var i = 0; i < teams.length; i++) if (NF.hasT(teams[i])) return 'tm'; return NF.hasL(lg) ? 'lg' : ''; },
    isFav: function (m) { return !!NF.why(m.lg, [m.h, m.a]); },
    whyText: function (w) { return w === 'tm' ? 'Tim favorit' : w === 'lg' ? 'Liga favorit' : ''; },
    /* kartu siaran (Beranda, Live): urutkan favorit ke depan dan beri lencana */
    cardFav: function (card) {
      var h3 = card.querySelector('.cb h3'), p = card.querySelector('.cb p');
      if (!h3 || !p) return '';
      var teams = h3.textContent.split(' vs ').map(function (s) { return s.trim(); });
      var lg = p.textContent.split('·').pop().trim();
      return NF.why(lg, teams);
    },
    sports: function () { var l = []; try { l = JSON.parse(localStorage.getItem('nobar-fav-sp') || '[]'); } catch (e) { } return l.length ? l : ['soccer', 'esport', 'badminton']; },
    msg: function (t) { if (typeof window.toast === 'function') window.toast(t); },
    hasS: function (k) { return NF.sports().indexOf(k) > -1; },
    toggleS: function (k) { var l = NF.sports(), on = l.indexOf(k) < 0; if (on && l.length >= 3) { NF.msg('Beranda maksimal 3 olahraga. Hapus salah satu di Atur Beranda dulu.'); return false; } if (!on && l.length <= 1) { NF.msg('Minimal 1 olahraga di Beranda.'); return true; } l = on ? l.concat(k) : l.filter(function (x) { return x !== k; }); localStorage.setItem('nobar-fav-sp', JSON.stringify(l)); return on; },
    badge: function (card, why) {
      var p = card.querySelector('.cb p'); if (!p || p.querySelector('.fvs')) return;
      var b = document.createElement('i'); b.className = 'fvs'; b.title = NF.whyText(why);
      b.innerHTML = STAR.replace('width="18" height="18"', 'width="12" height="12"');
      p.insertBefore(b, p.firstChild);
    }
  };
  /* semua aksi Ikuti butuh login: tamu diminta masuk, status tidak berubah */
  ['toggleL','toggleT','toggleS'].forEach(function (f) {
    var o = NF[f], h = { toggleL: 'hasL', toggleT: 'hasT', toggleS: 'hasS' }[f];
    NF[f] = function (n) {
      if (window.NobarAuth && !NobarAuth.on()) { window._tb = Date.now(); NobarAuth.ask('in'); return NF[h](n); }
      return o(n);
    };
  });
  window.NF = NF;
})();
document.addEventListener('DOMContentLoaded',function(){var e=document.getElementById('fvsum');if(e&&window.NF){e.textContent=NF.count()?'Mengikuti '+NF.leagues().length+' liga, '+NF.teams().length+' tim':'Belum ada favorit'}});
/* petunjuk geser: baris chip/tab yang meluber diberi pudar dan (untuk chip) tombol panah di desktop */
(function(){
  var CH='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  function wrap(el){
    if(!el.classList.contains('spin')||el.parentNode.classList.contains('spw'))return;
    var w=document.createElement('div');w.className='spw';
    if(el.parentNode.classList.contains('spr'))w.className+=' spw-fl';
    el.parentNode.insertBefore(w,el);w.appendChild(el);
    ['l','r'].forEach(function(d){var b=document.createElement('button');b.type='button';b.className='spa '+d;b.setAttribute('aria-label',d==='l'?'Geser ke kiri':'Geser ke kanan');b.innerHTML=CH;
      b.addEventListener('click',function(){el.scrollBy({left:(d==='l'?-1:1)*el.clientWidth*.7,behavior:'smooth'});});w.appendChild(b);});
  }
  function upd(el){var o=el.scrollWidth-el.clientWidth>4,l=o&&el.scrollLeft>4,r=o&&el.scrollLeft+el.clientWidth<el.scrollWidth-4;
    el.classList.toggle('fdl',l);el.classList.toggle('fdr',r);
    if(el.parentNode.classList.contains('spw')){el.parentNode.classList.toggle('hl',l);el.parentNode.classList.toggle('hr',r);}}
  function all(){return document.querySelectorAll('.spin,.tabs');}
  function init(){[].forEach.call(all(),function(el){wrap(el);upd(el);el.addEventListener('scroll',function(){upd(el)},{passive:true});});
    window.addEventListener('resize',function(){[].forEach.call(all(),upd)});
    if(window.ResizeObserver)[].forEach.call(document.querySelectorAll('.spin'),function(el){new ResizeObserver(function(){upd(el)}).observe(el);});
    setTimeout(function(){[].forEach.call(all(),upd)},300);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
