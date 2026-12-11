// সৌর প্যানেল — সূর্যের পথ, প্যানেলের কোণ আর দিনে কত বিদ্যুৎ
Lab.register({
  id: 'solar-panel', order: 900, name: 'সৌর প্যানেলের কোণ', en: 'Solar panel angle', zh: '太阳能板倾角', cat: 'solar', grades: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  desc: 'সূর্যের পথ দেখো, প্যানেল ঘোরাও, বেশি বিদ্যুৎ নাও', descEn: 'Follow the sun, tilt the panel, harvest the most energy',
  icon: '<svg viewBox="0 0 64 64"><circle cx="48" cy="14" r="9" fill="#fab005"/><path d="M8 52l26-14 8 10-26 14z" fill="#1c7ed6" stroke="#1d2340" stroke-width="2"/><path d="M20 46l8 10M14 49l8 10" stroke="#a5d8ff" stroke-width="1.5"/><path d="M40 22L28 40" stroke="#fab005" stroke-width="2" stroke-dasharray="3 3"/></svg>',
  help: '<p><b>কী শিখবে:</b> সৌর প্যানেল সবচেয়ে বেশি বিদ্যুৎ দেয় যখন সূর্যের আলো লম্বভাবে (৯০°) পড়ে। সূর্যের উচ্চতা দিনের সময় আর ঋতুর সাথে বদলায়।</p><ul><li><b>মাস আর সময়</b> বদলে দেখো সূর্য আকাশে কোথায় থাকে — শীতে নিচু, গ্রীষ্মে উঁচু।</li><li><b>প্যানেলের কোণ</b> ঘুরিয়ে দিনের মোট বিদ্যুৎ (kWh) সবচেয়ে বেশি করো।</li><li>সাধারণ নিয়ম: সারা বছরের জন্য প্যানেল দক্ষিণমুখী রাখো আর কোণ রাখো প্রায় অক্ষাংশের সমান (ঢাকা ≈ ২৪°)।</li><li>হিসাবটা সহজ মডেল — মেঘ, ধুলা, তাপমাত্রা ধরা হয়নি।</li></ul>',
  helpEn: '<p>A solar panel produces the most power when sunlight hits it at 90°. The sun’s height changes with the hour and the season. Change the month and time to see the sun’s path (low in winter, high in summer), then tilt the panel to maximise the day’s energy (kWh). Rule of thumb: face the panel south (north of the equator) and tilt it by about your latitude (Dhaka ≈ 24°). This is a simple clear-sky model — clouds, dust and heat are ignored.</p>',
  mount(root, U) {
    const t = U.t, R = Math.PI / 180;
    const PLACES = [[t('ঢাকা', 'Dhaka'), 23.8], [t('কক্সবাজার', 'Cox’s Bazar'), 21.4], [t('রংপুর', 'Rangpur'), 25.7], [t('বেইজিং', 'Beijing'), 39.9], [t('বিষুবরেখা', 'Equator'), 0]];
    let lat = 23.8, month = 3, hour = 12, tilt = 24, watts = 300, raf, anim = false;
    root.innerHTML = '<div class="row" id="spP"></div><svg class="fig" viewBox="0 0 600 300" id="sp"></svg><div id="spS"></div><div class="row" id="spB"></div><div class="box" id="spO" style="font-size:17px"></div>';
    const svg = root.querySelector('#sp');
    const decl = m => 23.44 * Math.sin(2 * Math.PI * (284 + (m * 30.4 + 15)) / 365);
    function sun(h, m) { const d = decl(m) * R, p = lat * R, H = (h - 12) * 15 * R; const sa = Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(H); const al = Math.asin(Math.max(-1, Math.min(1, sa)));
      let ca = (Math.sin(d) - Math.sin(al) * Math.sin(p)) / (Math.cos(al) * Math.cos(p) || 1e-9); ca = Math.max(-1, Math.min(1, ca)); let A = Math.acos(ca); if (H > 0) A = 2 * Math.PI - A; return [al, A]; }
    function power(h, m, b) { const [al, A] = sun(h, m); if (al <= 0) return 0; const s = [Math.cos(al) * Math.sin(A), Math.cos(al) * Math.cos(A), Math.sin(al)], n = [0, -Math.sin(b * R), Math.cos(b * R)];
      const c = Math.max(0, s[0] * n[0] + s[1] * n[1] + s[2] * n[2]), am = 1 / Math.max(.05, Math.sin(al)), irr = 1.1 * Math.pow(.7, Math.pow(am, .678)); return watts * c * irr; }
    const day = (m, b) => { let e = 0; for (let h = 4; h <= 20; h += .25) e += power(h, m, b) * .25; return e / 1000; };
    function best(m) { let bb = 0, be = 0; for (let b = 0; b <= 70; b++) { const e = m == null ? [...Array(12).keys()].reduce((s, k) => s + day(k, b), 0) : day(m, b); if (e > be) { be = e; bb = b; } } return bb; }
    function draw() { svg.innerHTML = ''; const cx = 300, gy = 250, Rr = 210;
      U.svg('rect', { x: 0, y: 0, width: 600, height: gy, fill: '#e7f5ff' }, svg); U.svg('rect', { x: 0, y: gy, width: 600, height: 50, fill: '#b2f2bb' }, svg);
      const pts = []; for (let h = 4; h <= 20; h += .25) { const [al, A] = sun(h, month); if (al > 0) pts.push([cx + Rr * Math.cos(al) * Math.sin(A - Math.PI) * -1, gy - Rr * Math.sin(al)]); }
      if (pts.length > 1) U.svg('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#fab005', 'stroke-width': 3, 'stroke-dasharray': '6 6' }, svg);
      const [al, A] = sun(hour, month), up = al > 0, sx = cx - Rr * Math.cos(al) * Math.sin(A - Math.PI), sy = gy - Rr * Math.sin(al);
      ['E', 'S', 'W'].forEach((d, i) => { const tx = U.svg('text', { x: [40, 300, 560][i], y: 268, 'text-anchor': 'middle', 'font-weight': 800, fill: '#2b8a3e' }, svg); tx.textContent = t(['পূর্ব', 'দক্ষিণ', 'পশ্চিম'][i], ['East', 'South', 'West'][i]); });
      const P = power(hour, month, tilt), b = tilt * R;
      if (up) { U.svg('circle', { cx: sx, cy: sy, r: 22, fill: '#fcc419', stroke: '#f08c00', 'stroke-width': 3 }, svg); }
      else { const mn = U.svg('text', { x: 540, y: 50, 'font-size': 34 }, svg); mn.textContent = '🌙'; }
      // পাশ থেকে দেখা: প্যানেল দক্ষিণমুখী, সূর্যের রশ্মি উচ্চতা-কোণে
      const ix = 470, iy = 160; U.svg('rect', { x: ix - 70, y: iy - 85, width: 190, height: 120, rx: 12, fill: '#fff', stroke: 'var(--line)', 'stroke-width': 2 }, svg);
      const it = U.svg('text', { x: ix + 25, y: iy - 66, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--mute)' }, svg); it.textContent = t('পাশ থেকে (দক্ষিণ →)', 'Side view (south →)');
      U.svg('line', { x1: ix - 60, y1: iy + 20, x2: ix + 110, y2: iy + 20, stroke: '#2b8a3e', 'stroke-width': 3 }, svg);
      U.svg('line', { x1: ix, y1: iy + 20, x2: ix, y2: iy, stroke: '#495057', 'stroke-width': 4 }, svg);
      U.svg('line', { x1: ix - 40 * Math.cos(b), y1: iy - 40 * Math.sin(b), x2: ix + 40 * Math.cos(b), y2: iy + 40 * Math.sin(b), stroke: '#1c7ed6', 'stroke-width': 9, 'stroke-linecap': 'round' }, svg);
      if (up) { const ra = al; for (let k = -1; k <= 1; k++) U.svg('line', { x1: ix + 100 * Math.cos(ra) + k * 10 * Math.sin(ra), y1: iy - 100 * Math.sin(ra) + k * 10 * Math.cos(ra), x2: ix + k * 10 * Math.sin(ra), y2: iy + k * 10 * Math.cos(ra), stroke: '#fab005', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, svg); }
      const tx = U.svg('text', { x: 300, y: 285, 'text-anchor': 'middle', 'font-weight': 800, 'font-size': 18 }, svg); tx.textContent = '⚡ ' + U.bn(Math.round(P)) + ' W';
      const e = day(month, tilt), bm = best(month);
      root.querySelector('#spO').innerHTML = `<div class="kv"><span>${t('সূর্যের উচ্চতা', 'Sun height')}</span><b>${up ? U.num(al / R, 0) + '°' : t('অস্ত গেছে', 'below horizon')}</b><span>${t('এখন বিদ্যুৎ', 'Power now')}</span><b style="color:#f08c00">${U.bn(Math.round(P))} W / ${U.bn(watts)} W</b><span>${t('আজ মোট', 'Today total')}</span><b style="font-size:22px">${U.num(e, 2)} kWh</b><span>${t('এই মাসের সেরা কোণ', 'Best tilt this month')}</span><b>${U.bn(bm)}° (${U.num(day(month, bm), 2)} kWh)</b></div><p class="hint">${t(`১ kWh = ১ ইউনিট বিদ্যুৎ — একটা ১০ W LED বাতি ১০০ ঘণ্টা জ্বলে। এই প্যানেল মাসে প্রায় ${U.bn(Math.round(e * 30))} ইউনিট দেবে।`, `1 kWh = 1 unit — runs a 10 W LED bulb for 100 hours. This panel gives about ${Math.round(e * 30)} units a month.`)}</p>`; }
    const M = t(['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']);
    root.querySelector('#spP').append(U.seg(PLACES.map(p => [String(p[1]), p[0]]), String(lat), v => { lat = +v; draw(); }));
    const S = root.querySelector('#spS'); let hs;
    S.append(U.slider(t('মাস', 'Month'), 0, 11, month, 1, v => { month = v; Snd.play('tick'); draw(); }, v => M[v]), hs = U.slider(t('সময়', 'Time'), 4, 20, hour, .25, v => { hour = v; draw(); }, v => U.bn(Math.floor(v)) + ':' + U.bn(String(Math.round(v % 1 * 60)).padStart(2, '0'))), U.slider(t('প্যানেলের কোণ', 'Panel tilt'), 0, 90, tilt, 1, v => { tilt = v; Snd.play('tick', .8 + v / 90); draw(); }, v => U.bn(v) + '°'), U.slider(t('প্যানেলের ক্ষমতা', 'Panel rating'), 50, 1000, watts, 50, v => { watts = v; draw(); }, v => U.bn(v) + ' W'));
    root.querySelector('#spB').append(U.btn(t('▶ পুরো দিন চালাও', '▶ Play the whole day'), () => { anim = !anim; if (anim) { hour = 4; loop(); } }, 'pri'), U.btn(t('🎯 সারা বছরের সেরা কোণ', '🎯 Best all-year tilt'), () => { const b = best(null); tilt = b; S.children[2].set(b); draw(); U.good(t(`সারা বছরের জন্য সেরা ≈ ${U.bn(b)}° (অক্ষাংশ ${U.bn(Math.round(lat))}°)`, `Best all-year ≈ ${b}° (latitude ${Math.round(lat)}°)`)); }));
    function loop() { if (!svg.isConnected || !anim) return; hour += .05; if (hour > 20) { anim = false; hour = 12; Snd.play('win'); } hs.set(hour); draw(); raf = requestAnimationFrame(loop); }
    draw();
    return () => cancelAnimationFrame(raf);
  }
});
