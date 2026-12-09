// থার্মোমিটার (虚拟温度计) — ঋণাত্মক সংখ্যা ও তাপমাত্রা
Lab.register({
  id: 'thermometer', order: 41, name: 'থার্মোমিটার', en: 'Thermometer', zh: '虚拟温度计', cat: 'measure', grades: [4, 5, 6],
  desc: 'শূন্যের নিচে ঋণাত্মক সংখ্যা',
  icon: '<svg viewBox="0 0 64 64"><rect x="26" y="6" width="12" height="40" rx="6" fill="#fff" stroke="#1d2340" stroke-width="3"/><rect x="29" y="24" width="6" height="24" fill="#e03131"/><circle cx="32" cy="50" r="9" fill="#e03131" stroke="#1d2340" stroke-width="3"/></svg>',
  help: '<p><b>কী শিখবে:</b> ০°-এর নিচের তাপমাত্রা ঋণাত্মক (−)। −৫ মানে শূন্যের ৫ ঘর নিচে। তাপমাত্রা কত বাড়ল/কমল হিসাব করা।</p><ul><li>পারদ টেনে তাপমাত্রা বদলাও, বা শহরের বোতামে চাপো।</li><li>“ধাঁধা”: সকাল থেকে রাতে তাপমাত্রার পরিবর্তন বের করো।</li></ul>',
  mount(root, U) {
    let T = 25;
    const places = [['ঢাকা (গ্রীষ্ম)', 36], ['সিলেট (শীত)', 12], ['বেইজিং (শীত)', -8], ['হারবিন (শীত)', -25], ['ফ্রিজের ভেতর', 4], ['ডিপ ফ্রিজ', -18], ['ফুটন্ত পানি', 100]];
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 300 460" id="th" style="max-width:340px;touch-action:none;margin:auto"></svg><div class="box"><div class="big" id="thD"></div><div id="thW" style="font-size:19px"></div><div class="row" id="thP"></div><div id="thQ"></div></div></div>';
    const svg = root.querySelector('#th'), y = t => 380 - (t + 30) * 2.6;
    function draw() {
      svg.innerHTML = ''; U.svg('rect', { x: 120, y: y(110) - 10, width: 60, height: y(-30) - y(110) + 30, rx: 30, fill: 'var(--bg)', stroke: 'var(--ink)', 'stroke-width': 4 }, svg);
      for (let t = -30; t <= 110; t += 5) { const big = t % 10 === 0; U.svg('line', { x1: big ? 186 : 186, x2: big ? 210 : 198, y1: y(t), y2: y(t), stroke: t === 0 ? '#1c7ed6' : 'var(--ink)', 'stroke-width': t === 0 ? 3 : 1.5 }, svg); if (big) { const tx = U.svg('text', { x: 216, y: y(t) + 6, 'font-size': 16, 'font-weight': t === 0 ? 800 : 500, fill: t < 0 ? '#1c7ed6' : 'var(--ink)' }, svg); tx.textContent = (t < 0 ? '−' : '') + U.bn(Math.abs(t)); } }
      const col = T < 0 ? '#1c7ed6' : '#e03131';
      U.svg('rect', { x: 138, y: y(T), width: 24, height: y(-30) - y(T) + 10, fill: col }, svg); U.svg('circle', { cx: 150, cy: y(-30) + 40, r: 34, fill: col, stroke: 'var(--ink)', 'stroke-width': 4 }, svg);
      U.svg('rect', { x: 120, y: y(T) - 8, width: 60, height: 16, rx: 8, fill: 'var(--ink)', class: 'drag', opacity: .25 }, svg);
      const t = U.svg('text', { x: 100, y: y(0) + 6, 'text-anchor': 'end', 'font-size': 14, fill: '#1c7ed6', 'font-weight': 700 }, svg); t.textContent = 'পানি জমে ০°';
      root.querySelector('#thD').innerHTML = `<span style="color:${col}">${T < 0 ? '−' : ''}${U.bn(Math.abs(T))}°সে</span>`;
      root.querySelector('#thW').textContent = T < 0 ? `শূন্যের ${U.words(-T)} ডিগ্রি নিচে — বরফ জমা ঠান্ডা!` : T === 0 ? 'শূন্য ডিগ্রি — পানি জমে বরফ হয়।' : T >= 100 ? 'পানি ফুটছে!' : T > 32 ? 'গরম!' : T > 18 ? 'আরামদায়ক।' : 'ঠান্ডা।';
    }
    U.drag(svg, { move(e) { const p = U.pt(svg, e), t = U.clamp(Math.round((380 - p.y) / 2.6 - 30), -30, 110); if (t !== T) { if ((t < 0) !== (T < 0)) Snd.play('magic'); else Snd.play('tick', 1 + (t + 30) / 140); T = t; draw(); } } });
    const P = root.querySelector('#thP'); places.forEach(([n, t]) => P.append(U.btn(n, () => { const go = () => { if (!svg.isConnected) return; if (T === t) { Snd.play('pop'); return; } T += T < t ? 1 : -1; draw(); setTimeout(go, 18); }; go(); })));
    P.append(U.btn('ধাঁধা', () => { const a = U.rand(-15, 10), b = a + U.rand(-12, 12); const q = root.querySelector('#thQ'); const f = v => (v < 0 ? '−' : '') + U.bn(Math.abs(v)) + '°'; q.innerHTML = `<p style="font-size:19px">সকালে ছিল <b>${f(a)}</b>, রাতে হলো <b>${f(b)}</b>। তাপমাত্রা কত ডিগ্রি ${b >= a ? 'বাড়ল' : 'কমল'}?</p>`; U.ask(q, 'উত্তর:', Math.abs(b - a), () => { q.innerHTML = ''; }); }, 'pri'));
    draw();
  }
});
