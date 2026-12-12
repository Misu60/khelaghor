// উৎপাদক গাছ ও গসাগু-লসাগু (质数流水线 / 公倍数) — মৌলিক উৎপাদকে ভাঙা
Lab.register({
  id: 'factor-tree', order: 6, name: 'উৎপাদক গাছ, গসাগু ও লসাগু', en: 'Factor tree, HCF & LCM', zh: '分解质因数', cat: 'number', grades: [5, 6, 7, 8],
  desc: 'সংখ্যাকে মৌলিক উৎপাদকে ভাঙো, ভেন চিত্রে গসাগু-লসাগু', descEn: 'Break numbers into primes; HCF & LCM on a Venn diagram',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="10" r="8" fill="#fff3bf" stroke="#e67700" stroke-width="2"/><path d="M28 17l-10 12M36 17l10 12M46 35l-8 12M50 35l8 12" stroke="#2f9e44" stroke-width="3"/><circle cx="16" cy="34" r="7" fill="#d3f9d8" stroke="#2f9e44" stroke-width="2"/><circle cx="48" cy="34" r="7" fill="#fff3bf" stroke="#e67700" stroke-width="2"/><circle cx="36" cy="54" r="7" fill="#d3f9d8" stroke="#2f9e44" stroke-width="2"/><circle cx="60" cy="54" r="4" fill="#d3f9d8" stroke="#2f9e44" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> প্রতিটা যৌগিক সংখ্যা কতগুলো মৌলিক সংখ্যার গুণফল — এবং সেটা একভাবেই হয়।</p><ul><li><b>উৎপাদক গাছ:</b> সংখ্যাটাকে দুই ভাগে ভাঙো (যেমন ৬০ = ২ × ৩০)। যতক্ষণ না সব পাতা মৌলিক (সবুজ) হয়, ভাঙতে থাকো।</li><li><b>গসাগু (HCF):</b> দুই সংখ্যার সাধারণ মৌলিক উৎপাদকগুলোর গুণফল — ভেন চিত্রের মাঝের অংশ।</li><li><b>লসাগু (LCM):</b> ভেন চিত্রের সব উৎপাদকের গুণফল।</li><li>মজার মিল: গসাগু × লসাগু = সংখ্যা দুটোর গুণফল।</li></ul>',
  helpEn: '<p>Every composite number is a product of primes — in exactly one way.</p><ul><li><b>Factor tree:</b> split the number into two (60 = 2 × 30) and keep going until every leaf is prime (green).</li><li><b>HCF:</b> product of the shared prime factors — the middle of the Venn diagram.</li><li><b>LCM:</b> product of everything in the Venn diagram.</li><li>Neat fact: HCF × LCM = product of the two numbers.</li></ul>',
  mount(root, U) {
    const t = U.t; let mode = 'tree', N = 60, A = 24, B = 36;
    root.innerHTML = '<div id="ftM"></div><div class="row" id="ftS"></div><svg class="fig" viewBox="0 0 640 360" id="ft" style="max-width:720px"></svg><div class="box" id="ftO" style="font-size:19px"></div><div class="row" id="ftB"></div>';
    const svg = root.querySelector('#ft');
    const pf = n => { const r = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { r.push(p); n /= p; } if (n > 1) r.push(n); return r; };
    const isP = n => n > 1 && pf(n).length === 1;
    function ui() {
      const S = root.querySelector('#ftS'); S.innerHTML = '';
      if (mode === 'tree') S.append(U.slider(t('সংখ্যা', 'Number'), 4, 400, N, 1, v => { N = v; draw(); }));
      else S.append(U.slider('a', 4, 200, A, 1, v => { A = v; draw(); }), U.slider('b', 4, 200, B, 1, v => { B = v; draw(); }));
      draw();
    }
    root.querySelector('#ftM').append(U.seg([['tree', t('উৎপাদক গাছ', 'Factor tree')], ['venn', t('গসাগু ও লসাগু', 'HCF & LCM')]], 'tree', v => { mode = v; ui(); }));
    function tree() {
      let h = ''; const lv = [];
      const build = (n, d) => { const node = { n, kids: [] }; if (!isP(n) && n > 1) { const p = pf(n)[0]; node.kids = [build(p, d + 1), build(n / p, d + 1)]; } return node; };
      const root0 = build(N, 0); let leafX = 0; const pos = [];
      const place = (nd, d) => { if (!nd.kids.length) { nd.x = leafX++; } else { nd.kids.forEach(k => place(k, d + 1)); nd.x = nd.kids[0].x * .35 + nd.kids[1].x * .65; } nd.d = d; pos.push(nd); };
      place(root0, 0); const L = Math.max(1, leafX - 1), D = Math.max(...pos.map(p => p.d)), X = x => 60 + x / L * 520, Y = d => 40 + d * (300 / Math.max(D, 1));
      pos.forEach(nd => nd.kids.forEach(k => { h += `<path d="M${X(nd.x)} ${Y(nd.d)}L${X(k.x)} ${Y(k.d)}" stroke="#2f9e44" stroke-width="3"/>`; }));
      pos.forEach(nd => { const p = isP(nd.n); h += `<circle cx="${X(nd.x)}" cy="${Y(nd.d)}" r="22" fill="${p ? '#d3f9d8' : '#fff3bf'}" stroke="${p ? '#2f9e44' : '#e67700'}" stroke-width="3"/><text x="${X(nd.x)}" y="${Y(nd.d) + 6}" text-anchor="middle" font-size="${nd.n > 99 ? 15 : 18}" font-weight="800" fill="#1d2340">${U.bn(nd.n)}</text>`; });
      svg.innerHTML = h;
      const f = pf(N), grp = {}; f.forEach(p => grp[p] = (grp[p] || 0) + 1);
      root.querySelector('#ftO').innerHTML = N < 2 ? '' : isP(N) ? t(`${U.bn(N)} নিজেই মৌলিক সংখ্যা!`, `${N} is itself prime!`) : `${U.bn(N)} = ${f.map(U.bn).join(' × ')} = ${Object.entries(grp).map(([p, k]) => U.bn(p) + (k > 1 ? `<sup>${U.bn(k)}</sup>` : '')).join(' × ')}<div class="hint">${t('উৎপাদকের সংখ্যা', 'Number of divisors')}: ${U.bn(Object.values(grp).reduce((a, k) => a * (k + 1), 1))}</div>`;
    }
    function venn() {
      const fa = pf(A), fb = pf(B).slice(), com = [], onlyA = [];
      fa.forEach(p => { const i = fb.indexOf(p); if (i >= 0) { com.push(p); fb.splice(i, 1); } else onlyA.push(p); });
      const g = com.reduce((a, b) => a * b, 1), l = A * B / g;
      const chips = (arr, cx, cy) => arr.map((p, i) => `<text x="${cx + ((i % 3) - 1) * 34}" y="${cy + Math.floor(i / 3) * 34 - (Math.ceil(arr.length / 3) - 1) * 17}" text-anchor="middle" font-size="22" font-weight="800" fill="#1d2340">${U.bn(p)}</text>`).join('');
      svg.innerHTML = `<circle cx="250" cy="180" r="140" fill="#74c0fc" fill-opacity=".35" stroke="#1c7ed6" stroke-width="3"/><circle cx="390" cy="180" r="140" fill="#ffa8a8" fill-opacity=".35" stroke="#e03131" stroke-width="3"/><text x="170" y="40" font-size="24" font-weight="800" fill="#1c7ed6">${U.bn(A)}</text><text x="440" y="40" font-size="24" font-weight="800" fill="#e03131">${U.bn(B)}</text>` + chips(onlyA, 190, 186) + chips(com, 320, 186) + chips(fb, 450, 186);
      root.querySelector('#ftO').innerHTML = `<div class="kv"><span>${t('গসাগু (HCF) = মাঝের গুণফল', 'HCF = product of the middle')}</span><b style="color:#7048e8">${com.length ? com.map(U.bn).join(' × ') + ' = ' : ''}${U.bn(g)}</b><span>${t('লসাগু (LCM) = সবার গুণফল', 'LCM = product of all')}</span><b style="color:#2f9e44">${U.bn(l)}</b><span>${t('যাচাই: গসাগু × লসাগু', 'Check: HCF × LCM')}</span><b>${U.bn(g)} × ${U.bn(l)} = ${U.bn(g * l)} = ${U.bn(A)} × ${U.bn(B)} ✓</b></div>`;
    }
    const draw = () => mode === 'tree' ? tree() : venn();
    root.querySelector('#ftB').append(U.btn(t('এলোমেলো সংখ্যা', 'Random numbers'), () => { const nice = [12, 18, 24, 30, 36, 42, 48, 60, 72, 84, 90, 96, 120, 144, 180, 210, 360]; if (mode === 'tree') { N = nice[U.rand(0, nice.length - 1)]; } else { A = nice[U.rand(0, 12)]; B = nice[U.rand(0, 12)]; } Snd.play('magic'); ui(); }, 'pri'));
    ui();
  }
});
