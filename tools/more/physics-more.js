// নতুন পদার্থবিজ্ঞানের টুল (v1.11): লিভার, চাপ, প্রতিসরণ, প্রিজম, ব্যতিচার, ফিশন, আলোক-তড়িৎ ক্রিয়া, গ্রহে বয়স
// অনুপ্রেরণা: 杠杆原理, 压强, 反射与折射, 三棱镜, 双缝干涉/波的叠加, 核裂反应, 光电效应, 星球计时法 — কোড ও ছবি সম্পূর্ণ নিজস্ব

// ---------------- লিভার ----------------
Lab.register({
  id: 'lever', order: 1001, name: 'লিভারের নীতি', en: 'Lever principle', zh: '杠杆原理', cat: 'motion', grades: [6, 7, 8, 9, 10],
  desc: 'দুই পাশে ভার ঝুলিয়ে দণ্ড সমান রাখো — ভার × দূরত্ব', descEn: 'Balance a beam — load × distance',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 30L58 22" stroke="#7048e8" stroke-width="5" stroke-linecap="round"/><path d="M32 27l-8 16h16z" fill="#fab005"/><rect x="8" y="34" width="10" height="10" fill="#e8590c"/><rect x="46" y="28" width="12" height="14" fill="#1c7ed6"/></svg>',
  help: '<p><b>কী শিখবে:</b> আর্কিমিডিসের লিভারের নীতি — <b>বাম ভার × বাম দূরত্ব = ডান ভার × ডান দূরত্ব</b> হলে দণ্ড সমান থাকে। এই গুণফলকে বলে <b>টর্ক বা ভ্রামক</b>।</p><ul><li>স্লাইডারে দুই পাশের ভার আর ঘর বদলাও, দণ্ড কোন দিকে হেলে দেখো।</li><li>“চ্যালেঞ্জ”-এ বলো ডান দিকের ভার কোন ঘরে ঝোলালে দণ্ড সমান হবে।</li></ul>',
  helpEn: '<p>Archimedes’ law of the lever: the beam balances when <b>left load × left distance = right load × right distance</b> (the turning effect, or moment).</p><ul><li>Change loads and positions and watch the beam tip.</li><li>In “Challenge”, find the slot that balances the beam.</li></ul>',
  mount(root, U) {
    const t = U.t; let mL = 4, dL = 3, mR = 3, dR = 4, ang = 0, raf, chal = null;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 640 330" id="lvS"></svg><div class="box"><div id="lvC"></div><div id="lvI" style="font-size:18px"></div><div id="lvQ"></div></div></div><div class="box"><b>' + t('তিন রকম লিভার', 'Three kinds of lever') + '</b><ul><li>' + t('<b>প্রথম শ্রেণি</b> (আলম্ব মাঝে): ঢেঁকি, সি-স, কাঁচি, শাবল দিয়ে পাথর তোলা।', '<b>Class 1</b> (pivot in the middle): see-saw, scissors, crowbar.') + '</li><li>' + t('<b>দ্বিতীয় শ্রেণি</b> (ভার মাঝে): ঠেলাগাড়ি, সুপারি কাটার জাঁতি, বোতলের ছিপি খোলার যন্ত্র।', '<b>Class 2</b> (load in the middle): wheelbarrow, nutcracker, bottle opener.') + '</li><li>' + t('<b>তৃতীয় শ্রেণি</b> (বল মাঝে): চিমটা, বড়শির ছিপ, আমাদের হাতের কনুই।', '<b>Class 3</b> (effort in the middle): tweezers, fishing rod, your forearm.') + '</li></ul></div>';
    const svg = root.querySelector('#lvS'), P = 320, PY = 190, S = 52;
    const sl = [U.slider(t('বাম ভার (কেজি)', 'Left load (kg)'), 1, 10, mL, 1, v => { mL = v; go(); }), U.slider(t('বাম ঘর', 'Left slot'), 1, 5, dL, 1, v => { dL = v; go(); }), U.slider(t('ডান ভার (কেজি)', 'Right load (kg)'), 1, 10, mR, 1, v => { mR = v; go(); }), U.slider(t('ডান ঘর', 'Right slot'), 1, 5, dR, 1, v => { dR = v; go(); })];
    root.querySelector('#lvC').append(...sl, U.btn(t('চ্যালেঞ্জ', 'Challenge'), newChal, 'pri'));
    function draw() {
      const a = ang * Math.PI / 180, pt = d => [P + d * S * Math.cos(a), PY + d * S * Math.sin(a)];
      let h = `<path d="M${P} ${PY}l-26 52h52z" fill="#fab005" stroke="#e67700" stroke-width="3"/><rect x="40" y="242" width="560" height="10" rx="5" fill="#ced4da"/>`;
      h += `<g transform="rotate(${ang} ${P} ${PY})"><rect x="${P - 270}" y="${PY - 7}" width="540" height="14" rx="7" fill="#7048e8"/>`;
      for (let d = -5; d <= 5; d++) if (d) h += `<circle cx="${P + d * S}" cy="${PY}" r="4" fill="#fff"/><text x="${P + d * S}" y="${PY - 14}" text-anchor="middle" font-size="13" fill="var(--mute)">${U.bn(Math.abs(d))}</text>`;
      h += '</g>';
      const box = (d, m, c) => { const [x, y] = pt(d), s = 18 + m * 3.2; return `<path d="M${x} ${y}V${y + 26}" stroke="#495057" stroke-width="2"/><rect x="${x - s / 2}" y="${y + 26}" width="${s}" height="${s}" rx="4" fill="${c}"/><text x="${x}" y="${y + 26 + s / 2 + 6}" text-anchor="middle" fill="#fff" font-weight="800" font-size="15">${U.bn(m)}</text>`; };
      h += box(-dL, mL, '#e8590c') + (chal && !chal.done ? '' : box(dR, mR, '#1c7ed6'));
      svg.innerHTML = h;
    }
    function go() {
      const L = mL * dL, R = mR * dR, target = chal && !chal.done ? 0 : U.clamp((R - L) * 1.2, -14, 14);
      root.querySelector('#lvI').innerHTML = `<div class="formula">${U.bn(mL)} × ${U.bn(dL)} = <b>${U.bn(L)}</b> &nbsp;${L === R ? '=' : L > R ? '&gt;' : '&lt;'}&nbsp; ${chal && !chal.done ? '?' : `<b>${U.bn(R)}</b> = ${U.bn(mR)} × ${U.bn(dR)}`}</div><p class="hint">${chal && !chal.done ? '' : L === R ? t('⚖️ সমান! দণ্ড সাম্যাবস্থায়।', '⚖️ Balanced!') : L > R ? t('বাম দিকের ঘূর্ণন বেশি → বাম দিক নামে', 'Left moment is bigger → left side goes down') : t('ডান দিকের ঘূর্ণন বেশি → ডান দিক নামে', 'Right moment is bigger → right side goes down')}</p>`;
      cancelAnimationFrame(raf); const step = () => { if (!svg.isConnected) return; ang += (target - ang) * .15; draw(); if (Math.abs(target - ang) > .05) raf = requestAnimationFrame(step); }; step();
    }
    function newChal() {
      let r, l; do { mR = U.rand(1, 8); dR = U.rand(1, 5); r = mR * dR; const opts = []; for (let m = 1; m <= 10; m++) for (let d = 1; d <= 5; d++) if (m * d === r && d !== dR) opts.push([m, d]); l = opts.length ? U.shuffle(opts)[0] : null; } while (!l);
      [mL, dL] = l; chal = { ans: dR }; sl[0].set(mL); sl[1].set(dL); sl[2].set(mR); const Q = root.querySelector('#lvQ'); Q.innerHTML = '';
      U.ask(Q, t(`ডানে ${U.bn(mR)} কেজি — কোন ঘরে ঝোলালে সমান হবে?`, `A ${mR} kg load on the right — which slot balances?`), dR, () => { chal.done = true; sl[3].set(dR); Q.innerHTML = ''; go(); U.after(() => U.win(t('দণ্ড সমান হয়ে গেছে!', 'Balanced!')), 600); });
      go();
    }
    go();
  }
});

// ---------------- চাপ ----------------
Lab.register({
  id: 'pressure', order: 1002, name: 'চাপ: কঠিন ও তরল', en: 'Pressure: solids & liquids', zh: '压强', cat: 'matter', grades: [7, 8, 9, 10],
  desc: 'ইট কোন দিকে রাখলে বালিতে বেশি দাবে? পানির গভীরে চাপ', descEn: 'Which way does a brick sink most? Pressure under water',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="40" width="52" height="16" fill="#f4d58d"/><rect x="24" y="14" width="14" height="30" fill="#c92a2a"/><path d="M6 40q26 10 52 0" fill="#e0b85c"/></svg>',
  help: '<p><b>কী শিখবে:</b> চাপ = বল ÷ ক্ষেত্রফল (p = F/A)। একই ইট খাড়া রাখলে ক্ষেত্রফল কম, তাই চাপ বেশি। তরলে চাপ = ঘনত্ব × g × গভীরতা (p = ρgh) — যত গভীর, তত বেশি।</p><ul><li>“কঠিন” অংশে ইট ঘোরাও, ইটের সংখ্যা বাড়াও।</li><li>“তরল” অংশে তরল আর গভীরতা বদলাও, নিচের ছিদ্রের পানি সবচেয়ে দূরে যায় দেখো।</li></ul>',
  helpEn: '<p>Pressure = force ÷ area (p = F/A). A brick standing on end has less area, so more pressure. In a liquid p = ρgh — deeper means more pressure.</p>',
  mount(root, U) {
    const t = U.t; let mode = 'solid', face = 0, n = 1, liq = 0, h = 2;
    const FACES = [[20, 5, 20, 10, t('শোয়ানো', 'Flat')], [20, 10, 20, 5, t('কাত করা', 'On its side')], [10, 20, 10, 5, t('খাড়া', 'Standing')]]; // [সামনে চওড়া, উচ্চতা, তলের দৈর্ঘ্য, তলের প্রস্থ]
    const LIQ = [[t('পানি', 'Water'), 1000, '#4dabf7'], [t('কেরোসিন', 'Kerosene'), 800, '#ffe066'], [t('সমুদ্রের পানি', 'Sea water'), 1025, '#228be6'], [t('পারদ', 'Mercury'), 13600, '#adb5bd']];
    root.innerHTML = '<div class="row" id="prM"></div><div class="col2"><svg class="fig" viewBox="0 0 560 360" id="prS"></svg><div class="box"><div id="prC"></div><div id="prI" style="font-size:18px"></div></div></div>';
    const svg = root.querySelector('#prS'), C = root.querySelector('#prC'), I = root.querySelector('#prI');
    root.querySelector('#prM').append(U.seg([['solid', t('কঠিন (ইট)', 'Solid (brick)')], ['liquid', t('তরল', 'Liquid')]], mode, v => { mode = v; ui(); }));
    function ui() {
      C.innerHTML = '';
      if (mode === 'solid') C.append(U.seg(FACES.map((f, i) => [i, f[4]]), face, v => { face = +v; draw(); }), U.slider(t('ইটের সংখ্যা', 'Bricks'), 1, 3, n, 1, v => { n = v; draw(); }));
      else C.append(U.seg(LIQ.map((l, i) => [i, l[0]]), liq, v => { liq = +v; draw(); }), U.slider(t('গভীরতা (মিটার)', 'Depth (m)'), 0, 10, h, .5, v => { h = v; draw(); }, v => U.num(v, 1)));
      draw();
    }
    function draw() {
      if (mode === 'solid') {
        const [w, hh, a, b] = FACES[face], A = a * b / 1e4, F = n * 2 * 9.8, p = F / A, sink = Math.min(60, p / 3920 * 20 * n ** .5), k = 6;
        let g = `<rect x="0" y="250" width="560" height="110" fill="#f4d58d"/><path d="M${280 - w * k / 2 - 30} 250Q280 ${250 + sink * 1.6} ${280 + w * k / 2 + 30} 250" fill="#d9a441"/>`;
        for (let i = 0; i < n; i++) g += `<rect x="${280 - w * k / 2}" y="${250 + sink - hh * k * (i + 1)}" width="${w * k}" height="${hh * k}" fill="#c92a2a" stroke="#7a1d1d" stroke-width="3"/>`;
        svg.innerHTML = g + `<text x="20" y="30" font-size="16" fill="var(--mute)">${t('একটা ইট: ২০ × ১০ × ৫ সেমি, ভর ২ কেজি', 'One brick: 20 × 10 × 5 cm, 2 kg')}</text>`;
        I.innerHTML = `<div class="kv"><span>${t('বল F = ভার', 'Force F = weight')}</span><b>${U.num(F, 1)} N</b><span>${t('তলের ক্ষেত্রফল A', 'Contact area A')}</span><b>${U.bn(a)} × ${U.bn(b)} = ${U.bn(a * b)} ${t('বর্গসেমি', 'cm²')}</b><span>${t('চাপ p = F/A', 'Pressure p = F/A')}</span><b>${U.num(p, 0)} Pa</b></div><p class="hint">${t('ক্ষেত্রফল যত ছোট, চাপ তত বড়। তাই সুঁই, ছুরির ধার, পেরেকের মাথা সরু; আর ট্রাক্টরের চাকা, উটের পা চওড়া।', 'Smaller area → bigger pressure. That’s why needles and knives are sharp, but tractor tyres and camel feet are wide.')}</p>`;
      } else {
        const [nm, rho, col] = LIQ[liq], p = rho * 9.8 * h, top = 60, bot = 320, ppm = (bot - top) / 10;
        let g = `<rect x="80" y="${top}" width="200" height="${bot - top}" fill="${col}" opacity=".55"/><path d="M80 ${top - 20}V${bot}H280V${top - 20}" fill="none" stroke="#495057" stroke-width="5"/>`;
        [2.5, 5, 7.5, 10].forEach(d => { const y = top + d * ppm - 6, v = Math.sqrt(2 * 9.8 * d), L = v * 13; g += `<path d="M280 ${y}q${L * .6} 0 ${L} ${Math.min(330 - y, 40 + L * .5)}" fill="none" stroke="${col}" stroke-width="5" opacity=".9"/>`; });
        for (let d = 0; d <= 10; d += 2) g += `<text x="70" y="${top + d * ppm + 5}" text-anchor="end" font-size="13" fill="var(--mute)">${U.bn(d)}m</text>`;
        const py = top + h * ppm; g += `<circle cx="180" cy="${py}" r="11" fill="#fab005" stroke="#1d2340" stroke-width="2"/><path d="M180 ${py - 30}v18M180 ${py + 30}v-18M150 ${py}h18M210 ${py}h-18" stroke="#e03131" stroke-width="${2 + p / 2e4}" />`;
        svg.innerHTML = g;
        I.innerHTML = `<div class="kv"><span>${t('ঘনত্ব ρ', 'Density ρ')}</span><b>${U.bn(rho)} kg/m³</b><span>${t('গভীরতা h', 'Depth h')}</span><b>${U.num(h, 1)} m</b><span>p = ρgh</span><b>${U.num(p / 1000, 1)} kPa</b></div><p class="hint">${t('চাপ চারদিকে সমানভাবে পড়ে (লাল তীর)। নিচের ছিদ্রে চাপ বেশি, তাই পানি বেশি দূরে ছিটকে যায়। এজন্য বাঁধের নিচের দেয়াল বেশি মোটা, আর ডুবুরির গভীরে কানে চাপ লাগে।', 'Pressure acts equally in all directions. The lowest hole squirts farthest — so dams are thicker at the bottom.')}</p>`;
      }
    }
    ui();
  }
});

// ---------------- প্রতিফলন ও প্রতিসরণ ----------------
Lab.register({
  id: 'refraction', order: 1003, name: 'প্রতিফলন ও প্রতিসরণ', en: 'Reflection & refraction', zh: '反射与折射', cat: 'light', grades: [7, 8, 9, 10, 11, 12],
  desc: 'স্নেলের সূত্র, সংকট কোণ আর পূর্ণ অভ্যন্তরীণ প্রতিফলন', descEn: 'Snell’s law, critical angle, total internal reflection',
  icon: '<svg viewBox="0 0 64 64"><rect x="0" y="32" width="64" height="32" fill="#a5d8ff"/><path d="M8 4L32 32L46 60" stroke="#e03131" stroke-width="4" fill="none"/><path d="M32 32L56 4" stroke="#e03131" stroke-width="2" opacity=".5"/><path d="M32 4v56" stroke="#495057" stroke-dasharray="4 3"/></svg>',
  help: '<p><b>কী শিখবে:</b> আলো এক মাধ্যম থেকে আরেক মাধ্যমে গেলে বেঁকে যায় — <b>n₁ sin i = n₂ sin r</b> (স্নেলের সূত্র)। আপতন কোণ = প্রতিফলন কোণ। ঘন থেকে হালকা মাধ্যমে গেলে সংকট কোণ পেরোলে আলো আর বের হয় না — পূর্ণ অভ্যন্তরীণ প্রতিফলন।</p><ul><li>মাধ্যম বেছে নাও আর আপতন কোণ বদলাও।</li><li>“কাচ → বাতাস”-এ কোণ বাড়িয়ে দেখো আলো কখন ভেতরেই ফিরে আসে — অপটিক্যাল ফাইবার এভাবেই কাজ করে।</li></ul>',
  helpEn: '<p>Light bends between media: <b>n₁ sin i = n₂ sin r</b> (Snell’s law). Angle of incidence = angle of reflection. Going from dense to less dense, beyond the critical angle all light reflects back — total internal reflection, used in optical fibres.</p>',
  mount(root, U) {
    const t = U.t; let mi = 0, i = 40;
    const M = [[t('বাতাস → পানি', 'Air → water'), 1, 1.33], [t('বাতাস → কাচ', 'Air → glass'), 1, 1.5], [t('বাতাস → হীরা', 'Air → diamond'), 1, 2.42], [t('পানি → বাতাস', 'Water → air'), 1.33, 1], [t('কাচ → বাতাস', 'Glass → air'), 1.5, 1]];
    root.innerHTML = '<div class="row" id="rfM"></div><div class="col2"><svg class="fig" viewBox="0 0 600 420" id="rfS"></svg><div class="box"><div id="rfC"></div><div id="rfI" style="font-size:18px"></div></div></div>';
    const svg = root.querySelector('#rfS'), I = root.querySelector('#rfI');
    root.querySelector('#rfM').append(U.seg(M.map((m, k) => [k, m[0]]), mi, v => { mi = +v; draw(); }));
    root.querySelector('#rfC').append(U.slider(t('আপতন কোণ i', 'Angle of incidence i'), 0, 89, i, 1, v => { i = v; draw(); }, v => U.bn(v) + '°'));
    function draw() {
      const [, n1, n2] = M[mi], O = [300, 210], L = 190, ri = i * Math.PI / 180, s = n1 * Math.sin(ri) / n2, tir = s > 1, r = tir ? 0 : Math.asin(s), crit = n1 > n2 ? Math.asin(n2 / n1) * 180 / Math.PI : null;
      const shade = n => `rgba(28,126,214,${(n - 1) * .35})`;
      let g = `<rect x="0" y="0" width="600" height="210" fill="${shade(n1)}"/><rect x="0" y="210" width="600" height="210" fill="${shade(n2)}"/><path d="M0 210H600" stroke="#495057" stroke-width="2"/><path d="M300 10V410" stroke="#495057" stroke-dasharray="6 5"/>`;
      g += `<text x="12" y="28" font-size="15" font-weight="700">n₁ = ${U.num(n1, 2)}</text><text x="12" y="405" font-size="15" font-weight="700">n₂ = ${U.num(n2, 2)}</text>`;
      const A = [O[0] - L * Math.sin(ri), O[1] - L * Math.cos(ri)], R = [O[0] + L * Math.sin(ri), O[1] - L * Math.cos(ri)], Tt = [O[0] + L * Math.sin(r), O[1] + L * Math.cos(r)];
      g += `<path d="M${A}L${O}" stroke="#e03131" stroke-width="5" marker-end=""/><path d="M${O}L${R}" stroke="#e03131" stroke-width="${tir ? 5 : 2}" opacity="${tir ? 1 : .45}"/>`;
      if (!tir) g += `<path d="M${O}L${Tt}" stroke="#e03131" stroke-width="5"/>`;
      g += `<path d="M300 150A60 60 0 0 0 ${300 - 60 * Math.sin(ri)} ${210 - 60 * Math.cos(ri)}" fill="none" stroke="#fab005" stroke-width="3"/><text x="${300 - 80 * Math.sin(ri / 2)}" y="${210 - 80 * Math.cos(ri / 2)}" font-size="16" font-weight="800" fill="#e67700" text-anchor="middle">i</text>`;
      if (!tir) g += `<text x="${300 + 80 * Math.sin(r / 2)}" y="${222 + 80 * Math.cos(r / 2)}" font-size="16" font-weight="800" fill="#1c7ed6" text-anchor="middle">r</text>`;
      svg.innerHTML = g;
      I.innerHTML = `<div class="kv"><span>${t('আপতন কোণ i', 'Incidence i')}</span><b>${U.bn(i)}°</b><span>${t('প্রতিফলন কোণ', 'Reflection')}</span><b>${U.bn(i)}°</b><span>${t('প্রতিসরণ কোণ r', 'Refraction r')}</span><b>${tir ? '—' : U.num(r * 180 / Math.PI, 1) + '°'}</b>${crit ? `<span>${t('সংকট কোণ', 'Critical angle')}</span><b>${U.num(crit, 1)}°</b>` : ''}</div>` +
        `<p class="hint">${tir ? t('<b>পূর্ণ অভ্যন্তরীণ প্রতিফলন!</b> সব আলো ভেতরেই ফিরে এল। অপটিক্যাল ফাইবারের ভেতর দিয়ে ইন্টারনেটের আলো এভাবেই হাজার কিলোমিটার যায়, হীরা এজন্যই এত ঝলমল করে।', '<b>Total internal reflection!</b> All light bounces back — this carries internet light through optical fibres, and makes diamonds sparkle.') : n2 > n1 ? t('ঘন মাধ্যমে ঢুকে আলো <b>অভিলম্বের দিকে</b> বেঁকেছে (r &lt; i)। তাই পানিতে ডোবানো লাঠি বাঁকা দেখায়, পুকুর আসলের চেয়ে কম গভীর মনে হয়।', 'Entering a denser medium, light bends <b>towards the normal</b> (r &lt; i). That’s why a stick in water looks bent.') : t('হালকা মাধ্যমে বেরিয়ে আলো <b>অভিলম্ব থেকে দূরে</b> বেঁকেছে (r &gt; i)।', 'Leaving into a less dense medium, light bends <b>away from the normal</b>.')}</p>`;
    }
    draw();
  }
});

// ---------------- প্রিজম ----------------
Lab.register({
  id: 'prism', order: 1004, name: 'প্রিজম ও রংধনু', en: 'Prism & rainbow', zh: '三棱镜', cat: 'light', grades: [6, 7, 8, 9, 10, 11, 12],
  desc: 'সাদা আলো ভেঙে সাত রং — বিচ্ছুরণ', descEn: 'White light splits into colours — dispersion',
  icon: '<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#1d2340"/><path d="M32 10L12 50h40z" fill="#e7f5ff" opacity=".4" stroke="#fff"/><path d="M2 36L24 30" stroke="#fff" stroke-width="3"/><path d="M40 32L62 40M40 32L62 46M40 32L62 52" stroke="#e03131" stroke-width="2"/><path d="M40 32L62 58" stroke="#7048e8" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> কাচে প্রতিটা রঙের প্রতিসরণাঙ্ক একটু আলাদা — বেগুনির সবচেয়ে বেশি, লালের সবচেয়ে কম। তাই প্রিজমে সাদা আলো ভেঙে সাত রং (বেনিআসহকলা) হয়। নিউটন ১৬৬৬ সালে প্রথম এটা ভালোভাবে ব্যাখ্যা করেন; তার অনেক আগে ইবনে আল-হাইসাম আর কামাল আল-দীন আল-ফারিসি রংধনু নিয়ে পরীক্ষা করেছিলেন।</p><ul><li>আপতন কোণ বদলাও, বিচ্যুতি দেখো।</li><li>“আসল মাপে” চাপলে রংগুলো কাছাকাছি — আসলে পার্থক্য মাত্র ১–২ ডিগ্রি।</li></ul>',
  helpEn: '<p>Glass bends violet a little more than red, so white light spreads into a spectrum (dispersion). Newton explained it in 1666; Ibn al-Haytham and Kamal al-Din al-Farisi studied rainbows centuries earlier.</p>',
  mount(root, U) {
    const t = U.t; let inc = 48, ex = 4;
    const COL = [['#ff2a2a', 1.513, t('লাল', 'Red')], ['#ff8c00', 1.515, t('কমলা', 'Orange')], ['#ffe600', 1.517, t('হলুদ', 'Yellow')], ['#2fd12f', 1.519, t('সবুজ', 'Green')], ['#2a7bff', 1.524, t('নীল', 'Blue')], ['#4b3cff', 1.527, t('আসমানি/ইন্ডিগো', 'Indigo')], ['#a23cff', 1.532, t('বেগুনি', 'Violet')]];
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 640 360" id="pmS" style="background:#0b0f1e;border-radius:14px"></svg><div class="box"><div id="pmC"></div><div id="pmI"></div></div></div>';
    const svg = root.querySelector('#pmS'), A = [300, 60], B = [180, 268], Cc = [420, 268];
    root.querySelector('#pmC').append(U.slider(t('আপতন কোণ', 'Angle of incidence'), 25, 75, inc, 1, v => { inc = v; draw(); }, v => U.bn(v) + '°'), U.seg([[4, t('রং ছড়িয়ে দেখাও', 'Spread out')], [1, t('আসল মাপে', 'True scale')]], ex, v => { ex = +v; draw(); }));
    const sub = (p, q) => [p[0] - q[0], p[1] - q[1]], dot = (p, q) => p[0] * q[0] + p[1] * q[1], nrm = p => { const l = Math.hypot(...p); return [p[0] / l, p[1] / l]; };
    function hit(p, d, a, b) { const e = sub(b, a), den = d[0] * e[1] - d[1] * e[0]; if (Math.abs(den) < 1e-9) return null; const w = sub(a, p), tt = (w[0] * e[1] - w[1] * e[0]) / den, u = (w[0] * d[1] - w[1] * d[0]) / den; return tt > 1e-6 && u >= 0 && u <= 1 ? tt : null; }
    function refr(d, n, eta) { const ci = -dot(n, d), k = 1 - eta * eta * (1 - ci * ci); if (k < 0) return null; const c = eta * ci - Math.sqrt(k); return nrm([eta * d[0] + c * n[0], eta * d[1] + c * n[1]]); }
    function draw() {
      const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], nL = nrm([-(B[1] - A[1]), B[0] - A[0]]); // বাম তলের বাইরের অভিলম্ব
      const nOut = nL[0] < 0 ? nL : [-nL[0], -nL[1]], base = Math.atan2(-nOut[1], -nOut[0]) - inc * Math.PI / 180, d0 = [Math.cos(base), Math.sin(base)], S = [M[0] - d0[0] * 260, M[1] - d0[1] * 260];
      let g = `<path d="M${A}L${B}L${Cc}Z" fill="rgba(200,230,255,.18)" stroke="#dbe4ff" stroke-width="2"/><path d="M${S}L${M}" stroke="#fff" stroke-width="5"/>`, devs = [];
      COL.forEach(([c, n0]) => {
        const n = 1.52 + (n0 - 1.52) * ex; let d = refr(d0, nOut, 1 / n), p = M; if (!d) return; let path = `M${M}`;
        for (let k = 0; k < 3; k++) { let best = null; [[A, Cc], [B, Cc]].forEach(([a, b]) => { const tt = hit(p, d, a, b); if (tt != null && (!best || tt < best[0])) best = [tt, a, b]; }); if (!best) break;
          const q = [p[0] + d[0] * best[0], p[1] + d[1] * best[0]], e = sub(best[2], best[1]); let nn = nrm([-e[1], e[0]]); if (dot(nn, d) > 0) nn = [-nn[0], -nn[1]]; path += `L${q}`;
          const o = refr(d, nn, n); if (o) { path += `L${q[0] + o[0] * 400},${q[1] + o[1] * 400}`; devs.push(Math.acos(Math.max(-1, Math.min(1, dot(o, d0)))) * 180 / Math.PI); break; }
          d = [d[0] + 2 * dot(d, nn) * -nn[0], d[1] + 2 * dot(d, nn) * -nn[1]]; p = q; }
        g += `<path d="${path}" stroke="${c}" stroke-width="3" fill="none" opacity=".9" style="mix-blend-mode:screen"/>`;
      });
      svg.innerHTML = g;
      root.querySelector('#pmI').innerHTML = devs.length === 7 ? `<div class="kv"><span>${t('লালের বিচ্যুতি', 'Red deviation')}</span><b>${U.num(devs[0], 1)}°</b><span>${t('বেগুনির বিচ্যুতি', 'Violet deviation')}</span><b>${U.num(devs[6], 1)}°</b></div><p class="hint">${t('বেগুনি সবচেয়ে বেশি বাঁকে, লাল সবচেয়ে কম। আকাশে বৃষ্টির ফোঁটা হাজারো ছোট্ট প্রিজমের মতো কাজ করে — তাই রংধনু। রংধনু সবসময় সূর্যের উল্টো দিকে দেখা যায়।', 'Violet bends most, red least. Raindrops act like tiny prisms — that’s a rainbow, always opposite the Sun.')}</p>` : `<p>${t('এই কোণে আলো প্রিজমের ভেতরেই পূর্ণ প্রতিফলিত হচ্ছে — কোণ বাড়াও।', 'At this angle light is totally reflected inside — increase the angle.')}</p>`;
    }
    draw();
  }
});

// ---------------- তরঙ্গের উপরিপাতন ও দ্বি-চিড় ব্যতিচার ----------------
Lab.register({
  id: 'interference', order: 1005, name: 'তরঙ্গের ব্যতিচার', en: 'Wave interference', zh: '双缝干涉', cat: 'wave', grades: [9, 10, 11, 12, 13],
  desc: 'দুই উৎসের ঢেউ মিলে উজ্জ্বল-অন্ধকার ডোরা (ইয়ং-এর পরীক্ষা)', descEn: 'Two sources make bright and dark fringes (Young’s experiment)',
  icon: '<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#0b2545"/><g fill="none" stroke="#74c0fc" stroke-width="2"><circle cx="8" cy="22" r="10"/><circle cx="8" cy="22" r="20"/><circle cx="8" cy="42" r="10"/><circle cx="8" cy="42" r="20"/></g><path d="M58 6v8M58 20v8M58 34v8M58 48v8" stroke="#fff" stroke-width="4"/></svg>',
  help: '<p><b>কী শিখবে:</b> দুটো ঢেউ মিললে কোথাও চূড়ার সাথে চূড়া মিলে বড় ঢেউ হয় (গঠনমূলক), কোথাও চূড়ার সাথে খাদ মিলে শূন্য হয় (ধ্বংসাত্মক)। ১৮০১ সালে টমাস ইয়ং এভাবে দেখান আলো তরঙ্গ। ডোরার দূরত্ব ≈ λL/d।</p><ul><li>তরঙ্গদৈর্ঘ্য বাড়ালে ডোরা চওড়া হয়, ছিদ্রের দূরত্ব বাড়ালে ডোরা ঘন হয়।</li><li>“একটা ছিদ্র বন্ধ” করে দেখো ডোরা মিলিয়ে যায়।</li></ul>',
  helpEn: '<p>Where crest meets crest the waves add; where crest meets trough they cancel. Thomas Young used this in 1801 to show light is a wave. Fringe spacing ≈ λL/d.</p>',
  mount(root, U) {
    const t = U.t; let lam = 9, sep = 30, both = true, ph = 0, raf;
    root.innerHTML = '<div class="col2"><div><canvas id="ifC" width="200" height="120" style="width:100%;max-width:640px;border-radius:14px;image-rendering:auto;background:#000"></canvas></div><div class="box"><div id="ifK"></div><p class="hint" id="ifI"></p></div></div>';
    const cv = root.querySelector('#ifC'), g = cv.getContext('2d'), W = 200, H = 120, img = g.createImageData(W, H);
    root.querySelector('#ifK').append(U.slider(t('তরঙ্গদৈর্ঘ্য λ', 'Wavelength λ'), 4, 16, lam, 1, v => { lam = v; }), U.slider(t('দুই ছিদ্রের দূরত্ব d', 'Slit separation d'), 8, 60, sep, 2, v => { sep = v; }), U.seg([[1, t('দুই ছিদ্র খোলা', 'Both slits open')], [0, t('একটা ছিদ্র বন্ধ', 'One slit closed')]], 1, v => { both = !!+v; }));
    function frame() {
      if (!cv.isConnected) return; ph += .25; const k = 2 * Math.PI / lam, y1 = H / 2 - sep / 2, y2 = H / 2 + sep / 2, sx = 6, d = img.data, scr = W - 14;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4; if (x < sx) { const slit = Math.abs(y - y1) < 2 || (both && Math.abs(y - y2) < 2); d[i] = d[i + 1] = d[i + 2] = slit ? 0 : 90; d[i + 3] = 255; continue; }
        const r1 = Math.hypot(x - sx, y - y1), r2 = Math.hypot(x - sx, y - y2);
        if (x >= scr) { const I = both ? Math.cos(k * (r1 - r2) / 2) ** 2 : 1, v = I * 255 * Math.min(1, 40 / Math.sqrt(r1)); d[i] = v; d[i + 1] = v * .85; d[i + 2] = v * .3; d[i + 3] = 255; continue; }
        const a = (Math.sin(k * r1 - ph) / Math.sqrt(r1 + 4) + (both ? Math.sin(k * r2 - ph) / Math.sqrt(r2 + 4) : 0)) * 3.2;
        d[i] = Math.max(0, a) * 120; d[i + 1] = 60 + Math.max(0, a) * 160; d[i + 2] = 140 + a * 110; d[i + 3] = 255;
      }
      g.putImageData(img, 0, 0);
      root.querySelector('#ifI').innerHTML = both ? t(`ডান পাশের পর্দায় উজ্জ্বল-অন্ধকার ডোরা। আনুমানিক ডোরার দূরত্ব = λL/d ≈ ${U.num(lam * (W - 20) / sep, 1)} ঘর। চূড়া+চূড়া = উজ্জ্বল, চূড়া+খাদ = অন্ধকার।`, `Bright and dark fringes on the screen. Spacing ≈ λL/d ≈ ${(lam * (W - 20) / sep).toFixed(1)} px. Crest + crest = bright, crest + trough = dark.`) : t('একটা ছিদ্রে কোনো ব্যতিচার নেই — পর্দা প্রায় সমানভাবে আলোকিত।', 'With one slit there is no interference — the screen is evenly lit.');
      raf = requestAnimationFrame(frame);
    }
    frame();
  }
});

// ---------------- নিউক্লীয় ফিশন ----------------
Lab.register({
  id: 'fission', order: 1006, name: 'নিউক্লীয় ফিশন: শৃঙ্খল বিক্রিয়া', en: 'Nuclear fission chain reaction', zh: '核裂变反应', cat: 'matter', grades: [9, 10, 11, 12, 13],
  desc: 'নিউট্রন ছোড়ো, ইউরেনিয়াম ভাঙুক — কন্ট্রোল রড দিয়ে নিয়ন্ত্রণ করো', descEn: 'Fire a neutron, split uranium — control it with rods',
  icon: '<svg viewBox="0 0 64 64"><circle cx="30" cy="32" r="12" fill="#2f9e44"/><circle cx="52" cy="16" r="7" fill="#f08c00"/><circle cx="52" cy="48" r="7" fill="#f08c00"/><circle cx="8" cy="32" r="4" fill="#1c7ed6"/><path d="M42 26l4-4M42 38l4 4" stroke="#fab005" stroke-width="3"/></svg>',
  help: '<p><b>কী শিখবে:</b> একটা নিউট্রন ইউরেনিয়াম-২৩৫-এর নিউক্লিয়াসে লাগলে সেটা দুই টুকরো হয়, প্রচুর শক্তি (প্রায় ২০০ MeV) আর ২–৩টা নতুন নিউট্রন বের হয়। সেগুলো আবার অন্য নিউক্লিয়াস ভাঙে — শৃঙ্খল বিক্রিয়া। শক্তি আসে ভর থেকে: E = mc²।</p><ul><li>কন্ট্রোল রড ০ রেখে নিউট্রন ছোড়ো — সব মুহূর্তে ভেঙে যায় (অনিয়ন্ত্রিত)।</li><li>রড বাড়াও — কিছু নিউট্রন শোষিত হয়, বিক্রিয়া ধীর ও নিয়ন্ত্রিত। পারমাণবিক বিদ্যুৎকেন্দ্র (যেমন বাংলাদেশের রূপপুর) এভাবেই চলে।</li></ul>',
  helpEn: '<p>A neutron splits a U-235 nucleus into two fragments, releasing ~200 MeV and 2–3 new neutrons, which split more nuclei — a chain reaction (energy from mass, E = mc²). Control rods absorb neutrons so a power plant (like Bangladesh’s Rooppur) runs steadily.</p>',
  mount(root, U) {
    const t = U.t; let rods = 2, nuc, ns, frags, E, raf;
    root.innerHTML = '<div class="row" id="fsK"></div><canvas id="fsC" width="640" height="340" style="width:100%;max-width:680px;border-radius:14px;background:#101828"></canvas><div class="box" id="fsI" style="font-size:17px"></div>';
    const cv = root.querySelector('#fsC'), g = cv.getContext('2d');
    root.querySelector('#fsK').append(U.slider(t('কন্ট্রোল রড', 'Control rods'), 0, 4, rods, 1, v => { rods = v; }), U.btn(t('🔫 নিউট্রন ছোড়ো', '🔫 Fire neutron'), fire, 'pri'), U.btn(t('আবার সাজাও', 'Reset'), reset));
    function reset() { nuc = []; for (let i = 0; i < 13; i++) for (let j = 0; j < 7; j++) nuc.push({ x: 80 + i * 42 + (j % 2) * 21, y: 40 + j * 44, ok: true }); ns = []; frags = []; E = 0; }
    function fire() { ns.push({ x: 10, y: 170 + U.rand(-30, 30), vx: 4, vy: (Math.random() - .5) * 1.5 }); Snd.play('whoosh'); }
    const rodX = () => [...Array(rods)].map((_, k) => 120 + (k + .5) * (480 / rods));
    function frame() {
      if (!cv.isConnected) return; g.clearRect(0, 0, 640, 340);
      rodX().forEach(x => { g.fillStyle = 'rgba(134,142,150,.55)'; g.fillRect(x - 6, 0, 12, 340); });
      nuc.forEach(n => { if (!n.ok) return; g.beginPath(); g.arc(n.x, n.y, 11, 0, 7); g.fillStyle = '#2f9e44'; g.fill(); g.fillStyle = '#fff'; g.font = '9px sans-serif'; g.textAlign = 'center'; g.fillText('235', n.x, n.y + 3); });
      frags.forEach(f => { f.x += f.vx; f.y += f.vy; f.l--; g.beginPath(); g.arc(f.x, f.y, 7, 0, 7); g.fillStyle = `rgba(240,140,0,${f.l / 60})`; g.fill(); }); frags = frags.filter(f => f.l > 0);
      const rx = rodX(), out = [];
      ns.forEach(n => {
        n.x += n.vx; n.y += n.vy; if (n.x < 0 || n.x > 640 || n.y < 0 || n.y > 340) return;
        if (rx.some(x => Math.abs(n.x - x) < 6) && Math.random() < .5) return; // রড শোষণ করল
        const h = nuc.find(m => m.ok && Math.hypot(m.x - n.x, m.y - n.y) < 12);
        if (h) { h.ok = false; E += 200; Snd.play('pop'); for (let k = 0; k < 2; k++) frags.push({ x: h.x, y: h.y, vx: (Math.random() - .5) * 3, vy: (Math.random() - .5) * 3, l: 60 }); const c = Math.random() < .4 ? 3 : 2; for (let k = 0; k < c; k++) { const a = Math.random() * 6.28; out.push({ x: h.x, y: h.y, vx: Math.cos(a) * 3.5, vy: Math.sin(a) * 3.5 }); } g.beginPath(); g.arc(h.x, h.y, 22, 0, 7); g.fillStyle = 'rgba(255,230,100,.8)'; g.fill(); return; }
        out.push(n); g.beginPath(); g.arc(n.x, n.y, 4, 0, 7); g.fillStyle = '#74c0fc'; g.fill();
      });
      ns = out; const left = nuc.filter(n => n.ok).length;
      root.querySelector('#fsI').innerHTML = t(`ভাঙা নিউক্লিয়াস: <b>${U.bn(nuc.length - left)}</b> / ${U.bn(nuc.length)} · চলমান নিউট্রন: <b>${U.bn(ns.length)}</b> · শক্তি: <b>${U.bn(E)} MeV</b><br><span class="hint">${rods === 0 ? 'কোনো রড নেই — শৃঙ্খল বিক্রিয়া লাফিয়ে বাড়ে (পারমাণবিক বোমায় এটাই ঘটে, তাই একে কঠোরভাবে নিষেধ ও নিয়ন্ত্রণ করা হয়)।' : 'রড নিউট্রন শুষে নিচ্ছে — বিক্রিয়া ধীর ও নিয়ন্ত্রিত। বিদ্যুৎকেন্দ্রে এই তাপে পানি ফুটিয়ে টারবাইন ঘোরানো হয়।'}</span>`, `Split nuclei: <b>${nuc.length - left}</b> / ${nuc.length} · Neutrons flying: <b>${ns.length}</b> · Energy: <b>${E} MeV</b><br><span class="hint">${rods === 0 ? 'No rods — the chain reaction runs away.' : 'Rods absorb neutrons — slow and controlled, as in a power plant.'}</span>`);
      raf = requestAnimationFrame(frame);
    }
    reset(); frame();
  }
});

// ---------------- আলোক-তড়িৎ ক্রিয়া ----------------
Lab.register({
  id: 'photoelectric', order: 1007, name: 'আলোক-তড়িৎ ক্রিয়া', en: 'Photoelectric effect', zh: '光电效应', cat: 'light', grades: [11, 12, 13],
  desc: 'কোন রঙের আলো ধাতু থেকে ইলেকট্রন ছোটায়? আইনস্টাইনের নোবেল', descEn: 'Which light knocks electrons out of metal? Einstein’s Nobel',
  icon: '<svg viewBox="0 0 64 64"><rect x="44" y="10" width="8" height="44" fill="#868e96"/><path d="M4 14l36 12M4 28l36 6" stroke="#7048e8" stroke-width="3"/><circle cx="30" cy="48" r="4" fill="#1c7ed6"/><path d="M42 40L30 48" stroke="#1c7ed6" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> আলো ছোট ছোট শক্তির প্যাকেট (ফোটন) দিয়ে তৈরি, প্রতিটার শক্তি E = hf = ১২৪০ ÷ তরঙ্গদৈর্ঘ্য (ন্যানোমিটারে) ইলেকট্রন-ভোল্ট। ফোটনের শক্তি ধাতুর “কার্য অপেক্ষক” (φ) এর চেয়ে বেশি হলেই ইলেকট্রন বের হয় — আলো যত উজ্জ্বলই হোক, কম শক্তির ফোটনে কিছুই হয় না। এই ব্যাখ্যার জন্য আইনস্টাইন ১৯২১ সালে নোবেল পান।</p><ul><li>লাল আলো জোরালো করেও দস্তা থেকে ইলেকট্রন বের করতে পারবে না — অতিবেগুনি লাগবে।</li><li>সোলার প্যানেল, ক্যামেরার সেন্সর, স্বয়ংক্রিয় দরজা এই নীতিতে চলে।</li></ul>',
  helpEn: '<p>Light comes in photons with energy E = 1240 ÷ λ(nm) eV. Electrons escape only if E exceeds the metal’s work function φ — brightness alone doesn’t help. Einstein won the 1921 Nobel Prize for this.</p>',
  mount(root, U) {
    const t = U.t; let wl = 450, inten = 5, mi = 0, es = [], ph = [], raf, acc = 0;
    const MET = [[t('সিজিয়াম', 'Caesium'), 2.1], [t('সোডিয়াম', 'Sodium'), 2.3], [t('দস্তা', 'Zinc'), 4.3], [t('তামা', 'Copper'), 4.7]];
    root.innerHTML = '<div class="row" id="peM"></div><div class="col2"><svg class="fig" viewBox="0 0 600 320" id="peS"></svg><div class="box"><div id="peK"></div><div id="peI" style="font-size:17px"></div></div></div>';
    const svg = root.querySelector('#peS');
    root.querySelector('#peM').append(U.seg(MET.map((m, i) => [i, m[0]]), 0, v => { mi = +v; }));
    root.querySelector('#peK').append(U.slider(t('তরঙ্গদৈর্ঘ্য (nm)', 'Wavelength (nm)'), 150, 700, wl, 10, v => { wl = v; }), U.slider(t('উজ্জ্বলতা', 'Brightness'), 1, 10, inten, 1, v => { inten = v; }));
    function col(w) { if (w < 380) return '#b197fc'; const s = [[380, [97, 0, 97]], [440, [0, 0, 255]], [490, [0, 255, 255]], [510, [0, 255, 0]], [580, [255, 255, 0]], [645, [255, 0, 0]], [700, [200, 0, 0]]]; for (let i = 1; i < s.length; i++) if (w <= s[i][0]) { const f = (w - s[i - 1][0]) / (s[i][0] - s[i - 1][0]), c = s[i - 1][1].map((v, k) => Math.round(v + (s[i][1][k] - v) * f)); return `rgb(${c})`; } return '#c00'; }
    function frame() {
      if (!svg.isConnected) return; const E = 1240 / wl, phi = MET[mi][1], ke = E - phi, c = col(wl);
      acc += inten * .08; while (acc > 1) { acc--; ph.push({ x: 60, y: 120 + Math.random() * 80 }); }
      ph.forEach(p => { p.x += 9; p.y += 1.6; if (p.x >= 400 && !p.d) { p.d = 1; if (ke > 0) es.push({ x: 400, y: p.y, v: 1.5 + Math.sqrt(ke) * 2.5, vy: (Math.random() - .5) }); } }); ph = ph.filter(p => !p.d);
      es.forEach(e => { e.x -= e.v; e.y += e.vy; }); es = es.filter(e => e.x > 150);
      svg.innerHTML = `<rect x="20" y="110" width="40" height="100" rx="8" fill="#495057"/><text x="40" y="232" text-anchor="middle" font-size="13" fill="var(--mute)">${t('আলো', 'Lamp')}</text><rect x="400" y="60" width="18" height="220" fill="#adb5bd" stroke="#495057"/><text x="409" y="300" text-anchor="middle" font-size="13" fill="var(--mute)">${MET[mi][0]}</text><rect x="150" y="60" width="8" height="220" fill="#495057"/>` +
        ph.map(p => `<circle cx="${p.x}" cy="${p.y}" r="4" fill="${c}"/>`).join('') + es.map(e => `<circle cx="${e.x}" cy="${e.y}" r="5" fill="#1c7ed6"/><text x="${e.x}" y="${e.y + 3}" font-size="8" text-anchor="middle" fill="#fff">−</text>`).join('');
      root.querySelector('#peI').innerHTML = `<div class="kv"><span>${t('ফোটনের শক্তি', 'Photon energy')}</span><b>${U.num(E, 2)} eV</b><span>${t('কার্য অপেক্ষক φ', 'Work function φ')}</span><b>${U.num(phi, 1)} eV</b><span>${t('সর্বোচ্চ গতিশক্তি', 'Max kinetic energy')}</span><b>${ke > 0 ? U.num(ke, 2) + ' eV' : '০'}</b><span>${t('সূচন তরঙ্গদৈর্ঘ্য', 'Threshold wavelength')}</span><b>${U.num(1240 / phi, 0)} nm</b></div><p class="hint">${wl < 380 ? t('এটা অতিবেগুনি (UV) — চোখে দেখা যায় না। ', 'This is ultraviolet — invisible. ') : ''}${ke > 0 ? t('ইলেকট্রন বের হচ্ছে! উজ্জ্বলতা বাড়ালে ইলেকট্রনের <b>সংখ্যা</b> বাড়ে, কিন্তু <b>গতি</b> বাড়াতে লাগে ছোট তরঙ্গদৈর্ঘ্য।', 'Electrons fly out! Brightness changes the <b>number</b>; shorter wavelength changes the <b>speed</b>.') : t('কোনো ইলেকট্রন নেই — ফোটনের শক্তি কম। উজ্জ্বলতা বাড়িয়ে লাভ নেই!', 'No electrons — photons don’t have enough energy, however bright.')}</p>`;
      raf = requestAnimationFrame(frame);
    }
    frame();
  }
});

// ---------------- অন্য গ্রহে বয়স, দিন আর ওজন ----------------
Lab.register({
  id: 'planet-age', order: 1008, name: 'অন্য গ্রহে আমি', en: 'Me on other planets', zh: '星球计时法', cat: 'motion', grades: [4, 5, 6, 7, 8, 9, 10],
  desc: 'মঙ্গলে তোমার বয়স কত? বৃহস্পতিতে ব্যাগ কত ভারী?', descEn: 'How old are you on Mars? How heavy is a bag on Jupiter?',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="16" fill="#f08c00"/><ellipse cx="32" cy="32" rx="28" ry="7" fill="none" stroke="#fab005" stroke-width="3"/><circle cx="10" cy="12" r="4" fill="#e03131"/></svg>',
  help: '<p><b>কী শিখবে:</b> এক “বছর” মানে সূর্যকে একবার ঘুরে আসার সময় — দূরের গ্রহে সেটা অনেক লম্বা। আর “ওজন” মানে মাধ্যাকর্ষণের টান, যা প্রতিটা গ্রহে আলাদা; কিন্তু ভর সব জায়গায় একই।</p><ul><li>তোমার বয়স আর একটা ব্যাগের ভর দাও।</li><li>প্রতিটা গ্রহে বয়স, দিনের দৈর্ঘ্য, ব্যাগ কতটা ভারী লাগবে আর কত উঁচু লাফ দিতে পারবে দেখো।</li></ul>',
  helpEn: '<p>A “year” is one trip around the Sun — much longer on far planets. Weight is gravity’s pull, different on each world; mass stays the same.</p>',
  mount(root, U) {
    const t = U.t; let age = 12, bag = 5;
    const P = [[t('বুধ', 'Mercury'), '☿', .241, .38, t('১৭৬ দিন', '176 days'), '#adb5bd'], [t('শুক্র', 'Venus'), '♀', .615, .91, t('১১৭ দিন', '117 days'), '#ffd43b'], [t('পৃথিবী', 'Earth'), '🌍', 1, 1, t('২৪ ঘণ্টা', '24 h'), '#4dabf7'], [t('চাঁদ', 'Moon'), '🌙', null, .165, t('২৯.৫ দিন', '29.5 days'), '#dee2e6'], [t('মঙ্গল', 'Mars'), '♂', 1.881, .38, t('২৪ ঘ ৩৯ মি', '24 h 39 m'), '#e8590c'], [t('বৃহস্পতি', 'Jupiter'), '♃', 11.86, 2.53, t('প্রায় ১০ ঘণ্টা', 'about 10 h'), '#e0a96d'], [t('শনি', 'Saturn'), '♄', 29.46, 1.07, t('প্রায় ১০.৭ ঘণ্টা', 'about 10.7 h'), '#f4d58d'], [t('ইউরেনাস', 'Uranus'), '⛢', 84.01, .89, t('প্রায় ১৭ ঘণ্টা', 'about 17 h'), '#99e9f2'], [t('নেপচুন', 'Neptune'), '♆', 164.8, 1.14, t('প্রায় ১৬ ঘণ্টা', 'about 16 h'), '#4c6ef5']];
    root.innerHTML = '<div class="row" id="paK"></div><div class="grid" id="paG" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))"></div><p class="hint">' + t('দৈত্য গ্রহগুলোর (বৃহস্পতি, শনি…) শক্ত মাটি নেই — মান দেওয়া হয়েছে মেঘের ওপরের স্তরের জন্য। চাঁদ গ্রহ নয়, পৃথিবীর উপগ্রহ — তার “বছর” পৃথিবীর সাথেই।', 'Gas giants have no solid surface — values are for the cloud tops. The Moon is Earth’s satellite, so it shares Earth’s year.') + '</p>';
    root.querySelector('#paK').append(U.slider(t('তোমার বয়স (বছর)', 'Your age (years)'), 1, 80, age, 1, v => { age = v; draw(); }), U.slider(t('ব্যাগের ভর (কেজি)', 'Bag mass (kg)'), 1, 30, bag, 1, v => { bag = v; draw(); }));
    function draw() {
      root.querySelector('#paG').innerHTML = P.map(([n, s, yr, gr, day, c]) => `<div class="box" style="border-top:6px solid ${c}"><div style="font-size:20px;font-weight:800">${s} ${n}</div><div class="kv" style="font-size:15px"><span>${t('বয়স', 'Age')}</span><b>${yr ? U.num(age / yr, age / yr < 10 ? 1 : 0) + t(' বছর', ' yr') : t('পৃথিবীর মতোই', 'same as Earth')}</b><span>${t('এক দিন', 'One day')}</span><b>${day}</b><span>${t('ব্যাগ মনে হবে', 'Bag feels like')}</span><b>${U.num(bag * gr, 1)} ${t('কেজি', 'kg')}</b><span>${t('লাফ (পৃথিবীতে ০.৫ মি)', 'Jump (0.5 m on Earth)')}</span><b>${U.num(.5 / gr, 1)} ${t('মি', 'm')}</b></div></div>`).join('');
    }
    draw();
  }
});
