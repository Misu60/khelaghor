// গাছ লাগানোর অঙ্ক (植树问题) — ফাঁক আর গাছের সংখ্যার সম্পর্ক
Lab.register({
  id: 'tree-planting', order: 73, name: 'গাছ লাগানোর অঙ্ক', en: 'Tree-planting problems', zh: '植树问题', cat: 'problem', grades: [3, 4, 5, 6],
  desc: 'রাস্তার দুই মাথায় গাছ থাকলে গাছ = ফাঁক + ১', descEn: 'Trees at both ends: trees = gaps + 1',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 50h56" stroke="#8d5a2b" stroke-width="4"/><g fill="#2f9e44"><circle cx="8" cy="36" r="7"/><circle cx="32" cy="36" r="7"/><circle cx="56" cy="36" r="7"/></g><path d="M8 42v8M32 42v8M56 42v8" stroke="#8d5a2b" stroke-width="3"/><path d="M10 56h20M34 56h20" stroke="#e03131" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> “ফাঁক” আর “গাছ” এক জিনিস নয়! প্রথমে ফাঁক গুনো: <b>ফাঁক = দৈর্ঘ্য ÷ দূরত্ব</b>।</p><ul><li><b>দুই মাথাতেই গাছ:</b> গাছ = ফাঁক + ১ (আঙুল গোনো: ৫ আঙুলে ৪টা ফাঁক!)</li><li><b>এক মাথায় গাছ:</b> গাছ = ফাঁক</li><li><b>কোনো মাথায় নয়:</b> গাছ = ফাঁক − ১</li><li><b>গোল পুকুরের চারদিকে:</b> গাছ = ফাঁক (শুরু আর শেষ একই জায়গা)</li><li>একই বুদ্ধি কাজে লাগে খুঁটি গাঁথা, সিঁড়ির ধাপ, ঘড়ির ঘণ্টা বাজার সময় হিসাবে।</li></ul>',
  helpEn: '<p>Gaps and trees are not the same! First count gaps: <b>gaps = length ÷ spacing</b>.</p><ul><li><b>Both ends:</b> trees = gaps + 1 (5 fingers have 4 gaps!)</li><li><b>One end:</b> trees = gaps</li><li><b>Neither end:</b> trees = gaps − 1</li><li><b>Around a round pond:</b> trees = gaps (start and end are the same spot)</li><li>The same idea works for fence posts, stair steps and clock chimes.</li></ul>',
  mount(root, U) {
    const t = U.t; let mode = 'both', L = 30, d = 5, shown = 0, raf;
    root.innerHTML = '<div id="tpM"></div><div class="box" id="tpQ" style="font-size:19px"></div><svg class="fig" viewBox="0 0 660 240" id="tp" style="max-width:760px"></svg><div class="row" id="tpS"></div><div class="row" id="tpB"></div><div id="tpA"></div>';
    const svg = root.querySelector('#tp');
    root.querySelector('#tpM').append(U.seg([['both', t('দুই মাথায়', 'Both ends')], ['one', t('এক মাথায়', 'One end')], ['none', t('কোনো মাথায় নয়', 'Neither end')], ['ring', t('গোল পুকুর', 'Round pond')]], 'both', v => { mode = v; shown = 0; draw(); quiz(); }));
    const gaps = () => L / d, trees = () => mode === 'both' ? gaps() + 1 : mode === 'none' ? gaps() - 1 : gaps();
    const posList = () => { const g = gaps(), a = []; for (let i = 0; i <= g; i++) { if (mode === 'none' && (i === 0 || i === g)) continue; if ((mode === 'one' || mode === 'ring') && i === g) continue; a.push(i); } return a; };
    const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-18" stroke="#8d5a2b" stroke-width="5"/><circle cx="0" cy="-30" r="15" fill="#2f9e44"/><circle cx="-8" cy="-24" r="9" fill="#37b24d"/></g>`;
    function draw() {
      const g = gaps(), P = posList(); let h = '';
      if (mode === 'ring') {
        const cx = 330, cy = 118, rx = 230, ry = 78; h += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#74c0fc" stroke="#8d5a2b" stroke-width="6"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" font-weight="800" fill="#fff">${t('পুকুরের পরিধি', 'Pond perimeter')} ${U.bn(L)} m</text>`;
        P.forEach((i, k) => { if (k >= shown) return; const a = i / g * 2 * Math.PI - Math.PI / 2; h += tree(cx + rx * Math.cos(a), cy + ry * Math.sin(a) + 14, .8); });
      } else {
        const x0 = 40, W = 580, sx = W / g; h += `<rect x="20" y="170" width="620" height="22" fill="#ced4da"/><path d="M${x0} 200V214M${x0 + W} 200V214M${x0} 207H${x0 + W}" stroke="#e03131" stroke-width="2"/><text x="330" y="232" text-anchor="middle" font-weight="800" fill="#e03131">${U.bn(L)} m</text>`;
        for (let i = 0; i < g; i++) h += `<text x="${x0 + (i + .5) * sx}" y="186" text-anchor="middle" font-size="${g > 15 ? 9 : 12}" fill="var(--mute)">${U.bn(d)}m</text>`;
        for (let i = 0; i <= g; i++) h += `<path d="M${x0 + i * sx} 165v10" stroke="#495057" stroke-width="2"/>`;
        P.forEach((i, k) => { if (k < shown) h += tree(x0 + i * sx, 168, g > 15 ? .7 : 1); });
      }
      svg.innerHTML = h;
      root.querySelector('#tpQ').innerHTML = t(`${mode === 'ring' ? `${U.bn(L)} মিটার পরিধির গোল পুকুরের চারপাশে` : `${U.bn(L)} মিটার রাস্তার পাশে ${mode === 'both' ? '(দুই মাথাতেই গাছ)' : mode === 'one' ? '(শুধু এক মাথায় গাছ)' : '(দুই মাথায় কোনো গাছ নেই)'}`} প্রতি <b>${U.bn(d)} মিটার</b> পরপর গাছ লাগাবে। মোট কয়টা গাছ লাগবে?`, `Plant a tree every <b>${d} m</b> ${mode === 'ring' ? `around a round pond with perimeter ${L} m` : `along a ${L} m road ${mode === 'both' ? '(trees at both ends)' : mode === 'one' ? '(a tree at one end only)' : '(no trees at the ends)'}`}. How many trees?`);
    }
    function grow() { cancelAnimationFrame(raf); shown = 0; const N = posList().length; const step = () => { if (!svg.isConnected) return; if (shown < N) { shown++; Snd.play('pop', 1 + shown / N * .5); draw(); setTimeout(step, Math.max(60, 500 - N * 25)); } else { const A = root.querySelector('#tpA'); A.innerHTML = `<div class="box" style="font-size:18px">${t('ফাঁক', 'Gaps')} = ${U.bn(L)} ÷ ${U.bn(d)} = <b>${U.bn(gaps())}</b> → ${t('গাছ', 'Trees')} = ${U.bn(gaps())}${mode === 'both' ? ' + ১' : mode === 'none' ? ' − ১' : ''} = <b style="font-size:24px;color:#2f9e44">${U.bn(trees())}</b></div>`.replace(' + ১', U.lang === 'en' ? ' + 1' : ' + ১').replace(' − ১', U.lang === 'en' ? ' − 1' : ' − ১'); } }; step(); }
    const sD = U.slider(t('দূরত্ব (m)', 'Spacing (m)'), 2, 10, d, 1, v => { d = v; L = d * Math.max(3, Math.round(L / d)); sL.set(L); shown = 0; draw(); quiz(); });
    const sL = U.slider(t('দৈর্ঘ্য (m)', 'Length (m)'), 6, 100, L, 1, v => { L = Math.max(3 * d, Math.round(v / d) * d); sL.set(L); shown = 0; draw(); quiz(); });
    root.querySelector('#tpS').append(sD, sL);
    function quiz() { const A = root.querySelector('#tpA'); A.innerHTML = ''; U.ask(A, t('তোমার উত্তর:', 'Your answer:'), trees(), () => grow()); }
    root.querySelector('#tpB').append(U.btn(t('🌱 গাছ লাগিয়ে দেখাও', '🌱 Plant and show'), grow, 'pri'), U.btn(t('নতুন প্রশ্ন', 'New question'), () => { d = U.rand(2, 10); L = d * U.rand(3, 12); sD.set(d); sL.set(L); const m = ['both', 'one', 'none', 'ring'][U.rand(0, 3)]; root.querySelector(`#tpM [data-v="${m}"]`).click(); }));
    draw(); quiz();
  }
});
