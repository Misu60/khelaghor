// পদার্থের অবস্থা — কঠিন, তরল, গ্যাস (পানির উদাহরণ)
Lab.register({
  id: 'states-of-matter', order: 331, name: 'পদার্থের তিন অবস্থা', en: 'States of matter', zh: '物质的三态', cat: 'gas', grades: [5, 6, 7, 8, 9],
  desc: 'বরফ গলে পানি, পানি ফুটে বাষ্প',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="22" width="16" height="16" fill="#d0ebff" stroke="#1c7ed6" stroke-width="2"/><path d="M24 40q8-10 16 0v14H24z" fill="#74c0fc"/><g fill="#adb5bd"><circle cx="50" cy="20" r="5"/><circle cx="56" cy="30" r="4"/><circle cx="46" cy="32" r="3"/></g></svg>',
  help: '<p><b>কী শিখবে:</b> একই পানি তাপমাত্রা অনুযায়ী বরফ (কঠিন), পানি (তরল) বা বাষ্প (গ্যাস)। কণাগুলো একই, শুধু তাদের শক্তি আর দূরত্ব বদলায়।</p><ul><li>তাপ দাও বা ঠান্ডা করো — কণাগুলোর নড়াচড়া দেখো।</li><li>গলনাঙ্ক ০°সে আর স্ফুটনাঙ্কে (১০০°সে) তাপ দিলেও কিছুক্ষণ তাপমাত্রা বাড়ে না — সেই তাপ অবস্থা বদলাতে খরচ হয় (সুপ্ততাপ)। লেখচিত্রে সমতল অংশ দেখো।</li></ul>',
  mount(root, U) {
    let Q = 0, heat = 0, raf, hist = [], parts = [];
    const N = 36; for (let i = 0; i < N; i++) { const gx = i % 6, gy = Math.floor(i / 6); parts.push({ hx: 180 + gx * 26, hy: 170 + gy * 26, x: 180 + gx * 26, y: 170 + gy * 26, vx: Math.random() - .5, vy: Math.random() - .5 }); }
    // Q (তাপ) থেকে তাপমাত্রা: −৩০ থেকে শুরু; ০ ও ১০০-তে সমতল
    const temp = q => { if (q < 30) return -30 + q; if (q < 110) return 0; if (q < 210) return q - 110; if (q < 330) return 100; return 100 + (q - 330); };
    const state = q => q < 30 ? 'ice' : q < 110 ? 'melt' : q < 210 ? 'water' : q < 330 ? 'boil' : 'steam';
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 500 400" id="sm"></svg><div class="box" id="smI" style="font-size:18px"></div></div><div class="row" id="smC"></div><svg class="fig" viewBox="0 0 700 200" id="smG"></svg>';
    const svg = root.querySelector('#sm'), gsv = root.querySelector('#smG');
    const step = () => { if (!svg.isConnected) return; Q = U.clamp(Q + heat, 0, 400); const t = temp(Q), s = state(Q), liq = s === 'melt' ? (Q - 30) / 80 : s === 'ice' ? 0 : 1, gas = s === 'boil' ? (Q - 210) / 120 : s === 'steam' ? 1 : 0;
      if (heat && Math.floor(Q) % 4 === 0) hist.push([Q, t]);
      parts.forEach((p, i) => { const freeL = i / N < liq, freeG = i / N < gas, e = .4 + Math.max(0, t + 30) / 60;
        if (!freeL) { p.x = p.hx + (Math.random() - .5) * e; p.y = p.hy + (Math.random() - .5) * e; }
        else { const sp = freeG ? 3 + t / 60 : 1.2 + t / 80; p.x += p.vx * sp; p.y += p.vy * sp; const top = freeG ? 40 : 230, bot = 360; if (p.x < 60 || p.x > 440) p.vx *= -1; if (p.y < top || p.y > bot) p.vy *= -1; p.x = U.clamp(p.x, 60, 440); p.y = U.clamp(p.y, top, bot); if (!freeG) p.vy += .04; } });
      svg.innerHTML = `<path d="M50 30V370H450V30" fill="none" stroke="var(--ink)" stroke-width="5"/>` + (liq > 0 && gas < 1 ? `<rect x="53" y="${340 - 120 * (1 - gas)}" width="394" height="${27 + 120 * (1 - gas)}" fill="rgba(116,192,252,.35)"/>` : '') + `<rect x="60" y="372" width="380" height="18" fill="${heat > 0 ? '#e8590c' : heat < 0 ? '#74c0fc' : '#adb5bd'}" rx="6"/>`;
      parts.forEach((p, i) => U.svg('circle', { cx: p.x, cy: p.y, r: 9, fill: i / N < gas ? '#adb5bd' : i / N < liq ? '#1c7ed6' : '#a5d8ff', stroke: '#1d2340', 'stroke-width': 1 }, svg));
      if (heat && Math.random() < .05) Snd.play(s === 'boil' ? 'water' : 'tick', 1 + t / 200);
      const name = { ice: 'কঠিন (বরফ)', melt: 'গলছে… (কঠিন + তরল)', water: 'তরল (পানি)', boil: 'ফুটছে… (তরল + গ্যাস)', steam: 'গ্যাস (বাষ্প)' }[s];
      root.querySelector('#smI').innerHTML = `<div class="big">${U.num(t, 0)}°সে</div><b style="font-size:21px">${name}</b><p>${s === 'ice' ? 'কণাগুলো নির্দিষ্ট জায়গায় বসে শুধু কাঁপে — তাই কঠিনের আকার নির্দিষ্ট।' : s === 'water' ? 'কণাগুলো একে অপরের গা ঘেঁষে গড়িয়ে চলে — তরল পাত্রের আকার নেয়।' : s === 'steam' ? 'কণাগুলো দূরে দূরে খুব দ্রুত ছোটে — গ্যাস পুরো পাত্র ভরে।' : 'তাপ দিচ্ছ কিন্তু তাপমাত্রা বাড়ছে না — সব তাপ কণার বন্ধন ভাঙতে খরচ হচ্ছে (সুপ্ততাপ)।'}</p>`;
      gsv.innerHTML = ''; const G = U.graph(gsv, { W: 700, H: 200, x0: 0, x1: 400, y0: -40, y1: 180, ystep: 40 }); G.axes(50, false); [0, 100].forEach(v => G.text(5, v + 6, U.bn(v) + '°', { 'font-size': 12, fill: 'var(--mute)' })); G.text(300, 160, 'তাপমাত্রা বনাম দেওয়া তাপ', { 'font-size': 12, fill: 'var(--mute)' });
      if (hist.length > 1) U.svg('path', { d: hist.map((p, i) => (i ? 'L' : 'M') + G.X(p[0]) + ' ' + G.Y(p[1])).join(''), fill: 'none', stroke: '#e8590c', 'stroke-width': 3 }, gsv); G.dot(Q, t, { r: 6 });
      raf = requestAnimationFrame(step); };
    root.querySelector('#smC').append(U.btn('🔥 তাপ দাও', () => { heat = .5; Snd.play('whoosh'); }, 'pri'), U.btn('❄ ঠান্ডা করো', () => { heat = -.5; Snd.play('whoosh'); }), U.btn('■ থামাও', () => { heat = 0; }), U.btn('আবার বরফ', () => { Q = 0; heat = 0; hist = []; }));
    step();
    return () => cancelAnimationFrame(raf);
  }
});
