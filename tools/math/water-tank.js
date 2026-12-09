// পানির পরীক্ষা (盛水实验) — পাথর ডুবিয়ে আয়তন মাপা
Lab.register({
  id: 'water-tank', order: 42, name: 'পানির পরীক্ষা', en: 'Water displacement', zh: '盛水实验', cat: 'measure', grades: [4, 5, 6],
  desc: 'পাথর ডুবিয়ে আয়তন মাপো',
  icon: '<svg viewBox="0 0 64 64"><path d="M12 10v44h40V10" fill="none" stroke="#1d2340" stroke-width="3"/><rect x="13.5" y="26" width="37" height="26.5" fill="#74c0fc"/><rect x="24" y="36" width="14" height="14" fill="#868e96" rx="3"/><path d="M14 22h36" stroke="#1c7ed6" stroke-width="2" stroke-dasharray="3 2"/></svg>',
  help: '<p><b>কী শিখবে:</b> কোনো বস্তু পানিতে ডোবালে পানি যতটা ওঠে, সেই পানির আয়তন = বস্তুর আয়তন। আয়তন = দৈর্ঘ্য × প্রস্থ × উচ্চতা।</p><ul><li>বস্তুর বোতামে চাপ দিলে পানিতে পড়বে; পানির উচ্চতা কতটা বাড়ল দেখো।</li><li>পাত্রের তলা ২০ সেমি × ১০ সেমি। পানি ১ সেমি উঠলে ২০০ ঘন সেমি।</li></ul>',
  mount(root, U) {
    const L = 20, Wd = 10; let water = 8, items = [], level = 8, raf;
    const objs = [['ছোট ঘনক (৪×৪×৪)', 64, '#868e96', 4], ['বড় ঘনক (৬×৬×৬)', 216, '#495057', 6], ['ইট (১০×৫×৪)', 200, '#c92a2a', 5], ['আপেল (~২০০)', 200, '#e03131', 0]];
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 440 400" id="wt"></svg><div class="box"><div id="wtI" style="font-size:19px"></div><div class="row" id="wtB"></div><div id="wtQ"></div></div></div>';
    const svg = root.querySelector('#wt'), S = 16, X0 = 60, Y0 = 360;
    const vol = () => items.reduce((s, o) => s + o[1], 0), target = () => water + vol() / (L * Wd);
    function draw() {
      svg.innerHTML = '';
      U.svg('rect', { x: X0, y: Y0 - level * S, width: L * S, height: level * S, fill: '#74c0fc', opacity: .85 }, svg);
      U.svg('path', { d: `M${X0} ${Y0 - level * S} q${L * S / 4} -6 ${L * S / 2} 0 t${L * S / 2} 0`, fill: 'none', stroke: '#1c7ed6', 'stroke-width': 3 }, svg);
      items.forEach((o, i) => { const s = (o[3] || 5) * S * .9, x = X0 + 30 + i * 70; o[3] ? U.svg('rect', { x, y: Y0 - s - 2, width: s * (o[0].startsWith('ইট') ? 1.6 : 1), height: s, rx: 4, fill: o[2], stroke: '#1d2340' }, svg) : U.svg('circle', { cx: x + 30, cy: Y0 - 32, r: 30, fill: o[2], stroke: '#1d2340' }, svg); });
      U.svg('path', { d: `M${X0} 40V${Y0}H${X0 + L * S}V40`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 5 }, svg);
      for (let c = 0; c <= 20; c += 2) { U.svg('line', { x1: X0 - 12, x2: X0, y1: Y0 - c * S, y2: Y0 - c * S, stroke: 'var(--ink)', 'stroke-width': 2 }, svg); const t = U.svg('text', { x: X0 - 16, y: Y0 - c * S + 5, 'text-anchor': 'end', 'font-size': 13, fill: 'var(--ink)' }, svg); t.textContent = U.bn(c); }
      U.svg('line', { x1: X0, x2: X0 + L * S, y1: Y0 - water * S, y2: Y0 - water * S, stroke: '#e8590c', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
      const up = level - water;
      root.querySelector('#wtI').innerHTML = `শুরুর পানি: ${U.bn(water)} সেমি (দাগ)<br>এখন: <b>${U.bn(level.toFixed(2))}</b> সেমি<br>বেড়েছে: <b style="color:#e8590c">${U.bn(up.toFixed(2))}</b> সেমি<br>বস্তুর আয়তন = ${U.bn(L)} × ${U.bn(Wd)} × ${U.bn(up.toFixed(2))} = <b>${U.bn(Math.round(up * L * Wd))}</b> ঘন সেমি`;
    }
    function anim() { cancelAnimationFrame(raf); const step = () => { if (!svg.isConnected) return; const t = target(); level += (t - level) * .08; if (Math.abs(t - level) < .005) level = t; draw(); if (level !== t) raf = requestAnimationFrame(step); }; step(); }
    const B = root.querySelector('#wtB');
    objs.forEach(o => B.append(U.btn('+ ' + o[0], () => { if (items.length >= 5 || target() + o[1] / (L * Wd) > 20) { U.bad('পাত্র উপচে পড়বে!'); return; } items.push(o); Snd.play('water'); anim(); })));
    B.append(U.btn('সব তুলে নাও', () => { items = []; Snd.play('whoosh'); anim(); }), U.btn('ধাঁধা', () => { items = []; const o = [['রহস্য পাথর', 40 * U.rand(2, 9), '#5c940d', 5]][0]; items.push(o); Snd.play('water'); anim(); const q = root.querySelector('#wtQ'); q.innerHTML = '<p class="hint">ওপরে সংখ্যাগুলো লুকিয়ে রাখো 🙈 — পানি কতটা উঠল দেখে পাথরের আয়তন বের করো।</p>'; U.ask(q, 'আয়তন (ঘন সেমি) =', o[1], () => q.innerHTML = ''); }, 'pri'));
    draw();
    return () => cancelAnimationFrame(raf);
  }
});
