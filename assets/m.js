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
