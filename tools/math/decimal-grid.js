// দশমিক ও শতাংশ (小数分数) — ১০০ ঘরের ছক
Lab.register({
  id: 'decimal-grid', order: 21, name: 'দশমিক ছক', en: 'Decimal grid', zh: '小数分数', cat: 'fraction', grades: [4, 5, 6],
  desc: '০.৩৫ = ৩৫/১০০ = ৩৫%',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" fill="#fff" stroke="#7048e8" stroke-width="2"/><rect x="6" y="6" width="31" height="52" fill="#b197fc"/><rect x="37" y="6" width="5" height="26" fill="#7048e8"/><path d="M11 6v52M16 6v52M21 6v52M27 6v52M32 6v52M37 6v52M42 6v52M47 6v52M53 6v52" stroke="#7048e8" stroke-width=".7"/></svg>',
  help: '<p><b>কী শিখবে:</b> একই পরিমাণকে তিনভাবে লেখা — দশমিক, ভগ্নাংশ আর শতাংশ।</p><ul><li>ঘরের ওপর আঙুল/মাউস টেনে রং করো (টেনে আবার মুছে দিতে পারো)।</li><li>প্রতিটি পুরো কলাম = ০.১ (এক দশমাংশ), প্রতিটি ছোট ঘর = ০.০১ (এক শতাংশ)।</li></ul>',
  mount(root, U) {
    const on = Array(100).fill(false); let mode = null;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 420 420" id="dg" style="max-width:520px;touch-action:none"></svg><div class="box"><div class="big" id="dgD"></div><div style="font-size:24px" id="dgF"></div><div class="hint" id="dgW"></div><div class="row" id="dgC"></div><div id="dgQ"></div></div></div>';
    const svg = root.querySelector('#dg'); const rects = [];
    for (let i = 0; i < 100; i++) { const c = Math.floor(i / 10), r = i % 10; rects.push(U.svg('rect', { x: 10 + c * 40, y: 10 + r * 40, width: 40, height: 40, stroke: '#7048e8', 'stroke-width': 1, fill: 'var(--bg)' }, svg)); }
    U.svg('rect', { x: 10, y: 10, width: 400, height: 400, fill: 'none', stroke: '#7048e8', 'stroke-width': 3 }, svg);
    const idx = e => { const p = U.pt(svg, e), c = Math.floor((p.x - 10) / 40), r = Math.floor((p.y - 10) / 40); return c >= 0 && c < 10 && r >= 0 && r < 10 ? c * 10 + r : -1; };
    U.drag(svg, { start(e) { const i = idx(e); if (i < 0) return false; mode = !on[i]; set(i); }, move(e) { const i = idx(e); if (i >= 0 && on[i] !== mode) set(i); } });
    function set(i) { on[i] = mode; Snd.play(mode ? 'tick' : 'drop', 1 + (i % 10) / 12); draw(); }
    function draw() {
      rects.forEach((r, i) => r.setAttribute('fill', on[i] ? (Math.floor(i / 10) % 2 ? '#9775fa' : '#b197fc') : 'var(--bg)'));
      const n = on.filter(Boolean).length;
      root.querySelector('#dgD').textContent = U.bn((n / 100).toFixed(2));
      root.querySelector('#dgF').innerHTML = `= ${U.bn(n)}/১০০ = <b>${U.bn(n)}%</b>`;
      root.querySelector('#dgW').textContent = `${U.bn(Math.floor(n / 10))}টা পুরো কলাম (দশমাংশ) আর ${U.bn(n % 10)}টা ঘর (শতাংশ)`;
    }
    root.querySelector('#dgC').append(U.btn('মুছে ফেলো', () => { on.fill(false); draw(); }), U.btn('প্রশ্ন', () => { const t = U.rand(5, 95); const q = root.querySelector('#dgQ'); q.innerHTML = `<p style="font-size:20px"><b>${U.bn((t / 100).toFixed(2))}</b> রং করো, তারপর যাচাই চাপো</p>`; q.append(U.btn('যাচাই', () => { on.filter(Boolean).length === t ? (U.good(), q.innerHTML = '') : U.bad('এখন ' + U.bn(on.filter(Boolean).length) + 'টা ঘর রং আছে'); }, 'pri')); }, 'pri'));
    draw();
  }
});
