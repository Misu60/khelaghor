// সাইকেলের গিয়ারের অঙ্ক (自行车数学) — এক প্যাডেলে কত দূর?
Lab.register({
  id: 'bicycle-gears', order: 15, name: 'সাইকেলের গিয়ার', en: 'Bicycle gears', zh: '自行车数学', cat: 'motion', grades: [6, 7, 8, 9, 10],
  desc: 'সামনের দাঁত ÷ পেছনের দাঁত × চাকার পরিধি = এক প্যাডেলের দূরত্ব', descEn: 'Front teeth ÷ rear teeth × wheel circumference = distance per pedal',
  icon: '<svg viewBox="0 0 64 64"><circle cx="14" cy="42" r="11" fill="none" stroke="#1d2340" stroke-width="3"/><circle cx="50" cy="42" r="11" fill="none" stroke="#1d2340" stroke-width="3"/><circle cx="30" cy="42" r="6" fill="none" stroke="#e8590c" stroke-width="3" stroke-dasharray="2 1"/><path d="M14 42l16-18h16l4 18M30 42l16-18M24 24h10" stroke="#1c7ed6" stroke-width="3" fill="none"/></svg>',
  help: '<p><b>কী শিখবে:</b> গিয়ার অনুপাত, পরিধি আর গতির সম্পর্ক।</p><ul><li>এক পাক প্যাডেল করলে সামনের চাকতি যত দাঁত সরায়, চেইন পেছনের চাকতিকে ঠিক তত দাঁত ঘোরায়।</li><li>পেছনের চাকা ঘোরে = সামনের দাঁত ÷ পেছনের দাঁত পাক। যেমন ৪৪ ÷ ১১ = ৪ পাক!</li><li>এক প্যাডেলে দূরত্ব = (সামনে ÷ পেছনে) × π × চাকার ব্যাস।</li><li><b>উঁচু রাস্তায়:</b> সামনে ছোট, পেছনে বড় চাকতি — প্যাডেল হালকা, কিন্তু ধীরে। <b>সমান রাস্তায়:</b> উল্টোটা — ভারী, কিন্তু দ্রুত।</li></ul>',
  helpEn: '<p>Gear ratios, circumference and speed.</p><ul><li>The chain moves the same number of teeth on both sprockets.</li><li>Rear-wheel turns per pedal turn = front teeth ÷ rear teeth (44 ÷ 11 = 4 turns!).</li><li>Distance per pedal turn = (front ÷ rear) × π × wheel diameter.</li><li><b>Uphill:</b> small front, big rear — easy but slow. <b>Flat road:</b> the opposite — harder but fast.</li></ul>',
  mount(root, U) {
    const t = U.t; let F = 44, R = 16, D = .66, cad = 60, ang = 0, raf, last = performance.now();
    root.innerHTML = '<svg class="fig" viewBox="0 0 640 300" id="bg" style="max-width:720px"></svg><div class="row" id="bgS"></div><div class="box" id="bgO" style="font-size:18px"></div>';
    const svg = root.querySelector('#bg');
    const gear = (x, y, n, a, col) => { const rr = n * 1.05; let p = ''; for (let i = 0; i < n; i++) { const q = a + i * 2 * Math.PI / n; p += `<circle cx="${x + (rr + 2) * Math.cos(q)}" cy="${y + (rr + 2) * Math.sin(q)}" r="2.2" fill="${col}"/>`; } return `<circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${col}" stroke-width="4"/>${p}<path d="M${x} ${y}L${x + rr * Math.cos(a)} ${y + rr * Math.sin(a)}" stroke="${col}" stroke-width="3"/>`; };
    function draw() {
      const ratio = F / R, wa = ang * ratio, cx = 260, rx = 470, y = 200, W = 85;
      let h = `<circle cx="${rx}" cy="${y}" r="${W}" fill="none" stroke="#1d2340" stroke-width="7"/><circle cx="110" cy="${y}" r="${W}" fill="none" stroke="#1d2340" stroke-width="7"/>`;
      for (let i = 0; i < 12; i++) { const q = wa + i * Math.PI / 6; h += `<path d="M${rx} ${y}L${rx + W * Math.cos(q)} ${y + W * Math.sin(q)}" stroke="#adb5bd" stroke-width="1.5"/>`; const q2 = wa + i * Math.PI / 6; h += `<path d="M110 ${y}L${110 + W * Math.cos(q2)} ${y + W * Math.sin(q2)}" stroke="#adb5bd" stroke-width="1.5"/>`; }
      h += `<path d="M${rx} ${y}L360 90L${cx} ${y}L200 90M110 ${y}L190 80H230M360 90L330 70" stroke="#1c7ed6" stroke-width="7" stroke-linecap="round" fill="none"/>`;
      const fr = F * 1.05 + 2, rr = R * 1.05 + 2;
      h += `<path d="M${cx} ${y - fr}L${rx} ${y - rr}M${cx} ${y + fr}L${rx} ${y + rr}" stroke="#495057" stroke-width="3" stroke-dasharray="4 3"/>`;
      h += gear(cx, y, F, ang, '#e8590c') + gear(rx, y, R, wa, '#7048e8');
      h += `<path d="M${cx} ${y}L${cx + 40 * Math.cos(ang)} ${y + 40 * Math.sin(ang)}" stroke="#1d2340" stroke-width="6" stroke-linecap="round"/><rect x="${cx + 40 * Math.cos(ang) - 12}" y="${y + 40 * Math.sin(ang) - 4}" width="24" height="8" rx="3" fill="#1d2340"/>`;
      svg.innerHTML = h;
      const dist = ratio * Math.PI * D, sp = dist * cad * 60 / 1000;
      root.querySelector('#bgO').innerHTML = `<div class="kv"><span>${t('গিয়ার অনুপাত', 'Gear ratio')} ${U.bn(F)} ÷ ${U.bn(R)}</span><b>${U.num(ratio, 2)} ${t('পাক', 'turns')}</b><span>${t('এক প্যাডেলে দূরত্ব', 'Distance per pedal turn')}</span><b>${U.num(ratio, 2)} × π × ${U.num(D, 2)} = <span style="color:#e8590c">${U.num(dist, 2)} m</span></b><span>${t('গতি', 'Speed')} (${U.bn(cad)} ${t('প্যাডেল/মিনিট', 'rpm')})</span><b style="font-size:22px;color:#1c7ed6">${U.num(sp, 1)} km/h</b></div><p class="hint">${ratio < 2 ? t('🏔️ হালকা গিয়ার — চড়াই ওঠার জন্য ভালো', '🏔️ Easy gear — good for climbing') : ratio > 3 ? t('🏁 ভারী গিয়ার — সমান রাস্তায় দ্রুত', '🏁 Hard gear — fast on the flat') : t('🚲 মাঝারি গিয়ার', '🚲 Medium gear')}</p>`;
    }
    const loop = now => { if (!svg.isConnected) return; const dt = Math.min(.05, (now - last) / 1000); last = now; ang += dt * cad / 60 * 2 * Math.PI * .5; draw(); raf = requestAnimationFrame(loop); };
    root.querySelector('#bgS').append(U.slider(t('সামনের দাঁত', 'Front teeth'), 22, 52, F, 1, v => { F = v; }), U.slider(t('পেছনের দাঁত', 'Rear teeth'), 11, 34, R, 1, v => { R = v; }), U.slider(t('প্যাডেল/মিনিট', 'Pedal rpm'), 20, 110, cad, 5, v => { cad = v; }), U.slider(t('চাকার ব্যাস (m)', 'Wheel diameter (m)'), .4, .75, D, .01, v => { D = v; }, v => U.num(v, 2)));
    raf = requestAnimationFrame(loop);
  }
});
