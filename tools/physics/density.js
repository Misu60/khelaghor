// ঘনত্ব — ভাসে না ডোবে? (আর্কিমিডিসের নীতি)
Lab.register({
  id: 'density', order: 240, name: 'ভাসে না ডোবে? (ঘনত্ব)', en: 'Density & buoyancy', zh: '浮力 · 密度', cat: 'matter', grades: [6, 7, 8, 9, 10],
  desc: 'বস্তু পানিতে ফেলো, ঘনত্ব দিয়ে বোঝো',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="26" width="52" height="32" fill="#74c0fc"/><path d="M6 26h52" stroke="#1c7ed6" stroke-width="2"/><rect x="12" y="18" width="16" height="14" fill="#d9a066" stroke="#1d2340" stroke-width="1.5"/><rect x="38" y="44" width="12" height="12" fill="#868e96" stroke="#1d2340" stroke-width="1.5"/></svg>',
  help: '<p><b>কী শিখবে:</b> ঘনত্ব = ভর ÷ আয়তন। কোনো বস্তুর ঘনত্ব তরলের চেয়ে কম হলে ভাসে, বেশি হলে ডোবে। ভাসমান বস্তুর যত ভাগ ডুবে থাকে = বস্তুর ঘনত্ব ÷ তরলের ঘনত্ব।</p><ul><li>বস্তুর বোতাম চাপলে সেটা পাত্রে পড়বে।</li><li>তরল বদলাও — লবণ পানিতে ডিম ভাসে, সাধারণ পানিতে ডোবে!</li><li>বরফের প্রায় ৯০% পানির নিচে থাকে — এজন্যই হিমশৈল বিপজ্জনক।</li></ul>',
  mount(root, U) {
    const OBJ = [['কাঠ', .6, '#d9a066'], ['বরফ', .92, '#d0ebff'], ['আপেল', .85, '#e03131'], ['ডিম', 1.03, '#fff4e6'], ['প্লাস্টিক', 1.2, '#ae3ec9'], ['পাথর', 2.6, '#868e96'], ['লোহা', 7.9, '#495057']];
    const LIQ = [['পানি', 1, '#74c0fc'], ['লবণ পানি', 1.2, '#63e6be'], ['তেল', .9, '#ffe066'], ['মধু', 1.4, '#ffa94d']];
    let liq = 0, items = [], raf;
    root.innerHTML = '<div class="row" id="dnL"></div><div class="col2"><svg class="fig" viewBox="0 0 560 420" id="dn"></svg><div class="box"><div class="row" id="dnB"></div><div id="dnI" style="font-size:17px"></div></div></div>';
    const svg = root.querySelector('#dn'), top = 140, bot = 390, S = 56;
    function draw() {
      const L = LIQ[liq]; svg.innerHTML = '';
      U.svg('rect', { x: 40, y: top, width: 480, height: bot - top, fill: L[2], opacity: .75 }, svg); U.svg('path', { d: `M40 60V${bot}H520V60`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 5 }, svg);
      items.forEach((it, i) => { U.svg('rect', { x: it.x, y: it.y, width: S, height: S, rx: it.n === 'আপেল' || it.n === 'ডিম' ? 26 : 6, fill: it.c, stroke: '#1d2340', 'stroke-width': 2 }, svg); const t = U.svg('text', { x: it.x + S / 2, y: it.y + S / 2 + 5, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: it.d > 2 ? '#fff' : '#1d2340' }, svg); t.textContent = it.n; });
      U.svg('path', { d: `M40 ${top}H520`, stroke: '#1c7ed6', 'stroke-width': 3 }, svg);
      root.querySelector('#dnI').innerHTML = `<p>তরল: <b>${L[0]}</b> (ঘনত্ব ${U.num(L[1], 2)} গ্রাম/ঘন সেমি)</p>` + items.map(it => `<div>${it.n} (${U.num(it.d, 2)}): ${it.d < L[1] ? `<b style="color:var(--ok)">ভাসে</b> — ${U.bn(Math.round(it.d / L[1] * 100))}% ডুবে থাকে` : `<b style="color:#e03131">ডোবে</b>`}</div>`).join('');
    }
    function settle() { cancelAnimationFrame(raf); const L = LIQ[liq][1]; const go = () => { if (!svg.isConnected) return; let moving = false; items.forEach(it => { const target = it.d < L ? top - S + S * it.d / L : bot - S - 2; it.v += (it.y < top - S ? .6 : (target - it.y) * .02) ; it.v *= it.y > top - S ? .85 : 1; it.y += it.v; if (it.y > bot - S - 2) { it.y = bot - S - 2; it.v = 0; } if (!it.splash && it.y + S > top) { it.splash = true; Snd.play('water'); } if (Math.abs(it.v) > .05 || Math.abs(target - it.y) > .5) moving = true; }); draw(); if (moving) raf = requestAnimationFrame(go); }; go(); }
    root.querySelector('#dnL').append(U.seg(LIQ.map((l, i) => [String(i), l[0]]), '0', x => { liq = +x; items.forEach(it => { it.v = 0; }); Snd.play('whoosh'); settle(); }), U.btn('খালি করো', () => { items = []; draw(); }));
    const B = root.querySelector('#dnB'); OBJ.forEach(([n, d, c]) => B.append(U.btn(n, () => { if (items.length >= 7) items.shift(); const used = items.map(i => i.x); let x = 50; while (used.some(u => Math.abs(u - x) < S + 4) && x < 460) x += S + 8; items.push({ n, d, c, x, y: 0, v: 0 }); settle(); })));
    draw();
    return () => cancelAnimationFrame(raf);
  }
});
