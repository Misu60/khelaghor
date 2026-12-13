// নতুন প্রাথমিক গণিত ও ধাঁধার টুল (v1.11)
// অনুপ্রেরণা: 更相减损术/公因数/公倍数, 列车过桥, 棋盘麦粒, 三视图, 表面涂色, 四连方拼图, 推理侦探, 统筹规划, 方位认识, 测影识节气, 找规律/串珠子, 狗活动面积, 平移与旋转
// কোড ও ছবি সম্পূর্ণ নিজস্ব

// ---------------- গসাগু ও লসাগু ----------------
Lab.register({
  id: 'gcd-lcm', order: 1031, name: 'গসাগু ও লসাগু', en: 'HCF & LCM', zh: '更相减损术·公倍数', cat: 'number', grades: [4, 5, 6, 7, 8],
  desc: 'আয়তক্ষেত্র থেকে বড় বর্গ কেটে গসাগু, দুই ব্যাঙের লাফে লসাগু', descEn: 'Cut squares from a rectangle for HCF; two jumping frogs for LCM',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="14" width="56" height="36" fill="#fff" stroke="#1d2340" stroke-width="2"/><rect x="4" y="14" width="36" height="36" fill="#74c0fc"/><rect x="40" y="14" width="20" height="20" fill="#ffc9c9"/><rect x="40" y="34" width="16" height="16" fill="#b2f2bb"/></svg>',
  help: '<p><b>কী শিখবে:</b> গসাগু (গরিষ্ঠ সাধারণ গুণনীয়ক) = দুটো সংখ্যাকে নিঃশেষে ভাগ করে এমন সবচেয়ে বড় সংখ্যা। ইউক্লিডের পদ্ধতি: আয়তক্ষেত্র থেকে বারবার সবচেয়ে বড় বর্গ কেটে নাও — শেষ বর্গের বাহুই গসাগু। চীনা গণিতে একই কৌশলের নাম “更相减损术” (বারবার বিয়োগ)।</p><ul><li>লসাগু = দুজনেরই গুণিতক এমন সবচেয়ে ছোট সংখ্যা = a × b ÷ গসাগু।</li><li>উদাহরণ: একটা বাস ৬ মিনিট, আরেকটা ৮ মিনিট পরপর ছাড়ে — একসাথে আবার ছাড়বে ২৪ মিনিট পর।</li></ul>',
  helpEn: '<p>HCF is the largest number dividing both. Euclid: keep cutting the biggest square from the rectangle — the last square’s side is the HCF (Chinese: “更相减损术”). LCM = a × b ÷ HCF.</p>',
  mount(root, U) {
    const t = U.t; let a = 24, b = 18, k = 0, sq = [];
    root.innerHTML = '<div class="row" id="glK"></div><div class="col2"><svg class="fig" viewBox="0 0 560 380" id="glS"></svg><div class="box"><div id="glI" style="font-size:17px"></div></div></div><div class="box" id="glL"></div>';
    const svg = root.querySelector('#glS'), gcd = (x, y) => y ? gcd(y, x % y) : x;
    const sa = U.slider('a', 2, 40, a, 1, v => { a = v; reset(); }), sb = U.slider('b', 2, 40, b, 1, v => { b = v; reset(); });
    root.querySelector('#glK').append(sa, sb, U.btn(t('✂️ পরের বর্গ কাটো', '✂️ Cut next square'), () => { if (k < sq.length) { k++; Snd.play('slide'); draw(); if (k === sq.length) U.good(t(`গসাগু = ${U.bn(gcd(a, b))}`, `HCF = ${gcd(a, b)}`)); } }, 'pri'), U.btn(t('সব কাটো', 'Cut all'), () => { k = sq.length; draw(); }));
    function reset() { sq = []; let x = 0, y = 0, w = a, h = b; while (w && h) { if (w >= h) { sq.push([x, y, h]); x += h; w -= h; } else { sq.push([x, y, w]); y += w; h -= w; } } k = 0; draw(); }
    const COL = ['#74c0fc', '#ffc9c9', '#b2f2bb', '#ffec99', '#d0bfff', '#ffd8a8', '#99e9f2'];
    function draw() {
      const s = Math.min(520 / a, 340 / b), g = gcd(a, b), l = a * b / g;
      let h = `<rect x="20" y="20" width="${a * s}" height="${b * s}" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`;
      sq.slice(0, k).forEach(([x, y, z], i) => { const c = COL[sq.slice(0, i).filter(q => q[2] !== z).length % COL.length]; h += `<rect x="${20 + x * s}" y="${20 + y * s}" width="${z * s}" height="${z * s}" fill="${c}" stroke="var(--ink)" stroke-width="1.5"/>${z * s > 26 ? `<text x="${20 + (x + z / 2) * s}" y="${26 + (y + z / 2) * s}" text-anchor="middle" font-weight="800" font-size="${Math.min(22, z * s / 2)}">${U.bn(z)}</text>` : ''}`; });
      svg.innerHTML = h;
      const steps = []; let x = a, y = b; while (x !== y && steps.length < 12) { steps.push(`(${U.bn(x)}, ${U.bn(y)})`); if (x > y) x -= y; else y -= x; } steps.push(`(${U.bn(x)}, ${U.bn(y)})`);
      root.querySelector('#glI').innerHTML = `<div class="kv"><span>${t('গসাগু', 'HCF')}</span><b>${k === sq.length ? U.bn(g) : '?'}</b><span>${t('লসাগু', 'LCM')}</span><b>${k === sq.length ? U.bn(l) : '?'}</b></div><p class="hint">${t('বারবার বিয়োগ (更相减损术): বড় থেকে ছোট বিয়োগ করতে থাকো যতক্ষণ না দুটো সমান হয়:', 'Repeated subtraction (更相减损术): subtract the smaller from the larger until equal:')}<br>${steps.join(' → ')}${steps.length >= 13 ? ' …' : ''}</p>`;
      const ma = [], mb = []; for (let i = 1; i * a <= Math.min(l, 400) && i <= 20; i++) ma.push(i * a); for (let i = 1; i * b <= Math.min(l, 400) && i <= 20; i++) mb.push(i * b);
      const fmtM = (arr, o) => arr.map(v => o.includes(v) ? `<b style="background:#ffec99;padding:0 4px;border-radius:5px">${U.bn(v)}</b>` : U.bn(v)).join(', ');
      root.querySelector('#glL').innerHTML = `<b>🐸 ${t('ব্যাঙের লাফ', 'Frog jumps')}</b><p>${t(`${U.bn(a)}-এর গুণিতক`, `Multiples of ${a}`)}: ${fmtM(ma, mb)}${ma[ma.length - 1] < l ? ' …' : ''}</p><p>${t(`${U.bn(b)}-এর গুণিতক`, `Multiples of ${b}`)}: ${fmtM(mb, ma)}${mb[mb.length - 1] < l ? ' …' : ''}</p><p>${t('প্রথম যে সংখ্যায় দুই ব্যাঙ একসাথে নামে, সেটাই লসাগু', 'The first place both frogs land is the LCM')} = <b>${U.bn(l)}</b> = ${U.bn(a)} × ${U.bn(b)} ÷ ${U.bn(g)}</p>`;
    }
    reset();
  }
});

// ---------------- ট্রেন সেতু পার হয় ----------------
Lab.register({
  id: 'train-bridge', order: 1032, name: 'ট্রেন সেতু পার হয়', en: 'Train crossing a bridge', zh: '列车过桥', cat: 'problem', grades: [5, 6, 7, 8],
  desc: 'পুরো ট্রেন পার হতে কত সময়? ট্রেনের দৈর্ঘ্যও গুনতে হয়', descEn: 'How long to fully cross? Count the train’s length too',
  icon: '<svg viewBox="0 0 64 64"><path d="M2 44h60" stroke="#495057" stroke-width="4"/><path d="M14 44v14M50 44v14" stroke="#495057" stroke-width="4"/><rect x="6" y="28" width="34" height="14" rx="3" fill="#e03131"/><circle cx="14" cy="43" r="3"/><circle cx="32" cy="43" r="3"/></svg>',
  help: '<p><b>কী শিখবে:</b> ট্রেনের সামনের অংশ সেতুতে ওঠা থেকে পেছনের অংশ সেতু ছাড়া পর্যন্ত ট্রেনকে যেতে হয় <b>সেতুর দৈর্ঘ্য + ট্রেনের দৈর্ঘ্য</b>। সময় = দূরত্ব ÷ বেগ। পদ্মা সেতু প্রায় ৬.১৫ কিমি লম্বা!</p><ul><li>স্লাইডার বদলে “চালাও” চাপো, সামনের আর পেছনের অংশের পথ দেখো।</li><li>সুড়ঙ্গ মোডে: পুরো ট্রেন সুড়ঙ্গের <b>ভেতরে</b> থাকে (সুড়ঙ্গ − ট্রেন) দূরত্ব জুড়ে।</li></ul>',
  helpEn: '<p>From the front entering to the back leaving, the train travels <b>bridge + train length</b>. Time = distance ÷ speed. In a tunnel, the whole train is inside for (tunnel − train).</p>',
  mount(root, U) {
    const t = U.t; let L = 150, B = 450, v = 15, mode = 'bridge', x = -1, raf, run = false;
    root.innerHTML = '<div class="row" id="tbM"></div><svg class="fig" viewBox="0 0 640 220" id="tbS"></svg><div class="col2"><div class="box" id="tbK"></div><div class="box"><div id="tbI" style="font-size:17px"></div><div id="tbQ"></div></div></div>';
    const svg = root.querySelector('#tbS');
    root.querySelector('#tbM').append(U.seg([['bridge', t('সেতু', 'Bridge')], ['tunnel', t('সুড়ঙ্গ', 'Tunnel')]], mode, m => { mode = m; x = -1; draw(); }));
    const sL = U.slider(t('ট্রেনের দৈর্ঘ্য (মি)', 'Train length (m)'), 50, 300, L, 10, n => { L = n; x = -1; draw(); }), sB = U.slider(t('সেতু/সুড়ঙ্গ (মি)', 'Bridge/tunnel (m)'), 100, 900, B, 10, n => { B = n; x = -1; draw(); }), sV = U.slider(t('বেগ (মি/সে)', 'Speed (m/s)'), 5, 40, v, 1, n => { v = n; draw(); });
    root.querySelector('#tbK').append(sL, sB, sV, U.btn(t('▶ চালাও', '▶ Run'), () => { x = -L - 40; run = true; anim(); }, 'pri'));
    function anim() { let last = performance.now(); cancelAnimationFrame(raf); const st = now => { if (!svg.isConnected || !run) return; const dt = Math.min(.05, (now - last) / 1000); last = now; x += v * dt * 6; draw(); if (x < B + 60) raf = requestAnimationFrame(st); else run = false; }; raf = requestAnimationFrame(st); }
    function draw() {
      const sc = 460 / Math.max(B + L, 600), X0 = 90, front = x, back = x - L;
      let g = `<path d="M0 150H640" stroke="#868e96" stroke-width="3"/>`;
      g += mode === 'bridge' ? `<rect x="${X0}" y="150" width="${B * sc}" height="10" fill="#495057"/>${[...Array(5)].map((_, i) => `<rect x="${X0 + i * B * sc / 4 - 4}" y="160" width="8" height="50" fill="#495057"/>`).join('')}<path d="M0 200H640" stroke="#74c0fc" stroke-width="20" opacity=".5"/>` : `<path d="M${X0} 150V90Q${X0 + B * sc / 2} 30 ${X0 + B * sc} 90V150" fill="#a9927d" opacity=".55"/>`;
      g += `<path d="M${X0} 140v-80M${X0 + B * sc} 140v-80" stroke="#e03131" stroke-dasharray="5 4"/>`;
      if (x > -1e5) { const fx = X0 + front * sc, bx = X0 + back * sc; g += `<rect x="${bx}" y="118" width="${L * sc}" height="28" rx="6" fill="#e03131"/><rect x="${fx - 14}" y="122" width="10" height="10" fill="#fff"/>${[...Array(Math.max(2, Math.round(L / 40)))].map((_, i, a) => `<circle cx="${bx + (i + .5) * L * sc / a.length}" cy="148" r="5" fill="#212529"/>`).join('')}`; }
      svg.innerHTML = g;
      const tot = mode === 'bridge' ? B + L : B - L;
      const el = x <= 0 ? 0 : mode === 'bridge' ? Math.min(x, B + L) / v : Math.max(0, Math.min(x - L, B - L)) / v;
      root.querySelector('#tbI').innerHTML = mode === 'bridge' ? t(`<div class="formula">সময় = (সেতু + ট্রেন) ÷ বেগ = (${U.bn(B)} + ${U.bn(L)}) ÷ ${U.bn(v)} = <b>${U.num(tot / v, 1)} সেকেন্ড</b></div><p>ঘড়ি: ${U.num(el, 1)} সে</p>`, `<div class="formula">time = (bridge + train) ÷ speed = (${B} + ${L}) ÷ ${v} = <b>${(tot / v).toFixed(1)} s</b></div><p>Clock: ${el.toFixed(1)} s</p>`) : B > L ? t(`<div class="formula">পুরো ট্রেন ভেতরে থাকার সময় = (সুড়ঙ্গ − ট্রেন) ÷ বেগ = <b>${U.num(tot / v, 1)} সে</b></div>`, `<div class="formula">whole train inside = (tunnel − train) ÷ speed = <b>${(tot / v).toFixed(1)} s</b></div>`) : t('ট্রেন সুড়ঙ্গের চেয়ে লম্বা — কখনোই পুরো ট্রেন ভেতরে থাকে না!', 'The train is longer than the tunnel — it is never fully inside!');
    }
    function quiz() { const vv = U.shuffle([10, 15, 20, 25])[0], tt = U.rand(20, 50), LL = U.shuffle([100, 150, 200, 250])[0], BB = vv * tt - LL; if (BB < 100) return quiz(); const Q = root.querySelector('#tbQ'); Q.innerHTML = '';
      U.ask(Q, t(`${U.bn(LL)} মিটার লম্বা ট্রেন ${U.bn(vv)} মি/সে বেগে ${U.bn(BB)} মিটার সেতু পুরোপুরি পার হতে কত সেকেন্ড লাগবে?`, `A ${LL} m train at ${vv} m/s fully crosses a ${BB} m bridge in how many seconds?`), tt, () => U.after(quiz, 1300)); }
    draw(); quiz();
  }
});

// ---------------- দাবার ঘরে গমের দানা ----------------
Lab.register({
  id: 'wheat-chess', order: 1033, name: 'দাবার ঘরে গমের দানা', en: 'Wheat on a chessboard', zh: '棋盘麦粒', cat: 'number', grades: [4, 5, 6, 7, 8, 9, 10],
  desc: 'প্রতি ঘরে দ্বিগুণ — ৬৪ ঘরে কত দানা? দ্বিগুণ বৃদ্ধির শক্তি', descEn: 'Double each square — how many grains on 64? The power of doubling',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 4h56v56H4z" fill="#f1e0c5"/><path d="M4 4h14v14H4zM32 4h14v14H32zM18 18h14v14H18zM46 18h14v14H46zM4 32h14v14H4zM32 32h14v14H32zM18 46h14v14H18zM46 46h14v14H46z" fill="#8d5524"/><circle cx="53" cy="53" r="4" fill="#fab005"/></svg>',
  help: '<p><b>কী শিখবে:</b> প্রাচীন ভারতের এক কিংবদন্তি: দাবা আবিষ্কারক রাজার কাছে চাইলেন প্রথম ঘরে ১টা দানা, দ্বিতীয়তে ২টা, তৃতীয়তে ৪টা… প্রতি ঘরে আগের দ্বিগুণ। ৬৪তম ঘরে লাগে 2⁶³ দানা, মোট 2⁶⁴ − 1 — সারা পৃথিবীর হাজার বছরের গমের চেয়েও বেশি!</p><ul><li>ঘরে চাপ দিয়ে এগোও বা “সব ঘর ভরো”।</li><li>এই “সূচকীয় বৃদ্ধি” দেখা যায় চক্রবৃদ্ধি সুদে, ব্যাকটেরিয়া আর গুজব ছড়ানোয়।</li></ul>',
  helpEn: '<p>Legend: the inventor of chess asked for 1 grain on the first square, 2 on the next, 4, 8… Square 64 needs 2⁶³; the total 2⁶⁴ − 1 is more wheat than the world grows in a thousand years. That’s exponential growth.</p>',
  mount(root, U) {
    const t = U.t; let n = 0, timer;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 400 400" id="wcS" style="max-width:420px"></svg><div class="box"><div class="row" id="wcK"></div><div id="wcI" style="font-size:17px;word-break:break-all"></div></div></div>';
    const svg = root.querySelector('#wcS'), big = s => U.bn(s.replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    root.querySelector('#wcK').append(U.btn(t('পরের ঘর', 'Next square'), () => { if (n < 64) { n++; Snd.play('pop', 1 + n / 64); draw(); } }, 'pri'), U.btn(t('সব ঘর ভরো', 'Fill all'), () => { clearInterval(timer); timer = setInterval(() => { if (!svg.isConnected || n >= 64) { clearInterval(timer); if (n >= 64) U.win(t('৬৪ ঘর ভরা!', 'All 64 filled!')); return; } n++; Snd.play('tick', 1 + n / 64); draw(); }, 70); }), U.btn(t('আবার', 'Reset'), () => { clearInterval(timer); n = 0; draw(); }));
    function draw() {
      let g = ''; for (let i = 0; i < 64; i++) { const r = 7 - Math.floor(i / 8), c = Math.floor(i / 8) % 2 ? 7 - i % 8 : i % 8, x = c * 50, y = r * 50, dark = (r + c) % 2; g += `<rect x="${x}" y="${y}" width="50" height="50" fill="${dark ? '#b58863' : '#f0d9b5'}" data-i="${i}"/>`;
        if (i < n) { const fill = Math.min(1, (i + 1) / 64 * 1.2); g += `<circle cx="${x + 25}" cy="${y + 25}" r="${4 + fill * 18}" fill="#fab005" opacity=".9"/>`; } g += `<text x="${x + 4}" y="${y + 13}" font-size="10" fill="${dark ? '#fff' : '#495057'}">${U.bn(i + 1)}</text>`; }
      svg.innerHTML = g;
      if (!n) { root.querySelector('#wcI').innerHTML = t('প্রথম ঘর থেকে শুরু করো — নিচের বাম কোণে।', 'Start from square 1 — bottom-left corner.'); return; }
      const here = (1n << BigInt(n - 1)).toString(), tot = ((1n << BigInt(n)) - 1n).toString(), tonnes = Number(tot) * .065 / 1e6;
      root.querySelector('#wcI').innerHTML = `<div class="kv"><span>${t('ঘর', 'Square')}</span><b>${U.bn(n)}</b><span>${t('এই ঘরে', 'On this square')}</span><b>2<sup>${U.bn(n - 1)}</sup> = ${big(here)}</b><span>${t('এ পর্যন্ত মোট', 'Total so far')}</span><b>2<sup>${U.bn(n)}</sup> − ১ = ${big(tot)}</b><span>${t('ওজন (১ দানা ≈ ০.০৬৫ গ্রাম)', 'Mass (1 grain ≈ 0.065 g)')}</span><b>${tonnes < 1 ? U.num(tonnes * 1e6, 1) + t(' গ্রাম', ' g') : U.num(tonnes, 0) + t(' টন', ' t')}</b></div>${n === 64 ? `<p>${t(`পৃথিবীতে বছরে মোটামুটি ৮০ কোটি টন গম হয়। এই দানা জোগাড় করতে লাগবে প্রায় <b>${U.num(tonnes / 8e8, 0)} বছর</b>!`, `The world grows about 800 million tonnes of wheat a year. This would take about <b>${(tonnes / 8e8).toFixed(0)} years</b>!`)}</p>` : `<p class="hint">${t('খেয়াল করো: প্রতিটা ঘরে আগের সব ঘরের যোগফলের চেয়ে ১টা বেশি দানা থাকে।', 'Notice: each square holds one more than all previous squares combined.')}</p>`}`;
    }
    svg.addEventListener('click', e => { const i = e.target.dataset && e.target.dataset.i; if (i != null && +i === n) { n++; Snd.play('pop'); draw(); } });
    draw();
  }
});

// ---------------- আইসোমেট্রিক সাহায্যকারী ----------------
const ISO = (ox, oy, s) => { const c = Math.cos(Math.PI / 6) * s, h = Math.sin(Math.PI / 6) * s, P = (i, j, k) => [ox + (i - j) * c, oy + (i + j) * h - k * s], poly = (pts, fill) => `<path d="M${pts.map(p => P(...p).map(v => v.toFixed(1)).join(' ')).join('L')}Z" fill="${fill}" stroke="#1d2340" stroke-width="1.2" stroke-linejoin="round"/>`;
  return { P, cube(i, j, k, top, right, left) { return poly([[i, j, k + 1], [i + 1, j, k + 1], [i + 1, j + 1, k + 1], [i, j + 1, k + 1]], top) + poly([[i + 1, j, k], [i + 1, j + 1, k], [i + 1, j + 1, k + 1], [i + 1, j, k + 1]], right) + poly([[i, j + 1, k], [i + 1, j + 1, k], [i + 1, j + 1, k + 1], [i, j + 1, k + 1]], left); }, poly }; };

// ---------------- তিন দিক থেকে দেখা (ত্রিমাত্রিক দৃশ্য) ----------------
Lab.register({
  id: 'three-views', order: 1034, name: 'তিন দিক থেকে দেখা', en: 'Three views of a solid', zh: '三视图', cat: 'geometry', grades: [4, 5, 6, 7, 8, 9],
  desc: 'ঘনক সাজাও — সামনে, পাশে আর ওপর থেকে কেমন দেখায়?', descEn: 'Stack cubes — what do the front, side and top views look like?',
  icon: '<svg viewBox="0 0 64 64"><path d="M20 24l12-6 12 6-12 6z" fill="#74c0fc" stroke="#1d2340"/><path d="M20 24v14l12 6V30z" fill="#1c7ed6" stroke="#1d2340"/><path d="M44 24v14l-12 6V30z" fill="#4dabf7" stroke="#1d2340"/><rect x="4" y="48" width="8" height="8" fill="#fab005"/><rect x="28" y="48" width="8" height="8" fill="#fab005"/><rect x="52" y="48" width="8" height="8" fill="#fab005"/></svg>',
  help: '<p><b>কী শিখবে:</b> প্রকৌশলী আর স্থপতিরা ত্রিমাত্রিক বস্তু কাগজে আঁকেন তিনটা দৃশ্য দিয়ে — সামনের দৃশ্য, পাশের দৃশ্য আর ওপরের দৃশ্য (নকশা বা প্ল্যান)।</p><ul><li>“বানাও” মোডে নিচের ৩×৩ ঘরে চাপ দিয়ে ঘনকের উচ্চতা বাড়াও (৩-এর পর আবার ০)।</li><li>“কুইজ” মোডে বলো কোন ছবিটা ঠিক দৃশ্য।</li></ul>',
  helpEn: '<p>Engineers draw a solid with three views — front, side and top (plan). Tap the 3×3 grid to stack cubes; in Quiz, pick the correct view.</p>',
  mount(root, U) {
    const t = U.t; let H = [[1, 2, 0], [0, 3, 1], [1, 1, 0]], mode = 'build', qv;
    root.innerHTML = '<div class="row" id="tvM"></div><div class="col2"><svg class="fig" viewBox="0 0 420 360" id="tvS"></svg><div class="box" id="tvR"></div></div><div id="tvQ"></div>';
    root.querySelector('#tvM').append(U.seg([['build', t('বানাও', 'Build')], ['quiz', t('কুইজ', 'Quiz')]], mode, m => { mode = m; if (m === 'quiz') quiz(); else { root.querySelector('#tvQ').innerHTML = ''; draw(); } }));
    const views = h => ({ front: [0, 1, 2].map(i => Math.max(...[0, 1, 2].map(j => h[i][j]))), side: [2, 1, 0].map(j => Math.max(...[0, 1, 2].map(i => h[i][j]))), top: [0, 1, 2].map(j => [0, 1, 2].map(i => h[i][j] > 0)) });
    const colSvg = (cols, c) => `<svg viewBox="0 0 96 96" width="96" height="96">${cols.map((v, x) => [...Array(v)].map((_, y) => `<rect x="${x * 30 + 3}" y="${90 - (y + 1) * 30}" width="30" height="30" fill="${c}" stroke="#1d2340"/>`).join('')).join('')}<path d="M0 93H96" stroke="#495057" stroke-width="2"/></svg>`;
    const topSvg = (g, c) => `<svg viewBox="0 0 96 96" width="96" height="96">${g.map((row, y) => row.map((v, x) => `<rect x="${x * 30 + 3}" y="${(2 - y) * 30 + 3}" width="30" height="30" fill="${v ? c : 'none'}" stroke="${v ? '#1d2340' : 'var(--line)'}"/>`).join('')).join('')}</svg>`;
    function draw() {
      const iso = ISO(210, 140, 42); let g = '';
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) g += iso.poly([[i, j, 0], [i + 1, j, 0], [i + 1, j + 1, 0], [i, j + 1, 0]], 'rgba(134,142,150,.15)').replace('<path', `<path data-c="${i},${j}" style="cursor:pointer"`);
      const cells = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < H[i][j]; k++) cells.push([i, j, k]);
      cells.sort((a, b) => a[0] + a[1] - b[0] - b[1] || a[2] - b[2]).forEach(([i, j, k]) => { g += iso.cube(i, j, k, '#a5d8ff', '#4dabf7', '#1c7ed6').replace(/<path/g, `<path data-c="${i},${j}" style="cursor:pointer"`); });
      const [fx, fy] = iso.P(1.5, 3.6, 0), [sx, sy] = iso.P(3.6, 1.5, 0);
      g += `<text x="${fx - 30}" y="${fy + 20}" font-weight="800" fill="#e8590c">${t('↗ সামনে', '↗ Front')}</text><text x="${sx + 6}" y="${sy + 20}" font-weight="800" fill="#2f9e44">${t('↖ পাশ', '↖ Side')}</text>`;
      root.querySelector('#tvS').innerHTML = g;
      const V = views(H); if (mode === 'build') root.querySelector('#tvR').innerHTML = `<div class="row" style="justify-content:space-around;text-align:center"><div>${colSvg(V.front, '#ffa94d')}<br><b>${t('সামনের দৃশ্য', 'Front view')}</b></div><div>${colSvg(V.side, '#8ce99a')}<br><b>${t('পাশের দৃশ্য', 'Side view')}</b></div><div>${topSvg(V.top, '#ffe066')}<br><b>${t('ওপরের দৃশ্য', 'Top view')}</b></div></div><p class="hint">${t('মোট ঘনক', 'Total cubes')}: <b>${U.bn(H.flat().reduce((s, v) => s + v, 0))}</b> · ${t('খেয়াল করো: সামনের দৃশ্য থেকে পেছনের লুকানো ঘনক বোঝা যায় না — তাই তিনটা দৃশ্যই লাগে।', 'Hidden cubes can’t be seen from the front — that’s why we need all three views.')}</p>`;
    }
    root.querySelector('#tvS').addEventListener('click', e => { if (mode !== 'build') return; const c = e.target.getAttribute && e.target.getAttribute('data-c'); if (!c) return; const [i, j] = c.split(',').map(Number); H[i][j] = (H[i][j] + 1) % 4; Snd.play('pop'); draw(); });
    function quiz() {
      H = [0, 1, 2].map(() => [0, 1, 2].map(() => U.rand(0, 3))); if (H.flat().every(v => !v)) H[1][1] = 2; draw();
      const kind = U.shuffle(['front', 'side', 'top'])[0], V = views(H), key = v => JSON.stringify(v[kind]), opts = [V]; let guard = 0;
      while (opts.length < 3 && guard++ < 200) { const h2 = H.map(r => r.slice()); const i = U.rand(0, 2), j = U.rand(0, 2); h2[i][j] = (h2[i][j] + U.rand(1, 3)) % 4; const v2 = views(h2); if (!opts.some(o => key(o) === key(v2))) opts.push(v2); }
      const ord = U.shuffle(opts.map((_, i) => i)), nm = { front: t('সামনের দৃশ্য', 'front view'), side: t('পাশের দৃশ্য', 'side view'), top: t('ওপরের দৃশ্য', 'top view') }[kind];
      root.querySelector('#tvR').innerHTML = `<p style="font-size:18px">${t(`কোনটা এই বস্তুর <b>${nm}</b>?`, `Which is the <b>${nm}</b>?`)}</p><div class="row" id="tvO" style="justify-content:space-around"></div>`;
      ord.forEach(i => { const b = U.el('button', { class: 'btn' }, kind === 'top' ? topSvg(opts[i].top, '#ffe066') : colSvg(opts[i][kind], kind === 'front' ? '#ffa94d' : '#8ce99a')); b.onclick = () => { if (i === 0) { U.good(); U.after(quiz, 1200); } else U.bad(); }; root.querySelector('#tvO').append(b); });
    }
    draw();
  }
});

// ---------------- রং করা ঘনক কেটে ফেলো ----------------
Lab.register({
  id: 'painted-cube', order: 1035, name: 'রং করা ঘনক', en: 'Painted cube puzzle', zh: '表面涂色', cat: 'geometry', grades: [5, 6, 7, 8, 9],
  desc: 'বড় ঘনকের বাইরে রং করে ছোট ঘনকে কাটো — কয়টার কয় দিকে রং?', descEn: 'Paint a big cube, cut it up — how many small cubes have 3, 2, 1, 0 painted faces?',
  icon: '<svg viewBox="0 0 64 64"><path d="M8 20l24-12 24 12-24 12z" fill="#ffe066" stroke="#1d2340"/><path d="M8 20v26l24 12V32z" fill="#ff8787" stroke="#1d2340"/><path d="M56 20v26L32 58V32z" fill="#ffa94d" stroke="#1d2340"/></svg>',
  help: '<p><b>কী শিখবে:</b> n×n×n ঘনকের বাইরে রং করে n³টা ছোট ঘনকে কাটলে — কোণের ৮টায় ৩ দিকে রং, প্রতিটা ধারের মাঝে ১২(n−২)টায় ২ দিকে, প্রতিটা তলের মাঝে ৬(n−২)²টায় ১ দিকে, আর ভেতরে (n−২)³টায় কোনো রং নেই।</p><ul><li>n বদলাও, রঙের ঘরে চাপ দিয়ে সেই ধরনের ঘনকগুলো আলাদা করে দেখো।</li><li>যোগফল যাচাই করো: সব মিলে n³ হয়।</li></ul>',
  helpEn: '<p>Paint an n×n×n cube and cut it into n³ small cubes: 8 corners have 3 painted faces, 12(n−2) edge cubes have 2, 6(n−2)² face cubes have 1, and (n−2)³ inside have none.</p>',
  mount(root, U) {
    const t = U.t; let n = 4, hi = -1;
    root.innerHTML = '<div class="row" id="pcK"></div><div class="col2"><svg class="fig" viewBox="0 0 420 400" id="pcS"></svg><div class="box"><div id="pcI"></div><div id="pcQ"></div></div></div>';
    const C = { 3: '#ff6b6b', 2: '#ffa94d', 1: '#ffe066', 0: '#ced4da' };
    root.querySelector('#pcK').append(U.slider('n', 2, 8, n, 1, v => { n = v; draw(); quiz(); }));
    const cnt = k => k === 3 ? 8 : k === 2 ? 12 * Math.max(0, n - 2) : k === 1 ? 6 * Math.max(0, n - 2) ** 2 : Math.max(0, n - 2) ** 3;
    const cat = (...b) => b.filter(Boolean).length;
    function draw() {
      const s = 170 / n, iso = ISO(210, 30 + 170, s); let g = '';
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { // ওপরের তল k=n
        const c = 1 + cat(i === 0 || i === n - 1) + cat(j === 0 || j === n - 1); g += iso.poly([[i, j, n], [i + 1, j, n], [i + 1, j + 1, n], [i, j + 1, n]], hi < 0 || hi === c ? C[c] : '#f1f3f5'); }
      for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { const c = 1 + cat(j === 0 || j === n - 1) + cat(k === 0 || k === n - 1); g += iso.poly([[n, j, k], [n, j + 1, k], [n, j + 1, k + 1], [n, j, k + 1]], hi < 0 || hi === c ? C[c] : '#e9ecef'); }
      for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { const c = 1 + cat(i === 0 || i === n - 1) + cat(k === 0 || k === n - 1); g += iso.poly([[i, n, k], [i + 1, n, k], [i + 1, n, k + 1], [i, n, k + 1]], hi < 0 || hi === c ? C[c] : '#dee2e6'); }
      if (hi === 0 && n > 2) { const iso2 = ISO(380, 300, 60 / (n - 2) * .5); for (let i = 0; i < n - 2; i++) for (let j = 0; j < n - 2; j++) for (let k = 0; k < n - 2; k++) g += iso2.cube(i, j, k, '#dee2e6', '#adb5bd', '#ced4da'); g += `<text x="380" y="390" text-anchor="middle" font-size="13">${t('ভেতরের অংশ', 'inside')}</text>`; }
      root.querySelector('#pcS').innerHTML = g;
      const I = root.querySelector('#pcI'); I.innerHTML = '';
      [[3, t('৩ দিকে রং (কোণ)', '3 faces (corners)'), '৮', '8'], [2, t('২ দিকে রং (ধার)', '2 faces (edges)'), '১২ × (n−২)', '12(n−2)'], [1, t('১ দিকে রং (তল)', '1 face (faces)'), '৬ × (n−২)²', '6(n−2)²'], [0, t('রং নেই (ভেতরে)', 'No paint (inside)'), '(n−২)³', '(n−2)³']].forEach(([k, nm, fb, fe]) => {
        const b = U.btn(`${nm}: ${t(fb, fe)} = ${U.bn(cnt(k))}`, () => { hi = hi === k ? -1 : k; draw(); }); b.style.cssText = `background:${C[k]};color:#1d2340;display:block;width:100%;margin:5px 0;text-align:left;${hi === k ? 'outline:3px solid #1d2340' : ''}`; I.append(b); });
      I.append(U.el('p', { class: 'hint' }, `${U.bn(cnt(3))} + ${U.bn(cnt(2))} + ${U.bn(cnt(1))} + ${U.bn(cnt(0))} = ${U.bn(n ** 3)} = n³ ✓`));
    }
    function quiz() { const Q = root.querySelector('#pcQ'); Q.innerHTML = ''; const m = U.rand(3, 10), k = U.rand(0, 2), nm = [t('কোনো দিকে রং নেই', 'no painted face'), t('ঠিক ১ দিকে রং', 'exactly 1 painted face'), t('ঠিক ২ দিকে রং', 'exactly 2 painted faces')][k], ans = k === 2 ? 12 * (m - 2) : k === 1 ? 6 * (m - 2) ** 2 : (m - 2) ** 3;
      U.ask(Q, t(`${U.bn(m)}×${U.bn(m)}×${U.bn(m)} ঘনকে কয়টা ছোট ঘনকের ${nm}?`, `In a ${m}×${m}×${m} cube, how many small cubes have ${nm}?`), ans, () => U.after(quiz, 1300)); }
    draw(); quiz();
  }
});

// ---------------- টেট্রোমিনো দিয়ে ঘর ভরাও ----------------
Lab.register({
  id: 'tetromino', order: 1036, name: 'টেট্রোমিনো ধাঁধা', en: 'Tetromino tiling', zh: '四连方拼图', cat: 'puzzle', grades: [3, 4, 5, 6, 7, 8, 9, 10],
  desc: 'চার-বর্গের টুকরো ঘুরিয়ে-উল্টিয়ে বোর্ড ভরাও — একটা আসলে অসম্ভব!', descEn: 'Rotate and flip four-square pieces to fill the board — one is impossible!',
  icon: '<svg viewBox="0 0 64 64"><g stroke="#fff" stroke-width="2"><rect x="4" y="4" width="14" height="14" fill="#1c7ed6"/><rect x="4" y="18" width="14" height="14" fill="#1c7ed6"/><rect x="4" y="32" width="14" height="14" fill="#1c7ed6"/><rect x="18" y="32" width="14" height="14" fill="#1c7ed6"/><rect x="32" y="18" width="14" height="14" fill="#e8590c"/><rect x="46" y="18" width="14" height="14" fill="#e8590c"/><rect x="32" y="32" width="14" height="14" fill="#e8590c"/><rect x="46" y="32" width="14" height="14" fill="#e8590c"/></g></svg>',
  help: '<p><b>কী শিখবে:</b> স্থান-ধারণা আর যুক্তি। টেট্রিস খেলার টুকরোগুলোই টেট্রোমিনো — চারটা বর্গ জোড়া লাগানো।</p><ul><li>নিচ থেকে একটা টুকরো বাছো, “ঘোরাও” বা “উল্টাও” দিয়ে দিক ঠিক করো, তারপর বোর্ডের যে ঘরে টুকরোর বাম-ওপরের কোণ বসবে সেখানে চাপ দাও।</li><li>বসানো টুকরোতে চাপ দিলে ফেরত আসে।</li><li>শেষ ধাঁধাটা কেউ পারবে না — দাবার ছক রং করে প্রমাণ দেখো কেন!</li></ul>',
  helpEn: '<p>Tetris pieces are tetrominoes. Pick a piece, rotate or flip it, then tap where its top-left corner should go. Tap a placed piece to take it back. The last puzzle is impossible — the chessboard colouring proves why!</p>',
  mount(root, U) {
    const t = U.t;
    const SH = { I: [[0, 0], [1, 0], [2, 0], [3, 0]], O: [[0, 0], [1, 0], [0, 1], [1, 1]], T: [[0, 0], [1, 0], [2, 0], [1, 1]], L: [[0, 0], [0, 1], [0, 2], [1, 2]], S: [[1, 0], [2, 0], [0, 1], [1, 1]] }, COL = { I: '#1c7ed6', O: '#fab005', T: '#ae3ec9', L: '#e8590c', S: '#2f9e44' };
    const PZ = [[4, 4, 'IIOO'], [4, 4, 'LLLL'], [4, 4, 'TTTT'], [5, 4, 'ILLOS'], [4, 5, 'TTLLS'], [5, 4, 'IOTLS']];
    let pi = 0, W, Hh, avail, placed, sel = null, rot = 0, flip = false;
    root.innerHTML = '<div class="row" id="ttP"></div><div class="col2"><svg class="fig" viewBox="0 0 360 300" id="ttS" style="max-width:420px"></svg><div class="box"><div class="row" id="ttA"></div><div class="row" id="ttB"></div><div id="ttI" class="hint"></div></div></div>';
    const svg = root.querySelector('#ttS');
    root.querySelector('#ttP').append(U.seg(PZ.map((p, i) => [i, `${U.bn(i + 1)}. ${U.bn(p[0])}×${U.bn(p[1])}`]), 0, v => { pi = +v; load(); }));
    root.querySelector('#ttB').append(U.btn(t('↻ ঘোরাও', '↻ Rotate'), () => { rot = (rot + 1) % 4; Snd.play('slide'); palette(); }), U.btn(t('⇋ উল্টাও', '⇋ Flip'), () => { flip = !flip; Snd.play('slide'); palette(); }), U.btn(t('আবার', 'Restart'), load), U.btn(t('🤔 অসম্ভব?', '🤔 Impossible?'), proof));
    const orient = k => { let c = SH[k].map(p => p.slice()); if (flip) c = c.map(([x, y]) => [-x, y]); for (let r = 0; r < rot; r++) c = c.map(([x, y]) => [-y, x]); const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]); };
    function load() { [W, Hh] = PZ[pi]; avail = PZ[pi][2].split(''); placed = []; sel = avail[0]; rot = 0; flip = false; root.querySelector('#ttI').innerHTML = ''; palette(); draw(); }
    function palette() {
      const A = root.querySelector('#ttA'); A.innerHTML = '';
      avail.forEach((k, idx) => { const c = sel === k && idx === avail.indexOf(k) ? orient(k) : SH[k], b = U.el('button', { class: 'btn' + (sel === k && idx === avail.indexOf(k) ? ' pri' : '') }, `<svg viewBox="0 0 48 48" width="44" height="44">${c.map(([x, y]) => `<rect x="${x * 11 + 2}" y="${y * 11 + 2}" width="10" height="10" fill="${COL[k]}"/>`).join('')}</svg>`); b.onclick = () => { sel = k; Snd.play('click'); palette(); }; A.append(b); });
    }
    function occ() { const o = {}; placed.forEach((p, i) => p.cells.forEach(([x, y]) => o[x + ',' + y] = i)); return o; }
    function draw() {
      const s = Math.min(300 / W, 260 / Hh), o = occ(); let g = '';
      for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const i = o[x + ',' + y]; g += `<rect x="${10 + x * s}" y="${10 + y * s}" width="${s - 2}" height="${s - 2}" rx="5" fill="${i != null ? COL[placed[i].k] : svg._chk ? ((x + y) % 2 ? '#495057' : '#f8f9fa') : 'rgba(134,142,150,.18)'}" stroke="${svg._chk ? '#868e96' : 'none'}" data-x="${x}" data-y="${y}" style="cursor:pointer"/>`; }
      svg.innerHTML = g;
    }
    svg.addEventListener('click', e => {
      const x = +e.target.getAttribute('data-x'), y = +e.target.getAttribute('data-y'); if (isNaN(x)) return; const o = occ();
      if (o[x + ',' + y] != null) { const p = placed.splice(o[x + ',' + y], 1)[0]; avail.push(p.k); sel = p.k; Snd.play('drop'); palette(); draw(); return; }
      if (!sel) return; const cells = orient(sel).map(([a, b]) => [a + x, b + y]);
      if (cells.some(([a, b]) => a >= W || b >= Hh || o[a + ',' + b] != null)) { U.bad(t('এখানে আঁটে না', 'Doesn’t fit here')); return; }
      placed.push({ k: sel, cells }); avail.splice(avail.indexOf(sel), 1); sel = avail[0] || null; Snd.play('pop'); palette(); draw();
      if (!avail.length) U.win(t('বোর্ড ভরে গেছে!', 'Board filled!'));
    });
    function proof() {
      svg._chk = !svg._chk; draw(); const I = root.querySelector('#ttI');
      I.innerHTML = svg._chk ? (pi === 5 ? t('<b>দাবার ছক দিয়ে প্রমাণ:</b> ৫×৪ বোর্ডে ১০টা কালো আর ১০টা সাদা ঘর। I, O, L, S — প্রতিটা যেখানেই বসাও, ঢাকে ২টা কালো + ২টা সাদা। কিন্তু T ঢাকে ৩+১ বা ১+৩। তাহলে মোট কালো ঘর হবে ২+২+২+২+(১ বা ৩) = বিজোড় — অথচ লাগবে ১০ (জোড়)। তাই <b>অসম্ভব!</b> গণিতবিদরা এভাবে চেষ্টা না করেই প্রমাণ করেন।', '<b>Proof by colouring:</b> the 5×4 board has 10 black and 10 white squares. I, O, L and S each cover 2 + 2, but T covers 3 + 1. So the black total is odd, never 10 — <b>impossible!</b>') : t('দাবার ছক রং দেখাচ্ছে। এই ধাঁধাটা সম্ভব — চেষ্টা চালিয়ে যাও! (শেষ ধাঁধাটাই অসম্ভব)', 'Chessboard colouring shown. This one is possible — keep trying! (Only the last one is impossible.)')) : '';
    }
    load();
  }
});

// ---------------- যুক্তির গোয়েন্দা ----------------
Lab.register({
  id: 'logic-grid', order: 1037, name: 'যুক্তির গোয়েন্দা', en: 'Logic grid detective', zh: '推理侦探', cat: 'puzzle', grades: [3, 4, 5, 6, 7, 8, 9, 10],
  desc: 'সূত্র পড়ে ✓ আর ✗ দিয়ে কে কোনটা পছন্দ করে বের করো', descEn: 'Read the clues and mark ✓ / ✗ to find who likes what',
  icon: '<svg viewBox="0 0 64 64"><circle cx="26" cy="26" r="16" fill="none" stroke="#1d2340" stroke-width="5"/><path d="M38 38l18 18" stroke="#1d2340" stroke-width="7" stroke-linecap="round"/><text x="20" y="32" font-size="18" font-weight="900" fill="#2f9e44">✓</text></svg>',
  help: '<p><b>কী শিখবে:</b> যুক্তি দিয়ে বাদ দেওয়ার পদ্ধতি — গোয়েন্দা, বিজ্ঞানী আর প্রোগ্রামাররা এভাবেই চিন্তা করেন। প্রতিটা সারিতে আর কলামে ঠিক একটাই ✓ থাকে।</p><ul><li>ঘরে একবার চাপ দিলে ✗ (হতে পারে না), দুবার চাপ দিলে ✓ (এটাই), তিনবারে খালি।</li><li>✓ দিলে সেই সারি-কলামের বাকি ঘরে নিজে থেকেই ✗ বসে।</li></ul>',
  helpEn: '<p>Logical elimination — how detectives and programmers think. Each row and column has exactly one ✓. Tap once for ✗, twice for ✓, three times to clear.</p>',
  mount(root, U) {
    const t = U.t;
    const PZ = [
      { p: t('রাফি,তানহা,সাকিব', 'Rafi,Tanha,Sakib'), i: t('আম,কলা,লিচু', 'Mango,Banana,Lychee'), c: [t('রাফি আম খায় না।', 'Rafi doesn’t eat mango.'), t('তানহা লিচু খায়।', 'Tanha eats lychee.')], s: [1, 2, 0] },
      { p: t('নীলা,জয়,মিতু', 'Nila,Joy,Mitu'), i: t('লাল,সবুজ,নীল', 'Red,Green,Blue'), c: [t('নীলা নীল রং পছন্দ করে না।', 'Nila doesn’t like blue.'), t('জয় লাল বা নীল কোনোটাই নেয়নি।', 'Joy took neither red nor blue.')], s: [0, 1, 2] },
      { p: t('আরিফ,বিথী,চঞ্চল', 'Arif,Bithi,Chanchal'), i: t('বিড়াল,পাখি,মাছ', 'Cat,Bird,Fish'), c: [t('বিড়ালের মালিক আরিফ নয়।', 'Arif doesn’t own the cat.'), t('বিথী পাখি বা বিড়াল পোষে না।', 'Bithi keeps neither a bird nor a cat.')], s: [1, 2, 0] },
      { p: t('রিনা,শুভ,তমা,দীপ', 'Rina,Shuvo,Toma,Dip'), i: t('ক্রিকেট,ফুটবল,দাবা,ব্যাডমিন্টন', 'Cricket,Football,Chess,Badminton'), c: [t('রিনা দাবা খেলে।', 'Rina plays chess.'), t('শুভ ক্রিকেট বা ফুটবল খেলে না।', 'Shuvo plays neither cricket nor football.'), t('তমা ক্রিকেট খেলে না।', 'Toma doesn’t play cricket.')], s: [2, 3, 1, 0] },
      { p: t('মা,বাবা,দাদি,আমি', 'Mum,Dad,Grandma,Me'), i: t('চা,কফি,দুধ,পানি', 'Tea,Coffee,Milk,Water'), c: [t('দাদি চা বা কফি খান না।', 'Grandma drinks neither tea nor coffee.'), t('আমি শুধু দুধ খাই।', 'I only drink milk.'), t('বাবা গরম পানীয় খান, কিন্তু চা নয়।', 'Dad drinks something hot, but not tea.')], s: [0, 1, 3, 2] }
    ];
    let pi = 0, G;
    root.innerHTML = '<div class="row" id="lgP"></div><div class="col2"><div class="box"><b>' + t('সূত্র', 'Clues') + '</b><ol id="lgC" style="font-size:18px"></ol></div><div><table id="lgT" style="border-collapse:collapse;font-size:17px"></table><div class="row" id="lgB"></div></div></div>';
    root.querySelector('#lgP').append(U.seg(PZ.map((_, i) => [i, t('রহস্য ', 'Case ') + U.bn(i + 1)]), 0, v => { pi = +v; load(); }));
    root.querySelector('#lgB').append(U.btn(t('যাচাই', 'Check'), check, 'pri'), U.btn(t('মুছে ফেলো', 'Clear'), load));
    function load() { const P = PZ[pi], n = P.s.length; G = [...Array(n)].map(() => Array(n).fill(0)); root.querySelector('#lgC').innerHTML = P.c.map(c => `<li>${c}</li>`).join('') + `<li class="hint">${t('প্রত্যেকে আলাদা একটা জিনিস নিয়েছে।', 'Each has a different one.')}</li>`; draw(); }
    function draw() {
      const P = PZ[pi], ps = P.p.split(','), is = P.i.split(','), T = root.querySelector('#lgT');
      T.innerHTML = `<tr><th></th>${is.map(x => `<th style="padding:6px">${x}</th>`).join('')}</tr>` + ps.map((p, r) => `<tr><th style="padding:6px;text-align:right">${p}</th>${is.map((_, c) => `<td data-r="${r}" data-c="${c}" style="width:58px;height:52px;border:2px solid var(--line);text-align:center;font-size:26px;font-weight:900;cursor:pointer;color:${G[r][c] === 2 ? '#2f9e44' : '#e03131'}">${G[r][c] === 1 ? '✗' : G[r][c] === 2 ? '✓' : ''}</td>`).join('')}</tr>`).join('');
    }
    root.querySelector('#lgT').addEventListener('click', e => { const td = e.target.closest('td'); if (!td) return; const r = +td.dataset.r, c = +td.dataset.c; G[r][c] = (G[r][c] + 1) % 3; if (G[r][c] === 2) G.forEach((row, rr) => row.forEach((v, cc) => { if ((rr === r) !== (cc === c) && v === 0) G[rr][cc] = 1; })); Snd.play('tick'); draw(); });
    function check() { const s = PZ[pi].s; if (s.every((c, r) => G[r][c] === 2) && G.flat().filter(v => v === 2).length === s.length) U.win(t('রহস্য সমাধান! 🕵️', 'Case solved! 🕵️')); else if (s.some((c, r) => G[r][c] === 1)) U.bad(t('কোথাও একটা সঠিক ঘরে ✗ দিয়েছ — সূত্রগুলো আবার পড়ো', 'You crossed out a correct box — re-read the clues')); else U.bad(t('এখনো শেষ হয়নি', 'Not finished yet')); }
    load();
  }
});

// ---------------- সময় বাঁচানোর পরিকল্পনা ----------------
Lab.register({
  id: 'schedule', order: 1038, name: 'সময় বাঁচানোর পরিকল্পনা', en: 'Smart scheduling', zh: '统筹规划', cat: 'problem', grades: [4, 5, 6, 7, 8, 9, 10],
  desc: 'পানি ফোটার সময় অন্য কাজ সেরে নাও — সবচেয়ে কম সময় কত?', descEn: 'Do other jobs while the water boils — what’s the shortest time?',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="10" width="40" height="10" rx="3" fill="#1c7ed6"/><rect x="14" y="26" width="16" height="10" rx="3" fill="#e8590c"/><rect x="30" y="26" width="12" height="10" rx="3" fill="#2f9e44"/><rect x="44" y="42" width="16" height="10" rx="3" fill="#ae3ec9"/></svg>',
  help: '<p><b>কী শিখবে:</b> কিছু কাজ যন্ত্র নিজে করে (পানি ফোটা, ভাত রান্না), তখন আমরা হাতের অন্য কাজ সেরে নিতে পারি। চীনা গণিতবিদ হুয়া লুওগেং চা বানানোর উদাহরণ দিয়ে এই “统筹方法” (সমন্বিত পরিকল্পনা) জনপ্রিয় করেন। বড় প্রকল্প, কারখানা আর কম্পিউটারের কাজ ভাগ করাও এভাবে হয়।</p><ul><li>যে কাজগুলো অপেক্ষার সময় করা যায়, সেগুলোতে “অপেক্ষার সময় করব” চালু করো।</li><li>সময়রেখায় দেখো মোট কত মিনিট লাগল — সবচেয়ে কম সময়ে আনতে পারো?</li></ul>',
  helpEn: '<p>Some jobs run by themselves (boiling water, cooking rice) while you do others. Hua Luogeng popularised this “统筹方法” with a tea-making example. Turn on “during the wait” for jobs that can overlap.</p>',
  mount(root, U) {
    const t = U.t;
    const SC = [
      { nm: t('অতিথির জন্য চা', 'Tea for guests'), pre: [t('কেতলি ধোয়া', 'Wash kettle'), 1], m: [t('পানি ফুটছে', 'Water boiling'), 15], hand: [[t('চায়ের পাত্র ধোয়া', 'Wash teapot'), 1], [t('কাপ ধোয়া', 'Wash cups'), 2], [t('চা-পাতা আনা', 'Fetch tea leaves'), 1]], post: [t('চা বানানো', 'Brew tea'), 1] },
      { nm: t('স্কুলের সকাল', 'School morning'), pre: [t('চাল ধোয়া', 'Wash rice'), 3], m: [t('রাইস কুকারে ভাত', 'Rice cooking'), 20], hand: [[t('গোসল', 'Bath'), 10], [t('জামা ইস্ত্রি', 'Iron clothes'), 5], [t('ব্যাগ গোছানো', 'Pack bag'), 4]], post: [t('খাওয়া', 'Eat'), 10] },
      { nm: t('কাপড় ধোয়া', 'Laundry day'), pre: [t('কাপড় বাছাই', 'Sort clothes'), 5], m: [t('ওয়াশিং মেশিন', 'Washing machine'), 40], hand: [[t('ঘর ঝাড়ু', 'Sweep the floor'), 15], [t('বই গোছানো', 'Tidy books'), 10], [t('বাগানে পানি', 'Water plants'), 10], [t('বাসন মাজা', 'Wash dishes'), 15]], post: [t('কাপড় মেলে দেওয়া', 'Hang clothes'), 10] }
    ];
    let si = 0, on;
    root.innerHTML = '<div class="row" id="scP"></div><div class="box" id="scL"></div><svg class="fig" viewBox="0 0 640 230" id="scS"></svg><div class="box" id="scI" style="font-size:18px"></div>';
    root.querySelector('#scP').append(U.seg(SC.map((s, i) => [i, s.nm]), 0, v => { si = +v; load(); }));
    function load() { on = SC[si].hand.map(() => false); draw(); }
    function draw() {
      const S = SC[si], L = root.querySelector('#scL'); L.innerHTML = '';
      S.hand.forEach(([n, d], i) => { const b = U.btn(`${on[i] ? '✅' : '⬜'} ${n} (${U.bn(d)} ${t('মি', 'min')}) — ${t('অপেক্ষার সময় করব', 'during the wait')}`, () => { on[i] = !on[i]; draw(); }); L.append(b); });
      const during = S.hand.filter((_, i) => on[i]).reduce((s, h) => s + h[1], 0), after = S.hand.filter((_, i) => !on[i]).reduce((s, h) => s + h[1], 0), wait = Math.max(S.m[1], during), total = S.pre[1] + wait + after + S.post[1], best = S.pre[1] + Math.max(S.m[1], S.hand.reduce((s, h) => s + h[1], 0)) + S.post[1];
      const sc = 600 / (S.pre[1] + S.m[1] + S.hand.reduce((s, h) => s + h[1], 0) + S.post[1]), bar = (x, y, w, c, lab) => `<rect x="${20 + x * sc}" y="${y}" width="${Math.max(2, w * sc - 2)}" height="34" rx="6" fill="${c}"/><text x="${22 + x * sc}" y="${y + 22}" font-size="12" fill="#fff" font-weight="700">${w * sc > 50 ? lab : ''}</text>`;
      let g = '', x = 0; g += bar(x, 30, S.pre[1], '#495057', S.pre[0]); x += S.pre[1];
      g += bar(x, 30, S.m[1], '#1c7ed6', S.m[0] + ' 🤖'); let hx = x; S.hand.forEach(([n, d], i) => { if (on[i]) { g += bar(hx, 80, d, '#2f9e44', n); hx += d; } });
      x += wait; S.hand.forEach(([n, d], i) => { if (!on[i]) { g += bar(x, 130, d, '#e8590c', n); x += d; } });
      g += bar(x, 180, S.post[1], '#ae3ec9', S.post[0]); x += S.post[1];
      g += `<path d="M${20 + x * sc} 20V225" stroke="#e03131" stroke-width="3"/><text x="${16 + x * sc}" y="16" text-anchor="end" font-weight="800" fill="#e03131">${U.bn(total)} ${t('মিনিট', 'min')}</text><text x="20" y="226" font-size="12" fill="var(--mute)">🤖 = ${t('যন্ত্র নিজে করছে', 'machine working')} · ${t('সবুজ = অপেক্ষার সময় হাতের কাজ', 'green = done during the wait')}</text>`;
      root.querySelector('#scS').innerHTML = g;
      root.querySelector('#scI').innerHTML = t(`মোট সময়: <b>${U.bn(total)} মিনিট</b> (সব একটার পর একটা করলে লাগত ${U.bn(S.pre[1] + S.m[1] + S.hand.reduce((s, h) => s + h[1], 0) + S.post[1])} মিনিট)। ${total === best ? '🎉 এটাই সবচেয়ে কম!' : `আরও কমানো যায় — সবচেয়ে কম ${U.bn(best)} মিনিট।`}`, `Total: <b>${total} min</b> (one after another: ${S.pre[1] + S.m[1] + S.hand.reduce((s, h) => s + h[1], 0) + S.post[1]} min). ${total === best ? '🎉 That’s the shortest!' : `You can do better — the best is ${best} min.`}`);
      if (total === best && on.some(Boolean) && !draw._w) { draw._w = 1; U.good(); U.after(() => draw._w = 0, 1500); }
    }
    load();
  }
});

// ---------------- দিক চেনা ----------------
Lab.register({
  id: 'directions', order: 1039, name: 'দিক চেনা: আট দিক', en: 'Eight compass directions', zh: '方位认识', cat: 'measure', grades: [2, 3, 4, 5, 6],
  desc: 'বাড়ি থেকে স্কুল কোন দিকে? ম্যাপে আট দিক খুঁজে বের করো', descEn: 'Which way is school from home? Find the eight directions on a map',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#fff" stroke="#1d2340" stroke-width="3"/><path d="M32 8l6 24h-12z" fill="#e03131"/><path d="M32 56l6-24h-12z" fill="#adb5bd"/><text x="32" y="8" text-anchor="middle" font-size="9" font-weight="900">N</text></svg>',
  help: '<p><b>কী শিখবে:</b> চার প্রধান দিক — উত্তর, পূর্ব, দক্ষিণ, পশ্চিম; আর মাঝের চারটা — উত্তর-পূর্ব (ঈশান), দক্ষিণ-পূর্ব (অগ্নি), দক্ষিণ-পশ্চিম (নৈর্ঋত), উত্তর-পশ্চিম (বায়ু)। ম্যাপে সাধারণত ওপরের দিক উত্তর।</p><ul><li>প্রশ্ন পড়ে কম্পাসের সঠিক দিকে চাপ দাও।</li><li>মনে রাখো: সূর্য ওঠে পূর্বে, অস্ত যায় পশ্চিমে। বাংলাদেশ থেকে কাবা শরিফ (কিবলা) প্রায় পশ্চিমে, সামান্য উত্তর ঘেঁষে।</li></ul>',
  helpEn: '<p>Four main directions — N, E, S, W — and four in between: NE, SE, SW, NW. North is usually at the top of a map. The Sun rises in the east; from Bangladesh the Qibla is roughly west.</p>',
  mount(root, U) {
    const t = U.t, DIR = [[t('উত্তর', 'North'), 0, 1], [t('উত্তর-পূর্ব', 'North-east'), 1, 1], [t('পূর্ব', 'East'), 1, 0], [t('দক্ষিণ-পূর্ব', 'South-east'), 1, -1], [t('দক্ষিণ', 'South'), 0, -1], [t('দক্ষিণ-পশ্চিম', 'South-west'), -1, -1], [t('পশ্চিম', 'West'), -1, 0], [t('উত্তর-পশ্চিম', 'North-west'), -1, 1]];
    const PL = [['🏫', t('স্কুল', 'School'), 0, 3], ['🕌', t('মসজিদ', 'Mosque'), 3, 3], ['🛒', t('বাজার', 'Market'), 3, 0], ['🏥', t('হাসপাতাল', 'Hospital'), 2, -2], ['🦆', t('পুকুর', 'Pond'), 0, -3], ['⚽', t('খেলার মাঠ', 'Playground'), -3, -3], ['📮', t('ডাকঘর', 'Post office'), -2, 0], ['🌳', t('পার্ক', 'Park'), -2, 2]];
    let q, score = 0;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 420 420" id="drS"></svg><div><div class="box big" id="drQ" style="font-size:22px"></div><svg viewBox="0 0 260 260" id="drC" style="max-width:280px;display:block;margin:auto"></svg><p class="hint" id="drI"></p></div></div>';
    const S = 50, cx = 210, cy = 210, sgn = v => Math.sign(v);
    function map() { let g = ''; for (let i = -4; i <= 4; i++) g += `<path d="M${cx + i * S - S / 2} 0V420M0 ${cy + i * S - S / 2}H420" stroke="var(--line)"/>`;
      g += `<text x="${cx}" y="18" text-anchor="middle" font-weight="900" fill="#e03131">${t('উ ↑', 'N ↑')}</text><text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="34">🏠</text>`;
      PL.forEach(([e, n, x, y]) => g += `<text x="${cx + x * S}" y="${cy - y * S + 10}" text-anchor="middle" font-size="30">${e}</text><text x="${cx + x * S}" y="${cy - y * S + 30}" text-anchor="middle" font-size="12" font-weight="700">${n}</text>`);
      root.querySelector('#drS').innerHTML = g; }
    function compass() { let g = '<circle cx="130" cy="130" r="122" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>';
      DIR.forEach(([n, x, y], i) => { const a = i * Math.PI / 4, px = 130 + Math.sin(a) * 92, py = 130 - Math.cos(a) * 92; g += `<g data-i="${i}" style="cursor:pointer"><circle cx="${px}" cy="${py}" r="${i % 2 ? 26 : 30}" fill="${i % 2 ? '#e7f5ff' : '#d0ebff'}" stroke="#1c7ed6" data-i="${i}"/><text x="${px}" y="${py + 5}" text-anchor="middle" font-size="${i % 2 ? 11 : 14}" font-weight="800" data-i="${i}">${n}</text></g>`; });
      root.querySelector('#drC').innerHTML = g + '<path d="M130 70l10 60h-20z" fill="#e03131"/><path d="M130 190l10-60h-20z" fill="#adb5bd"/>'; }
    function gen() {
      const a = U.rand(0, PL.length - 1), rev = Math.random() < .3, p = PL[a];
      if (Math.random() < .3) { const d = U.rand(0, 7), [, dx, dy] = DIR[d], tgt = PL.find(x => sgn(x[2]) === dx && sgn(x[3]) === dy); q = { ans: PL.indexOf(tgt), kind: 'walk' };
        root.querySelector('#drQ').innerHTML = t(`বাড়ি থেকে <b>${DIR[d][0]}</b> দিকে হাঁটলে কোথায় পৌঁছাবে? ম্যাপে জায়গাটায় চাপ দাও।`, `Walking <b>${DIR[d][0]}</b> from home, where do you arrive? Tap it on the map.`); return; }
      const d = DIR.findIndex(([, x, y]) => x === sgn(p[2]) * (rev ? -1 : 1) && y === sgn(p[3]) * (rev ? -1 : 1)); q = { ans: d, kind: 'dir' };
      root.querySelector('#drQ').innerHTML = rev ? t(`বাড়ি ${p[0]} ${p[1]}-এর কোন দিকে?`, `Which direction is home from the ${p[1]} ${p[0]}?`) : t(`${p[0]} ${p[1]} বাড়ির কোন দিকে?`, `Which direction is the ${p[1]} ${p[0]} from home?`);
    }
    const ok = () => { score++; U.good(); root.querySelector('#drI').textContent = t('স্কোর: ', 'Score: ') + U.bn(score); U.after(gen, 1000); };
    root.querySelector('#drC').addEventListener('click', e => { const i = e.target.getAttribute('data-i'); if (i == null || q.kind !== 'dir') return; +i === q.ans ? ok() : U.bad(); });
    root.querySelector('#drS').addEventListener('click', e => { if (q.kind !== 'walk') return; const p = U.pt(root.querySelector('#drS'), e), x = Math.round((p.x - cx) / S), y = Math.round((cy - p.y) / S), i = PL.findIndex(l => l[2] === x && l[3] === y); if (i < 0) return; i === q.ans ? ok() : U.bad(); });
    map(); compass(); gen();
  }
});

// ---------------- ছায়া দিয়ে ঋতু চেনা ----------------
Lab.register({
  id: 'shadow-sun', order: 1040, name: 'দুপুরের ছায়া ও ঋতু', en: 'Noon shadows & seasons', zh: '测影识节气', cat: 'measure', grades: [5, 6, 7, 8, 9, 10],
  desc: 'বছরজুড়ে দুপুরে লাঠির ছায়া কতটা লম্বা? সূর্য কত উঁচুতে?', descEn: 'How long is a stick’s noon shadow through the year?',
  icon: '<svg viewBox="0 0 64 64"><circle cx="46" cy="14" r="9" fill="#fab005"/><path d="M20 56V22" stroke="#495057" stroke-width="4"/><path d="M20 56H6" stroke="#868e96" stroke-width="6"/><path d="M2 57h60" stroke="#2f9e44" stroke-width="3"/></svg>',
  help: '<p><b>কী শিখবে:</b> পৃথিবীর অক্ষ ২৩.৪° হেলে আছে, তাই বছরজুড়ে দুপুরের সূর্যের উচ্চতা বদলায় — এজন্যই ঋতু হয়। প্রাচীন চীনে “গুইবিয়াও” নামের খাড়া খুঁটির ছায়া মেপে ২৪টা “節氣” (সৌর ঋতু) ঠিক করা হতো। মুসলিম জ্যোতির্বিদরাও ছায়া মেপে নামাজের সময় নির্ণয় করতেন।</p><ul><li>তারিখ আর শহর বদলাও — ১ মিটার লাঠির দুপুরের ছায়া দেখো।</li><li>কর্কটক্রান্তি রেখা বাংলাদেশের মাঝখান দিয়ে গেছে — জুনের ২১ তারিখে ঢাকায় দুপুরে ছায়া প্রায় হারিয়ে যায়!</li></ul>',
  helpEn: '<p>Earth’s axis is tilted 23.4°, so the noon Sun’s height changes through the year — that makes seasons. Ancient China used a gnomon’s shadow to fix 24 solar terms; Muslim astronomers used shadows for prayer times. The Tropic of Cancer crosses Bangladesh — on 21 June Dhaka’s noon shadow almost vanishes!</p>',
  mount(root, U) {
    const t = U.t; let day = 172, ci = 0;
    const CITY = [[t('ঢাকা', 'Dhaka'), 23.8], [t('মক্কা', 'Makkah'), 21.4], [t('বেইজিং', 'Beijing'), 39.9], [t('লন্ডন', 'London'), 51.5], [t('সিঙ্গাপুর', 'Singapore'), 1.35], [t('সিডনি', 'Sydney'), -33.9]];
    const MON = t('জানুয়ারি,ফেব্রুয়ারি,মার্চ,এপ্রিল,মে,জুন,জুলাই,আগস্ট,সেপ্টেম্বর,অক্টোবর,নভেম্বর,ডিসেম্বর', 'Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec').split(','), ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const date = d => { let m = 0; while (d > ML[m]) { d -= ML[m]; m++; } return `${U.bn(d)} ${MON[m]}`; };
    root.innerHTML = '<div class="row" id="ssC"></div><div class="col2"><svg class="fig" viewBox="0 0 600 340" id="ssS"></svg><div class="box"><div id="ssK"></div><div id="ssI" style="font-size:17px"></div></div></div>';
    root.querySelector('#ssC').append(U.seg(CITY.map((c, i) => [i, c[0]]), 0, v => { ci = +v; draw(); }));
    root.querySelector('#ssK').append(U.slider(t('তারিখ', 'Date'), 1, 365, day, 1, v => { day = v; draw(); }, date));
    function draw() {
      const phi = CITY[ci][1], dec = 23.44 * Math.sin(2 * Math.PI / 365 * (day - 81)), alt = 90 - Math.abs(phi - dec), sh = alt > 89.5 ? 0 : 1 / Math.tan(alt * Math.PI / 180), dir = phi > dec ? 1 : -1; // ১ = ছায়া উত্তরে
      const dl = (() => { const x = -Math.tan(phi * Math.PI / 180) * Math.tan(dec * Math.PI / 180); return x <= -1 ? 24 : x >= 1 ? 0 : 2 * Math.acos(x) * 180 / Math.PI / 15; })();
      const G0 = [300, 290], P = 110, ar = alt * Math.PI / 180, sunX = G0[0] - dir * Math.cos(ar) * 230, sunY = G0[1] - Math.sin(ar) * 230;
      let g = `<rect x="0" y="0" width="600" height="290" fill="#e7f5ff"/><rect x="0" y="290" width="600" height="50" fill="#b2f2bb"/><path d="M${G0[0]} ${G0[1]}V${G0[1] - P}" stroke="#495057" stroke-width="6"/>`;
      g += `<path d="M${G0[0]} ${G0[1] + 2}h${dir * Math.min(290, sh * P)}" stroke="#495057" stroke-width="9" opacity=".45"/><path d="M${sunX} ${sunY}L${G0[0] + dir * Math.min(290, sh * P)} ${G0[1]}" stroke="#fab005" stroke-dasharray="6 5" stroke-width="2"/><circle cx="${sunX}" cy="${sunY}" r="20" fill="#fab005"/>`;
      g += `<text x="20" y="325" font-weight="800">${t('← দক্ষিণ', '← South')}</text><text x="580" y="325" text-anchor="end" font-weight="800">${t('উত্তর →', 'North →')}</text><text x="${G0[0] + 8}" y="${G0[1] - P / 2}" font-size="12">১ m</text>`;
      root.querySelector('#ssS').innerHTML = g;
      const sp = [[80, 82, t('বসন্ত বিষুব — দিন-রাত সমান', 'March equinox — equal day and night')], [171, 173, t('কর্কটক্রান্তি — উত্তর গোলার্ধে দীর্ঘতম দিন', 'June solstice — longest day in the north')], [265, 267, t('শরৎ বিষুব — দিন-রাত সমান', 'September equinox — equal day and night')], [354, 356, t('মকরক্রান্তি — উত্তর গোলার্ধে ক্ষুদ্রতম দিন', 'December solstice — shortest day in the north')]].find(([a, b]) => day >= a && day <= b);
      root.querySelector('#ssI').innerHTML = `<div class="kv"><span>${t('সূর্যের অবনতি δ', 'Sun’s declination δ')}</span><b>${U.num(dec, 1)}°</b><span>${t('দুপুরে সূর্যের উচ্চতা', 'Noon Sun height')}</span><b>${U.num(alt, 1)}°</b><span>${t('১ মিটার লাঠির ছায়া', 'Shadow of a 1 m stick')}</span><b>${sh < .01 ? t('প্রায় শূন্য!', 'almost none!') : U.num(sh, 2) + ' m'}</b><span>${t('দিনের দৈর্ঘ্য', 'Day length')}</span><b>${U.num(dl, 1)} ${t('ঘণ্টা', 'h')}</b></div>${sp ? `<p><b>☀️ ${sp[2]}</b></p>` : ''}<p class="hint">${t('উচ্চতা = ৯০° − |অক্ষাংশ − অবনতি|। ছায়া = লাঠি ÷ tan(উচ্চতা)।', 'Height = 90° − |latitude − declination|. Shadow = stick ÷ tan(height).')}${ci === 1 ? t(' মক্কায় বছরে দুবার (প্রায় ২৮ মে আর ১৬ জুলাই) দুপুরে সূর্য ঠিক কাবার মাথার ওপরে থাকে — তখন সারা পৃথিবীর মানুষ ছায়া দেখে কিবলার দিক মিলিয়ে নিতে পারে।', ' Twice a year (around 28 May and 16 July) the noon Sun is directly over the Kaaba — people everywhere can check the Qibla from shadows.') : ''}</p>`;
    }
    draw();
  }
});

// ---------------- নিয়ম খোঁজো ----------------
Lab.register({
  id: 'pattern-finder', order: 1041, name: 'নিয়ম খোঁজো', en: 'Find the pattern', zh: '找规律·串珠子', cat: 'puzzle', grades: [1, 2, 3, 4, 5, 6, 7, 8],
  desc: 'পুঁতির মালা আর সংখ্যার সারি — পরেরটা কী?', descEn: 'Bead strings and number sequences — what comes next?',
  icon: '<svg viewBox="0 0 64 64"><circle cx="8" cy="32" r="6" fill="#e03131"/><circle cx="22" cy="32" r="6" fill="#1c7ed6"/><circle cx="36" cy="32" r="6" fill="#e03131"/><circle cx="50" cy="32" r="6" fill="#1c7ed6"/><text x="58" y="38" font-size="16" font-weight="900">?</text></svg>',
  help: '<p><b>কী শিখবে:</b> নিয়ম খোঁজা গণিত আর বিজ্ঞানের মূল দক্ষতা — আবহাওয়া, সংগীতের তাল, প্রোগ্রামের লুপ সবখানে নিয়ম।</p><ul><li>“পুঁতি” মোডে পরের রঙে চাপ দাও।</li><li>“সংখ্যা” মোডে পরের সংখ্যা লেখো। না পারলে “নিয়ম দেখাও” চাপো।</li></ul>',
  helpEn: '<p>Spotting patterns is the heart of maths and science. Pick the next bead colour, or type the next number.</p>',
  mount(root, U) {
    const t = U.t; let mode = 'bead', lvl = 1, cur, streak = 0;
    const BC = ['#e03131', '#1c7ed6', '#fab005', '#2f9e44', '#ae3ec9'];
    root.innerHTML = '<div class="row" id="pfM"></div><div class="box" id="pfQ" style="font-size:24px;min-height:80px"></div><div id="pfA"></div><p class="hint" id="pfH"></p>';
    root.querySelector('#pfM').append(U.seg([['bead', t('পুঁতি', 'Beads')], ['num', t('সংখ্যা', 'Numbers')]], mode, v => { mode = v; gen(); }), U.seg([[1, t('সহজ', 'Easy')], [2, t('মাঝারি', 'Medium')], [3, t('কঠিন', 'Hard')]], 1, v => { lvl = +v; gen(); }), U.btn(t('নিয়ম দেখাও', 'Show rule'), () => { root.querySelector('#pfH').innerHTML = cur.rule; }));
    function gen() {
      root.querySelector('#pfH').innerHTML = ''; const A = root.querySelector('#pfA'); A.innerHTML = '';
      if (mode === 'bead') {
        const len = U.rand(lvl + 1, lvl + 2), unit = [...Array(len)].map((_, i) => i < 2 ? i : U.rand(0, Math.min(4, lvl + 1))), n = len * 2 + U.rand(1, len), seq = [...Array(n)].map((_, i) => unit[i % len]), ans = unit[n % len];
        cur = { rule: t(`নিয়ম: ${U.bn(len)}টা পুঁতির দল বারবার ঘুরে আসে।`, `Rule: a group of ${len} beads repeats.`) };
        root.querySelector('#pfQ').innerHTML = `<svg viewBox="0 0 ${(n + 1) * 40 + 10} 50" style="max-width:100%"><path d="M0 25H${(n + 1) * 40}" stroke="#868e96" stroke-width="2"/>${seq.map((c, i) => `<circle cx="${25 + i * 40}" cy="25" r="16" fill="${BC[c]}"/>`).join('')}<circle cx="${25 + n * 40}" cy="25" r="16" fill="none" stroke="#868e96" stroke-dasharray="4 3" stroke-width="3"/><text x="${25 + n * 40}" y="32" text-anchor="middle" font-weight="900">?</text></svg>`;
        BC.slice(0, Math.max(3, Math.min(5, lvl + 2))).forEach((c, i) => { const b = U.btn('', () => { if (i === ans) { streak++; U.good(); U.after(gen, 900); } else { streak = 0; U.bad(); } }); b.style.cssText = `background:${c};width:56px;height:56px;border-radius:50%`; A.append(b); });
      } else {
        const T = [
          () => { const a = U.rand(1, 20), d = U.rand(2, 9); return [[0, 1, 2, 3, 4].map(i => a + i * d), a + 5 * d, t(`প্রতিবার ${U.bn(d)} যোগ`, `add ${d} each time`)]; },
          () => { const a = U.rand(40, 90), d = U.rand(2, 7); return [[0, 1, 2, 3, 4].map(i => a - i * d), a - 5 * d, t(`প্রতিবার ${U.bn(d)} বিয়োগ`, `subtract ${d} each time`)]; },
          () => { const a = U.rand(1, 3), r = U.rand(2, 3); return [[0, 1, 2, 3, 4].map(i => a * r ** i), a * r ** 5, t(`প্রতিবার ${U.bn(r)} দিয়ে গুণ`, `multiply by ${r} each time`)]; },
          () => { const s = U.rand(1, 4); return [[0, 1, 2, 3, 4].map(i => (s + i) ** 2), (s + 5) ** 2, t('বর্গসংখ্যা: ১², ২², ৩²…', 'square numbers')]; },
          () => [[1, 3, 6, 10, 15], 21, t('ত্রিভুজ সংখ্যা: +২, +৩, +৪, +৫, +৬…', 'triangular numbers: +2, +3, +4…')],
          () => { const a = U.rand(1, 3), b = U.rand(1, 4), s = [a, b]; for (let i = 0; i < 4; i++) s.push(s[s.length - 1] + s[s.length - 2]); return [s.slice(0, 5), s[5], t('আগের দুটো যোগ করো (ফিবোনাচ্চি ধরনের) — সূর্যমুখী ফুলের বীজে এই নিয়ম দেখা যায়', 'add the previous two (Fibonacci-style) — seen in sunflower seeds')]; },
          () => { const a = U.rand(5, 15), p = U.rand(3, 6), m = U.rand(1, p - 1), s = [a]; for (let i = 1; i < 6; i++) s.push(s[i - 1] + (i % 2 ? p : -m)); return [s.slice(0, 5), s[5], t(`পালা করে +${U.bn(p)} আর −${U.bn(m)}`, `alternate +${p} and −${m}`)]; },
          () => [[2, 3, 5, 7, 11], 13, t('মৌলিক সংখ্যা', 'prime numbers')]
        ], pool = lvl === 1 ? [0, 1] : lvl === 2 ? [0, 1, 2, 3, 6] : [2, 3, 4, 5, 6, 7], [seq, ans, rule] = T[U.shuffle(pool)[0]]();
        cur = { rule: t('নিয়ম: ', 'Rule: ') + rule };
        root.querySelector('#pfQ').innerHTML = seq.map(v => `<b class="formula">${U.bn(v)}</b>`).join(', ') + ', <b>?</b>';
        U.ask(A, t('পরের সংখ্যা', 'Next number'), ans, () => { streak++; U.after(gen, 1000); });
      }
    }
    gen();
  }
});

// ---------------- দড়িতে বাঁধা ছাগল ----------------
Lab.register({
  id: 'dog-leash', order: 1042, name: 'দড়িতে বাঁধা ছাগল', en: 'Goat on a rope', zh: '狗活动面积', cat: 'geometry', grades: [6, 7, 8, 9, 10],
  desc: 'ঘরের কোণে বাঁধা ছাগল কতটা জায়গায় ঘাস খেতে পারে?', descEn: 'How much grass can a goat tied at a shed corner reach?',
  icon: '<svg viewBox="0 0 64 64"><path d="M30 30A24 24 0 1 1 54 30" fill="#b2f2bb" stroke="#2f9e44"/><rect x="30" y="6" width="24" height="24" fill="#a9927d"/><circle cx="30" cy="30" r="3" fill="#e03131"/><path d="M30 30L14 46" stroke="#868e96" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> বৃত্তের ক্ষেত্রফল = πr²। ঘরের কোণে বাঁধা থাকলে ঘর আটকে দেয়, তাই ছাগল বৃত্তের ¾ অংশে যায়। দড়ি ঘরের দেয়ালের চেয়ে লম্বা হলে কোণ ঘুরে আরও দুটো ছোট ¼ বৃত্ত পায়।</p><ul><li>ঘরের মাপ আর দড়ির দৈর্ঘ্য বদলাও।</li><li>ক্ষেত্রফল = ¾πL² + ¼π(L−a)² + ¼π(L−b)² (যেখানে দড়ি দেয়ালের চেয়ে লম্বা)।</li></ul>',
  helpEn: '<p>Circle area = πr². The shed blocks a quarter, so the goat gets ¾ of a circle. If the rope is longer than a wall, it wraps round the corner and adds a smaller quarter-circle.</p>',
  mount(root, U) {
    const t = U.t; let a = 4, b = 3, L = 5;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 560 460" id="dlS"></svg><div class="box"><div id="dlK"></div><div id="dlI" style="font-size:17px"></div><div id="dlQ"></div></div></div>';
    const svg = root.querySelector('#dlS'), sL = U.slider(t('দড়ি L (মি)', 'Rope L (m)'), 1, 7, L, 1, v => { L = Math.min(v, a + b); sL.set(L); draw(); });
    root.querySelector('#dlK').append(U.slider(t('ঘরের দৈর্ঘ্য a (মি)', 'Shed length a (m)'), 2, 6, a, 1, v => { a = v; L = Math.min(L, a + b); sL.set(L); draw(); }), U.slider(t('ঘরের প্রস্থ b (মি)', 'Shed width b (m)'), 2, 6, b, 1, v => { b = v; L = Math.min(L, a + b); sL.set(L); draw(); }), sL);
    function draw() {
      const s = 30, ox = 250, oy = 250, P = (x, y) => `${ox + x * s} ${oy - y * s}`, r1 = Math.max(0, L - a), r2 = Math.max(0, L - b);
      let g = `<path d="M${P(0, 0)}L${P(0, L)}A${L * s} ${L * s} 0 1 0 ${P(L, 0)}Z" fill="#b2f2bb" stroke="#2f9e44" stroke-width="2"/>`;
      if (r1) g += `<path d="M${P(a, 0)}L${P(a + r1, 0)}A${r1 * s} ${r1 * s} 0 0 0 ${P(a, r1)}Z" fill="#d3f9d8" stroke="#2f9e44" stroke-width="2"/>`;
      if (r2) g += `<path d="M${P(0, b)}L${P(r2, b)}A${r2 * s} ${r2 * s} 0 0 0 ${P(0, b + r2)}Z" fill="#d3f9d8" stroke="#2f9e44" stroke-width="2"/>`;
      g += `<rect x="${ox}" y="${oy - b * s}" width="${a * s}" height="${b * s}" fill="#a9927d" stroke="#5c4033" stroke-width="3"/><text x="${ox + a * s / 2}" y="${oy - b * s / 2 + 5}" text-anchor="middle" fill="#fff" font-weight="800">${t('ঘর', 'Shed')} ${U.bn(a)}×${U.bn(b)}</text><circle cx="${ox}" cy="${oy}" r="7" fill="#e03131"/><text x="${ox - 10}" y="${oy + 26}" font-size="24">🐐</text>`;
      svg.innerHTML = g;
      const A1 = .75 * Math.PI * L * L, A2 = .25 * Math.PI * r1 * r1, A3 = .25 * Math.PI * r2 * r2, coef = .75 * L * L + .25 * r1 * r1 + .25 * r2 * r2;
      root.querySelector('#dlI').innerHTML = `<div class="formula">¾π×${U.bn(L)}²${r1 ? ` + ¼π×${U.bn(r1)}²` : ''}${r2 ? ` + ¼π×${U.bn(r2)}²` : ''}</div><div class="kv"><span>${t('মোট', 'Total')}</span><b>${U.num(coef, 2)}π ≈ ${U.num(A1 + A2 + A3, 2)} ${t('বর্গমি', 'm²')}</b></div><p class="hint">${!r1 && !r2 ? t('দড়ি দুই দেয়ালের চেয়েই ছোট — শুধু ¾ বৃত্ত।', 'Rope shorter than both walls — just ¾ of a circle.') : t('হালকা সবুজ অংশ = দড়ি কোণ ঘুরে যে বাড়তি জায়গা পায়।', 'Light green = extra area after the rope wraps round a corner.')}</p>`;
    }
    function quiz() { const Q = root.querySelector('#dlQ'); Q.innerHTML = ''; const LL = U.shuffle([2, 4, 6])[0]; U.ask(Q, t(`ছাগল খোলা মাঠে (ঘর ছাড়া) ${U.bn(LL)} মিটার দড়িতে বাঁধা। ক্ষেত্রফল কত π বর্গমিটার?`, `A goat on a ${LL} m rope in an open field. Area = ? π m²`), LL * LL, () => U.after(quiz, 1200)); }
    draw(); quiz();
  }
});

// ---------------- স্থানান্তর, ঘূর্ণন, প্রতিফলন ----------------
Lab.register({
  id: 'transform', order: 1043, name: 'সরণ, ঘূর্ণন ও প্রতিফলন', en: 'Translate, rotate & reflect', zh: '平移与旋转', cat: 'geometry', grades: [5, 6, 7, 8, 9, 10],
  desc: 'আকারকে সরাও, ঘোরাও, আয়নায় উল্টাও — কোনটা কী বলো', descEn: 'Slide, turn and flip a shape — name the move',
  icon: '<svg viewBox="0 0 64 64"><path d="M8 40h12v-6h-6v-16h-6z" fill="#1c7ed6"/><path d="M44 40h12v-6h-6v-16h-6z" fill="#e8590c" opacity=".8"/><path d="M24 28h14" stroke="#495057" stroke-width="3"/><path d="M38 28l-5-4v8z" fill="#495057"/></svg>',
  help: '<p><b>কী শিখবে:</b> তিনটা মৌলিক রূপান্তর — <b>সরণ</b> (জায়গা বদল, দিক একই), <b>ঘূর্ণন</b> (একটা বিন্দুকে কেন্দ্র করে ঘোরা), <b>প্রতিফলন</b> (আয়নার মতো উল্টো)। কোনোটাতেই আকার বা মাপ বদলায় না। ইসলামি জ্যামিতিক নকশা, নকশিকাঁথা আর কম্পিউটার গেমের অ্যানিমেশন এভাবেই তৈরি।</p><ul><li>“খেলো” মোডে বোতাম চেপে নীল আকারকে বদলাও, স্থানাঙ্ক দেখো।</li><li>“কুইজ” মোডে বলো কোন রূপান্তরে নীল থেকে কমলা হলো।</li></ul>',
  helpEn: '<p>Translation slides, rotation turns about a point, reflection flips like a mirror — size and shape never change. Islamic geometric patterns, nakshi kantha and game animation use them.</p>',
  mount(root, U) {
    const t = U.t, BASE = [[1, 1], [3, 1], [3, 2], [2, 2], [2, 4], [1, 4]]; let cur = BASE.map(p => p.slice()), mode = 'play', q;
    const OPS = { tr: [t('সরণ', 'Translation'), (p, o) => p.map(([x, y]) => [x + o.dx, y + o.dy])], r90: [t('৯০° ঘূর্ণন (ঘড়ির উল্টো)', 'Rotate 90° anticlockwise'), p => p.map(([x, y]) => [-y, x])], r180: [t('১৮০° ঘূর্ণন', 'Rotate 180°'), p => p.map(([x, y]) => [-x, -y])], r270: [t('৯০° ঘূর্ণন (ঘড়ির দিকে)', 'Rotate 90° clockwise'), p => p.map(([x, y]) => [y, -x])], mx: [t('x-অক্ষে প্রতিফলন', 'Reflect in x-axis'), p => p.map(([x, y]) => [x, -y])], my: [t('y-অক্ষে প্রতিফলন', 'Reflect in y-axis'), p => p.map(([x, y]) => [-x, y])] };
    root.innerHTML = '<div class="row" id="tfM"></div><div class="col2"><svg class="fig" viewBox="0 0 440 440" id="tfS"></svg><div class="box"><div class="row" id="tfB"></div><div id="tfI" style="font-size:16px"></div></div></div>';
    const svg = root.querySelector('#tfS');
    root.querySelector('#tfM').append(U.seg([['play', t('খেলো', 'Play')], ['quiz', t('কুইজ', 'Quiz')]], mode, v => { mode = v; v === 'quiz' ? quiz() : play(); }));
    const poly = (p, c, o) => { const P = ([x, y]) => `${220 + x * 30} ${220 - y * 30}`; return `<path d="M${p.map(P).join('L')}Z" fill="${c}" opacity="${o}" stroke="#1d2340" stroke-width="2"/><circle cx="${220 + p[0][0] * 30}" cy="${220 - p[0][1] * 30}" r="5" fill="#1d2340"/>`; };
    function grid() { let g = ''; for (let i = -7; i <= 7; i++) g += `<path d="M${220 + i * 30} 10V430M10 ${220 + i * 30}H430" stroke="var(--line)"/>`; return g + '<path d="M220 10V430M10 220H430" stroke="var(--ink)" stroke-width="2"/>'; }
    function play() {
      const B = root.querySelector('#tfB'); B.innerHTML = '';
      B.append(...[['→', 1, 0], ['←', -1, 0], ['↑', 0, 1], ['↓', 0, -1]].map(([l, dx, dy]) => U.btn(t('সরাও ', 'Move ') + l, () => apply(OPS.tr[1](cur, { dx, dy }), t('সরণ', 'Translation')))), ...['r90', 'r270', 'r180', 'mx', 'my'].map(k => U.btn(OPS[k][0], () => apply(OPS[k][1](cur), OPS[k][0]), 'pri')), U.btn(t('শুরুতে ফেরো', 'Reset'), () => { cur = BASE.map(p => p.slice()); dp(''); }));
      dp('');
    }
    function apply(n, nm) { if (n.some(([x, y]) => Math.abs(x) > 7 || Math.abs(y) > 7)) { U.bad(t('গ্রিডের বাইরে চলে যাবে', 'That would leave the grid')); return; } cur = n; Snd.play('slide'); dp(nm); }
    function dp(nm) { svg.innerHTML = grid() + poly(BASE, '#74c0fc', .35) + poly(cur, '#1c7ed6', .8); root.querySelector('#tfI').innerHTML = (nm ? `<b>${nm}</b><br>` : '') + t('কালো বিন্দুর স্থানাঙ্ক: ', 'Black dot at: ') + `(${U.num(cur[0][0], 0)}, ${U.num(cur[0][1], 0)})<p class="hint">${t('ঘূর্ণনের কেন্দ্র মূলবিন্দু (০, ০)। ৯০° ঘড়ির উল্টো দিকে: (x, y) → (−y, x)।', 'Rotations are about the origin. 90° anticlockwise: (x, y) → (−y, x).')}</p>`; }
    function quiz() {
      const keys = ['tr', 'r90', 'r180', 'r270', 'mx', 'my'], k = U.shuffle(keys)[0], o = { dx: U.rand(-4, 2) || 2, dy: U.rand(-5, 2) || -3 }, A = BASE, B2 = OPS[k][1](A, o);
      q = k; svg.innerHTML = grid() + poly(A, '#1c7ed6', .8) + poly(B2, '#ffa94d', .85);
      const Bt = root.querySelector('#tfB'); Bt.innerHTML = ''; root.querySelector('#tfI').innerHTML = t('নীল থেকে কমলা — কোন রূপান্তর?', 'Blue to orange — which transformation?');
      keys.forEach(kk => Bt.append(U.btn(OPS[kk][0], () => { if (kk === q) { U.good(); U.after(quiz, 1100); } else U.bad(); })));
    }
    play();
  }
});
