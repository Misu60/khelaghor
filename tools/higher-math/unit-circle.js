// একক বৃত্ত ও ত্রিকোণমিতিক অনুপাত — sin, cos, tan ও তরঙ্গ
Lab.register({
  id: 'unit-circle', order: 120, name: 'একক বৃত্ত: sin, cos, tan', en: 'Unit circle', zh: '单位圆 · 三角函数', cat: 'trig', grades: [9, 10, 11, 12],
  desc: 'কোণ ঘোরাও, sin-cos তরঙ্গ আঁকা হোক',
  icon: '<svg viewBox="0 0 64 64"><circle cx="22" cy="32" r="16" fill="none" stroke="#1d2340" stroke-width="2"/><path d="M22 32L33 20V32Z" fill="rgba(95,61,196,.25)" stroke="#5f3dc4" stroke-width="2"/><path d="M38 32c4-16 8-16 12 0s8 16 12 0" fill="none" stroke="#e03131" stroke-width="3"/></svg>',
  help: '<p><b>কী শিখবে:</b> ১ ব্যাসার্ধের বৃত্তে কোণ θ হলে বিন্দুর উচ্চতা = sin θ, আনুভূমিক দূরত্ব = cos θ, আর tan θ = sin θ / cos θ।</p><ul><li>বৃত্তের বিন্দু টেনে ঘোরাও বা “ঘোরাও” চাপো — ডানে sin (লাল) আর cos (নীল) তরঙ্গ আঁকা হবে।</li><li>বিশেষ কোণ (০°, ৩০°, ৪৫°, ৬০°, ৯০°) বোতাম চাপলে নিখুঁত মান দেখাবে।</li><li>সূত্র: sin²θ + cos²θ = ১ — নিচে প্রতিবার যাচাই হচ্ছে।</li></ul>',
  mount(root, U) {
    let th = 30, raf, spin = false;
    root.innerHTML = '<svg class="fig" viewBox="0 0 900 380" id="uc" style="touch-action:none"></svg><div class="row" id="ucC"></div><div class="col2"><div class="box" id="ucI" style="font-size:18px"></div><div class="box"><b>বিশেষ কোণের মান</b><div id="ucT" class="scroll"></div></div></div>';
    const svg = root.querySelector('#uc'), cx = 180, cy = 190, R = 150, wx = 380, ww = 500;
    const exact = { 0: ['০', '১', '০'], 30: ['১/২', '√৩/২', '১/√৩'], 45: ['১/√২', '১/√২', '১'], 60: ['√৩/২', '১/২', '√৩'], 90: ['১', '০', 'অসংজ্ঞায়িত'], 180: ['০', '−১', '০'], 270: ['−১', '০', 'অসংজ্ঞায়িত'] };
    root.querySelector('#ucT').innerHTML = '<table style="width:100%;border-collapse:collapse;font-size:16px;text-align:center"><tr><th></th>' + [0, 30, 45, 60, 90].map(a => `<th>${U.bn(a)}°</th>`).join('') + '</tr>' + ['sin', 'cos', 'tan'].map((f, i) => `<tr><th>${f}</th>${[0, 30, 45, 60, 90].map(a => `<td style="border-top:1px solid var(--line);padding:4px">${exact[a][i]}</td>`).join('')}</tr>`).join('') + '</table>';
    function draw() {
      svg.innerHTML = ''; const r = th * Math.PI / 180, s = Math.sin(r), c = Math.cos(r), px = cx + R * c, py = cy - R * s;
      U.svg('line', { x1: cx - R - 20, x2: cx + R + 20, y1: cy, y2: cy, stroke: 'var(--ink)', 'stroke-width': 2 }, svg); U.svg('line', { x1: cx, x2: cx, y1: cy - R - 20, y2: cy + R + 20, stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      U.svg('circle', { cx, cy, r: R, fill: 'none', stroke: 'var(--mute)', 'stroke-width': 2 }, svg);
      const ar = 36, large = (th % 360) > 180 ? 1 : 0; U.svg('path', { d: `M${cx} ${cy}L${cx + ar} ${cy}A${ar} ${ar} 0 ${large} 0 ${cx + ar * c} ${cy - ar * s}Z`, fill: 'rgba(95,61,196,.25)' }, svg);
      U.svg('line', { x1: cx, y1: cy, x2: px, y2: py, stroke: '#5f3dc4', 'stroke-width': 4 }, svg);
      U.svg('line', { x1: px, y1: cy, x2: px, y2: py, stroke: '#e03131', 'stroke-width': 5 }, svg); U.svg('line', { x1: cx, y1: cy, x2: px, y2: cy, stroke: '#1c7ed6', 'stroke-width': 5 }, svg);
      if (Math.abs(c) > .05) { const tx = cx + R, ty = cy - R * s / c; if (Math.abs(s / c) < 1.3) { U.svg('line', { x1: tx, y1: cy, x2: tx, y2: ty, stroke: '#2b8a3e', 'stroke-width': 4 }, svg); U.svg('line', { x1: cx, y1: cy, x2: tx, y2: ty, stroke: '#2b8a3e', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, svg); } }
      U.svg('circle', { cx: px, cy: py, r: 13, fill: '#5f3dc4', stroke: '#fff', 'stroke-width': 3, class: 'drag', id: 'ucH' }, svg);
      // তরঙ্গ
      U.svg('line', { x1: wx, x2: wx + ww, y1: cy, y2: cy, stroke: 'var(--ink)', 'stroke-width': 2 }, svg);
      [90, 180, 270, 360].forEach(a => { const x = wx + a / 360 * ww; U.svg('line', { x1: x, x2: x, y1: cy - 6, y2: cy + 6, stroke: 'var(--ink)' }, svg); const t = U.svg('text', { x, y: cy + 24, 'text-anchor': 'middle', 'font-size': 13, fill: 'var(--mute)' }, svg); t.textContent = U.bn(a) + '°'; });
      const wave = (f, col) => { let d = ''; for (let a = 0; a <= th % 360 + (th >= 360 ? 360 : 0) && a <= 360; a += 2) d += (a ? 'L' : 'M') + (wx + a / 360 * ww) + ' ' + (cy - R * f(a * Math.PI / 180)); U.svg('path', { d, fill: 'none', stroke: col, 'stroke-width': 3 }, svg); };
      wave(Math.sin, '#e03131'); wave(Math.cos, '#1c7ed6');
      const m = th % 360, mx = wx + m / 360 * ww; U.svg('line', { x1: px, y1: py, x2: mx, y2: py, stroke: '#e03131', 'stroke-dasharray': '3 5', 'stroke-width': 1.5 }, svg); U.svg('circle', { cx: mx, cy: py, r: 6, fill: '#e03131' }, svg); U.svg('circle', { cx: mx, cy: cy - R * c, r: 6, fill: '#1c7ed6' }, svg);
      const ex = exact[Math.round(m)] && Math.abs(m - Math.round(m)) < .01 ? exact[Math.round(m)] : null, q = m < 90 ? '১ম' : m < 180 ? '২য়' : m < 270 ? '৩য়' : '৪র্থ';
      root.querySelector('#ucI').innerHTML = `<div class="big" style="font-size:30px">θ = ${U.bn(Math.round(m))}° <span class="hint" style="font-size:15px">(${q} চতুর্ভাগ · ${U.num(m * Math.PI / 180, 3)} রেডিয়ান)</span></div><div class="kv"><span style="color:#e03131">sin θ =</span><b>${ex ? ex[0] + ' = ' : ''}${U.num(s, 3)}</b><span style="color:#1c7ed6">cos θ =</span><b>${ex ? ex[1] + ' = ' : ''}${U.num(c, 3)}</b><span style="color:#2b8a3e">tan θ =</span><b>${Math.abs(c) < 1e-9 ? 'অসংজ্ঞায়িত' : (ex ? ex[2] + ' = ' : '') + U.num(s / c, 3)}</b><span>sin²θ + cos²θ =</span><b>${U.num(s * s + c * c, 3)} ✓</b></div>`;
    }
    U.drag(svg, { start(e) { const p = U.pt(svg, e); if (Math.hypot(p.x - cx, p.y - cy) > R + 40) return false; spin = false; }, move(e) { const p = U.pt(svg, e); let a = Math.atan2(cy - p.y, p.x - cx) * 180 / Math.PI; if (a < 0) a += 360; const old = th; th = Math.round(a); if (Math.floor(old / 15) !== Math.floor(th / 15)) Snd.play('tick', 1 + th / 360); draw(); } });
    const C = root.querySelector('#ucC'); [0, 30, 45, 60, 90, 120, 180, 270].forEach(a => C.append(U.btn(U.bn(a) + '°', () => { spin = false; th = a; Snd.play('pop'); draw(); })));
    C.append(U.btn('▶ ঘোরাও', () => { spin = !spin; if (spin) { th = 0; const go = () => { if (!svg.isConnected || !spin) return; th += 1; if (th % 30 === 0) Snd.play('tick', 1 + (th % 360) / 360); if (th > 360) th = 0; draw(); raf = requestAnimationFrame(go); }; go(); } }, 'pri'));
    draw();
    return () => { spin = false; cancelAnimationFrame(raf); };
  }
});
