// নোনোগ্রাম / পিক্সেল ছবি (数织像素画) — সারি-কলামের সংকেত দেখে লুকানো ছবি আঁকো
Lab.register({
  id: 'nonogram', order: 88, name: 'লুকানো পিক্সেল ছবি', en: 'Nonogram pixel art', zh: '数织像素画', cat: 'puzzle', grades: [3, 4, 5, 6, 7, 8, 9, 10],
  desc: 'সংখ্যার সংকেত মেনে ঘর রাঙাও — ছবি বেরিয়ে আসবে', descEn: 'Colour cells by the number clues to reveal a picture',
  icon: '<svg viewBox="0 0 64 64"><rect x="18" y="18" width="40" height="40" fill="#fff" stroke="#1d2340" stroke-width="2"/><path d="M28 18v40M38 18v40M48 18v40M18 28h40M18 38h40M18 48h40" stroke="#ced4da"/><rect x="28" y="18" width="10" height="10" fill="#ae3ec9"/><rect x="18" y="28" width="30" height="10" fill="#ae3ec9"/><rect x="28" y="38" width="10" height="20" fill="#ae3ec9"/><text x="10" y="36" font-size="9" font-weight="800">3</text><text x="30" y="12" font-size="9" font-weight="800">4</text></svg>',
  help: '<p><b>কী শিখবে:</b> যুক্তি, গণনা আর ধৈর্য। জাপানে আবিষ্কৃত এই ধাঁধা সারা বিশ্বে জনপ্রিয়।</p><ul><li>প্রতিটা সারির বাঁ পাশে আর কলামের ওপরে সংখ্যা আছে। “৩ ১” মানে ওই সারিতে প্রথমে টানা ৩টা রঙিন ঘর, তারপর অন্তত একটা ফাঁকা, তারপর ১টা রঙিন ঘর।</li><li>■ মোডে চাপলে ঘর রঙিন হয়। ✕ মোডে চাপলে “এখানে রঙ নেই” চিহ্ন দেওয়া যায়।</li><li>যে সারি/কলামের সংকেত মিলে গেছে, তার সংখ্যা সবুজ হয়।</li><li><b>কৌশল:</b> আগে বড় সংখ্যাগুলো দেখো — ৫×৫ ছবিতে “৫” মানে পুরো সারি রঙিন!</li></ul>',
  helpEn: '<p>Logic, counting and patience — a puzzle invented in Japan and loved worldwide.</p><ul><li>Each row and column has number clues. “3 1” means a run of 3 filled cells, at least one gap, then 1 filled cell.</li><li>In ■ mode a tap fills a cell; in ✕ mode it marks a cell as empty.</li><li>Clues turn green when that row or column is satisfied.</li><li><b>Tip:</b> start with the biggest numbers — in a 5×5 grid, “5” fills the whole row!</li></ul>',
  mount(root, U) {
    const t = U.t;
    const PICS = [
      ['❤️', t('হৃদয়', 'Heart'), ['.#.#.', '#####', '#####', '.###.', '..#..']],
      ['➕', t('যোগ চিহ্ন', 'Plus'), ['..#..', '..#..', '#####', '..#..', '..#..']],
      ['⬆️', t('তীর', 'Arrow'), ['..#..', '.###.', '#.#.#', '..#..', '..#..']],
      ['⭐', t('তারা', 'Star'), ['..#..', '.###.', '#####', '.###.', '.#.#.']],
      ['🏠', t('বাড়ি', 'House'), ['...##...', '..####..', '.######.', '########', '.#....#.', '.#.##.#.', '.#.##.#.', '.######.']],
      ['🌳', t('গাছ', 'Tree'), ['...##...', '..####..', '.######.', '########', '.######.', '...##...', '...##...', '..####..']],
      ['⛵', t('নৌকা', 'Boat'), ['...#....', '...##...', '...###..', '...####.', '...#....', '########', '.######.', '..####..']],
      ['🙂', t('হাসিমুখ', 'Smiley'), ['.######.', '#......#', '#.#..#.#', '#......#', '#.#..#.#', '#..##..#', '#......#', '.######.']]
    ];
    let pi = 0, sol, n, st, mode = 1;
    root.innerHTML = '<div class="row" id="ngP"></div><div class="row" id="ngM"></div><div id="ngW" style="overflow-x:auto"><table class="ngT" id="ngG"></table></div><div class="row" id="ngB" style="justify-content:center"></div>';
    const Tb = root.querySelector('#ngG');
    root.querySelector('#ngP').append(U.seg(PICS.map((p, i) => [i, (i < 4 ? '৫×৫' : '৮×৮').replace(/[৫৮]/g, d => U.lang === 'en' ? '০১২৩৪৫৬৭৮৯'.indexOf(d) : d) + ' #' + U.bn(i < 4 ? i + 1 : i - 3)]), 0, v => { pi = +v; load(); }));
    root.querySelector('#ngM').append(U.seg([[1, t('■ রঙ করো', '■ Fill')], [2, t('✕ ফাঁকা চিহ্ন', '✕ Mark empty')]], 1, v => { mode = +v; }));
    const runs = a => { const r = []; let c = 0; a.forEach(x => { if (x) c++; else if (c) { r.push(c); c = 0; } }); if (c) r.push(c); return r.length ? r : [0]; };
    const rowOf = (A, i) => A.slice(i * n, i * n + n), colOf = (A, j) => Array.from({ length: n }, (_, i) => A[i * n + j]);
    const same = (a, b) => a.join() === b.join();
    function load() { sol = PICS[pi][2].join('').split('').map(c => c === '#' ? 1 : 0); n = PICS[pi][2].length; st = Array(n * n).fill(0); Snd.play('whoosh'); draw(); }
    function draw() {
      const filled = st.map(v => v === 1 ? 1 : 0), cs = 'min(9vw,' + (n === 5 ? 52 : 40) + 'px)';
      let h = '<tr><td></td>' + Array.from({ length: n }, (_, j) => `<th class="cl ${same(runs(colOf(filled, j)), runs(colOf(sol, j))) ? 'ok' : ''}">${runs(colOf(sol, j)).map(U.bn).join('<br>')}</th>`).join('') + '</tr>';
      for (let i = 0; i < n; i++) h += `<tr><th class="rl ${same(runs(rowOf(filled, i)), runs(rowOf(sol, i))) ? 'ok' : ''}">${runs(rowOf(sol, i)).map(U.bn).join('&nbsp;&nbsp;')}</th>` + Array.from({ length: n }, (_, j) => { const k = i * n + j; return `<td data-k="${k}" class="c${st[k]}" style="width:${cs};height:${cs}">${st[k] === 2 ? '✕' : ''}</td>`; }).join('') + '</tr>';
      Tb.innerHTML = h;
    }
    let painting = null;
    const apply = k => { if (st[k] === painting) return; st[k] = painting; Snd.play(painting === 1 ? 'pop' : 'tick'); draw(); check(); };
    Tb.addEventListener('pointerdown', e => { const c = e.target.closest('[data-k]'); if (!c) return; e.preventDefault(); const k = +c.dataset.k; painting = st[k] === mode ? 0 : mode; apply(k); });
    Tb.addEventListener('pointermove', e => { if (painting === null) return; const el = document.elementFromPoint(e.clientX, e.clientY), c = el && el.closest && el.closest('[data-k]'); if (c && Tb.contains(c)) apply(+c.dataset.k); });
    const stop = () => { painting = null; }; addEventListener('pointerup', stop); addEventListener('pointercancel', stop);
    function check() {
      const filled = st.map(v => v === 1 ? 1 : 0);
      for (let i = 0; i < n; i++) if (!same(runs(rowOf(filled, i)), runs(rowOf(sol, i))) || !same(runs(colOf(filled, i)), runs(colOf(sol, i)))) return;
      painting = null; Tb.classList.add('done'); setTimeout(() => Tb.classList.remove('done'), 1500);
      U.win(t(`ছবিটা হলো ${PICS[pi][0]} ${PICS[pi][1]}!`, `It’s a ${PICS[pi][1]} ${PICS[pi][0]}!`));
    }
    root.querySelector('#ngB').append(U.btn(t('সব মুছো', 'Clear'), () => { st.fill(0); draw(); }), U.btn(t('একটা সূত্র দাও', 'Give a hint'), () => { const k = sol.findIndex((v, k) => (v === 1) !== (st[k] === 1)); if (k < 0) return; st[k] = sol[k] ? 1 : 2; Snd.play('magic'); draw(); check(); }), U.btn(t('পরের ছবি', 'Next picture'), () => { pi = (pi + 1) % PICS.length; root.querySelector('#ngP [data-v="' + pi + '"]').click(); }, 'pri'));
    load();
  }
});
