// বায়ু টারবাইন — বাতাসের গতি দ্বিগুণ হলে বিদ্যুৎ ৮ গুণ!
Lab.register({
  id: 'wind-turbine', order: 910, name: 'বায়ু টারবাইন', en: 'Wind turbine', zh: '风力发电机', cat: 'solar', grades: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  desc: 'P = ½ρAv³ — পাখা বড় করো, বাতাস বাড়াও', descEn: 'P = ½ρAv³ — bigger blades, stronger wind',
  icon: '<svg viewBox="0 0 64 64"><path d="M32 30v30" stroke="#868e96" stroke-width="4"/><g fill="#1c7ed6"><path d="M32 30L30 6l4 0z"/><path d="M32 30l21 12-2 3z"/><path d="M32 30L11 42l-2-3z"/></g><circle cx="32" cy="30" r="4" fill="#1d2340"/></svg>',
  help: '<p><b>কী শিখবে:</b> বাতাসের গতিশক্তি থেকে বিদ্যুৎ: <b>P = ½ × ρ × A × v³ × Cp</b></p><ul><li>ρ = বাতাসের ঘনত্ব (≈১.২ kg/m³), A = পাখা ঘোরার বৃত্তের ক্ষেত্রফল (πr²), v = বাতাসের বেগ, Cp = দক্ষতা।</li><li><b>v³:</b> বাতাস দ্বিগুণ হলে বিদ্যুৎ ৮ গুণ! তাই উপকূল আর সমুদ্রে (অফশোর) টারবাইন বসানো হয়।</li><li><b>r²:</b> পাখা দ্বিগুণ লম্বা হলে বিদ্যুৎ ৪ গুণ।</li><li><b>বেটজের সীমা:</b> কোনো টারবাইন বাতাসের শক্তির ৫৯.৩%-এর বেশি নিতে পারে না।</li><li>খুব জোরে ঝড় হলে (প্রায় ২৫ m/s) টারবাইন নিরাপত্তার জন্য বন্ধ হয়ে যায়।</li></ul>',
  helpEn: '<p>Wind power: <b>P = ½ ρ A v³ Cp</b> (ρ ≈ 1.2 kg/m³ air density, A = πr² swept area, v = wind speed, Cp = efficiency). Double the wind → 8× the power (v³), which is why turbines go on coasts and offshore. Double the blade length → 4× the power (r²). No turbine can capture more than 59.3% of the wind’s energy (Betz limit). Above about 25 m/s turbines shut down for safety.</p>',
  mount(root, U) {
    const t = U.t; let r = 40, v = 8, cp = .40, ang = 0, raf, last = performance.now(), parts = [];
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 400 360" id="wt"></svg><div><div id="wtS"></div><div class="box" id="wtO" style="font-size:17px"></div></div></div><div class="row" id="wtB"></div>';
    const svg = root.querySelector('#wt');
    const P = () => { const vv = v > 25 ? 0 : v < 3 ? 0 : v; return .5 * 1.2 * Math.PI * r * r * Math.pow(Math.min(vv, 12), 3) * cp; };
    for (let i = 0; i < 26; i++) parts.push([Math.random() * 400, Math.random() * 300]);
    function loop(now) { if (!svg.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now;
      const on = v >= 3 && v <= 25, tsr = 7, rpm = on ? tsr * Math.min(v, 12) / r : 0; ang += rpm * dt * 180 / Math.PI;
      parts.forEach(p => { p[0] += v * 18 * dt; if (p[0] > 400) { p[0] = 0; p[1] = Math.random() * 300; } });
      svg.innerHTML = ''; U.svg('rect', { x: 0, y: 0, width: 400, height: 360, fill: '#e7f5ff' }, svg); U.svg('rect', { x: 0, y: 320, width: 400, height: 40, fill: v > 15 ? '#74c0fc' : '#b2f2bb' }, svg);
      parts.forEach(([x, y]) => U.svg('line', { x1: x, y1: y, x2: x - 6 - v * 1.5, y2: y, stroke: '#74c0fc', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: .7 }, svg));
      const hx = 220, hy = 130, L = 40 + r * 1.6; U.svg('path', { d: `M${hx - 5} ${hy}L${hx - 9} 330h18L${hx + 5} ${hy}z`, fill: '#dee2e6', stroke: '#868e96' }, svg);
      const g = U.svg('g', { transform: `translate(${hx} ${hy}) rotate(${ang})` }, svg);
      for (let k = 0; k < 3; k++) U.svg('path', { d: `M0 0 L${-6} ${-L * .2} Q0 ${-L} 4 ${-L} L6 ${-L * .2} Z`, fill: '#f8f9fa', stroke: '#495057', 'stroke-width': 1.5, transform: `rotate(${k * 120})` }, g);
      U.svg('circle', { cx: hx, cy: hy, r: 8, fill: '#495057' }, svg);
      if (!on) { const tx = U.svg('text', { x: 200, y: 30, 'text-anchor': 'middle', 'font-weight': 800, fill: '#e03131' }, svg); tx.textContent = v > 25 ? t('⚠️ ঝড়! নিরাপত্তার জন্য বন্ধ', '⚠️ Storm! Shut down for safety') : t('বাতাস খুব কম — ঘুরছে না', 'Too little wind — not turning'); }
      raf = requestAnimationFrame(loop); }
    function out() { const p = P(), homes = p / 1000 / 0.5; root.querySelector('#wtO').innerHTML = `<div class="kv"><span>${t('ক্ষেত্রফল A = πr²', 'Area A = πr²')}</span><b>${U.bn(Math.round(Math.PI * r * r).toLocaleString('en-IN'))} m²</b><span>${t('বিদ্যুৎ', 'Power')}</span><b style="font-size:24px;color:#1c7ed6">${p >= 1e6 ? U.num(p / 1e6, 2) + ' MW' : U.num(p / 1000, 1) + ' kW'}</b><span>${t('কত বাড়ি চলবে*', 'Homes powered*')}</span><b>≈ ${U.bn(Math.round(homes).toLocaleString('en-IN'))} 🏠</b></div><p class="formula">P = ½ × ১.২ × ${U.bn(Math.round(Math.PI * r * r))} × ${U.bn(Math.min(v, 12))}³ × ${U.num(cp, 2)}</p><p class="hint">${t('* একটা বাড়িতে গড়ে ০.৫ kW ধরে। ১২ m/s-এর বেশি বাতাসে টারবাইন তার সর্বোচ্চ (রেটেড) ক্ষমতায় থাকে।', '* Assuming 0.5 kW per home. Above 12 m/s the turbine stays at its rated maximum.')}</p>`; }
    const S = root.querySelector('#wtS');
    S.append(U.slider(t('বাতাসের বেগ v', 'Wind speed v'), 0, 30, v, .5, x => { v = x; Snd.play('whoosh', .6 + x / 30); out(); }, x => U.num(x, 1) + ' m/s'), U.slider(t('পাখার দৈর্ঘ্য r', 'Blade length r'), 5, 110, r, 1, x => { r = x; out(); }, x => U.bn(x) + ' m'), U.slider(t('দক্ষতা Cp', 'Efficiency Cp'), .1, .593, cp, .01, x => { cp = x; out(); }, x => U.num(x * 100, 0) + '%'));
    root.querySelector('#wtB').append(U.btn(t('🧪 পরীক্ষা: বাতাস দ্বিগুণ', '🧪 Test: double the wind'), () => { const a = Math.min(v, 6); const p1 = .5 * 1.2 * Math.PI * r * r * a ** 3 * cp, p2 = .5 * 1.2 * Math.PI * r * r * (2 * a) ** 3 * cp; U.toast(t(`${U.bn(a)} → ${U.bn(2 * a)} m/s: বিদ্যুৎ ${U.num(p2 / p1, 0)} গুণ!`, `${a} → ${2 * a} m/s: power ×${Math.round(p2 / p1)}!`)); Snd.play('magic'); }, 'pri'), U.btn(t('🌊 উপকূলের উদাহরণ (৬ m/s)', '🌊 Coastal example (6 m/s)'), () => { v = 6; S.children[0].set(6); out(); }));
    out(); raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }
});
