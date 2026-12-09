// সরল দোলক — দোলনকাল T = 2π√(L/g)
Lab.register({
  id: 'pendulum', order: 201, name: 'সরল দোলক', en: 'Simple pendulum', zh: '单摆', cat: 'motion', grades: [9, 10, 11],
  desc: 'দৈর্ঘ্য বাড়ালে দোলনকাল কত বাড়ে?',
  icon: '<svg viewBox="0 0 64 64"><path d="M8 6h48" stroke="#1d2340" stroke-width="4"/><path d="M32 6L46 48" stroke="#1d2340" stroke-width="2"/><circle cx="46" cy="50" r="8" fill="#7048e8"/><path d="M14 50a32 32 0 0 0 36 0" fill="none" stroke="#adb5bd" stroke-dasharray="3 3" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> ছোট কোণে সরল দোলকের দোলনকাল T = 2π√(L/g) — শুধু দৈর্ঘ্য আর অভিকর্ষজ ত্বরণের ওপর নির্ভর করে, ববের ভরের ওপর নয়!</p><ul><li>দৈর্ঘ্য ৪ গুণ করলে দোলনকাল ২ গুণ হয় — পরীক্ষা করো।</li><li>বব টেনে ছেড়ে দাও। প্রতি পূর্ণ দোলনে “টিক” শব্দ হবে।</li><li>নিচে বিভব ও গতিশক্তির রূপান্তর দেখো — মোট শক্তি একই থাকে।</li></ul>',
  mount(root, U) {
    let L = 1, g = 9.8, A = 25 * Math.PI / 180, th = A, w = 0, run = true, raf, last, count = 0, t0 = 0, prev = 0;
    root.innerHTML = '<div class="row" id="pdM"></div><div class="col2"><svg class="fig" viewBox="0 0 500 460" id="pd" style="touch-action:none"></svg><div class="box"><div id="pdS"></div><div id="pdI" style="font-size:17px"></div><svg viewBox="0 0 300 70" id="pdE" style="width:100%"></svg></div></div>';
    const svg = root.querySelector('#pd'), E = root.querySelector('#pdE'), px = 250, py = 30;
    const draw = () => {
      const k = 380 / 2.5, Lp = L * k, bx = px + Lp * Math.sin(th), by = py + Lp * Math.cos(th);
      svg.innerHTML = `<rect x="150" y="${py - 14}" width="200" height="14" fill="#495057"/>`;
      U.svg('path', { d: `M${px + Lp * Math.sin(-A)} ${py + Lp * Math.cos(A)}A${Lp} ${Lp} 0 0 0 ${px + Lp * Math.sin(A)} ${py + Lp * Math.cos(A)}`, fill: 'none', stroke: '#adb5bd', 'stroke-dasharray': '4 5', 'stroke-width': 2 }, svg);
      U.svg('line', { x1: px, y1: py, x2: px, y2: py + Lp + 20, stroke: 'var(--line)', 'stroke-dasharray': '6 6' }, svg);
      U.svg('line', { x1: px, y1: py, x2: bx, y2: by, stroke: 'var(--ink)', 'stroke-width': 2.5 }, svg);
      U.svg('circle', { cx: bx, cy: by, r: 22, fill: '#7048e8', stroke: '#fff', 'stroke-width': 3, class: 'drag' }, svg);
      const T = 2 * Math.PI * Math.sqrt(L / g), h = L * (1 - Math.cos(th)), H = L * (1 - Math.cos(A)), pe = H > 0 ? h / H : 0;
      root.querySelector('#pdI').innerHTML = `<div class="formula">T = 2π√(L/g)</div><div class="kv"><span>দৈর্ঘ্য L =</span><b>${U.num(L, 2)} মি</b><span>g =</span><b>${U.num(g, 2)} মি/সে²</b><span>দোলনকাল T =</span><b style="color:#7048e8;font-size:22px">${U.num(T, 2)} সে</b><span>কম্পাঙ্ক f = 1/T =</span><b>${U.num(1 / T, 2)} Hz</b><span>পূর্ণ দোলন গোনা =</span><b>${U.bn(count)}</b></div>`;
      E.innerHTML = `<rect x="0" y="6" width="${300 * pe}" height="22" fill="#e67700"/><rect x="0" y="40" width="${300 * (1 - pe)}" height="22" fill="#1c7ed6"/><text x="6" y="22" font-size="13" fill="#fff" font-weight="700">বিভব শক্তি</text><text x="6" y="56" font-size="13" fill="#fff" font-weight="700">গতিশক্তি</text>`;
    };
    const step = now => { if (!svg.isConnected) return; const dt = Math.min(.03, (now - (last || now)) / 1000); last = now; if (run) { for (let i = 0; i < 4; i++) { w += -(g / L) * Math.sin(th) * dt / 4; th += w * dt / 4; } if (prev < 0 && w >= 0) { count++; Snd.play('tick', 1.2); } prev = w; } draw(); raf = requestAnimationFrame(step); };
    U.drag(svg, { start(e) { if (!e.target.closest('.drag')) return false; run = false; }, move(e) { const p = U.pt(svg, e); th = U.clamp(Math.atan2(p.x - px, p.y - py), -1.2, 1.2); A = Math.abs(th); w = 0; }, end() { run = true; count = 0; Snd.play('whoosh'); } });
    root.querySelector('#pdS').append(U.slider('দৈর্ঘ্য L (মিটার)', .25, 2.5, L, .25, v => { L = v; count = 0; }, v => U.num(v, 2)));
    root.querySelector('#pdM').append(U.seg([['9.8', 'পৃথিবী'], ['1.62', 'চাঁদ'], ['24.8', 'বৃহস্পতি']], '9.8', v => { g = +v; count = 0; Snd.play('whoosh'); }), U.btn('আবার ছাড়ো', () => { th = A = 25 * Math.PI / 180; w = 0; count = 0; }));
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }
});
