// পিথাগোরাসের উপপাদ্য — ছবিতে প্রমাণ (চার ত্রিভুজ সরিয়ে)
Lab.register({
  id: 'pythagoras', order: 100, name: 'পিথাগোরাসের উপপাদ্য', en: 'Pythagoras theorem', zh: '勾股定理', cat: 'theorem', grades: [7, 8, 9, 10],
  desc: 'a² + b² = c² — চোখের সামনে প্রমাণ',
  icon: '<svg viewBox="0 0 64 64"><path d="M18 46h22V24z" fill="#fff" stroke="#1d2340" stroke-width="2"/><rect x="18" y="46" width="22" height="14" fill="#74c0fc"/><rect x="40" y="24" width="14" height="22" fill="#ffd43b"/><path d="M18 46L40 24L22 6L0 28z" fill="#ff8787" opacity=".9"/></svg>',
  help: '<p><b>উপপাদ্য:</b> সমকোণী ত্রিভুজে অতিভুজের ওপর আঁকা বর্গের ক্ষেত্রফল = বাকি দুই বাহুর ওপর আঁকা বর্গের ক্ষেত্রফলের যোগফল: <b>a² + b² = c²</b>।</p><ul><li>স্লাইডারে a আর b বদলাও — তিনটা বর্গ আর হিসাব বদলাবে।</li><li>“প্রমাণ দেখাও”: (a+b) বাহুর একই বর্গে ৪টা একই ত্রিভুজ দুইভাবে সাজালে, বাকি ফাঁকা জায়গা একবার c², আরেকবার a² + b² — তাই দুটো সমান!</li></ul>',
  mount(root, U) {
    let a = 3, b = 4, t = 0, raf, mode = 'sq';
    root.innerHTML = '<div class="row" id="pyM"></div><div id="pyS"></div><div class="col2"><svg class="fig" viewBox="0 0 520 440" id="py"></svg><div class="box" id="pyI"></div></div><div id="pyQ"></div>';
    const svg = root.querySelector('#py');
    root.querySelector('#pyS').append(U.slider('a', 1, 8, a, 1, v => { a = v; draw(); }), U.slider('b', 1, 8, b, 1, v => { b = v; draw(); }));
    const poly = (pts, attrs) => U.svg('polygon', Object.assign({ points: pts.map(p => p.join(',')).join(' '), 'stroke-linejoin': 'round' }, attrs), svg);
    const lab = (x, y, s, col) => { const e = U.svg('text', { x, y, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: col || 'var(--ink)' }, svg); e.textContent = s; };
    function draw() {
      svg.innerHTML = ''; const c = Math.hypot(a, b);
      if (mode === 'sq') {
        const k = Math.min(300 / (a + b + c * .7), 36), ox = 200, oy = 260;
        const A = [ox, oy], B = [ox + b * k, oy], C = [ox, oy - a * k];
        poly([A, B, [B[0], B[1] + b * k], [A[0], A[1] + b * k]], { fill: '#ffd43b', stroke: '#1d2340' }); lab(ox + b * k / 2, oy + b * k / 2 + 7, U.bn(b) + '² = ' + U.bn(b * b));
        poly([A, C, [C[0] - a * k, C[1]], [A[0] - a * k, A[1]]], { fill: '#74c0fc', stroke: '#1d2340' }); lab(ox - a * k / 2, oy - a * k / 2 + 7, U.bn(a) + '² = ' + U.bn(a * a));
        const dx = (B[0] - C[0]), dy = (B[1] - C[1]); poly([C, B, [B[0] + dy, B[1] - dx], [C[0] + dy, C[1] - dx]], { fill: '#ff8787', stroke: '#1d2340', opacity: .9 }); lab((C[0] + B[0] + dy) / 2 + dy / 2, (C[1] + B[1] - dx) / 2 - dx / 2 + 7, 'c² = ' + U.num(c * c));
        poly([A, B, C], { fill: '#fff', stroke: '#1d2340', 'stroke-width': 3 }); U.svg('path', { d: `M${ox + 14} ${oy}v-14h-14`, fill: 'none', stroke: '#1d2340', 'stroke-width': 2 }, svg);
        lab(ox - 14, oy - a * k / 2, 'a', '#1c7ed6'); lab(ox + b * k / 2, oy + 22, 'b', '#e67700'); lab((C[0] + B[0]) / 2 + 12, (C[1] + B[1]) / 2 - 8, 'c', '#e03131');
      } else {
        const s = a + b, k = 380 / s, o = 60, P = ([x, y]) => [o + x * k, o + y * k], e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        // প্রতিটি ত্রিভুজ: [সমকোণের শীর্ষ, a বাহুর প্রান্ত, b বাহুর প্রান্ত] — দুই সাজানোর মধ্যে ঘুরিয়ে-সরিয়ে (দৃঢ় গতি) নেওয়া হয়
        const A1 = [[[0, 0], [a, 0], [0, b]], [[s, 0], [s, a], [a, 0]], [[s, s], [b, s], [s, a]], [[0, s], [0, b], [b, s]]];
        const B1 = [[[s, 0], [s, a], [a, 0]], [[a, a], [a, 0], [s, a]], [[0, a], [a, a], [0, s]], [[a, s], [0, s], [a, a]]];
        const rigid = (T1, T2) => { const ang = T => Math.atan2(T[1][1] - T[0][1], T[1][0] - T[0][0]); let d = ang(T2) - ang(T1); while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; const r = d * e, R = [T1[0][0] + (T2[0][0] - T1[0][0]) * e, T1[0][1] + (T2[0][1] - T1[0][1]) * e]; return T1.map(p => { const x = p[0] - T1[0][0], y = p[1] - T1[0][1]; return [R[0] + x * Math.cos(r) - y * Math.sin(r), R[1] + x * Math.sin(r) + y * Math.cos(r)]; }); };
        poly([P([0, 0]), P([s, 0]), P([s, s]), P([0, s])], { fill: '#f1f3f5', stroke: '#1d2340', 'stroke-width': 3 });
        if (t < .05) { poly([P([a, 0]), P([s, a]), P([b, s]), P([0, b])], { fill: '#ff8787' }); lab(o + s * k / 2, o + s * k / 2 + 7, 'c²'); }
        if (t > .95) { poly([P([0, 0]), P([a, 0]), P([a, a]), P([0, a])], { fill: '#74c0fc' }); lab(o + a * k / 2, o + a * k / 2 + 7, 'a²'); poly([P([a, a]), P([s, a]), P([s, s]), P([a, s])], { fill: '#ffd43b' }); lab(o + (a + s) * k / 2, o + (a + s) * k / 2 + 7, 'b²'); }
        const cols = ['#69db7c', '#63e6be', '#8ce99a', '#38d9a9'];
        A1.forEach((tri, i) => poly(rigid(tri, B1[i]).map(P), { fill: cols[i], stroke: '#1d2340', 'stroke-width': 2 }));
      }
      root.querySelector('#pyI').innerHTML = `<div class="formula">a² + b² = c²</div><div class="kv" style="margin-top:8px"><span>a² =</span><b>${U.bn(a * a)}</b><span>b² =</span><b>${U.bn(b * b)}</b><span>c² = a² + b² =</span><b>${U.bn(a * a + b * b)}</b><span>c = √${U.bn(a * a + b * b)} =</span><b>${U.num(c)}</b></div><p class="hint">${Number.isInteger(c) ? `(${U.bn(a)}, ${U.bn(b)}, ${U.bn(c)}) একটা পিথাগোরীয় ত্রয়ী — তিনটাই পূর্ণসংখ্যা!` : 'চেষ্টা করো: ৩-৪, ৫-১২, ৬-৮ — অতিভুজ পূর্ণসংখ্যা হয়।'}</p>`;
    }
    function play() { mode = 'proof'; cancelAnimationFrame(raf); t = 0; Snd.play('whoosh'); let dir = 1, hold = 0; const step = () => { if (!svg.isConnected) return; if (hold > 0) hold--; else { t += .012 * dir; if (t >= 1) { t = 1; dir = -1; hold = 90; Snd.play('magic'); } else if (t <= 0) { t = 0; dir = 1; hold = 90; Snd.play('magic'); } } draw(); raf = requestAnimationFrame(step); }; step(); }
    root.querySelector('#pyM').append(U.seg([['sq', 'বাহুর ওপর বর্গ'], ['proof', 'প্রমাণ দেখাও']], 'sq', v => { cancelAnimationFrame(raf); if (v === 'proof') play(); else { mode = 'sq'; draw(); } }),
      U.btn('প্রশ্ন', () => { const T = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]][U.rand(0, 4)]; const q = root.querySelector('#pyQ'); q.innerHTML = ''; U.ask(q, `একটা মই দেয়াল থেকে ${U.bn(T[0])} মিটার দূরে, দেয়ালে ${U.bn(T[1])} মিটার উঁচুতে লেগেছে। মইয়ের দৈর্ঘ্য কত মিটার?`, T[2], () => q.innerHTML = ''); }, 'pri'));
    draw();
    return () => cancelAnimationFrame(raf);
  }
});
