// ত্রিভুজের কোণ ও বহিঃস্থ কোণের উপপাদ্য
Lab.register({
  id: 'triangle-angles', order: 101, name: 'ত্রিভুজের কোণের উপপাদ্য', en: 'Triangle angle sum', zh: '三角形内角和', cat: 'theorem', grades: [6, 7, 8, 9],
  desc: 'তিন কোণের যোগফল ১৮০°, বহিঃস্থ কোণ',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 52h52M14 52L30 12L46 52" fill="none" stroke="#1d2340" stroke-width="3"/><path d="M22 52a8 8 0 0 0-3-9" fill="none" stroke="#e03131" stroke-width="3"/><path d="M26 22a8 8 0 0 0 8 0" fill="none" stroke="#1c7ed6" stroke-width="3"/><path d="M54 52a8 8 0 0 0-4-7" fill="none" stroke="#2b8a3e" stroke-width="3"/></svg>',
  help: '<p><b>উপপাদ্য ১:</b> ত্রিভুজের তিন কোণের যোগফল দুই সমকোণ (১৮০°)।<br><b>উপপাদ্য ২:</b> ত্রিভুজের একটা বাহু বাড়ালে যে বহিঃস্থ কোণ হয়, তা বিপরীত দুই অন্তঃস্থ কোণের যোগফলের সমান।</p><ul><li>শীর্ষবিন্দু (গোল) টেনে যেকোনো ত্রিভুজ বানাও।</li><li>“কোণ ছিঁড়ে জোড়া দাও” চাপলে তিন কোণ একটা সরলরেখায় এসে বসবে — ঠিক ১৮০°!</li></ul>',
  mount(root, U) {
    let P = [[130, 330], [400, 330], [230, 110]], tear = 0, raf;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 560 440" id="ta" style="touch-action:none"></svg><div class="box" id="taI"></div></div><div class="row" id="taC"></div>';
    const svg = root.querySelector('#ta'), cols = ['#e03131', '#2b8a3e', '#1c7ed6'], N = U.lang === 'en' ? ['A', 'B', 'C'] : ['ক', 'খ', 'গ'];
    const ang = (o, p, q) => { const a1 = Math.atan2(p[1] - o[1], p[0] - o[0]), a2 = Math.atan2(q[1] - o[1], q[0] - o[0]); let d = a2 - a1; while (d < -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI; return [a1, d]; };
    const wedge = (cx, cy, a1, d, r, col) => { const a2 = a1 + d; return U.svg('path', { d: `M${cx} ${cy}L${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}A${r} ${r} 0 0 ${d > 0 ? 1 : 0} ${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)}Z`, fill: col, opacity: .75 }, svg); };
    function draw() {
      svg.innerHTML = ''; const deg = [];
      // বহিঃস্থ কোণ: খ বিন্দুতে ক→খ বাহু বাড়ানো
      const ext = [P[1][0] + (P[1][0] - P[0][0]) * .45, P[1][1] + (P[1][1] - P[0][1]) * .45];
      U.svg('line', { x1: P[1][0], y1: P[1][1], x2: ext[0], y2: ext[1], stroke: 'var(--mute)', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, svg);
      const [e1, ed] = ang(P[1], ext, P[2]); wedge(P[1][0], P[1][1], e1, ed, 30, '#fab005');
      U.svg('polygon', { points: P.map(p => p.join(',')).join(' '), fill: 'rgba(28,126,214,.06)', stroke: 'var(--ink)', 'stroke-width': 4, 'stroke-linejoin': 'round' }, svg);
      const A = P.map((p, i) => ang(p, P[(i + 1) % 3], P[(i + 2) % 3])); A.forEach(([, d]) => deg.push(Math.abs(d) * 180 / Math.PI));
      let acc = Math.PI;
      P.forEach((p, i) => { const [a1, d] = A[i], s0 = d > 0 ? a1 : a1 + d, sz = Math.abs(d);
        if (tear > 0) { const base = [200, 410]; let df = acc - s0; while (df > Math.PI) df -= 2 * Math.PI; while (df < -Math.PI) df += 2 * Math.PI;
          wedge(p[0] + (base[0] - p[0]) * tear, p[1] + (base[1] - p[1]) * tear, s0 + df * tear, sz, 42, cols[i]); acc += sz; }
        else wedge(p[0], p[1], a1, d, 42, cols[i]);
        const h = U.svg('circle', { cx: p[0], cy: p[1], r: 13, fill: cols[i], stroke: '#fff', 'stroke-width': 3, class: 'drag' }, svg); h.dataset.i = i;
        const t = U.svg('text', { x: p[0] + (p[0] - (P[0][0] + P[1][0] + P[2][0]) / 3) * .25, y: p[1] + (p[1] - (P[0][1] + P[1][1] + P[2][1]) / 3) * .25 + 6, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: cols[i] }, svg); t.textContent = N[i]; });
      if (tear > .98) U.svg('line', { x1: 140, x2: 260, y1: 410, y2: 410, stroke: 'var(--ink)', 'stroke-width': 3 }, svg);
      const r = deg.map(d => Math.round(d)); r[2] = 180 - r[0] - r[1];
      const ex = Math.round(Math.abs(ed) * 180 / Math.PI);
      root.querySelector('#taI').innerHTML = `<div class="kv"><span style="color:${cols[0]}">∠ক =</span><b>${U.bn(r[0])}°</b><span style="color:${cols[1]}">∠খ =</span><b>${U.bn(r[1])}°</b><span style="color:${cols[2]}">∠গ =</span><b>${U.bn(r[2])}°</b><span>যোগফল =</span><b>১৮০°</b></div><hr style="border:0;border-top:1px solid var(--line)"><div><span style="color:#e67700;font-weight:800">বহিঃস্থ কোণ</span> = ${U.bn(ex)}°<br>= ∠ক + ∠গ = ${U.bn(r[0])}° + ${U.bn(r[2])}° = <b>${U.bn(r[0] + r[2])}°</b> ✓</div>`;
    }
    let drag = -1;
    U.drag(svg, { start(e) { const t = e.target.closest('circle.drag'); if (!t || tear) return false; drag = +t.dataset.i; }, move(e) { const p = U.pt(svg, e); P[drag] = [U.clamp(p.x, 20, 540), U.clamp(p.y, 20, 380)]; draw(); }, end() { Snd.play('pop'); } });
    root.querySelector('#taC').append(U.btn('কোণ ছিঁড়ে জোড়া দাও', () => { cancelAnimationFrame(raf); Snd.play('whoosh'); const go = () => { if (!svg.isConnected) return; tear = Math.min(1, tear + .02); draw(); if (tear < 1) raf = requestAnimationFrame(go); else { Snd.play('magic'); U.toast('তিন কোণ মিলে সরলরেখা = ১৮০°!'); } }; go(); }, 'pri'), U.btn('আবার ত্রিভুজ', () => { tear = 0; draw(); }));
    draw();
    return () => cancelAnimationFrame(raf);
  }
});
