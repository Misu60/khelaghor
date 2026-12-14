// পাই চার্ট (扇形统计图) — শতাংশকে বৃত্তে দেখা
Lab.register({
  id: 'pie-chart', order: 50, name: 'পাই চার্ট', en: 'Pie chart', zh: '扇形统计图', cat: 'data', grades: [5, 6],
  desc: 'শতাংশ টেনে বদলাও',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#fab005"/><path d="M32 32V6A26 26 0 0 1 56 42Z" fill="#e03131"/><path d="M32 32L56 42A26 26 0 0 1 20 55Z" fill="#1c7ed6"/></svg>',
  help: '<p><b>কী শিখবে:</b> পাই চার্টে পুরো বৃত্ত = ১০০% = ৩৬০°। প্রতিটি অংশের কোণ = শতাংশ × ৩.৬।</p><ul><li>বিভাজক বিন্দু (সাদা গোল) টেনে অংশ বদলাও, বা স্লাইডার ব্যবহার করো।</li><li>“অর্ধ-বৃত্ত” রূপেও দেখো (গেজ চার্ট)।</li></ul>',
  mount(root, U) {
    let v = [15, 25, 35, 25], names = ['খেলা', 'পড়া', 'ঘুম', 'অন্যান্য'], half = false;
    const cols = ['#1c7ed6', '#e03131', '#0ca678', '#fab005'];
    root.innerHTML = '<div class="row" id="pcC"></div><div class="col2"><svg class="fig" viewBox="0 0 420 420" id="pc" style="max-width:500px;touch-action:none"></svg><div class="box" id="pcS"></div></div>';
    const svg = root.querySelector('#pc'), cx = 210, cy = 220, R = 170, S = root.querySelector('#pcS');
    const span = () => half ? Math.PI : 2 * Math.PI, start = () => half ? Math.PI : -Math.PI / 2;
    const P = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    function draw() {
      if (!svg.isConnected) return; svg.innerHTML = ''; let a = start();
      v.forEach((p, i) => { const b = a + p / 100 * span(), [x0, y0] = P(a, R), [x1, y1] = P(b, R), large = b - a > Math.PI ? 1 : 0;
        if (p > 0) U.svg('path', { d: half ? `M${P(a, R * .55)}L${x0} ${y0}A${R} ${R} 0 ${large} 1 ${x1} ${y1}L${P(b, R * .55)}A${R * .55} ${R * .55} 0 ${large} 0 ${P(a, R * .55)}Z` : p >= 100 ? `M${cx - R} ${cy}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0` : `M${cx} ${cy}L${x0} ${y0}A${R} ${R} 0 ${large} 1 ${x1} ${y1}Z`, fill: cols[i], stroke: 'var(--bg)', 'stroke-width': 3 }, svg);
        const [tx, ty] = P((a + b) / 2, R + 24); if (p > 3) { const t = U.svg('text', { x: tx, y: ty + 6, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: cols[i] }, svg); t.textContent = U.bn(p) + '%'; }
        a = b; });
      let acc = 0; for (let i = 0; i < 3; i++) { acc += v[i]; const [x, y] = P(start() + acc / 100 * span(), R * (half ? .78 : .62)); const h = U.svg('circle', { cx: x, cy: y, r: 14, fill: '#fff', stroke: 'var(--ink)', 'stroke-width': 3, class: 'drag' }, svg); h.dataset.i = i; }
      S.innerHTML = v.map((p, i) => `<div style="display:flex;justify-content:space-between;border-left:8px solid ${cols[i]};padding:4px 10px;margin:4px 0;background:var(--paper);border-radius:6px"><span>${names[i]}</span><b>${U.bn(p)}% · ${U.bn(Math.round(p * (half ? 1.8 : 3.6)))}°</b></div>`).join('') + `<p class="hint">মোট = ${U.bn(v.reduce((a, b) => a + b, 0))}% · ${half ? 'অর্ধবৃত্ত = ১৮০°' : 'পুরো বৃত্ত = ৩৬০°'}<br>যেমন: দিনের ২৪ ঘণ্টার ${U.bn(v[2])}% ঘুম = ${U.bn((24 * v[2] / 100).toFixed(1))} ঘণ্টা।</p>`;
    }
    let drag = -1;
    U.drag(svg, { start(e) { const t = e.target.closest('circle.drag'); if (!t) return false; drag = +t.dataset.i; }, move(e) { const p = U.pt(svg, e); let a = Math.atan2(p.y - cy, p.x - cx) - start(); a = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); if (half && a > Math.PI) a = a > 1.5 * Math.PI ? 0 : Math.PI; let pct = Math.round(a / span() * 100); const before = v.slice(0, drag).reduce((s, x) => s + x, 0), after = v.slice(0, drag + 2).reduce((s, x) => s + x, 0); pct = U.clamp(pct, before, after); const nv = pct - before; if (nv !== v[drag]) { v[drag + 1] = after - pct; v[drag] = nv; Snd.play('tick'); draw(); } } });
    root.querySelector('#pcC').append(U.seg([['full', 'পুরো বৃত্ত'], ['half', 'অর্ধবৃত্ত']], 'full', m => { half = m === 'half'; Snd.play('whoosh'); draw(); }), U.btn('এলোমেলো', () => { let a = U.rand(5, 40), b = U.rand(5, 40), c = U.rand(5, Math.max(5, 90 - a - b)); v = [a, b, c, 100 - a - b - c]; if (v[3] < 0) v = [25, 25, 25, 25]; Snd.play('magic'); draw(); }));
    draw();
  }
});
