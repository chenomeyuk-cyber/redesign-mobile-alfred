/* Animasi pertandingan sepak bola sederhana (tampak atas) untuk menggantikan stream asli di prototipe.
   Pakai: NobarSim.start(vp) menaruh canvas + papan skor di dalam elemen pemutar. Berjalan terus (loop). */
(function () {
  var W = 640, H = 360, A = '#e5472f', B = '#2f7be5';
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function formation(side) {
    var xs = [.08, .22, .22, .22, .22, .4, .4, .4, .55, .55];
    var ys = [.5, .15, .38, .62, .85, .25, .5, .75, .35, .65];
    var p = [{ hx: side ? .03 : .97, hy: .5, gk: 1 }];
    for (var i = 0; i < 10; i++) p.push({ hx: side ? xs[i] : 1 - xs[i], hy: ys[i] });
    p.forEach(function (q, i) { q.ph = rnd(0, 6.28); q.sp = rnd(.5, 1.1); q.x = q.hx * W; q.y = q.hy * H; q.i = i; });
    return p;
  }
  function start(vp) {
    if (vp.querySelector('.sim')) return;
    var wrap = document.createElement('div'); wrap.className = 'sim';
    wrap.innerHTML = '<canvas width="' + W + '" height="' + H + '"></canvas><div class="sim-sb"><b>DUW</b><span id="simA">0</span><i>-</i><span id="simB">0</span><b>PTG</b><em id="simT">1\u2032</em></div><div class="sim-goal" id="simG">GOL!</div>';
    vp.appendChild(wrap);
    var cv = wrap.querySelector('canvas'), g = cv.getContext('2d');
    var ta = formation(1), tb = formation(0), score = [0, 0], clock = 0, goalT = 0;
    var ball = { x: W / 2, y: H / 2 }, st = { team: 0, holder: null, from: null, to: null, t: 0, dur: 0, kind: 'hold', wait: .6, shot: false };
    var teams = [ta, tb];
    function attackX(team) { return team === 0 ? W - 14 : 14; }
    function pickHolder(team) { var tm = teams[team]; return tm[1 + Math.floor(Math.random() * 10)]; }
    function newPass() {
      var team = st.team, tm = teams[team], h = st.holder;
      var adv = team === 0 ? h.x / W : 1 - h.x / W;
      if (adv > .62 && Math.random() < .55) { /* tembakan */
        st.kind = 'shot'; st.from = { x: h.x, y: h.y }; st.to = { x: attackX(team), y: H / 2 + rnd(-26, 26) }; st.dur = .7; st.t = 0; st.shot = true; return;
      }
      var c = tm.filter(function (q) { return q !== h && !q.gk; });
      c.sort(function (a, b) { var fa = (team === 0 ? a.x : W - a.x), fb = (team === 0 ? b.x : W - b.x); return (fb - fa) * .6 + rnd(-90, 90) - 0; });
      var r = c[0];
      if (Math.random() < .12) { /* umpan lepas: lawan merebut */
        st.kind = 'pass'; st.from = { x: h.x, y: h.y }; st.to = { x: r.x, y: r.y }; st.dur = .8; st.t = 0; st.next = { team: 1 - team, holder: nearest(teams[1 - team], r.x, r.y) }; return;
      }
      st.kind = 'pass'; st.from = { x: h.x, y: h.y }; st.to = { x: r.x, y: r.y }; st.dur = rnd(.55, .95); st.t = 0; st.next = { team: team, holder: r };
    }
    function nearest(tm, x, y) { var b = null, d = 1e9; tm.forEach(function (q) { if (q.gk) return; var e = (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y); if (e < d) { d = e; b = q; } }); return b; }
    st.holder = ta[8]; ball.x = ta[8].x; ball.y = ta[8].y;
    var last = performance.now(), run = true, tAll = 0;
    document.addEventListener('visibilitychange', function () { last = performance.now(); });
    function reset(team) { /* kick-off oleh tim yang kebobolan */
      ta.concat(tb).forEach(function (q) { q.x = q.hx * W; q.y = q.hy * H; });
      st.team = team; st.holder = teams[team][8]; st.holder.x = W / 2 - 8 * (team ? -1 : 1); st.holder.y = H / 2; ball.x = st.holder.x; ball.y = st.holder.y; st.kind = 'hold'; st.wait = .9; st.shot = false;
    }
    function step(dt) {
      tAll += dt; clock += dt * 4.5; /* 1 detik nyata kira-kira 4,5 menit di papan skor supaya terasa jalan */
      var mm = Math.min(90, 1 + Math.floor(clock % 90)); document.getElementById('simT').textContent = mm + '\u2032';
      if (goalT > 0) { goalT -= dt; if (goalT <= 0) { document.getElementById('simG').classList.remove('on'); reset(st.conceded); } return; }
      /* pemain bergerak ke posisi sambil bergeser mengikuti bola */
      teams.forEach(function (tm, ti) {
        tm.forEach(function (q) {
          var bx = (ball.x / W - .5) * (q.gk ? 0 : 70), by = (ball.y / H - .5) * (q.gk ? 30 : 40);
          var tx = q.hx * W + bx + Math.sin(tAll * q.sp + q.ph) * 12, ty = q.hy * H + by + Math.cos(tAll * q.sp * .9 + q.ph) * 10;
          if (q === st.holder && st.kind !== 'shot') { tx = q.x + (ti === 0 ? 22 : -22) * dt * 3; ty = q.y; }
          q.x += (tx - q.x) * Math.min(1, dt * 2.2); q.y += (ty - q.y) * Math.min(1, dt * 2.2);
        });
      });
      if (st.kind === 'hold') {
        ball.x = st.holder.x + (st.team === 0 ? 6 : -6); ball.y = st.holder.y;
        st.wait -= dt; if (st.wait <= 0) newPass();
      } else {
        st.t += dt; var k = Math.min(1, st.t / st.dur), e = ease(k);
        ball.x = st.from.x + (st.to.x - st.from.x) * e; ball.y = st.from.y + (st.to.y - st.from.y) * e - Math.sin(k * Math.PI) * 6;
        if (k >= 1) {
          if (st.kind === 'shot') {
            if (Math.random() < .55) { score[st.team]++; document.getElementById(st.team ? 'simB' : 'simA').textContent = score[st.team]; document.getElementById('simG').classList.add('on'); goalT = 2.2; st.conceded = 1 - st.team; st.kind = 'hold'; return; }
            var gk = teams[1 - st.team][0]; st.team = 1 - st.team; st.holder = gk; st.kind = 'hold'; st.wait = .7; return; /* kiper menangkap */
          }
          st.team = st.next.team; st.holder = st.next.holder; st.kind = 'hold'; st.wait = rnd(.25, .6);
        }
      }
    }
    function draw() {
      g.clearRect(0, 0, W, H);
      for (var i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#1f6b34' : '#237a3a'; g.fillRect(i * W / 10, 0, W / 10, H); }
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.strokeRect(10, 10, W - 20, H - 20);
      g.beginPath(); g.moveTo(W / 2, 10); g.lineTo(W / 2, H - 10); g.stroke();
      g.beginPath(); g.arc(W / 2, H / 2, 34, 0, 6.283); g.stroke();
      g.strokeRect(10, H / 2 - 62, 80, 124); g.strokeRect(W - 90, H / 2 - 62, 80, 124);
      g.strokeRect(10, H / 2 - 28, 28, 56); g.strokeRect(W - 38, H / 2 - 28, 28, 56);
      g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(4, H / 2 - 22, 6, 44); g.fillRect(W - 10, H / 2 - 22, 6, 44);
      [[ta, A, '#ffd24a'], [tb, B, '#ffd24a']].forEach(function (s) {
        s[0].forEach(function (q) {
          g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(q.x + 1.5, q.y + 3.5, 6, 3, 0, 0, 6.283); g.fill();
          g.fillStyle = q.gk ? s[2] : s[1]; g.beginPath(); g.arc(q.x, q.y, 6.5, 0, 6.283); g.fill();
          g.strokeStyle = '#fff'; g.lineWidth = q === st.holder ? 2.2 : 1.2; g.stroke();
        });
      });
      g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(ball.x + 1, ball.y + 3, 4, 2, 0, 0, 6.283); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(ball.x, ball.y, 4, 0, 6.283); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 1; g.stroke();
    }
    function loop(now) {
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      if (!document.hidden && wrap.isConnected) step(dt);
      draw(); requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
  window.NobarSim = { start: start };
})();
