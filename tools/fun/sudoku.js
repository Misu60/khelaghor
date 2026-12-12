// সুডোকু (数独) — ৪×৪ ফলের সুডোকু থেকে ৯×৯ পর্যন্ত
Lab.register({
  id: 'sudoku', order: 87, name: 'সুডোকু', en: 'Sudoku', zh: '数独乐园', cat: 'puzzle', grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  desc: 'প্রতি সারি, কলাম আর বাক্সে প্রতিটা একবার', descEn: 'Each row, column and box gets every symbol once',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="4" fill="#fff" stroke="#ae3ec9" stroke-width="3"/><path d="M32 6v52M6 32h52" stroke="#ae3ec9" stroke-width="3"/><path d="M19 6v52M45 6v52M6 19h52M6 45h52" stroke="#dee2e6" stroke-width="1.5"/><text x="12" y="28" font-size="11" font-weight="800">1</text><text x="38" y="15" font-size="11" font-weight="800" fill="#ae3ec9">3</text><text x="25" y="54" font-size="11" font-weight="800">2</text><text x="50" y="41" font-size="11" font-weight="800" fill="#ae3ec9">4</text></svg>',
  help: '<p><b>কী শিখবে:</b> যুক্তি দিয়ে বাদ দেওয়া (এলিমিনেশন), ধৈর্য আর মনোযোগ।</p><ul><li><b>নিয়ম:</b> প্রতিটা সারি, প্রতিটা কলাম আর প্রতিটা মোটা দাগের বাক্সে প্রতিটা সংখ্যা (বা ফল) ঠিক একবার।</li><li>খালি ঘরে চাপো, তারপর নিচ থেকে সংখ্যা বাছো। একই সারি/কলাম/বাক্সে মিল থাকলে লাল দেখাবে।</li><li>ছোটরা ৪×৪ ফলের সুডোকু দিয়ে শুরু করো, তারপর ৬×৬, শেষে ৯×৯।</li><li><b>কৌশল:</b> যে সারিতে একটাই ঘর খালি, আগে সেটা ভরো। তারপর খোঁজো কোন ঘরে মাত্র একটা সংখ্যাই বসতে পারে।</li></ul>',
  helpEn: '<p>Logical elimination, patience and focus.</p><ul><li><b>Rule:</b> every row, column and thick-bordered box contains each number (or fruit) exactly once.</li><li>Tap an empty cell, then pick a number below. Clashes in the same row, column or box turn red.</li><li>Start with 4×4 fruit sudoku, then 6×6, then 9×9.</li><li><b>Tip:</b> fill rows with only one gap first, then look for cells where only one number fits.</li></ul>',
  mount(root, U) {
    const t = U.t, FR = ['🍎', '🍌', '🍇', '🍊']; let n = 4, bR = 2, bC = 2, fruit = true, g = [], fix = [], cur = -1, diff = 1, moves = 0;
    root.innerHTML = '<div class="row" id="sdS"></div><div class="row" id="sdD"></div><div id="sdG" class="sdk"></div><div id="sdP" class="row" style="justify-content:center"></div><div class="row" id="sdB" style="justify-content:center"></div><div class="hint" id="sdI" style="text-align:center"></div>';
    const G = root.querySelector('#sdG'), Pd = root.querySelector('#sdP');
    root.querySelector('#sdS').append(U.seg([['f', t('🍎 ৪×৪ ফল', '🍎 4×4 fruit')], ['4', '৪×৪'], ['6', '৬×৬'], ['9', '৯×৯']].map(([v, l]) => [v, U.lang === 'en' ? l.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)) : l]), 'f', v => { fruit = v === 'f'; n = fruit ? 4 : +v; [bR, bC] = n === 4 ? [2, 2] : n === 6 ? [2, 3] : [3, 3]; newQ(); }));
    root.querySelector('#sdD').append(U.seg([[1, t('সহজ', 'Easy')], [2, t('মাঝারি', 'Medium')], [3, t('কঠিন', 'Hard')]], 1, v => { diff = +v; newQ(); }));
    const sym = v => v ? (fruit ? FR[v - 1] : U.bn(v)) : '';
    function gen() {
      const base = (r, c) => (bC * (r % bR) + Math.floor(r / bR) + c) % n;
      const grp = (k, sz) => U.shuffle(Array.from({ length: n / sz }, (_, i) => i)).flatMap(b => U.shuffle(Array.from({ length: sz }, (_, i) => b * sz + i)));
      const rows = grp(n, bR), cols = grp(n, bC), lab = U.shuffle(Array.from({ length: n }, (_, i) => i + 1));
      return Array.from({ length: n * n }, (_, k) => lab[base(rows[Math.floor(k / n)], cols[k % n])]);
    }
    function newQ() {
      const sol = gen(), keep = { 4: [.55, .45, .35], 6: [.55, .45, .38], 9: [.55, .45, .38] }[n][diff - 1];
      g = sol.map(v => Math.random() < keep ? v : 0); fix = g.map(v => v > 0); cur = g.indexOf(0); moves = 0; Snd.play('whoosh'); draw();
    }
    const box = k => Math.floor(Math.floor(k / n) / bR) * bR + Math.floor((k % n) / bC);
    const clash = k => g[k] && g.some((v, j) => j !== k && v === g[k] && (Math.floor(j / n) === Math.floor(k / n) || j % n === k % n || box(j) === box(k)));
    function draw() {
      G.style.gridTemplateColumns = `repeat(${n},1fr)`; G.style.maxWidth = n === 9 ? '460px' : n === 6 ? '400px' : '320px';
      G.innerHTML = g.map((v, k) => { const r = Math.floor(k / n), c = k % n, same = cur >= 0 && (Math.floor(cur / n) === r || cur % n === c || box(cur) === box(k)); return `<button data-k="${k}" class="${fix[k] ? 'fix' : ''} ${k === cur ? 'cur' : same ? 'same' : ''} ${clash(k) ? 'bad' : ''}" style="${c % bC === bC - 1 && c < n - 1 ? 'border-right:3px solid var(--ink);' : ''}${r % bR === bR - 1 && r < n - 1 ? 'border-bottom:3px solid var(--ink);' : ''}font-size:${n === 9 ? 18 : 24}px">${sym(v)}</button>`; }).join('');
      Pd.innerHTML = Array.from({ length: n }, (_, i) => `<button class="btn" data-v="${i + 1}" style="font-size:22px;min-width:48px">${sym(i + 1)}</button>`).join('') + `<button class="btn" data-v="0">⌫</button>`;
      const left = g.filter(v => !v).length; root.querySelector('#sdI').innerHTML = t(`খালি ঘর: ${U.bn(left)} · চাল: ${U.bn(moves)}`, `Empty cells: ${left} · Moves: ${moves}`);
    }
    G.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; cur = +b.dataset.k; Snd.play('tick'); draw(); });
    Pd.addEventListener('click', e => {
      const b = e.target.closest('[data-v]'); if (!b || cur < 0 || fix[cur]) return; g[cur] = +b.dataset.v; moves++;
      if (clash(cur)) Snd.play('bad'); else Snd.play(g[cur] ? 'pop' : 'slide');
      if (!g.includes(0) && !g.some((_, k) => clash(k))) { draw(); return U.win(t('সুডোকু শেষ! 🧠', 'Sudoku solved! 🧠')); }
      if (g[cur] && !clash(cur)) { const nx = g.findIndex((v, k) => !v && k > cur); cur = nx >= 0 ? nx : g.indexOf(0); }
      draw();
    });
    root.querySelector('#sdB').append(U.btn(t('ভুলগুলো মুছো', 'Clear mistakes'), () => { g = g.map((v, k) => !fix[k] && clash(k) ? 0 : v); Snd.play('slide'); draw(); }), U.btn(t('নতুন ধাঁধা', 'New puzzle'), newQ, 'pri'));
    newQ();
  }
});
