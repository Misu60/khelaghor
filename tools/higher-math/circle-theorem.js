// বৃত্তের উপপাদ্য: কেন্দ্রস্থ কোণ = বৃত্তস্থ কোণের দ্বিগুণ; অর্ধবৃত্তস্থ কোণ সমকোণ
Lab.register({
  id: 'circle-theorem', order: 102, name: 'বৃত্তের উপপাদ্য', en: 'Circle theorems', zh: '圆周角定理', cat: 'theorem', grades: [9, 10],
  desc: 'কেন্দ্রস্থ কোণ বৃত্তস্থ কোণের দ্বিগুণ',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="none" stroke="#1d2340" stroke-width="3"/><path d="M12 48L32 32L54 40M12 48L30 6L54 40" fill="none" stroke-width="3" stroke="#1c7ed6"/><circle cx="32" cy="32" r="3" fill="#e03131"/></svg>',
  help: '<p><b>উপপাদ্য:</b> বৃত্তের একই চাপের ওপর দাঁড়ানো কেন্দ্রস্থ কোণ বৃত্তস্থ কোণের দ্বিগুণ। ফলে <b>অর্ধবৃত্তস্থ কোণ সমকোণ</b>, আর একই চাপের ওপর সব বৃত্তস্থ কোণ সমান।</p><ul><li>ক, খ, গ বিন্দু বৃত্তের ওপর টেনে সরাও। গ যেখানেই নাও, বৃত্তস্থ কোণ বদলায় না (একই পাশে থাকলে)!</li><li>“অর্ধবৃত্ত” চাপলে ক-খ ব্যাস হয়ে যাবে — কোণ ৯০°।</li></ul>',
  mount(root, U) {
    const O = [260, 220], R = 170; let t = [3.5, 0.3, 5.0];
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 520 440" id="ct" style="touch-action:none"></svg><div class="box" id="ctI"></div></div><div class="row" id="ctC"></div>';
    const svg = root.querySelector('#ct'), pt = a => [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)];
    const angAt = (o, p, q) => { let d = Math.atan2(q[1] - o[1], q[0] - o[0]) - Math.atan2(p[1] - o[1], p[0] - o[0]); while (d < 0) d += 2 * Math.PI; return d; };
    function arc(o, p, q, r, col) { const a1 = Math.atan2(p[1] - o[1], p[0] - o[0]); let d = angAt(o, p, q); let sw = 1; if (d > Math.PI) { d = 2 * Math.PI - d; sw = 0; } const a2 = a1 + (sw ? d : -d); U.svg('path', { d: `M${o[0]} ${o[1]}L${o[0] + r * Math.cos(a1)} ${o[1] + r * Math.sin(a1)}A${r} ${r} 0 0 ${sw} ${o[0] + r * Math.cos(a2)} ${o[1] + r * Math.sin(a2)}Z`, fill: col, opacity: .35 }, svg); return d; }
    function draw() {
      svg.innerHTML = ''; const [A, B, C] = t.map(pt);
      U.svg('circle', { cx: O[0], cy: O[1], r: R, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 3 }, svg);
      // চাপ ক-খ (গ-এর বিপরীত দিকে) হাইলাইট
      const inside = angAt(O, A, B) <= Math.PI; const cIn = (() => { let d1 = (t[2] - t[0] + 4 * Math.PI) % (2 * Math.PI), d2 = (t[1] - t[0] + 4 * Math.PI) % (2 * Math.PI); return d1 < d2; })();
      const central = arc(O, cIn ? B : A, cIn ? A : B, 50, '#e03131');
      const ins = arc(C, cIn ? B : A, cIn ? A : B, 40, '#1c7ed6');
      [[O, A], [O, B]].forEach(([p, q]) => U.svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: '#e03131', 'stroke-width': 3 }, svg));
      [[C, A], [C, B]].forEach(([p, q]) => U.svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: '#1c7ed6', 'stroke-width': 3 }, svg));
      U.svg('circle', { cx: O[0], cy: O[1], r: 6, fill: '#e03131' }, svg); const ot = U.svg('text', { x: O[0] + 10, y: O[1] - 8, 'font-size': 17, 'font-weight': 800, fill: '#e03131' }, svg); ot.textContent = 'O';
      [[A, U.t('ক', 'A')], [B, U.t('খ', 'B')], [C, U.t('গ', 'C')]].forEach(([p, n], i) => { const h = U.svg('circle', { cx: p[0], cy: p[1], r: 13, fill: i === 2 ? '#1c7ed6' : '#e8590c', stroke: '#fff', 'stroke-width': 3, class: 'drag' }, svg); h.dataset.i = i; const tx = U.svg('text', { x: O[0] + (R + 28) * Math.cos(t[i]), y: O[1] + (R + 28) * Math.sin(t[i]) + 7, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: 'var(--ink)' }, svg); tx.textContent = n; });
      const c = central * 180 / Math.PI, n = ins * 180 / Math.PI;
      root.querySelector('#ctI').innerHTML = `<div class="kv"><span style="color:#e03131">কেন্দ্রস্থ কোণ ∠কOখ =</span><b>${U.num(c, 1)}°</b><span style="color:#1c7ed6">বৃত্তস্থ কোণ ∠কগখ =</span><b>${U.num(n, 1)}°</b><span>অনুপাত =</span><b>${U.num(c / n, 2)}</b></div><p>${Math.abs(n - 90) < .6 ? '<b style="color:var(--ok)">ক-খ ব্যাস → অর্ধবৃত্তস্থ কোণ = ৯০° ✓</b>' : 'কেন্দ্রস্থ কোণ সবসময় বৃত্তস্থ কোণের <b>২ গুণ</b>।'}</p>`;
    }
    let drag = -1;
    U.drag(svg, { start(e) { const h = e.target.closest('circle.drag'); if (!h) return false; drag = +h.dataset.i; }, move(e) { const p = U.pt(svg, e); t[drag] = Math.atan2(p.y - O[1], p.x - O[0]); draw(); }, end() { Snd.play('pop'); } });
    root.querySelector('#ctC').append(U.btn('অর্ধবৃত্ত (ব্যাস)', () => { t[1] = t[0] + Math.PI; Snd.play('magic'); draw(); }, 'pri'), U.btn('গ সরাও (কোণ একই থাকে?)', () => { let k = 0; const base = t[2]; const go = () => { if (!svg.isConnected || k > 40) return; t[2] = base + Math.sin(k / 40 * Math.PI * 2) * .6; k++; draw(); if (k % 8 === 0) Snd.play('tick'); setTimeout(go, 40); }; go(); }));
    draw();
  }
});
