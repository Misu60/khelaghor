// লেন্সে প্রতিবিম্ব — রশ্মি চিত্র
Lab.register({
  id: 'lens', order: 210, name: 'লেন্স ও প্রতিবিম্ব', en: 'Lens ray diagram', zh: '凸透镜成像', cat: 'light', grades: [9, 10, 11, 12],
  desc: 'বস্তু সরাও, প্রতিবিম্ব কোথায় হয় দেখো',
  icon: '<svg viewBox="0 0 64 64"><path d="M32 6Q42 32 32 58Q22 32 32 6Z" fill="#a5d8ff" stroke="#1c7ed6" stroke-width="2"/><path d="M4 32h56" stroke="#868e96" stroke-width="1.5"/><path d="M10 32V16" stroke="#e03131" stroke-width="3"/><path d="M10 16L32 16L56 44M10 16L56 44" stroke="#fab005" stroke-width="2"/><path d="M50 32v12" stroke="#7048e8" stroke-width="3"/></svg>',
  help: '<p><b>কী শিখবে:</b> উত্তল লেন্স আলোকে কেন্দ্রীভূত করে, অবতল লেন্স ছড়িয়ে দেয়। সূত্র: <b>1/u + 1/v = 1/f</b> (বাস্তব ধনাত্মক রীতি), বিবর্ধন m = v/u।</p><ul><li>লাল তীর (বস্তু) টেনে লেন্স থেকে দূরে-কাছে সরাও।</li><li>তিনটা প্রধান রশ্মি: (১) অক্ষের সমান্তরাল রশ্মি → ফোকাস দিয়ে যায়, (২) আলোক কেন্দ্র দিয়ে সোজা, (৩) ফোকাস দিয়ে আসা রশ্মি → সমান্তরাল হয়ে বের হয়।</li><li>বস্তু ফোকাসের ভেতরে আনলে (u &lt; f) সোজা, বড়, অবাস্তব প্রতিবিম্ব — এটাই আতশ কাচ!</li></ul>',
  mount(root, U) {
    let f = 10, u = 25, ho = 6, type = 'convex';
    root.innerHTML = '<div class="row" id="lnM"></div><svg class="fig" viewBox="0 0 860 420" id="ln" style="touch-action:none"></svg><div class="col2"><div id="lnS"></div><div class="box" id="lnI" style="font-size:17px"></div></div>';
    const svg = root.querySelector('#ln'), cx = 430, cy = 210, k = 9;
    const X = d => cx + d * k, Y = h => cy - h * k;
    const ray = (pts, col, dash) => U.svg('path', { d: pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(''), fill: 'none', stroke: col, 'stroke-width': 2.2, 'stroke-dasharray': dash || '' }, svg);
    const arrow = (x, h, col, dash, lab) => { U.svg('line', { x1: x, y1: cy, x2: x, y2: Y(h), stroke: col, 'stroke-width': 5, 'stroke-dasharray': dash || '' }, svg); U.svg('path', { d: `M${x - 9} ${Y(h) + (h > 0 ? 12 : -12)}L${x} ${Y(h)}L${x + 9} ${Y(h) + (h > 0 ? 12 : -12)}`, fill: 'none', stroke: col, 'stroke-width': 4 }, svg); const t = U.svg('text', { x, y: h > 0 ? Y(h) - 10 : Y(h) + 24, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: col }, svg); t.textContent = lab; };
    function draw() {
      svg.innerHTML = ''; const F = type === 'convex' ? f : -f;
      U.svg('line', { x1: 0, x2: 860, y1: cy, y2: cy, stroke: 'var(--mute)', 'stroke-width': 1.5 }, svg);
      U.svg('path', { d: type === 'convex' ? `M${cx} 30Q${cx + 34} ${cy} ${cx} 390Q${cx - 34} ${cy} ${cx} 30Z` : `M${cx - 18} 30H${cx + 18}Q${cx + 2} ${cy} ${cx + 18} 390H${cx - 18}Q${cx - 2} ${cy} ${cx - 18} 30Z`, fill: 'rgba(116,192,252,.4)', stroke: '#1c7ed6', 'stroke-width': 2 }, svg);
      [-1, 1].forEach(s => [1, 2].forEach(m => { U.svg('circle', { cx: X(s * f * m), cy, r: 5, fill: m === 1 ? '#e67700' : '#adb5bd' }, svg); const t = U.svg('text', { x: X(s * f * m), y: cy + 22, 'text-anchor': 'middle', 'font-size': 14, fill: m === 1 ? '#e67700' : 'var(--mute)' }, svg); t.textContent = m === 1 ? 'F' : '2F'; }));
      const ox = X(-u), oy = Y(ho), inv = 1 / F - 1 / u, v = Math.abs(inv) < 1e-9 ? Infinity : 1 / inv, hi = isFinite(v) ? -ho * v / u : 0;
      // রশ্মি ১: সমান্তরাল → ফোকাস
      const fx = X(F);
      if (type === 'convex') { ray([[ox, oy], [cx, oy], [860, oy + (860 - cx) * (cy - oy) / (fx - cx)]], '#fab005'); }
      else { ray([[ox, oy], [cx, oy], [860, oy - (860 - cx) * (cy - oy) / (cx - fx) ]], '#fab005'); ray([[X(-f), cy], [cx, oy]], '#fab005', '5 5'); }
      // রশ্মি ২: কেন্দ্র দিয়ে সোজা
      ray([[ox, oy], [860, oy + (860 - ox) * (cy - oy) / (cx - ox)]], '#40c057');
      // অবাস্তব প্রতিবিম্বের জন্য রশ্মির পিছনের বর্ধিত অংশ
      if (isFinite(v) && v < 0) { ray([[cx, oy], [X(v), Y(hi)]], '#fab005', '5 5'); ray([[ox, oy], [X(v), Y(hi)]], '#40c057', '5 5'); }
      U.svg('circle', { cx: ox, cy: oy, r: 16, fill: 'rgba(224,49,49,.15)', class: 'drag' }, svg);
      arrow(ox, ho, '#e03131', '', 'বস্তু');
      if (isFinite(v) && Math.abs(v) < 90) arrow(X(v), hi, '#7048e8', v < 0 ? '7 5' : '', v < 0 ? 'অবাস্তব বিম্ব' : 'বাস্তব বিম্ব');
      const m = isFinite(v) ? Math.abs(v / u) : Infinity;
      const desc = !isFinite(v) ? 'বস্তু ফোকাসে — প্রতিবিম্ব অসীমে (রশ্মিগুলো সমান্তরাল)' : `${v > 0 ? 'বাস্তব, উল্টো' : 'অবাস্তব, সোজা'}, ${m > 1.02 ? 'বড়' : m < .98 ? 'ছোট' : 'সমান'} (${U.num(m, 2)} গুণ)`;
      root.querySelector('#lnI').innerHTML = `<div class="formula">1/u + 1/v = 1/f</div><div class="kv"><span>বস্তু দূরত্ব u =</span><b>${U.num(u, 1)} সেমি</b><span>ফোকাস দূরত্ব f =</span><b>${type === 'convex' ? '' : '−'}${U.num(f, 1)} সেমি</b><span>প্রতিবিম্ব দূরত্ব v =</span><b style="color:#7048e8">${isFinite(v) ? U.num(v, 1) + ' সেমি' : '∞'}</b></div><p><b>প্রতিবিম্ব:</b> ${desc}</p><p class="hint">${type === 'convex' ? (u > 2 * f ? 'u > 2F: ক্যামেরা/চোখ' : u > f ? 'F ও 2F-এর মাঝে: প্রজেক্টর' : 'u < F: আতশ কাচ') : 'অবতল লেন্স সবসময় ছোট, সোজা, অবাস্তব প্রতিবিম্ব দেয় (দূরদৃষ্টির চশমা নয়, ক্ষীণদৃষ্টির চশমা)।'}</p>`;
    }
    U.drag(svg, { start(e) { if (!e.target.closest('.drag')) return false; }, move(e) { const p = U.pt(svg, e); const nu = U.clamp((cx - p.x) / k, 2, 45); if (Math.abs(nu - u) > .3) { u = Math.round(nu * 2) / 2; Snd.play('tick', 1 + (45 - u) / 45); draw(); } } });
    root.querySelector('#lnS').append(U.slider('ফোকাস দূরত্ব f (সেমি)', 5, 18, f, 1, x => { f = x; draw(); }), U.slider('বস্তুর দূরত্ব u (সেমি)', 2, 45, u, .5, x => { u = x; draw(); }, x => U.num(x, 1)));
    root.querySelector('#lnM').append(U.seg([['convex', 'উত্তল লেন্স'], ['concave', 'অবতল লেন্স']], type, x => { type = x; Snd.play('whoosh'); draw(); }));
    draw();
  }
});
