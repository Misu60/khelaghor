// বল ও গতি — নিউটনের দ্বিতীয় সূত্র F = ma, ঘর্ষণ, বেগ-সময় লেখ
Lab.register({
  id: 'force-motion', order: 202, name: 'বল ও গতি (F = ma)', en: "Newton's 2nd law", zh: '牛顿第二定律', cat: 'motion', grades: [8, 9, 10, 11],
  desc: 'ধাক্কা দাও, ত্বরণ আর ঘর্ষণ দেখো',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 50h56" stroke="#1d2340" stroke-width="3"/><rect x="24" y="26" width="24" height="20" rx="3" fill="#7048e8"/><circle cx="30" cy="48" r="4"/><circle cx="42" cy="48" r="4"/><path d="M4 36h16M14 30l6 6-6 6" stroke="#e03131" stroke-width="4" fill="none"/></svg>',
  help: '<p><b>নিউটনের দ্বিতীয় সূত্র:</b> লব্ধি বল = ভর × ত্বরণ (F = ma)। একই বলে ভারী জিনিস ধীরে ত্বরিত হয়। ঘর্ষণ উল্টো দিকে বল দেয়।</p><ul><li>প্রযুক্ত বল, ভর আর ঘর্ষণ ঠিক করে “চালাও”।</li><li>নিচের লেখচিত্রে বেগ বনাম সময় — ঢাল = ত্বরণ।</li><li>বল শূন্য করলে কী হয়? ঘর্ষণ না থাকলে গাড়ি সমবেগে চলতেই থাকে (প্রথম সূত্র — জড়তা)।</li></ul>',
  mount(root, U) {
    let F = 20, m = 5, mu = .1, x = 0, v = 0, t = 0, run = false, raf, last, hist = [];
    root.innerHTML = '<svg class="fig" viewBox="0 0 800 200" id="fm"></svg><div class="col2"><div><div id="fmS"></div><div class="row" id="fmC"></div></div><div class="box" id="fmI" style="font-size:17px"></div></div><svg class="fig" viewBox="0 0 800 200" id="fmG"></svg>';
    const svg = root.querySelector('#fm'), gsv = root.querySelector('#fmG');
    function draw() {
      const fr = v > 1e-6 || F > mu * m * 9.8 ? mu * m * 9.8 : Math.min(F, mu * m * 9.8), net = v > 1e-6 ? F - fr : Math.max(0, F - fr), a = net / m;
      const px = 60 + ((x * 20) % 700 + 700) % 700, sz = 40 + m * 3;
      svg.innerHTML = `<rect y="150" width="800" height="50" fill="${mu > 0.2 ? '#d9a066' : mu > 0 ? '#ced4da' : '#d0ebff'}"/>`;
      for (let i = 0; i < 20; i++) U.svg('line', { x1: ((i * 50 - x * 20) % 800 + 800) % 800, x2: ((i * 50 - x * 20) % 800 + 800) % 800 + 20, y1: 175, y2: 175, stroke: 'rgba(0,0,0,.15)', 'stroke-width': 3 }, svg);
      U.svg('rect', { x: 340, y: 150 - sz - 10, width: sz * 1.4, height: sz, rx: 8, fill: '#7048e8' }, svg); [0.3, 1.1].forEach(f => U.svg('circle', { cx: 340 + sz * 1.4 * f / 1.4, cy: 145, r: 10, fill: '#1d2340' }, svg));
      const T = U.svg('text', { x: 340 + sz * .7, y: 150 - sz / 2, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#fff' }, svg); T.textContent = U.bn(m) + ' কেজি';
      if (F > 0) { U.svg('path', { d: `M${340 - 10 - F * 2.5} ${150 - sz / 2 - 10}h${F * 2.5}`, stroke: '#e03131', 'stroke-width': 8, 'marker-end': '' }, svg); U.svg('path', { d: `M${330} ${150 - sz / 2 - 22}l14 12-14 12z`, fill: '#e03131' }, svg); }
      if (fr > 0) { U.svg('path', { d: `M${340 + sz * 1.4 + 6} 140h${fr * 2.5}`, stroke: '#e67700', 'stroke-width': 6 }, svg); }
      root.querySelector('#fmI').innerHTML = `<div class="kv"><span style="color:#e03131">প্রযুক্ত বল F =</span><b>${U.bn(F)} N</b><span style="color:#e67700">ঘর্ষণ f = μmg =</span><b>${U.num(fr, 1)} N</b><span>লব্ধি বল =</span><b>${U.num(net, 1)} N</b><span>ত্বরণ a = F/m =</span><b style="color:#7048e8">${U.num(a, 2)} মি/সে²</b><span>বেগ v =</span><b>${U.num(v, 1)} মি/সে</b><span>সময় t =</span><b>${U.num(t, 1)} সে</b></div>${!run || v > 0 || net > 0 ? '' : '<p class="hint">ঘর্ষণ বলের চেয়ে প্রযুক্ত বল কম — বাক্স নড়ছে না!</p>'}`;
      gsv.innerHTML = ''; const G = U.graph(gsv, { W: 800, H: 200, x0: 0, x1: 10, y0: 0, y1: 30, ystep: 10 }); G.axes(1); G.text(9.3, 27, 'v–t', { fill: 'var(--mute)' });
      if (hist.length > 1) U.svg('path', { d: hist.map((p, i) => (i ? 'L' : 'M') + G.X(p[0]) + ' ' + G.Y(Math.min(p[1], 30))).join(''), fill: 'none', stroke: '#7048e8', 'stroke-width': 3 }, gsv);
      return a;
    }
    const step = now => { if (!svg.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now; if (run) { const fr = mu * m * 9.8; let net = F - (v > 1e-6 || F > fr ? fr : F); if (v <= 1e-6 && F <= fr) net = 0; v = Math.max(0, v + net / m * dt); x += v * dt; t += dt; if (Math.floor((t - dt) * 4) !== Math.floor(t * 4)) { hist.push([t, v]); if (v > .1) Snd.play('step', .8 + Math.min(v, 20) / 20); } if (t > 10) run = false; } draw(); raf = requestAnimationFrame(step); };
    root.querySelector('#fmS').append(U.slider('প্রযুক্ত বল F (নিউটন)', 0, 60, F, 2, x => { F = x; }), U.slider('ভর m (কেজি)', 1, 20, m, 1, x => { m = x; }), U.slider('ঘর্ষণাঙ্ক μ', 0, .5, mu, .05, x => { mu = x; }, x => U.num(x, 2)));
    root.querySelector('#fmC').append(U.btn('▶ চালাও', () => { x = 0; v = 0; t = 0; hist = [[0, 0]]; run = true; Snd.play('whoosh'); }, 'pri'), U.btn('বল বন্ধ করো (জড়তা দেখো)', () => { F = 0; root.querySelector('#fmS input').value = 0; root.querySelector('#fmS b').textContent = '০'; Snd.play('click'); }));
    last = performance.now(); raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }
});
