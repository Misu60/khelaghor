// পড়ার সঙ্গী — পোমোডোরো টাইমার + লাইটনার বাক্সে ফ্ল্যাশকার্ড (স্পেসড রিপিটিশন)
Lab.register({
  id: 'study-timer', order: 640, name: 'পোমোডোরো ও লাইটনার বাক্স', en: 'Pomodoro & Leitner box', zh: '番茄钟与莱特纳盒', cat: 'study', grades: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  desc: '২৫ মিনিট মনোযোগ + নিজের ফ্ল্যাশকার্ড',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="36" r="24" fill="#ff8787"/><path d="M26 12q6 4 12 0M32 12v6" stroke="#2b8a3e" stroke-width="4" fill="none"/><path d="M32 36V22M32 36l9 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>',
  help: '<p><b>পোমোডোরো (ফ্রান্সেসকো সিরিলো, ১৯৮০-র দশক):</b> ২৫ মিনিট শুধু এক কাজ → ৫ মিনিট বিরতি। ৪ বার পর ১৫–৩০ মিনিট লম্বা বিরতি। ফোন দূরে রাখো!</p><p><b>লাইটনার বাক্স (সেবাস্টিয়ান লাইটনার, ১৯৭২):</b> ৫টা বাক্স। ঠিক বললে কার্ড পরের বাক্সে যায় (কম দেখা হয়), ভুল হলে আবার ১ নম্বরে (রোজ দেখা)। কঠিন কার্ডে বেশি সময়, সহজে কম — এটাই স্পেসড রিপিটিশন।</p><ul><li>নিজের কার্ড যোগ করো (প্রশ্ন | উত্তর)। সব কিছু শুধু তোমার ব্রাউজারে সেভ থাকে।</li><li>উত্তর দেখার আগে মনে মনে বলো — এটাই <b>অ্যাকটিভ রিকল</b>, পড়ার সবচেয়ে কার্যকর পদ্ধতি।</li></ul>',
  mount(root, U) {
    const DEF = [['H₂O কী?', 'পানি'], ['১ বাইট = কত বিট?', '৮'], ['বাংলাদেশের রাজধানী', 'ঢাকা'], ['π-এর মান (২ দশমিক)', '৩.১৪'], ['你好 মানে', 'হ্যালো (nǐ hǎo)'], ['আলোর বেগ', '৩ × ১০⁸ মি/সে'], ['DNS কী করে?', 'নাম → IP ঠিকানা'], ['কোষের শক্তিঘর', 'মাইটোকন্ড্রিয়া']];
    let cards = U.store.get('leitner') || DEF.map(([q, a]) => ({ q, a, b: 1 })), mode = 'pomo', T = 25 * 60, left = T, run = false, phase = 'work', done = +(U.store.get('pomos') || 0), raf, last = 0;
    const save = () => U.store.set('leitner', cards);
    root.innerHTML = '<div class="row" id="stM"></div><div id="stB"></div>';
    function pomo() { const B = root.querySelector('#stB'); B.innerHTML = '<div style="text-align:center"><svg viewBox="0 0 300 300" style="width:min(300px,80vw)" id="stP"></svg><div class="row" id="stC" style="justify-content:center"></div><p id="stS" style="font-size:18px"></p></div>';
      const s = B.querySelector('#stP');
      const draw = () => { s.innerHTML = ''; const f = left / T, c = phase === 'work' ? '#fa5252' : '#40c057';
        U.svg('circle', { cx: 150, cy: 160, r: 120, fill: c, opacity: .15 }, s); U.svg('circle', { cx: 150, cy: 160, r: 110, fill: 'none', stroke: 'var(--line)', 'stroke-width': 14 }, s);
        U.svg('circle', { cx: 150, cy: 160, r: 110, fill: 'none', stroke: c, 'stroke-width': 14, 'stroke-dasharray': 2 * Math.PI * 110, 'stroke-dashoffset': 2 * Math.PI * 110 * (1 - f), transform: 'rotate(-90 150 160)', 'stroke-linecap': 'round' }, s);
        U.svg('path', { d: 'M135 30q15 10 30 0M150 30v15', stroke: '#2b8a3e', 'stroke-width': 6, fill: 'none' }, s);
        const m = Math.floor(left / 60), sc = Math.floor(left % 60); const t = U.svg('text', { x: 150, y: 175, 'text-anchor': 'middle', 'font-size': 52, 'font-weight': 800, fill: 'var(--ink)', 'font-family': 'monospace' }, s); t.textContent = String(m).padStart(2, '0') + ':' + String(sc).padStart(2, '0');
        const l = U.svg('text', { x: 150, y: 210, 'text-anchor': 'middle', 'font-size': 18, fill: c, 'font-weight': 700 }, s); l.textContent = phase === 'work' ? '🍅 মনোযোগ' : '☕ বিরতি';
        B.querySelector('#stS').innerHTML = `আজ শেষ করেছো: ${'🍅'.repeat(Math.min(done, 12)) || '—'} (${U.bn(done)})`; };
      const loop = now => { if (!s.isConnected) return; if (run) { left -= (now - last) / 1000; if (Math.floor(left) !== Math.floor(left + (now - last) / 1000) && left < 4 && left > 0) Snd.play('tick');
          if (left <= 0) { Snd.play('win'); if (phase === 'work') { done++; U.store.set('pomos', done); phase = 'break'; T = (done % 4 === 0 ? 15 : 5) * 60; U.win('দারুণ! এখন বিরতি — উঠে হাঁটো, পানি খাও'); } else { phase = 'work'; T = 25 * 60; U.toast('বিরতি শেষ — আবার শুরু!'); } left = T; run = false; } }
        last = now; draw(); raf = requestAnimationFrame(loop); };
      B.querySelector('#stC').append(U.btn('▶ / ⏸', () => { run = !run; Snd.play(run ? 'magic' : 'drop'); }, 'pri'), U.btn('↺', () => { left = T; run = false; }), U.seg([['25', '২৫ মি'], ['50', '৫০ মি'], ['1', 'ডেমো ১ মি']], String(T / 60), v => { T = +v * 60; left = T; phase = 'work'; run = false; }));
      raf = requestAnimationFrame(loop); }
    function leit() { const B = root.querySelector('#stB'); let cur = null, shown = false;
      const draw = () => { const cnt = [1, 2, 3, 4, 5].map(b => cards.filter(c => c.b === b).length);
        B.innerHTML = `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;align-items:end;height:150px">${cnt.map((n, i) => `<div style="text-align:center"><div style="display:flex;flex-direction:column-reverse;gap:2px;align-items:center;min-height:90px">${'<i style="display:block;width:70%;height:6px;border-radius:2px;background:#d6336c;opacity:.8"></i>'.repeat(Math.min(n, 14))}</div><div style="background:var(--bg);border:2px solid var(--line);border-radius:8px;padding:4px"><b>বাক্স ${U.bn(i + 1)}</b><div class="hint" style="font-size:11px">${['রোজ', '২ দিনে', '৪ দিনে', 'সপ্তাহে', '২ সপ্তাহে'][i]} · ${U.bn(n)}</div></div></div>`).join('')}</div><div class="box" id="lkC" style="text-align:center;min-height:150px;font-size:24px;perspective:600px"></div><div class="row" id="lkA" style="justify-content:center"></div><details style="margin-top:10px"><summary>➕ নিজের কার্ড যোগ করো / মুছো</summary><div class="row"><input id="lkQ" placeholder="প্রশ্ন" style="flex:1;font-size:17px;padding:6px;border-radius:8px;border:2px solid var(--line)"><input id="lkAn" placeholder="উত্তর" style="flex:1;font-size:17px;padding:6px;border-radius:8px;border:2px solid var(--line)"></div><div class="row" id="lkAdd"></div></details>`;
        B.querySelector('#lkAdd').append(U.btn('যোগ করো', () => { const q = B.querySelector('#lkQ').value.trim(), a = B.querySelector('#lkAn').value.trim(); if (!q || !a) return; cards.push({ q, a, b: 1 }); save(); Snd.play('pop'); draw(); pick(); }, 'pri'), U.btn('সব বাক্স ১-এ ফেরাও', () => { cards.forEach(c => c.b = 1); save(); draw(); pick(); }), U.btn('ডিফল্টে ফেরাও', () => { cards = DEF.map(([q, a]) => ({ q, a, b: 1 })); save(); draw(); pick(); })); };
      const pick = () => { const w = cards.map(c => 1 / c.b ** 2), sum = w.reduce((a, b) => a + b, 0); let r = Math.random() * sum; cur = cards.find((c, i) => (r -= w[i]) <= 0) || cards[0]; shown = false; card(); };
      const card = () => { const C = B.querySelector('#lkC'), A = B.querySelector('#lkA'); if (!cur) { C.textContent = 'কোনো কার্ড নেই'; return; }
        C.innerHTML = `<div style="transition:transform .4s;transform:rotateX(${shown ? 360 : 0}deg)"><div class="hint" style="font-size:14px">বাক্স ${U.bn(cur.b)}</div><div>${U.esc(cur.q)}</div>${shown ? `<div style="color:#2b8a3e;font-weight:800;margin-top:10px;animation:pop .3s">${U.esc(cur.a)}</div>` : ''}</div>`; A.innerHTML = '';
        if (!shown) A.append(U.btn('🤔 মনে মনে বলেছি — উত্তর দেখাও', () => { shown = true; Snd.play('whoosh'); card(); }, 'pri'));
        else A.append(U.btn('❌ ভুল ছিল', () => { cur.b = 1; save(); Snd.play('bad'); draw(); pick(); }), U.btn('✅ ঠিক ছিল', () => { cur.b = Math.min(5, cur.b + 1); save(); Snd.play('good', 0.8 + cur.b * .1); if (cur.b === 5) U.toast('🎓 এই কার্ড প্রায় পাকা!'); draw(); pick(); }, 'pri')); };
      draw(); pick(); }
    root.querySelector('#stM').append(U.seg([['pomo', '🍅 পোমোডোরো'], ['leit', '🗃️ লাইটনার বাক্স']], mode, m => { mode = m; cancelAnimationFrame(raf); m === 'pomo' ? pomo() : leit(); }));
    pomo();
    return () => cancelAnimationFrame(raf);
  }
});
