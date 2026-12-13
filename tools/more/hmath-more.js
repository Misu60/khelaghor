// নতুন মাধ্যমিক গণিতের টুল (v1.11): অসমতা, বিপরীত অনুপাত, সদৃশ পদ, সমান্তরাল রেখার কোণ, সদৃশ ত্রিভুজ, কণিক, পরিসংখ্যান
// অনুপ্রেরণা: 不等式数轴, 反比例函数, 合并同类项, 平行线与角, 相似/全等三角形, 圆锥曲线, 方差与波动 — কোড সম্পূর্ণ নিজস্ব

// ---------------- অসমতা ও সংখ্যারেখা ----------------
Lab.register({
  id: 'inequality', order: 1021, name: 'অসমতা ও সংখ্যারেখা', en: 'Inequalities on a number line', zh: '不等式数轴', cat: 'algebra', grades: [7, 8, 9, 10],
  desc: 'অসমতা সমাধান করে সংখ্যারেখায় দেখাও', descEn: 'Solve an inequality and show it on a number line',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 40h56" stroke="#1d2340" stroke-width="3"/><circle cx="24" cy="40" r="6" fill="#fff" stroke="#c2255c" stroke-width="3"/><path d="M30 30h28" stroke="#c2255c" stroke-width="5"/><path d="M58 30l-6-5v10z" fill="#c2255c"/><text x="12" y="20" font-size="14" font-weight="800">x&gt;2</text></svg>',
  help: '<p><b>কী শিখবে:</b> অসমতা সমীকরণের মতোই সমাধান করা যায় — শুধু <b>ঋণাত্মক সংখ্যা দিয়ে গুণ বা ভাগ করলে চিহ্ন উল্টে যায়</b>। সংখ্যারেখায় &lt; বা &gt; হলে ফাঁপা বৃত্ত (সংখ্যাটা বাদ), ≤ বা ≥ হলে ভরাট বৃত্ত (সংখ্যাটা অন্তর্ভুক্ত)।</p><ul><li>অসমতাটা সমাধান করো, তারপর চিহ্ন আর সংখ্যা বেছে উত্তর দাও।</li><li>রেখায় তোমার উত্তর আঁকা হবে — “যাচাই” চাপো।</li></ul>',
  helpEn: '<p>Solve inequalities like equations — but <b>multiplying or dividing by a negative flips the sign</b>. On a number line, &lt; / &gt; use an open circle, ≤ / ≥ a filled circle.</p>',
  mount(root, U) {
    const t = U.t, OPS = ['<', '>', '≤', '≥'], FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }; let q, op = '>', v = 0, steps = false;
    root.innerHTML = '<div class="box"><div class="big" id="iqQ" style="font-size:30px"></div><div id="iqSt" class="hint"></div></div><div class="row" id="iqC"></div><svg class="fig" viewBox="0 0 640 120" id="iqS"></svg><div class="row" id="iqB"></div>';
    const svg = root.querySelector('#iqS');
    function gen() {
      let a, b, c, x0; do { a = U.rand(-5, 5); x0 = U.rand(-8, 8); b = U.rand(-9, 9); } while (!a || a === 1 && !b);
      c = a * x0 + b; const o = U.shuffle(OPS)[0], so = a < 0 ? FLIP[o] : o;
      q = { a, b, c, o, ans: [so, x0] }; steps = false; show();
    }
    const fx = (a, b) => `${a === 1 ? '' : a === -1 ? '−' : U.num(a, 0)}x${b ? (b > 0 ? ' + ' : ' − ') + U.bn(Math.abs(b)) : ''}`;
    function show() {
      root.querySelector('#iqQ').textContent = `${fx(q.a, q.b)} ${q.o} ${U.num(q.c, 0)}`;
      root.querySelector('#iqSt').innerHTML = steps ? t(`ধাপ ১: দুই পাশ থেকে ${U.num(q.b, 0)} বিয়োগ → ${fx(q.a, 0)} ${q.o} ${U.num(q.c - q.b, 0)}<br>ধাপ ২: দুই পাশকে ${U.num(q.a, 0)} দিয়ে ভাগ ${q.a < 0 ? '— <b>ঋণাত্মক, তাই চিহ্ন উল্টাও!</b>' : ''} → x ${q.ans[0]} ${U.num(q.ans[1], 0)}`, `Step 1: subtract ${q.b} → ${q.a}x ${q.o} ${q.c - q.b}<br>Step 2: divide by ${q.a}${q.a < 0 ? ' — <b>negative, so flip the sign!</b>' : ''} → x ${q.ans[0]} ${q.ans[1]}`) : '';
      draw();
    }
    function draw() {
      const X = n => 320 + n * 28; let g = `<path d="M20 60H620" stroke="var(--ink)" stroke-width="2"/>`;
      for (let n = -10; n <= 10; n++) g += `<path d="M${X(n)} 54v12" stroke="var(--ink)"/><text x="${X(n)}" y="88" text-anchor="middle" font-size="12" fill="var(--mute)">${U.num(n, 0)}</text>`;
      const right = op === '>' || op === '≥', fill = op === '≤' || op === '≥';
      g += `<path d="M${X(v)} 40H${right ? 615 : 25}" stroke="#c2255c" stroke-width="6"/><path d="M${right ? 625 : 15} 40l${right ? -12 : 12} -8v16z" fill="#c2255c"/><circle cx="${X(v)}" cy="40" r="9" fill="${fill ? '#c2255c' : 'var(--bg)'}" stroke="#c2255c" stroke-width="3"/>`;
      g += `<text x="${X(v)}" y="22" text-anchor="middle" font-weight="800" fill="#c2255c">x ${op} ${U.num(v, 0)}</text>`;
      svg.innerHTML = g;
    }
    const C = root.querySelector('#iqC');
    C.append(U.el('b', {}, 'x'), U.seg(OPS.map(o => [o, o]), op, o => { op = o; draw(); }), U.slider(t('সংখ্যা', 'Number'), -10, 10, v, 1, n => { v = n; draw(); }, n => U.num(n, 0)));
    root.querySelector('#iqB').append(U.btn(t('যাচাই', 'Check'), () => { if (op === q.ans[0] && v === q.ans[1]) { U.good(); U.after(gen, 1400); } else { U.bad(op !== q.ans[0] && v === q.ans[1] ? t('সংখ্যা ঠিক, চিহ্নটা দেখো!', 'Right number — check the sign!') : null); } }, 'pri'), U.btn(t('ধাপগুলো দেখাও', 'Show steps'), () => { steps = true; show(); }), U.btn(t('নতুন প্রশ্ন', 'New question'), gen));
    gen();
  }
});

// ---------------- বিপরীত অনুপাত y = k/x ----------------
Lab.register({
  id: 'inverse-prop', order: 1022, name: 'ব্যস্তানুপাত: y = k/x', en: 'Inverse proportion y = k/x', zh: '反比例函数', cat: 'algebra', grades: [8, 9, 10],
  desc: 'একটা বাড়লে আরেকটা কমে — অধিবৃত্তের নিচে আয়তক্ষেত্রের ক্ষেত্রফল একই', descEn: 'One goes up, the other down — the rectangle area stays k',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 58V6M6 58h52" stroke="#1d2340" stroke-width="2"/><path d="M12 6Q16 44 58 52" stroke="#c2255c" stroke-width="4" fill="none"/><rect x="6" y="34" width="18" height="24" fill="#fab005" opacity=".6"/></svg>',
  help: '<p><b>কী শিখবে:</b> y = k/x মানে x × y = k সবসময় একই। ৬ জন শ্রমিক একটা কাজ ১০ দিনে করলে ১২ জন করবে ৫ দিনে — ব্যস্তানুপাত। লেখচিত্রটা অধিবৃত্ত (হাইপারবোলা)।</p><ul><li>k বদলাও, আর বিন্দুটা রেখার ওপর সরাও — হলুদ আয়তক্ষেত্রের ক্ষেত্রফল সবসময় k।</li><li>k ঋণাত্মক হলে লেখচিত্র দ্বিতীয় আর চতুর্থ চতুর্ভাগে যায়।</li></ul>',
  helpEn: '<p>y = k/x means x × y = k always. If 6 workers take 10 days, 12 take 5 days. The graph is a hyperbola; the yellow rectangle always has area k.</p>',
  mount(root, U) {
    const t = U.t; let k = 6, x = 2;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 520 520" id="ipS"></svg><div class="box"><div id="ipK"></div><div id="ipI" style="font-size:18px"></div><div class="box"><b>' + t('গল্পের অঙ্ক', 'Word problem') + '</b><div id="ipQ"></div></div></div></div>';
    const svg = root.querySelector('#ipS');
    root.querySelector('#ipK').append(U.slider('k', -12, 12, k, 1, v => { k = v || 1; draw(); }, v => U.num(v || 1, 0)), U.slider('x', -8, 8, x, .5, v => { x = v || .5; draw(); }, v => U.num(v || .5, 1)));
    function draw() {
      svg.innerHTML = ''; const G = U.graph(svg, { W: 520, H: 520, x0: -8, x1: 8, y0: -8, y1: 8 }); G.axes(1); const y = k / x;
      if (Math.abs(y) <= 8) U.svg('rect', { x: Math.min(G.X(0), G.X(x)), y: Math.min(G.Y(0), G.Y(y)), width: Math.abs(G.X(x) - G.X(0)), height: Math.abs(G.Y(y) - G.Y(0)), fill: '#fab005', opacity: .45 }, svg);
      G.fn(v => k / v, { stroke: '#c2255c', 'stroke-width': 4 }, -8, -.01, 400); G.fn(v => k / v, { stroke: '#c2255c', 'stroke-width': 4 }, .01, 8, 400);
      if (Math.abs(y) <= 8) G.dot(x, y, { fill: '#1c7ed6', r: 9 });
      root.querySelector('#ipI').innerHTML = `<div class="formula">y = ${U.num(k, 0)} / x</div><div class="kv"><span>x</span><b>${U.num(x, 1)}</b><span>y</span><b>${U.num(y, 2)}</b><span>x × y</span><b>${U.num(x * y, 2)}</b></div><p class="hint">${t('x দ্বিগুণ হলে y অর্ধেক হয়। x কখনো ০ হতে পারে না — রেখা অক্ষ ছোঁয় না, শুধু কাছে যায় (অসীমতট)।', 'Double x, halve y. x can never be 0 — the curve approaches the axes but never touches them (asymptotes).')}</p>`;
    }
    function q() { const w = U.rand(2, 6), d = U.shuffle([6, 8, 10, 12, 15, 20])[0], w2 = U.shuffle([...Array(8)].map((_, i) => i + 2).filter(v => (w * d) % v === 0 && v !== w))[0]; const Q = root.querySelector('#ipQ'); Q.innerHTML = '';
      if (!w2) return q(); U.ask(Q, t(`${U.bn(w)} জন শ্রমিক একটা দেয়াল ${U.bn(d)} দিনে বানায়। ${U.bn(w2)} জন কত দিনে বানাবে?`, `${w} workers build a wall in ${d} days. How many days for ${w2} workers?`), w * d / w2, () => U.after(q, 1200)); }
    draw(); q();
  }
});

// ---------------- সদৃশ পদ একত্র করা ----------------
Lab.register({
  id: 'like-terms', order: 1023, name: 'সদৃশ পদ একত্র করো', en: 'Collect like terms', zh: '合并同类项', cat: 'algebra', grades: [6, 7, 8, 9],
  desc: 'x-এর সাথে x, y-এর সাথে y — পদগুলো ঝুড়িতে সাজাও', descEn: 'x with x, y with y — sort the terms into baskets',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="8" width="18" height="18" rx="4" fill="#1c7ed6"/><rect x="24" y="8" width="18" height="18" rx="4" fill="#e8590c"/><rect x="44" y="8" width="18" height="18" rx="4" fill="#1c7ed6"/><path d="M6 38h52l-6 20H12z" fill="#fab005"/></svg>',
  help: '<p><b>কী শিখবে:</b> যেসব পদে একই চলক একই ঘাতে আছে (যেমন 3x আর −x), সেগুলো সদৃশ পদ — শুধু তাদের সহগ যোগ-বিয়োগ হয়। 3x + 2y − x = 2x + 2y। আম আর কলা যেমন একসাথে গোনা যায় না!</p><ul><li>প্রতিটা পদে চাপ দাও, সেটা নিজের ঝুড়িতে যাবে।</li><li>সব সাজানো হলে সরল রূপ দেখাবে; এরপর প্রশ্নের উত্তর দাও।</li></ul>',
  helpEn: '<p>Like terms have the same variable and power (3x and −x); add only their coefficients. 3x + 2y − x = 2x + 2y — you can’t add apples and bananas!</p>',
  mount(root, U) {
    const t = U.t, V = [['x', '#1c7ed6'], ['y', '#e8590c'], ['x²', '#7048e8'], ['', '#2f9e44']]; let terms, done, lvl = 1;
    root.innerHTML = '<div class="row" id="ltL"></div><div class="box"><div class="big" id="ltE" style="font-size:26px"></div></div><div class="row" id="ltT" style="min-height:60px"></div><div class="grid" id="ltB" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr))"></div><div id="ltR" style="font-size:20px"></div><div id="ltQ"></div>';
    root.querySelector('#ltL').append(U.seg([[1, t('সহজ (x, সংখ্যা)', 'Easy (x, numbers)')], [2, t('মাঝারি (x, y)', 'Medium (x, y)')], [3, t('কঠিন (x², x, y)', 'Hard (x², x, y)')]], 1, v => { lvl = +v; gen(); }));
    const fmt = (c, v, first) => { const s = c < 0 ? (first ? '−' : ' − ') : first ? '' : ' + ', a = Math.abs(c); return s + (v && a === 1 ? '' : U.bn(a)) + v; };
    function gen() {
      const kinds = lvl === 1 ? [0, 3] : lvl === 2 ? [0, 1, 3] : [2, 0, 1, 3]; terms = [];
      for (let i = 0; i < 4 + lvl * 2; i++) { let c; do c = U.rand(-6, 6); while (!c); terms.push({ k: kinds[i % kinds.length], c, in: false }); }
      terms = U.shuffle(terms); done = false; root.querySelector('#ltQ').innerHTML = ''; root.querySelector('#ltR').innerHTML = '';
      root.querySelector('#ltE').textContent = terms.map((x, i) => fmt(x.c, V[x.k][0], !i)).join('');
      const B = root.querySelector('#ltB'); B.innerHTML = kinds.map(k => `<div class="box" data-k="${k}" style="border:3px dashed ${V[k][1]};min-height:90px"><b style="color:${V[k][1]}">${V[k][0] ? V[k][0] + t('-এর ঝুড়ি', ' basket') : t('শুধু সংখ্যা', 'Numbers')}</b><div class="row"></div><div class="hint"></div></div>`).join('');
      chips();
    }
    function chips() {
      const T = root.querySelector('#ltT'); T.innerHTML = '';
      terms.forEach(x => { if (x.in) return; const b = U.btn(fmt(x.c, V[x.k][0], true), () => { x.in = true; Snd.play('drop'); chips(); }); b.style.cssText = `background:${V[x.k][1]};color:#fff;font-size:20px`; T.append(b); });
      root.querySelectorAll('#ltB [data-k]').forEach(bx => { const k = +bx.dataset.k, ins = terms.filter(x => x.in && x.k === k), sum = ins.reduce((s, x) => s + x.c, 0); bx.querySelector('.row').innerHTML = ins.map(x => `<span class="formula" style="color:${V[k][1]}">${fmt(x.c, V[k][0], true)}</span>`).join(' '); bx.querySelector('.hint').innerHTML = ins.length ? '= <b>' + (sum ? fmt(sum, V[k][0], true) : '০') + '</b>' : ''; });
      if (!done && terms.every(x => x.in)) { done = true; const ks = [...new Set(terms.map(x => x.k))].sort((a, b) => [2, 0, 1, 3].indexOf(a) - [2, 0, 1, 3].indexOf(b)); const parts = ks.map(k => [k, terms.filter(x => x.k === k).reduce((s, x) => s + x.c, 0)]).filter(p => p[1]);
        root.querySelector('#ltR').innerHTML = t('সরল রূপ: ', 'Simplified: ') + '<b class="formula">' + (parts.length ? parts.map(([k, c], i) => fmt(c, V[k][0], !i)).join('') : '০') + '</b>';
        const xs = parts.find(p => p[0] === 0); const Q = root.querySelector('#ltQ'); U.ask(Q, t('সরল রূপে x-এর সহগ কত?', 'What is the coefficient of x?'), xs ? xs[1] : 0, () => U.after(gen, 1300)); }
    }
    gen();
  }
});

// ---------------- সমান্তরাল রেখা ও ছেদকের কোণ ----------------
Lab.register({
  id: 'parallel-angles', order: 1024, name: 'সমান্তরাল রেখা ও কোণ', en: 'Parallel lines & angles', zh: '平行线与角', cat: 'theorem', grades: [6, 7, 8, 9],
  desc: 'অনুরূপ, একান্তর, সন্নিহিত — দুটো কোণ বেছে সম্পর্ক জানো', descEn: 'Corresponding, alternate, co-interior — pick two angles',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 20h56M4 44h56" stroke="#1c7ed6" stroke-width="4"/><path d="M18 60L46 4" stroke="#e8590c" stroke-width="4"/><path d="M38 20a8 8 0 0 0-3-6" stroke="#fab005" stroke-width="4" fill="none"/><path d="M26 44a8 8 0 0 0-3-6" stroke="#fab005" stroke-width="4" fill="none"/></svg>',
  help: '<p><b>কী শিখবে:</b> দুটো সমান্তরাল রেখাকে একটা ছেদক কাটলে ৮টা কোণ হয়। অনুরূপ কোণ সমান, একান্তর কোণ সমান, বিপ্রতীপ কোণ সমান; একই পাশের অন্তঃস্থ কোণ দুটোর যোগফল ১৮০°।</p><ul><li>ছেদক ঘোরাও, যেকোনো দুটো কোণে চাপ দাও — তাদের সম্পর্ক দেখাবে।</li><li>নিচের প্রশ্নে একটা কোণ থেকে আরেকটা বের করো।</li></ul>',
  helpEn: '<p>A transversal across two parallel lines makes 8 angles. Corresponding, alternate and vertically opposite angles are equal; co-interior angles add up to 180°.</p>',
  mount(root, U) {
    const t = U.t; let th = 60, sel = [], qa = null;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 560 400" id="paS"></svg><div class="box"><div id="paK"></div><div id="paI" style="font-size:18px;min-height:90px"></div><div id="paQ"></div></div></div>';
    const svg = root.querySelector('#paS');
    root.querySelector('#paK').append(U.slider(t('ছেদকের কোণ', 'Transversal angle'), 30, 150, th, 1, v => { th = v; draw(); }, v => U.bn(v) + '°'));
    const val = i => (i % 4) % 2 === 0 ? th : 180 - th; // A, C = θ ; B, D = 180−θ
    function rel(a, b) {
      if (a > b) [a, b] = [b, a]; const r1 = a % 4, r2 = b % 4, same = r1 % 2 === r2 % 2;
      if (b < 4 || a >= 4) return same ? [t('বিপ্রতীপ কোণ', 'Vertically opposite angles'), '='] : [t('রৈখিক যুগল (সরল কোণের দুই অংশ)', 'Linear pair'), '180'];
      if (r1 === r2) return [t('অনুরূপ কোণ', 'Corresponding angles'), '='];
      const k = r1 + ',' + r2, N = { '2,0': [t('একান্তর কোণ', 'Alternate angles'), '='], '3,1': [t('একান্তর কোণ', 'Alternate angles'), '='], '2,1': [t('একই পাশের অন্তঃস্থ কোণ', 'Co-interior angles'), '180'], '3,0': [t('একই পাশের অন্তঃস্থ কোণ', 'Co-interior angles'), '180'], '0,2': [t('একান্তর বহিঃস্থ কোণ', 'Alternate exterior angles'), '='], '1,3': [t('একান্তর বহিঃস্থ কোণ', 'Alternate exterior angles'), '='], '0,3': [t('একই পাশের বহিঃস্থ কোণ', 'Co-exterior angles'), '180'], '1,2': [t('একই পাশের বহিঃস্থ কোণ', 'Co-exterior angles'), '180'] };
      return N[k] || [t('বিশেষ নাম নেই — অনুরূপ আর বিপ্রতীপ কোণ মিলিয়ে বের করো', 'No special name — combine corresponding and vertical angles'), same ? '=' : '180'];
    }
    function draw() {
      const r = th * Math.PI / 180, dx = Math.cos(r), dy = -Math.sin(r);
      const cx = 280, ys = [120, 280], xs = ys.map(y => cx + (y - 200) / dy * dx);
      let g = `<path d="M20 120H540M20 280H540" stroke="#1c7ed6" stroke-width="5"/><path d="M${cx - dx * 260} ${200 - dy * 260}L${cx + dx * 260} ${200 + dy * 260}" stroke="#e8590c" stroke-width="5"/><text x="530" y="110" font-size="14" fill="#1c7ed6" text-anchor="end">AB ∥ CD</text>`;
      const dirs = [0, th, 180, th + 180];
      for (let k = 0; k < 8; k++) { const x0 = xs[k < 4 ? 0 : 1], y0 = ys[k < 4 ? 0 : 1], r0 = k % 4, a1 = dirs[r0] * Math.PI / 180, a2 = (r0 === 3 ? 360 : dirs[r0 + 1]) * Math.PI / 180, mid = (a1 + a2) / 2, R = 34;
        const on = sel.includes(k), q = qa && (qa.g === k || qa.f === k);
        g += `<path d="M${x0} ${y0}L${x0 + R * Math.cos(a1)} ${y0 - R * Math.sin(a1)}A${R} ${R} 0 0 0 ${x0 + R * Math.cos(a2)} ${y0 - R * Math.sin(a2)}Z" fill="${on ? '#fab005' : q ? (qa.g === k ? '#74c0fc' : '#ffa8a8') : 'transparent'}" opacity=".75" data-k="${k}" style="cursor:pointer"/>`;
        g += `<circle cx="${x0 + 52 * Math.cos(mid)}" cy="${y0 - 52 * Math.sin(mid)}" r="15" fill="var(--bg)" stroke="#868e96" data-k="${k}" style="cursor:pointer"/><text x="${x0 + 52 * Math.cos(mid)}" y="${y0 - 52 * Math.sin(mid) + 5}" text-anchor="middle" font-weight="800" font-size="14" data-k="${k}" style="cursor:pointer;pointer-events:none">${U.bn(k + 1)}</text>`; }
      svg.innerHTML = g;
      const I2 = root.querySelector('#paI');
      if (sel.length === 2) { const [nm, ty] = rel(sel[0], sel[1]); I2.innerHTML = `<b>∠${U.bn(sel[0] + 1)} ${t('আর', 'and')} ∠${U.bn(sel[1] + 1)}</b>: ${nm}<br>${ty === '=' ? t('দুটো সমান', 'They are equal') : t('যোগফল ১৮০°', 'They add to 180°')} — ${U.bn(val(sel[0]))}° ${ty === '=' ? '=' : '+'} ${U.bn(val(sel[1]))}°${ty === '=' ? '' : ' = ১৮০°'}`; }
      else I2.innerHTML = sel.length ? t(`∠${U.bn(sel[0] + 1)} = ${U.bn(val(sel[0]))}° — আরেকটা কোণ বাছো`, `∠${sel[0] + 1} = ${val(sel[0])}° — pick another`) : t('যেকোনো দুটো কোণে চাপ দাও।', 'Tap any two angles.');
    }
    svg.addEventListener('click', e => { const k = e.target.dataset && e.target.dataset.k; if (k == null) return; Snd.play('pop'); sel = sel.length >= 2 ? [+k] : sel.includes(+k) ? sel : [...sel, +k]; draw(); });
    function quiz() { const Q = root.querySelector('#paQ'); Q.innerHTML = ''; let g, f; do { g = U.rand(0, 7); f = U.rand(0, 7); } while (g === f); qa = { g, f }; draw();
      U.ask(Q, t(`নীল কোণ ∠${U.bn(g + 1)} = ${U.bn(val(g))}° হলে লাল কোণ ∠${U.bn(f + 1)} কত ডিগ্রি?`, `If blue ∠${g + 1} = ${val(g)}°, what is red ∠${f + 1}?`), val(f), () => { qa = null; th = U.rand(35, 145); root.querySelector('#paK input').value = th; root.querySelector('#paK b').textContent = U.bn(th) + '°'; U.after(quiz, 1200); }); }
    quiz();
  }
});

// ---------------- সদৃশ ও সর্বসম ত্রিভুজ ----------------
Lab.register({
  id: 'similar-triangles', order: 1025, name: 'সদৃশ ও সর্বসম ত্রিভুজ', en: 'Similar & congruent triangles', zh: '相似三角形', cat: 'theorem', grades: [8, 9, 10],
  desc: 'বড় করো-ছোট করো: কোণ একই, বাহুর অনুপাত একই; ছায়া দিয়ে গাছ মাপো', descEn: 'Scale it: same angles, same side ratios; measure a tree with shadows',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 56L18 34L30 56z" fill="#74c0fc" stroke="#1c7ed6" stroke-width="2"/><path d="M28 56L46 16L62 56z" fill="#ffc9c9" stroke="#e03131" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> দুটো ত্রিভুজের কোণগুলো সমান হলে তারা সদৃশ — বাহুগুলো একই অনুপাতে (k) বড় বা ছোট। k = ১ হলে সর্বসম (হুবহু এক)। ক্ষেত্রফল বাড়ে k² গুণ।</p><ul><li>স্লাইডারে স্কেল k বদলাও, অনুপাতগুলো দেখো।</li><li>“ছায়ায় গাছ মাপো”: থেলিস ২৬০০ বছর আগে পিরামিডের উচ্চতা এভাবে মেপেছিলেন।</li></ul>',
  helpEn: '<p>Triangles with equal angles are similar — all sides scale by the same k. k = 1 means congruent. Area scales by k². Thales measured a pyramid this way 2600 years ago.</p>',
  mount(root, U) {
    const t = U.t; let k = 1.5, mode = 'scale';
    root.innerHTML = '<div class="row" id="stM"></div><div class="col2"><svg class="fig" viewBox="0 0 600 380" id="stS"></svg><div class="box"><div id="stK"></div><div id="stI" style="font-size:17px"></div><div id="stQ"></div></div></div>';
    const svg = root.querySelector('#stS'), K = root.querySelector('#stK');
    root.querySelector('#stM').append(U.seg([['scale', t('সদৃশতা', 'Similarity')], ['tree', t('ছায়ায় গাছ মাপো', 'Tree by shadow')], ['rules', t('শর্তগুলো', 'The tests')]], mode, v => { mode = v; ui(); }));
    function ui() { K.innerHTML = ''; root.querySelector('#stQ').innerHTML = ''; if (mode === 'scale') K.append(U.slider(t('স্কেল k', 'Scale k'), .5, 2.5, k, .1, v => { k = v; draw(); }, v => U.num(v, 1))); if (mode === 'tree') treeQ(); draw(); }
    function draw() {
      const I = root.querySelector('#stI');
      if (mode === 'scale') {
        const a = [[30, 330], [150, 330], [70, 250]], s = 40, b = a.map(([x, y]) => [250 + (x - 30) * k, 330 - (330 - y) * k]);
        const L = p => Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) / s, sides = q => [L([q[0], q[1]]), L([q[1], q[2]]), L([q[2], q[0]])], A = sides(a), B = sides(b);
        svg.innerHTML = `<path d="M${a.join('L')}Z" fill="#74c0fc" opacity=".6" stroke="#1c7ed6" stroke-width="3"/><path d="M${b.join('L')}Z" fill="#ffc9c9" opacity=".6" stroke="#e03131" stroke-width="3"/><text x="40" y="360" font-weight="800">ABC</text><text x="260" y="360" font-weight="800">PQR</text>`;
        I.innerHTML = `<table style="width:100%;text-align:center"><tr><th></th><th>ABC</th><th>PQR</th><th>${t('অনুপাত', 'Ratio')}</th></tr>${['AB', 'BC', 'CA'].map((n, i) => `<tr><td>${n}</td><td>${U.num(A[i], 2)}</td><td>${U.num(B[i], 2)}</td><td><b>${U.num(B[i] / A[i], 2)}</b></td></tr>`).join('')}</table><p>${t('কোণগুলো একই থাকে। ক্ষেত্রফলের অনুপাত = k² = ', 'Angles stay equal. Area ratio = k² = ')}<b>${U.num(k * k, 2)}</b></p><p class="hint">${Math.abs(k - 1) < 1e-9 ? t('k = ১ → <b>সর্বসম</b> ত্রিভুজ!', 'k = 1 → <b>congruent</b>!') : t('ম্যাপ, মডেল, ছবি জুম করা — সবই সদৃশতা।', 'Maps, models, zooming photos — all similarity.')}</p>`;
      } else if (mode === 'tree') {
        const q = svg._q || { st: 1.5, ss: 1, ts: 8 }, sc = 22; svg.innerHTML = `<rect y="320" width="600" height="60" fill="#d3f9d8"/><rect x="60" y="${320 - q.st * sc * 2}" width="8" height="${q.st * sc * 2}" fill="#495057"/><path d="M68 320h${q.ss * sc * 2}" stroke="#868e96" stroke-width="8"/><rect x="260" y="${320 - q.ts * q.st / q.ss * sc * .9}" width="18" height="${q.ts * q.st / q.ss * sc * .9}" fill="#8d5524"/><circle cx="269" cy="${320 - q.ts * q.st / q.ss * sc * .9}" r="40" fill="#2f9e44"/><path d="M278 320h${q.ts * sc * .9}" stroke="#868e96" stroke-width="10"/><text x="64" y="${310 - q.st * sc * 2}" text-anchor="middle" font-size="13">${U.num(q.st, 1)}m</text>`;
        I.innerHTML = t(`একই সময়ে সূর্যের আলো একই কোণে পড়ে, তাই লাঠি আর গাছের ত্রিভুজ সদৃশ:<div class="formula">গাছ ÷ গাছের ছায়া = লাঠি ÷ লাঠির ছায়া</div>লাঠি ${U.num(q.st, 1)} মি, লাঠির ছায়া ${U.num(q.ss, 1)} মি, গাছের ছায়া ${U.num(q.ts, 1)} মি।`, `Sunlight hits both at the same angle, so the triangles are similar:<div class="formula">tree ÷ tree shadow = stick ÷ stick shadow</div>Stick ${q.st} m, its shadow ${q.ss} m, tree shadow ${q.ts} m.`);
      } else { svg.innerHTML = ''; I.innerHTML = `<b>${t('সর্বসমতার শর্ত', 'Congruence tests')}</b><ul><li>SSS — ${t('তিন বাহু সমান', 'three sides equal')}</li><li>SAS — ${t('দুই বাহু ও তাদের মাঝের কোণ', 'two sides and the included angle')}</li><li>ASA / AAS — ${t('দুই কোণ ও একটা বাহু', 'two angles and a side')}</li><li>RHS — ${t('সমকোণী: অতিভুজ ও একটা বাহু', 'right angle, hypotenuse and a side')}</li></ul><b>${t('সদৃশতার শর্ত', 'Similarity tests')}</b><ul><li>AA — ${t('দুটো কোণ সমান (তৃতীয়টা আপনিই সমান)', 'two equal angles')}</li><li>SSS — ${t('তিন বাহু একই অনুপাতে', 'all sides in the same ratio')}</li><li>SAS — ${t('দুই বাহু একই অনুপাতে আর মাঝের কোণ সমান', 'two sides in ratio and the included angle equal')}</li></ul><p class="hint">${t('মনে রাখো: SSA (দুই বাহু আর বাইরের কোণ) দিয়ে সর্বসমতা প্রমাণ হয় না!', 'Careful: SSA does not prove congruence!')}</p>`; }
    }
    function treeQ() { let st, ss, ans, ts; do { st = U.shuffle([1, 1.5, 2])[0]; ss = U.shuffle([.5, 1, 2])[0]; ans = U.rand(3, 12); ts = ans * ss / st; } while (ts > 12 || ts !== Math.round(ts * 10) / 10); svg._q = { st, ss, ts }; const Q = root.querySelector('#stQ'); Q.innerHTML = ''; U.ask(Q, t('গাছটা কত মিটার উঁচু?', 'How tall is the tree (m)?'), ans, () => U.after(() => { treeQ(); draw(); }, 1400)); }
    ui();
  }
});

// ---------------- কণিক (কোণক-ছেদ) ----------------
Lab.register({
  id: 'conics', order: 1026, name: 'কণিক: বৃত্ত থেকে অধিবৃত্ত', en: 'Conic sections', zh: '圆锥曲线', cat: 'algebra', grades: [10, 11, 12, 13],
  desc: 'কোণককে তল দিয়ে কাটো — বৃত্ত, উপবৃত্ত, পরাবৃত্ত, অধিবৃত্ত', descEn: 'Slice a cone — circle, ellipse, parabola, hyperbola',
  icon: '<svg viewBox="0 0 64 64"><path d="M32 4L10 60h44z" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="2"/><path d="M6 46L58 30" stroke="#e03131" stroke-width="3"/><ellipse cx="32" cy="38" rx="16" ry="5" fill="none" stroke="#e03131" stroke-width="2" transform="rotate(-17 32 38)"/></svg>',
  help: '<p><b>কী শিখবে:</b> একটা কোণককে সমতল দিয়ে কাটলে চার রকম বক্ররেখা হয়। তল সোজা আড়াআড়ি হলে বৃত্ত, একটু হেলানো হলে উপবৃত্ত, কোণকের পাশের সমান্তরাল হলে পরাবৃত্ত, আরও খাড়া হলে অধিবৃত্ত। গ্রিক গণিতবিদ অ্যাপোলোনিয়াস এদের নাম দেন; পরে ওমর খৈয়াম এগুলো দিয়ে ঘন সমীকরণ সমাধান করেন।</p><ul><li>তলের ঢাল বদলাও — ডানে লেখচিত্র আর সমীকরণ দেখো।</li><li>উপবৃত্তের যেকোনো বিন্দু থেকে দুই নাভির দূরত্বের যোগফল সবসময় একই।</li></ul>',
  helpEn: '<p>Slicing a cone gives a circle (flat cut), ellipse (tilted), parabola (parallel to the side) or hyperbola (steeper). Named by Apollonius; Omar Khayyam later used them to solve cubic equations.</p>',
  mount(root, U) {
    const t = U.t; let tilt = 20, ph = 0, raf; const SL = 55; // কোণকের পাশের ঢাল (ডিগ্রি)
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 300 380" id="cnA"></svg><svg class="fig" viewBox="0 0 420 380" id="cnB"></svg></div><div class="box"><div id="cnK"></div><div id="cnI" style="font-size:18px"></div></div>';
    root.querySelector('#cnK').append(U.slider(t('তলের ঢাল', 'Plane tilt'), 0, 85, tilt, 1, v => { tilt = v; }, v => U.bn(v) + '°'));
    const cA = root.querySelector('#cnA'), kind = () => tilt === 0 ? 0 : tilt < SL - 1 ? 1 : tilt <= SL + 1 ? 2 : 3;
    const NM = [[t('বৃত্ত', 'Circle'), 'x² + y² = r²', t('চাকা, ঘড়ি, পুকুরের ঢেউ', 'Wheels, clocks, ripples')], [t('উপবৃত্ত', 'Ellipse'), 'x²/a² + y²/b² = 1', t('গ্রহের কক্ষপথ (কেপলার), ফিসফিস গ্যালারি', 'Planet orbits (Kepler), whispering galleries')], [t('পরাবৃত্ত', 'Parabola'), 'y = x² / 4p', t('ছুড়ে দেওয়া বলের পথ, ডিশ অ্যান্টেনা, টর্চের প্রতিফলক', 'A thrown ball’s path, dish antennas, torch reflectors')], [t('অধিবৃত্ত', 'Hyperbola'), 'x²/a² − y²/b² = 1', t('কুলিং টাওয়ারের আকার, GPS-এর মতো অবস্থান নির্ণয়', 'Cooling towers, GPS-style positioning')]];
    function frame() {
      if (!cA.isConnected) return; ph += .02; const k = kind(), A = root.querySelector('#cnA'), B = root.querySelector('#cnB');
      const r = tilt * Math.PI / 180;
      A.innerHTML = `<path d="M150 190L40 350H260ZM150 190L40 30H260Z" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="2"/><g transform="rotate(${-tilt} 150 270)"><rect x="-30" y="268" width="360" height="5" fill="#e03131" opacity=".85"/></g><text x="150" y="375" text-anchor="middle" font-weight="800" fill="#e03131">${NM[k][0]}</text>`;
      B.innerHTML = ''; const G = U.graph(B, { W: 420, H: 380, x0: -6, x1: 6, y0: -5.4, y1: 5.4 }); G.axes(1, false);
      if (k === 0) { G.fn(x => Math.sqrt(9 - x * x), { stroke: '#e03131', 'stroke-width': 4 }, -3, 3); G.fn(x => -Math.sqrt(9 - x * x), { stroke: '#e03131', 'stroke-width': 4 }, -3, 3); G.dot(0, 0, { r: 5, fill: '#1d2340' }); }
      if (k === 1) { const e = Math.sin(r) / Math.sin(SL * Math.PI / 180) * .95, a = 4.5, b = a * Math.sqrt(1 - e * e), c = a * e; G.fn(x => b * Math.sqrt(Math.max(0, 1 - x * x / a / a)), { stroke: '#e03131', 'stroke-width': 4 }, -a, a, 400); G.fn(x => -b * Math.sqrt(Math.max(0, 1 - x * x / a / a)), { stroke: '#e03131', 'stroke-width': 4 }, -a, a, 400);
        const px = a * Math.cos(ph), py = b * Math.sin(ph); G.dot(-c, 0, { r: 6, fill: '#1c7ed6' }); G.dot(c, 0, { r: 6, fill: '#1c7ed6' }); U.svg('path', { d: `M${G.X(-c)} ${G.Y(0)}L${G.X(px)} ${G.Y(py)}L${G.X(c)} ${G.Y(0)}`, stroke: '#fab005', 'stroke-width': 3, fill: 'none' }, B); G.dot(px, py, { r: 7, fill: '#fab005' });
        G.text(-5.8, 5, `d₁ + d₂ = ${U.num(Math.hypot(px + c, py) + Math.hypot(px - c, py), 2)} = 2a`, { fill: '#e67700' }); }
      if (k === 2) { const p = 1; G.fn(x => x * x / (4 * p) - 4, { stroke: '#e03131', 'stroke-width': 4 }); G.dot(0, p - 4, { r: 6, fill: '#1c7ed6' }); U.svg('line', { x1: G.X(-6), x2: G.X(6), y1: G.Y(-4 - p), y2: G.Y(-4 - p), stroke: '#1c7ed6', 'stroke-dasharray': '6 4', 'stroke-width': 2 }, B); G.text(2.5, -4.8, t('নিয়ামক রেখা', 'directrix'), { fill: '#1c7ed6', 'font-size': 13 }); }
      if (k === 3) { const a = 2, b = 2 * Math.tan((tilt - SL + 5) * Math.PI / 180 * 1.5); [1, -1].forEach(s => { U.svg('path', { d: [...Array(81)].map((_, i) => { const y = -5.4 + i * .135, x = s * a * Math.sqrt(1 + y * y / b / b); return (i ? 'L' : 'M') + G.X(x) + ' ' + G.Y(y); }).join(''), stroke: '#e03131', 'stroke-width': 4, fill: 'none' }, B); }); G.fn(x => b / a * x, { stroke: '#adb5bd', 'stroke-dasharray': '5 4' }); G.fn(x => -b / a * x, { stroke: '#adb5bd', 'stroke-dasharray': '5 4' }); }
      root.querySelector('#cnI').innerHTML = `<b>${NM[k][0]}</b> — <span class="formula">${NM[k][1]}</span><p class="hint">${t('কোথায় দেখি: ', 'Seen in: ')}${NM[k][2]}</p>`;
      raf = requestAnimationFrame(frame);
    }
    frame();
  }
});

// ---------------- গড়, মধ্যক, প্রচুরক, বিস্তার ----------------
Lab.register({
  id: 'statistics', order: 1027, name: 'গড়, মধ্যক ও ভেদাঙ্ক', en: 'Mean, median & variance', zh: '方差与波动', cat: 'data', grades: [5, 6, 7, 8, 9, 10],
  desc: 'বেশি থেকে কমে সরিয়ে সমান করো — কে বেশি ধারাবাহিক?', descEn: 'Level the bars — who is more consistent?',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="30" width="10" height="28" fill="#1c7ed6"/><rect x="20" y="14" width="10" height="44" fill="#1c7ed6"/><rect x="34" y="38" width="10" height="20" fill="#1c7ed6"/><rect x="48" y="24" width="10" height="34" fill="#1c7ed6"/><path d="M2 30h60" stroke="#e03131" stroke-width="3" stroke-dasharray="5 3"/></svg>',
  help: '<p><b>কী শিখবে:</b> গড় = সব মানের যোগফল ÷ কয়টা। “বেশি থেকে কমে সরিয়ে সমান করা” (移多补少) চাপলে দেখবে সব বার গড়ের উচ্চতায় আসে। মধ্যক হলো সাজালে মাঝের মান, প্রচুরক সবচেয়ে বেশিবার আসা মান। ভেদাঙ্ক/আদর্শ বিচ্যুতি বলে মানগুলো গড় থেকে কতটা ছড়ানো — কম মানে বেশি ধারাবাহিক।</p><ul><li>বারের ওপর চাপ দিয়ে মান বাড়াও/কমাও (নিচের অর্ধেকে চাপলে কমবে)।</li><li>দুই ব্যাটারের রান তুলনা করো: গড় সমান হলেও কে বেশি নির্ভরযোগ্য?</li></ul>',
  helpEn: '<p>Mean = total ÷ count; “levelling” moves extra from tall bars to short ones until all equal the mean. Median is the middle value, mode the most common. Variance / standard deviation show spread — smaller means more consistent.</p>',
  mount(root, U) {
    const t = U.t; let ds = 0, lev = 0, raf;
    const D = [[t('ব্যাটার ক-এর রান', 'Batter A runs'), [30, 32, 28, 31, 29, 30]], [t('ব্যাটার খ-এর রান', 'Batter B runs'), [5, 60, 12, 55, 8, 40]], [t('সপ্তাহের বৃষ্টি (মিমি)', 'Rain this week (mm)'), [2, 0, 12, 7, 7, 3, 4]], [t('পরীক্ষার নম্বর', 'Test marks'), [7, 9, 6, 8, 10, 7, 9, 8]]];
    let v = D[0][1].slice();
    root.innerHTML = '<div class="row" id="stD"></div><div class="col2"><svg class="fig" viewBox="0 0 560 340" id="stB"></svg><div class="box"><div id="stI" style="font-size:17px"></div><div class="row" id="stK"></div></div></div>';
    const svg = root.querySelector('#stB');
    root.querySelector('#stD').append(U.seg(D.map((d, i) => [i, d[0]]), 0, i => { ds = +i; v = D[ds][1].slice(); lev = 0; draw(); }));
    root.querySelector('#stK').append(U.btn(t('⚖️ বেশি থেকে কমে সরাও', '⚖️ Level the bars'), () => { cancelAnimationFrame(raf); const s = () => { if (!svg.isConnected) return; lev = Math.min(1, lev + .03); draw(); if (lev < 1) raf = requestAnimationFrame(s); else Snd.play('magic'); }; s(); }, 'pri'), U.btn(t('আবার', 'Reset'), () => { lev = 0; draw(); }), U.btn(t('+ মান যোগ', '+ Add value'), () => { if (v.length < 12) { v.push(U.rand(0, Math.max(...v, 10))); lev = 0; draw(); } }), U.btn(t('− শেষটা বাদ', '− Remove last'), () => { if (v.length > 2) { v.pop(); lev = 0; draw(); } }));
    const stats = a => { const n = a.length, m = a.reduce((s, x) => s + x, 0) / n, s = a.slice().sort((x, y) => x - y), med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, c = {}; a.forEach(x => c[x] = (c[x] || 0) + 1); const mx = Math.max(...Object.values(c)), mode = mx > 1 ? Object.keys(c).filter(k => c[k] === mx).map(Number) : []; const vr = a.reduce((s, x) => s + (x - m) ** 2, 0) / n; return { m, med, mode, vr, sd: Math.sqrt(vr), rg: s[n - 1] - s[0] }; };
    function draw() {
      const S = stats(v), top = Math.max(...v, 1), H = 270, bw = Math.min(60, 480 / v.length - 8);
      let g = ''; v.forEach((x, i) => { const h = (x + (S.m - x) * lev) / top * H, X = 50 + i * (480 / v.length); g += `<rect x="${X}" y="${300 - h}" width="${bw}" height="${h}" rx="4" fill="#1c7ed6" data-i="${i}" style="cursor:pointer"/><text x="${X + bw / 2}" y="${294 - h}" text-anchor="middle" font-weight="800" font-size="14">${U.num(x + (S.m - x) * lev, lev ? 1 : 0)}</text>`; });
      g += `<path d="M40 ${300 - S.m / top * H}H540" stroke="#e03131" stroke-width="3" stroke-dasharray="8 5"/><text x="540" y="${292 - S.m / top * H}" text-anchor="end" fill="#e03131" font-weight="800">${t('গড়', 'mean')} ${U.num(S.m, 1)}</text><path d="M40 300H540" stroke="var(--ink)" stroke-width="2"/>`;
      svg.innerHTML = g;
      root.querySelector('#stI').innerHTML = `<div class="kv"><span>${t('গড়', 'Mean')}</span><b>${U.num(S.m, 2)}</b><span>${t('মধ্যক', 'Median')}</span><b>${U.num(S.med, 1)}</b><span>${t('প্রচুরক', 'Mode')}</span><b>${S.mode.length ? S.mode.map(x => U.bn(x)).join(', ') : t('নেই', 'none')}</b><span>${t('পরিসর', 'Range')}</span><b>${U.bn(S.rg)}</b><span>${t('ভেদাঙ্ক σ²', 'Variance σ²')}</span><b>${U.num(S.vr, 2)}</b><span>${t('আদর্শ বিচ্যুতি σ', 'Std. deviation σ')}</span><b>${U.num(S.sd, 2)}</b></div><p class="hint">${ds < 2 ? t('দুই ব্যাটারেরই গড় ৩০, কিন্তু ক-এর σ খুব ছোট — তিনি প্রতিদিন প্রায় একই রান করেন, বেশি নির্ভরযোগ্য। খ-এর σ বড় — কখনো দারুণ, কখনো খুব খারাপ।', 'Both average 30, but A’s σ is tiny — very consistent; B swings wildly.') : t('বারে চাপ দিয়ে মান বদলাও: ওপরের অর্ধেকে +১, নিচের অর্ধেকে −১।', 'Tap a bar: top half +1, bottom half −1.')}</p>`;
    }
    svg.addEventListener('click', e => { const i = e.target.dataset && e.target.dataset.i; if (i == null) return; const r = e.target.getBBox(), p = U.pt(svg, e); v[+i] = Math.max(0, v[+i] + (p.y < r.y + r.height / 2 ? 1 : -1)); lev = 0; Snd.play('tick'); draw(); });
    draw();
  }
});
