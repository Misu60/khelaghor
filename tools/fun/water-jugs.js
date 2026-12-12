// পানির মগের ধাঁধা (水桶问题) — ৩ আর ৫ লিটারের মগে ৪ লিটার মাপো
Lab.register({
  id: 'water-jugs', order: 90, name: 'পানির মগের ধাঁধা', en: 'Water jug puzzle', zh: '水桶问题', cat: 'puzzle', grades: [4, 5, 6, 7, 8, 9, 10],
  desc: 'দাগ ছাড়া দুটো মগ দিয়ে ঠিক মাপের পানি বের করো', descEn: 'Measure an exact amount with two unmarked jugs',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 20h20v36H6z" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="3"/><path d="M6 40h20v16H6z" fill="#4dabf7"/><path d="M34 8h24v48H34z" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="3"/><path d="M34 26h24v30H34z" fill="#4dabf7"/><text x="16" y="16" text-anchor="middle" font-size="10" font-weight="800">3L</text><text x="46" y="6" text-anchor="middle" font-size="9" font-weight="800">5L</text></svg>',
  help: '<p><b>কী শিখবে:</b> পরিকল্পনা আর যুক্তি। মগে কোনো দাগ নেই, তাই শুধু “পুরো ভরা” বা “পুরো খালি” জানা যায়।</p><ul><li>যা করতে পারো: কল থেকে মগ ভরো, মগ খালি করো, এক মগ থেকে আরেক মগে ঢালো (যতক্ষণ না একটা খালি বা অন্যটা ভরা হয়)।</li><li>লক্ষ্যের মাপ যেকোনো একটা মগে এলেই জিতবে।</li><li>কৌশল: বড় মগ ভরে ছোটটায় ঢালো, ছোটটা খালি করো, আবার ঢালো…</li><li>কম্পিউটার এমন ধাঁধা “BFS” নামের খোঁজার পদ্ধতিতে সবচেয়ে কম চালে সমাধান করে — নিচে সেই সংখ্যা দেখাবে।</li></ul>',
  helpEn: '<p>Planning and logic. The jugs have no markings, so you only know “full” or “empty”.</p><ul><li>You can fill a jug from the tap, empty it, or pour one into the other (until one is empty or the other is full).</li><li>Get the target amount in either jug to win.</li><li>Tip: fill the big jug, pour into the small one, empty the small one, pour again…</li><li>A computer solves this with a search called BFS — the minimum number of steps is shown.</li></ul>',
  mount(root, U) {
    const t = U.t, PZ = [[3, 5, 4], [4, 9, 6], [5, 7, 6], [3, 7, 5], [6, 11, 8], [7, 10, 2]]; let pi = 0, A, B, T, a, b, moves, wa = 0, wb = 0, raf;
    root.innerHTML = '<div id="wjP"></div><div class="box" id="wjQ" style="font-size:19px"></div><svg class="fig" viewBox="0 0 640 300" id="wj" style="max-width:620px"></svg><div class="row" id="wjB" style="justify-content:center"></div>';
    const svg = root.querySelector('#wj');
    root.querySelector('#wjP').append(U.seg(PZ.map(([x, y, z], i) => [i, `${U.bn(x)}+${U.bn(y)}→${U.bn(z)}`]), 0, v => { pi = +v; load(); }));
    function bfs() { const seen = new Set(['0,0']); let q = [[0, 0, 0]]; while (q.length) { const [x, y, d] = q.shift(); if (x === T || y === T) return d; const nx = [[A, y], [x, B], [0, y], [x, 0], [x - Math.min(x, B - y), y + Math.min(x, B - y)], [x + Math.min(y, A - x), y - Math.min(y, A - x)]]; for (const [p, r] of nx) { const k = p + ',' + r; if (!seen.has(k)) { seen.add(k); q.push([p, r, d + 1]); } } } return -1; }
    let best;
    function load() { [A, B, T] = PZ[pi]; a = b = 0; wa = wb = 0; moves = 0; best = bfs(); draw(); }
    function draw() {
      const jug = (x, cap, w, lab, cx) => { const u = 200 / B, H = cap * u, y0 = 260 - H, lvl = w * u; return `<path d="M${x} ${y0}V260H${x + 110}V${y0}" fill="#f8f9fa" stroke="#1c7ed6" stroke-width="4"/><rect x="${x + 2}" y="${260 - lvl}" width="106" height="${lvl}" fill="#4dabf7" opacity=".85"/><text x="${x + 55}" y="${y0 - 12}" text-anchor="middle" font-weight="800" font-size="18">${lab} (${U.bn(cap)} L)</text><text x="${x + 55}" y="${250 - Math.max(lvl, 0) + (lvl > 30 ? 28 : 0)}" text-anchor="middle" font-weight="900" font-size="24" fill="${lvl > 30 ? '#fff' : '#1c7ed6'}">${U.num(w, 0)} L</text>`; };
      svg.innerHTML = `<path d="M40 30h80v20h-20v20" stroke="#868e96" stroke-width="8" fill="none"/><text x="60" y="24" font-size="13" fill="var(--mute)">${t('কল', 'Tap')}</text>` + jug(170, A, wa, t('মগ ক', 'Jug A')) + jug(360, B, wb, t('মগ খ', 'Jug B'));
      root.querySelector('#wjQ').innerHTML = t(`<b>${U.bn(T)} লিটার</b> পানি মেপে বের করো। চাল: <b>${U.bn(moves)}</b> · সবচেয়ে কম: ${U.bn(best)}`, `Measure exactly <b>${T} litres</b>. Moves: <b>${moves}</b> · Minimum: ${best}`);
    }
    function act(f) { f(); moves++; Snd.play('water'); cancelAnimationFrame(raf); const step = () => { if (!svg.isConnected) return; wa += (a - wa) * .2; wb += (b - wb) * .2; draw(); if (Math.abs(a - wa) + Math.abs(b - wb) > .02) raf = requestAnimationFrame(step); else { wa = a; wb = b; draw(); if (a === T || b === T) U.win(moves <= best ? t(`নিখুঁত! মাত্র ${U.bn(moves)} চালে`, `Perfect! Only ${moves} moves`) : t(`পেরেছ! ${U.bn(moves)} চাল (${U.bn(best)} চালেও সম্ভব)`, `Done in ${moves} moves (${best} is possible)`)); } }; step(); }
    root.querySelector('#wjB').append(
      U.btn(t('ক ভরো', 'Fill A'), () => act(() => a = A)), U.btn(t('খ ভরো', 'Fill B'), () => act(() => b = B)),
      U.btn(t('ক খালি', 'Empty A'), () => act(() => a = 0)), U.btn(t('খ খালি', 'Empty B'), () => act(() => b = 0)),
      U.btn(t('ক → খ ঢালো', 'Pour A → B'), () => act(() => { const m = Math.min(a, B - b); a -= m; b += m; }), 'pri'), U.btn(t('খ → ক ঢালো', 'Pour B → A'), () => act(() => { const m = Math.min(b, A - a); b -= m; a += m; }), 'pri'),
      U.btn(t('আবার শুরু', 'Restart'), load));
    load();
  }
});
