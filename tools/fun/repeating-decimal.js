// আবৃত্ত দশমিক (循环小数) — দীর্ঘ ভাগে ভাগশেষ ফিরে এলেই চক্র শুরু
Lab.register({
  id: 'repeating-decimal', order: 25, name: 'আবৃত্ত দশমিক', en: 'Repeating decimals', zh: '循环小数', cat: 'fraction', grades: [6, 7, 8, 9],
  desc: '১/৭ = ০.১৪২৮৫৭১৪২৮৫৭… কেন ঘুরে ঘুরে আসে?', descEn: 'Why does 1/7 = 0.142857142857… repeat?',
  icon: '<svg viewBox="0 0 64 64"><text x="4" y="30" font-size="15" font-weight="900" fill="#1d2340">0.1̇42</text><path d="M12 40a20 12 0 1 0 40 0" fill="none" stroke="#7048e8" stroke-width="3"/><path d="M52 40l-5-4M52 40l4-5" stroke="#7048e8" stroke-width="3"/></svg>',
  help: '<p><b>কী শিখবে:</b> ভগ্নাংশকে দশমিকে নিলে কখনো শেষ হয় (১/৪ = ০.২৫), কখনো চিরকাল ঘুরে ঘুরে চলে (১/৩ = ০.৩৩৩…)।</p><ul><li>দীর্ঘ ভাগে প্রতি ধাপে একটা ভাগশেষ থাকে। ভাগশেষ ০ হলে দশমিক শেষ।</li><li>ভাজক b হলে ভাগশেষ হতে পারে মাত্র ১ থেকে b − ১। তাই কোনো এক সময় একটা ভাগশেষ <b>আবার ফিরে আসবেই</b> — তখন থেকে অঙ্কগুলোও আবার একই হবে!</li><li>হর-এর মৌলিক উৎপাদক শুধু ২ আর ৫ হলে দশমিক শেষ হয়; নইলে আবৃত্ত হয়।</li><li>চক্রের অঙ্কের ওপর বিন্দু বা দাগ দিয়ে লেখা হয়।</li></ul>',
  helpEn: '<p>Some fractions end as decimals (1/4 = 0.25); others repeat forever (1/3 = 0.333…).</p><ul><li>Each long-division step leaves a remainder. Remainder 0 → the decimal ends.</li><li>Dividing by b, the remainder can only be 1 to b − 1, so some remainder <b>must come back</b> — and from then on the digits repeat!</li><li>If the denominator’s prime factors are only 2 and 5, it ends; otherwise it repeats.</li></ul>',
  mount(root, U) {
    const t = U.t; let a = 1, b = 7, steps = [], k = 0, busy = 0;
    root.innerHTML = '<div class="row" id="rdS"></div><div class="box" id="rdR" style="font-size:30px;font-weight:800;text-align:center;word-break:break-all"></div><div class="col2"><div class="box" id="rdL" style="font-family:monospace;font-size:17px;max-height:340px;overflow:auto"></div><svg class="fig" viewBox="0 0 300 300" id="rdC"></svg></div><div class="row" id="rdB"></div>';
    const svg = root.querySelector('#rdC');
    function plan() { steps = []; const seen = {}; let r = a % b, i = 0; while (r && !(r in seen) && i < 60) { seen[r] = i; const d = Math.floor(r * 10 / b); steps.push({ r, d, nr: (r * 10) % b }); r = (r * 10) % b; i++; } return r ? seen[r] : -1; }
    let start = -1;
    function draw() {
      const ip = Math.floor(a / b), ds = steps.slice(0, k).map(s => s.d), done = k >= steps.length;
      let s = U.bn(ip) + '.';
      if (done && start >= 0) s += ds.slice(0, start).map(U.bn).join('') + `<span style="text-decoration:overline;color:#7048e8">${ds.slice(start).map(U.bn).join('')}</span>` + `<span class="hint">${ds.slice(start).map(U.bn).join('')}…</span>`;
      else s += ds.map(U.bn).join('') + (done ? '' : '…');
      root.querySelector('#rdR').innerHTML = `${U.bn(a)}/${U.bn(b)} = ${k ? s : '?'}`;
      root.querySelector('#rdL').innerHTML = steps.slice(0, k).map((st, i) => `<div style="${start >= 0 && i >= start ? 'background:#f3f0ff' : ''}">${U.bn(st.r)}0 ÷ ${U.bn(b)} = <b>${U.bn(st.d)}</b>, ${t('ভাগশেষ', 'rem')} <b style="color:${start >= 0 && st.nr === steps[start].r && i === steps.length - 1 && done ? '#e03131' : 'inherit'}">${U.bn(st.nr)}</b></div>`).join('') + (done ? `<p><b>${start < 0 ? t('ভাগশেষ ০ — দশমিক শেষ!', 'Remainder 0 — it ends!') : t(`ভাগশেষ ${U.bn(steps[start].r)} আবার এসেছে → চক্র শুরু! চক্রের দৈর্ঘ্য ${U.bn(steps.length - start)}`, `Remainder ${steps[start].r} is back → it repeats! Cycle length ${steps.length - start}`)}</b></p>` : '');
      // ভাগশেষের চক্র: বৃত্তে ০..b-1
      let h = `<circle cx="150" cy="150" r="115" fill="none" stroke="var(--line)" stroke-width="2"/>`, P = r => { const q = -Math.PI / 2 + r * 2 * Math.PI / b; return [150 + 115 * Math.cos(q), 150 + 115 * Math.sin(q)]; };
      for (let i = 0; i < k; i++) { const [x1, y1] = P(steps[i].r), [x2, y2] = P(steps[i].nr); h += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#7048e8" stroke-width="2.5" opacity=".7"/>`; }
      for (let r = 0; r < b; r++) { const [x, y] = P(r), used = steps.slice(0, k).some(s => s.r === r); h += `<circle cx="${x}" cy="${y}" r="${b > 20 ? 8 : 12}" fill="${used ? '#7048e8' : r === 0 ? '#2f9e44' : '#fff'}" stroke="#1d2340"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="${b > 20 ? 8 : 11}" font-weight="800" fill="${used || r === 0 ? '#fff' : '#1d2340'}">${U.bn(r)}</text>`; }
      svg.innerHTML = h;
    }
    function reset() { busy++; start = plan(); k = 0; draw(); }
    root.querySelector('#rdS').append(U.slider(t('লব', 'Numerator'), 1, 20, a, 1, v => { a = v; reset(); }), U.slider(t('হর', 'Denominator'), 2, 30, b, 1, v => { b = v; reset(); }));
    root.querySelector('#rdB').append(U.btn(t('পরের অঙ্ক ▶', 'Next digit ▶'), () => { if (k < steps.length) { k++; Snd.play('tick', 1 + k / 20); draw(); if (k === steps.length) Snd.play(start >= 0 ? 'magic' : 'good'); } }, 'pri'), U.btn(t('▶▶ পুরোটা', '▶▶ All'), () => { const my = ++busy; const step = () => { if (my !== busy || !svg.isConnected || k >= steps.length) { if (k >= steps.length) Snd.play('magic'); return; } k++; Snd.play('tick', 1 + k / 20); draw(); setTimeout(step, 250); }; step(); }), U.btn(t('মজার উদাহরণ', 'Fun examples'), () => { const E = [[1, 7], [1, 3], [3, 8], [1, 11], [1, 13], [2, 27], [1, 17], [5, 12]]; [a, b] = E[U.rand(0, E.length - 1)]; root.querySelectorAll('#rdS input')[0].value = a; root.querySelectorAll('#rdS input')[1].value = b; root.querySelectorAll('#rdS b')[0].textContent = U.bn(a); root.querySelectorAll('#rdS b')[1].textContent = U.bn(b); reset(); }));
    reset();
  }
});
