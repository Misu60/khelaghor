// দেখা হওয়ার অঙ্ক (相遇问题 / 行程问题) — দূরত্ব = গতি × সময়
Lab.register({
  id: 'meeting', order: 71, name: 'কখন দেখা হবে?', en: 'Meeting problem', zh: '相遇问题 · 行程问题', cat: 'problem', grades: [4, 5, 6],
  desc: 'দুই গাড়ি মুখোমুখি — কখন মিলবে',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 44h56" stroke="#1d2340" stroke-width="3" stroke-dasharray="6 4"/><rect x="4" y="30" width="18" height="10" rx="3" fill="#e03131"/><circle cx="8" cy="42" r="3"/><circle cx="18" cy="42" r="3"/><rect x="42" y="30" width="18" height="10" rx="3" fill="#1c7ed6"/><circle cx="46" cy="42" r="3"/><circle cx="56" cy="42" r="3"/><path d="M26 34h10M30 30l6 4-6 4" stroke="#2b8a3e" stroke-width="2" fill="none"/></svg>',
  help: '<p><b>কী শিখবে:</b> দূরত্ব = গতি × সময়। দুজন মুখোমুখি চললে প্রতি ঘণ্টায় তাদের মাঝের দূরত্ব কমে দুজনের গতির যোগফল পরিমাণ। তাই দেখা হওয়ার সময় = মোট দূরত্ব ÷ (গতি১ + গতি২)।</p><ul><li>দূরত্ব আর দুই গাড়ির গতি বদলাও, তারপর “চালাও”।</li><li>“একই দিকে” মোডে পেছনের গাড়ি সামনেরটাকে ধরে — সময় = দূরত্ব ÷ (গতির পার্থক্য)।</li></ul>',
  mount(root, U) {
    let D = 300, v1 = 60, v2 = 40, t = 0, run = false, raf, last, same = false;
    root.innerHTML = '<div class="row" id="mtM"></div><div id="mtS"></div><svg class="fig" viewBox="0 0 680 220" id="mt"></svg><div class="row" id="mtC"></div><div class="box" id="mtI" style="font-size:19px"></div><div id="mtQ"></div>';
    const svg = root.querySelector('#mt'), X0 = 50, X1 = 630;
    const meetT = () => same ? (v1 > v2 ? D / (v1 - v2) : Infinity) : D / (v1 + v2);
    const car = (x, col, flip) => `<g transform="translate(${x} 120) scale(${flip ? -1 : 1} 1)"><rect x="-30" y="-26" width="60" height="22" rx="6" fill="${col}"/><rect x="-18" y="-40" width="34" height="16" rx="5" fill="${col}"/><rect x="-12" y="-36" width="10" height="9" fill="#d0ebff"/><rect x="2" y="-36" width="10" height="9" fill="#d0ebff"/><circle cx="-16" cy="-2" r="8" fill="#1d2340"/><circle cx="16" cy="-2" r="8" fill="#1d2340"/></g>`;
    function draw() {
      const T = meetT(), tt = Math.min(t, T), k = (X1 - X0) / (same ? D + v2 * Math.min(T, 20) : D);
      const xa = X0 + v1 * tt * k, xb = same ? X0 + (D + v2 * tt) * k : X1 - v2 * tt * k;
      svg.innerHTML = `<rect x="0" y="120" width="680" height="40" fill="#495057"/><path d="M0 140H680" stroke="#fff" stroke-width="3" stroke-dasharray="20 14"/>` +
        `<text x="${X0}" y="190" text-anchor="middle" font-size="15" fill="var(--ink)">${U.t('ক', 'A')}</text><text x="${same ? X0 + D * k : X1}" y="190" text-anchor="middle" font-size="15" fill="var(--ink)">${U.t('খ', 'B')}</text>` +
        `<path d="M${X0} 200H${same ? X0 + D * k : X1}" stroke="var(--ink)" stroke-width="2" marker-end="url(#a)"/><text x="${(X0 + (same ? X0 + D * k : X1)) / 2}" y="214" text-anchor="middle" font-size="14" fill="var(--ink)">${U.bn(D)} কিমি</text>` +
        car(xa, '#e03131', false) + car(xb, '#1c7ed6', !same) +
        `<text x="${xa}" y="60" text-anchor="middle" font-size="14" font-weight="700" fill="#e03131">${U.bn(Math.round(v1 * tt))} কিমি</text><text x="${xb}" y="60" text-anchor="middle" font-size="14" font-weight="700" fill="#1c7ed6">${U.bn(Math.round(v2 * tt))} কিমি</text>`;
      root.querySelector('#mtI').innerHTML = `সময়: <b>${U.bn(tt.toFixed(1))}</b> ঘণ্টা · মাঝের দূরত্ব: <b>${U.bn(Math.max(0, Math.round(same ? D - (v1 - v2) * tt : D - (v1 + v2) * tt)))}</b> কিমি` + (t >= T ? `<br><b style="color:var(--ok)">দেখা হলো!</b> ${same ? `${U.bn(D)} ÷ (${U.bn(v1)} − ${U.bn(v2)})` : `${U.bn(D)} ÷ (${U.bn(v1)} + ${U.bn(v2)})`} = ${U.bn(+T.toFixed(2))} ঘণ্টা` : '') + (same && v1 <= v2 ? '<br><span style="color:#e03131">লাল গাড়ি ধীর — কখনো ধরতে পারবে না!</span>' : '');
    }
    function go() { if (run) return; t = 0; run = true; last = performance.now(); Snd.play('whoosh'); const T = meetT(); const step = now => { if (!svg.isConnected) { run = false; return; } t += (now - last) / 1000 * Math.max(.5, (isFinite(T) ? T : 6) / 4); last = now; if (Math.floor(t * 4) !== Math.floor((t - .02) * 4)) Snd.play('step', 1.2); if (t >= T || t > 30) { t = isFinite(T) ? T : t; run = false; draw(); if (isFinite(T)) U.good('দেখা হয়ে গেল! 🤝'); return; } draw(); raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
    root.querySelector('#mtS').append(U.slider('দূরত্ব (কিমি)', 60, 600, D, 20, v => { D = v; t = 0; draw(); }), U.slider('লাল গাড়ির গতি', 10, 120, v1, 5, v => { v1 = v; t = 0; draw(); }), U.slider('নীল গাড়ির গতি', 10, 120, v2, 5, v => { v2 = v; t = 0; draw(); }));
    root.querySelector('#mtM').append(U.seg([['meet', 'মুখোমুখি'], ['chase', 'একই দিকে (ধাওয়া)']], 'meet', m => { same = m === 'chase'; t = 0; draw(); }));
    root.querySelector('#mtC').append(U.btn('▶ চালাও', go, 'pri'), U.btn('আগে নিজে হিসাব করো', () => { const q = root.querySelector('#mtQ'); q.innerHTML = ''; const T = meetT(); if (!isFinite(T)) { U.bad('এই অবস্থায় দেখা হবে না'); return; } U.ask(q, 'কত ঘণ্টা পর দেখা হবে? (দশমিক চলবে)', Math.round(T * 100) / 100, () => { q.innerHTML = ''; go(); }); }));
    draw();
    return () => cancelAnimationFrame(raf);
  }
});
