/* Pustaka bersama Jadwal dan Detail jadwal (prototipe).
   DATA ASLI: skor dan statistik 7 pertandingan sepak bola live (homepage asli).
   CONTOH/ASUMSI: semua kejadian (menit gol, kartu, pergantian), statistik pertandingan lain, statistik per babak, susunan pemain, set/gim non-bola. */
(function () {
  var D = window.NOBAR_DATA, MS = D.matches;
  function h(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; }
  function rng(seed) { var s = h(String(seed)) || 1; return function () { s ^= s << 13; s >>> 0; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function minute(m) {
    if (m.st === 'end') return 90;
    if (m.st !== 'live') return 0;
    if (m.mn === 'HT') return 45;
    var n = parseInt(m.mn, 10); return isNaN(n) ? 0 : n;
  }
  function score(m) { var p = (m.sc || '0-0').split('-'); return [+p[0] || 0, +p[1] || 0]; }
  var cache = {};
  function detail(m) {
    if (cache[m.id] && cache[m.id].k === m.sc + m.mn + m.st) return cache[m.id].d;
    var r = rng(m.id + m.h), mm = minute(m), sc = score(m), ev = [], stats = null, real = !!m.rs;
    if (m.sp === 'soccer' && m.st !== 'up') {
      var st = m.rs || null, yc = st ? [st['Yellow card'][0], st['Yellow card'][1]] : [Math.floor(r() * 3), Math.floor(r() * 3)];
      var rc = st ? [st['Red card'][0], st['Red card'][1]] : [r() > .9 ? 1 : 0, r() > .93 ? 1 : 0];
      function rm(lo, hi) { return Math.max(1, Math.min(hi, Math.round(lo + r() * (hi - lo)))); }
      [0, 1].forEach(function (s) {
        var side = s ? 'a' : 'h', i;
        for (i = 0; i < sc[s]; i++) ev.push({ t: rm(2, Math.max(3, mm)), s: side, k: 'goal', n: 2 + Math.floor(r() * 18) });
        for (i = 0; i < yc[s]; i++) ev.push({ t: rm(8, Math.max(9, mm)), s: side, k: 'yc', n: 2 + Math.floor(r() * 18) });
        for (i = 0; i < rc[s]; i++) ev.push({ t: rm(30, Math.max(31, mm)), s: side, k: 'rc', n: 2 + Math.floor(r() * 18) });
        if (mm > 60) for (i = 0; i < 1 + (r() > .5 ? 1 : 0); i++) ev.push({ t: rm(46, mm), s: side, k: 'sub', n: 12 + i + s * 2, o: 2 + ((i * 4 + s * 3) % 9) });
      });
      ev.sort(function (a, b) { return a.t - b.t; });
      var a = 0, b = 0; ev.forEach(function (e) { if (e.k === 'goal') { e.s === 'h' ? a++ : b++; e.r = a + '-' + b; } });
      if (st) stats = st; else if (m.st !== 'up' && !m.rx) {
        var f = Math.max(.15, mm / 90), pos = 38 + Math.round(r() * 24);
        function v(base) { return Math.round(base * f * (.6 + r() * .8)); }
        var on = [Math.max(sc[0], v(5)), Math.max(sc[1], v(5))], off = [v(5), v(5)], bl = [v(2), v(2)];
        stats = { 'Ball possession': [pos, 100 - pos], 'Shots on target': on, 'Shots off target': off, 'Blocked shots': bl, 'Penalty': [0, 0], 'Corner': [v(5), v(5)], 'Offsides': [v(2), v(2)], 'Yellow card': yc, 'Red card': rc };
      }
    }
    var out = { events: ev, stats: stats, real: real, mm: mm, ht: null, sets: null, lineup: !!m.lu };
    if (m.sp === 'soccer' && mm > 45 && m.mn !== 'HT') { var x = 0, y = 0; ev.forEach(function (e) { if (e.k === 'goal' && e.t <= 45) e.s === 'h' ? x++ : y++; }); out.ht = x + '-' + y; }
    if (m.sp !== 'soccer' && m.st !== 'up') {
      var q = rng(m.id + 'set'), n = sc[0] + sc[1] + (m.st === 'live' ? 1 : 0), rows = [];
      for (var i = 0; i < n; i++) {
        var last = m.st === 'live' && i === n - 1, hw = i < sc[0] + sc[1] ? (i % 2 === 0 ? sc[0] >= sc[1] : sc[1] > sc[0]) : false;
        if (m.sp === 'esport') rows.push({ l: 'Game ' + (i + 1), r: last ? 'Berlangsung' : (i < sc[0] ? m.h : m.a) + ' menang', live: last });
        else { var w = 21, l = 10 + Math.floor(q() * 10); rows.push({ l: (m.sp === 'volley' ? 'Set ' : 'Gim ') + (i + 1), h: last ? 14 + Math.floor(q() * 6) : (i < sc[0] ? 25 : l), a: last ? 12 + Math.floor(q() * 6) : (i < sc[0] ? l : 25), live: last }); }
      }
      out.sets = rows;
    }
    cache[m.id] = { k: m.sc + m.mn + m.st, d: out }; return out;
  }
  var IC = {
    goal: '<svg viewBox="0 0 20 20" width="18" height="18"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m10 6.2 3.3 2.4-1.3 3.9H8L6.7 8.6z" fill="currentColor"/></svg>',
    yc: '<svg viewBox="0 0 20 20" width="18" height="18"><rect x="5" y="3" width="10" height="14" rx="1.6" fill="#E8B84A"/></svg>',
    rc: '<svg viewBox="0 0 20 20" width="18" height="18"><rect x="5" y="3" width="10" height="14" rx="1.6" fill="#D90808"/></svg>',
    sub: '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h11M12 4l3 3-3 3" stroke="#46c37b"/><path d="M16 13H5M8 10l-3 3 3 3" stroke="#f85050"/></svg>',
    og: '<svg viewBox="0 0 20 20" width="18" height="18"><circle cx="10" cy="10" r="8" fill="none" stroke="#f85050" stroke-width="1.6"/><path d="m10 6.2 3.3 2.4-1.3 3.9H8L6.7 8.6z" fill="#f85050"/></svg>'
  };
  var LEG = [['goal', 'Gol'], ['og', 'Gol bunuh diri'], ['yc', 'Kartu kuning'], ['rc', 'Kartu merah'], ['sub', 'Pergantian']];
  function legend() { return '<div class="evleg">' + LEG.map(function (l) { return '<span>' + IC[l[0]] + l[1] + '</span>'; }).join('') + '</div>'; }
  var TXT = { goal: 'Gol', yc: 'Kartu kuning', rc: 'Kartu merah', sub: 'Pergantian' };
  function eventsHTML(m) {
    var d = detail(m);
    if (m.st === 'up') return '<p class="empty ev0">Pertandingan belum dimulai.</p>' + legend();
    if (m.sp !== 'soccer') return '<p class="empty ev0">Kejadian rinci hanya tersedia untuk sepak bola.</p>';
    var body = d.events.length ? '<ol class="evl">' + d.events.slice().reverse().map(function (e) {
      var txt = TXT[e.k] + (e.k === 'sub' ? ' <small>#' + e.n + ' masuk, #' + e.o + ' keluar</small>' : ' <small>#' + e.n + '</small>');
      var side = e.s === 'h' ? m.h : m.a;
      return '<li class="ev ' + e.s + '"><span class="et num">' + e.t + '\'</span><span class="ei">' + IC[e.k] + '</span><span class="ex"><b>' + txt + '</b><small>' + esc(side) + (e.r ? ' · ' + e.r : '') + '</small></span></li>';
    }).join('') + '</ol>' : '<p class="empty ev0">Belum ada kejadian.</p>';
    return body + legend();
  }
  var ROWS = [['Ball possession', 'Penguasaan bola', 1], ['Total', 'Total tembakan'], ['Shots on target', 'Tembakan tepat sasaran'], ['Shots off target', 'Tembakan melenceng'], ['Blocked shots', 'Tembakan diblok'],
    ['Penalty', 'Penalti'], ['Corner', 'Tendangan sudut'], ['Offsides', 'Offside'], ['Yellow card', 'Kartu kuning'], ['Red card', 'Kartu merah'], ['Attacks', 'Serangan'], ['Dangerous Attack', 'Serangan berbahaya']];
  function half(st, part) {
    if (part === 'full') return st; var o = {};
    Object.keys(st).forEach(function (k) {
      if (k === 'Ball possession') { var d = part === 'h1' ? 2 : -2; o[k] = [st[k][0] + d, st[k][1] - d]; return; }
      o[k] = st[k].map(function (v) { var a = Math.round(v * (part === 'h1' ? .45 : .55)); return a; });
    }); return o;
  }
  function statsHTML(m, part, limit) {
    var d = detail(m); part = part || 'full';
    if (m.st === 'up') return '<p class="empty ev0">Statistik muncul setelah pertandingan dimulai.</p>';
    if (m.sp !== 'soccer') return '<p class="empty ev0">Statistik hanya tersedia untuk sepak bola.</p>';
    if (!d.stats) return '<p class="empty ev0">Statistik belum tersedia untuk pertandingan ini.</p>';
    var st = half(d.stats, part), rows = [], html = '';
    st['Total'] = [(st['Shots on target'] || [0, 0])[0] + (st['Shots off target'] || [0, 0])[0] + (st['Blocked shots'] || [0, 0])[0], (st['Shots on target'] || [0, 0])[1] + (st['Shots off target'] || [0, 0])[1] + (st['Blocked shots'] || [0, 0])[1]];
    ROWS.forEach(function (r) {
      var v = st[r[0]]; if (!v) return;
      if ((r[0] === 'Attacks' || r[0] === 'Dangerous Attack') && !v[0] && !v[1]) return;
      rows.push([r, v]);
    });
    if (limit) rows = rows.slice(0, limit);
    rows.forEach(function (x) {
      var r = x[0], v = x[1], a = v[0], b = v[1];
      if (r[2]) { html += '<div class="spos"><div class="sph"><b class="num">' + a + '%</b><span>' + r[1] + '</span><b class="num">' + b + '%</b></div><div class="spb"><i style="width:' + a + '%"></i><i class="b" style="width:' + b + '%"></i></div></div>'; return; }
      var win = r[0] === 'Yellow card' || r[0] === 'Red card' ? -1 : (a > b ? 0 : b > a ? 1 : -1);
      html += '<div class="sr"><b class="num' + (win === 0 ? ' w' : '') + '">' + a + '</b><span>' + r[1] + '</span><b class="num' + (win === 1 ? ' w' : '') + '">' + b + '</b></div>';
    });
    return html;
  }
  function lineupHTML(m) {
    if (!m.lu) return '<p class="empty ev0">Susunan pemain belum tersedia.</p>';
    /* CONTOH: formasi 4-4-2 dan nomor pemain. Koordinat dalam meter di lapangan 105 x 68. */
    var HX = [[5, [50]], [20, [15, 38, 62, 85]], [34, [15, 38, 62, 85]], [44, [33, 67]]];
    var NUM = [[1], [4, 3, 2, 5], [6, 8, 10, 7], [9, 11]];
    function px(x, y) {
      return '--lx:' + ((x + 3) / 111 * 100).toFixed(2) + '%;--ly:' + ((y * 0.68 + 1) / 70 * 100).toFixed(2) + '%;--vx:' + ((y * 0.68 + 1) / 70 * 100).toFixed(2) + '%;--vy:' + ((105 - x + 3) / 111 * 100).toFixed(2) + '%';
    }
    var dots = '';
    HX.forEach(function (c, i) {
      c[1].forEach(function (y, j) {
        dots += '<span class="pd h" style="' + px(c[0], y) + '"><b class="num">' + NUM[i][j] + '</b></span>';
        dots += '<span class="pd a" style="' + px(105 - c[0], 100 - y) + '"><b class="num">' + NUM[i][j] + '</b></span>';
      });
    });
    var L = 'fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2" vector-effect="non-scaling-stroke"';
    var G = '<rect x="0" y="0" width="105" height="68" ' + L + '/><path d="M52.5 0V68" ' + L + '/><circle cx="52.5" cy="34" r="9.15" ' + L + '/><circle cx="52.5" cy="34" r=".6" fill="rgba(255,255,255,.7)"/>' +
      '<rect x="0" y="13.84" width="16.5" height="40.32" ' + L + '/><rect x="0" y="24.84" width="5.5" height="18.32" ' + L + '/><path d="M16.5 26.7A9.15 9.15 0 0 1 16.5 41.3" ' + L + '/><circle cx="11" cy="34" r=".6" fill="rgba(255,255,255,.7)"/>' +
      '<rect x="88.5" y="13.84" width="16.5" height="40.32" ' + L + '/><rect x="99.5" y="24.84" width="5.5" height="18.32" ' + L + '/><path d="M88.5 26.7A9.15 9.15 0 0 0 88.5 41.3" ' + L + '/><circle cx="94" cy="34" r=".6" fill="rgba(255,255,255,.7)"/>' +
      '<rect x="-2.4" y="30.34" width="2.4" height="7.32" ' + L + '/><rect x="105" y="30.34" width="2.4" height="7.32" ' + L + '/>';
    var svg = '<svg class="sl" viewBox="-3 -1 111 70" preserveAspectRatio="none" aria-hidden="true">' + G + '</svg>' +
      '<svg class="sv" viewBox="-1 -3 70 111" preserveAspectRatio="none" aria-hidden="true"><g transform="translate(0,105) rotate(-90)">' + G + '</g></svg>';
    function head(side) {
      return '<span class="lth ' + side + '"><img src="' + esc(side === 'h' ? m.hl : m.al) + '" alt=""><b>' + esc(side === 'h' ? m.h : m.a) + '</b><small>4-4-2</small></span>';
    }
    function bench(side) {
      var h = '<div class="bench"><b>Cadangan ' + esc(side === 'h' ? m.h : m.a) + '</b>';
      for (var n = 12; n <= 18; n++) h += '<span class="num">' + n + '</span>';
      return h + '</div>';
    }
    return '<div class="lu-h">' + head('h') + head('a') + '</div><div class="fpt">' + svg + dots + '</div><div class="lu-b">' + bench('h') + bench('a') + '</div>';
  }
  function mm(m, c) {
    c = c ? ' ' + c : '';
    if (m.mn === 'HT') return '<span class="mm ht' + c + '">HT</span>';
    var n = parseInt(m.mn, 10);
    if (isNaN(n)) return '<span class="mm txt' + c + '">' + esc(m.mn || 'Live') + '</span>';
    return '<span class="mm num' + c + '">' + n + '<i>\'</i></span>';
  }
  function mmt(m) { if (m.mn === 'HT') return 'HT'; var n = parseInt(m.mn, 10); return isNaN(n) ? (m.mn || 'Live') : n + "'"; }
  window.NB = { mm: mm, mmt: mmt, data: D, matches: MS, byId: function (id) { return MS[+id]; }, detail: detail, minute: minute, score: score, events: eventsHTML, stats: statsHTML, lineup: lineupHTML, half: half, rows: ROWS, ic: IC, esc: esc, icons: IC };
})();
