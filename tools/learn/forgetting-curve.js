// ভুলে যাওয়ার বক্ররেখা — এবিংহাউস, আর কখন রিভিশন দিলে মনে থাকে চিরকাল
Lab.register({
  id: 'forgetting-curve', order: 600, name: 'ভুলে যাওয়ার বক্ররেখা', en: 'Forgetting curve', zh: '遗忘曲线', cat: 'memory', grades: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  desc: 'স্পেসড রিপিটিশন: কখন রিভিশন দেবে',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 8C14 40 22 46 58 50" fill="none" stroke="#e03131" stroke-width="4"/><path d="M6 8q6 20 12 22v-20q8 22 14 22v-20q10 22 26 22" fill="none" stroke="#2b8a3e" stroke-width="4"/></svg>',
  help: '<p><b>কী শিখবে:</b> ১৮৮৫ সালে হারমান এবিংহাউস দেখান — নতুন শেখা জিনিস ১ দিনে প্রায় অর্ধেকের বেশি ভুলে যাই। কিন্তু ঠিক ভোলার আগে রিভিশন দিলে স্মৃতি আরও মজবুত হয় আর পরের বার আরও ধীরে ভোলে।</p><ul><li>“▶ সময় চালাও” চাপো — লাল রেখা নামতে থাকবে।</li><li>“🔁 রিভিশন” চাপলে স্মৃতি আবার ১০০% — আর বক্ররেখা চ্যাপ্টা হয়।</li><li>লক্ষ্য: ৩০ দিন শেষে স্মৃতি ৮০%-এর ওপরে রাখো, সবচেয়ে কম রিভিশনে!</li><li>সেরা সূচি (স্পেসড রিপিটিশন): ১ দিন → ৩ দিন → ৭ দিন → ১৪ দিন → ৩০ দিন। Anki, SuperMemo, Leitner বাক্স এটাই করে।</li></ul>',
  mount(root, U) {
    let t = 0, S = 1, R = 1, lastRev = 0, revs = [], pts = [[0, 1]], run = false, raf, last = 0, warned = false;
    root.innerHTML = '<div class="row" id="fcC"></div><svg class="fig" viewBox="0 0 600 300" id="fc"></svg><div class="box" id="fcI" style="font-size:18px"></div>';
    const svg = root.querySelector('#fc');
    function rev() { if (t >= 30) return; const gap = t - lastRev; S = S * (1.6 + Math.min(2.4, gap * 0.9 * R)) ; lastRev = t; R = 1; revs.push(t); pts.push([t, 1]); Snd.play('magic', 0.8 + revs.length * .1); warned = false; }
    function reset() { t = 0; S = 1; R = 1; lastRev = 0; revs = []; pts = [[0, 1]]; run = false; }
    function draw() { if (!svg.isConnected) return; svg.innerHTML = ''; const g = U.graph(svg, { W: 600, H: 300, pad: 40, x0: 0, x1: 30, y0: 0, y1: 1.05, ystep: 0.2 }); g.axes(5, k => U.bn(k) + 'দিন');
      U.svg('line', { x1: g.X(0), x2: g.X(30), y1: g.Y(.8), y2: g.Y(.8), stroke: '#2b8a3e', 'stroke-dasharray': '6 4' }, svg);
      g.fn(x => Math.exp(-x / 1), { stroke: '#ffc9c9', 'stroke-width': 3, fill: 'none' }, 0, 30, 120);
      U.svg('polyline', { points: pts.map(([x, y]) => g.X(x) + ',' + g.Y(y)).join(' '), fill: 'none', stroke: R > .8 ? '#2b8a3e' : R > .5 ? '#fab005' : '#e03131', 'stroke-width': 4 }, svg);
      revs.forEach(x => { const tx = U.svg('text', { x: g.X(x), y: g.Y(1.03), 'text-anchor': 'middle', 'font-size': 16 }, svg); tx.textContent = '🔁'; });
      U.svg('circle', { cx: g.X(t), cy: g.Y(R), r: 8, fill: '#1c7ed6' }, svg);
      const b = U.svg('text', { x: g.X(29), y: g.Y(.83), 'text-anchor': 'end', 'font-size': 13, fill: '#2b8a3e' }, svg); b.textContent = 'লক্ষ্য ৮০%';
      root.querySelector('#fcI').innerHTML = `<div class="kv"><span>দিন</span><b>${U.num(t, 1)}</b><span>এখন মনে আছে</span><b style="font-size:24px;color:${R > .8 ? '#2b8a3e' : R > .5 ? '#e8590c' : '#e03131'}">${U.num(R * 100, 0)}%</b><span>স্মৃতির শক্তি</span><b>${'💪'.repeat(Math.min(8, Math.round(Math.log2(S) + 1)))}</b><span>রিভিশন দিয়েছো</span><b>${U.bn(revs.length)} বার ${revs.length ? '(দিন ' + revs.map(x => U.num(x, 0)).join(', ') + ')' : ''}</b></div><p class="hint">হালকা লাল = কখনো রিভিশন না দিলে। </p>`; }
    function loop(now) { if (!svg.isConnected) return; const dt = Math.min(50, now - last); last = now;
      if (run && t < 30) { t = Math.min(30, t + dt / 1000 * 2); R = Math.exp(-(t - lastRev) / S); pts.push([t, R]);
        if (R < .5 && !warned) { Snd.play('drop'); warned = true; }
        if (t >= 30) { run = false; const ok = R >= .8; if (ok) U.win(U.bn(revs.length) + ' রিভিশনে ৩০ দিন পরেও ' + U.num(R * 100, 0) + '%!'); else U.bad('৩০ দিনে মাত্র ' + U.num(R * 100, 0) + '% — রিভিশন ঠিক সময়ে দাও'); } }
      draw(); raf = requestAnimationFrame(loop); }
    root.querySelector('#fcC').append(U.btn('▶ সময় চালাও / থামাও', () => { if (t >= 30) reset(); run = !run; }, 'pri'), U.btn('🔁 রিভিশন!', rev), U.btn('📅 সেরা সূচি দেখাও', () => { reset(); const plan = [1, 3, 7, 14]; run = true; const iv = setInterval(() => { if (!svg.isConnected || !run) return clearInterval(iv); if (plan.length && t >= plan[0]) { plan.shift(); rev(); } if (t >= 30) clearInterval(iv); }, 30); }), U.btn('↺', reset));
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }
});
