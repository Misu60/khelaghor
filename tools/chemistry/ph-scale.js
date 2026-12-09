// pH স্কেল ও প্রশমন (টাইট্রেশন)
Lab.register({
  id: 'ph-scale', order: 320, name: 'অম্ল-ক্ষার ও pH', en: 'pH scale & titration', zh: '酸碱 · pH', cat: 'acid', grades: [7, 8, 9, 10, 11],
  desc: 'নির্দেশকের রং, প্রশমন খেলা',
  icon: '<svg viewBox="0 0 64 64"><defs><linearGradient id="phg"><stop offset="0" stop-color="#e03131"/><stop offset=".3" stop-color="#fab005"/><stop offset=".5" stop-color="#40c057"/><stop offset=".75" stop-color="#1c7ed6"/><stop offset="1" stop-color="#7048e8"/></linearGradient></defs><rect x="4" y="40" width="56" height="12" rx="4" fill="url(#phg)"/><path d="M22 6h20v4h-3v16l10 12H15l10-12V10h-3z" fill="#d0ebff" stroke="#1d2340" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> pH ০–১৪ স্কেলে ৭ নিরপেক্ষ, ৭-এর কম অম্লীয় (টক), বেশি ক্ষারীয় (পিচ্ছিল)। অম্ল আর ক্ষার মেশালে প্রশমন হয়: অম্ল + ক্ষার → লবণ + পানি।</p><ul><li>“দৈনন্দিন পদার্থ” মোডে জিনিস বাছো — সর্বজনীন নির্দেশক, লিটমাস আর ফেনলফথ্যালিনের রং দেখো।</li><li>“প্রশমন” মোডে ২০ মিলি HCl-এ ফোঁটা ফোঁটা NaOH দাও। pH কখন হঠাৎ লাফ দেয় লেখচিত্রে দেখো — ফেনলফথ্যালিন গোলাপি হলেই থামো!</li></ul>',
  mount(root, U) {
    const S = [['ব্যাটারির অ্যাসিড', .5], ['পাকস্থলীর রস', 1.5], ['লেবুর রস', 2.2], ['ভিনেগার', 2.9], ['কোমল পানীয়', 3.2], ['টমেটো', 4.3], ['বৃষ্টির পানি', 5.6], ['দুধ', 6.6], ['বিশুদ্ধ পানি', 7], ['রক্ত', 7.4], ['সমুদ্রের পানি', 8.1], ['খাবার সোডা', 8.3], ['সাবান', 10], ['অ্যামোনিয়া', 11.6], ['ব্লিচ', 12.6], ['কস্টিক সোডা', 13.8]];
    const color = ph => { const st = [[0, [224, 49, 49]], [3, [253, 126, 20]], [5, [250, 176, 5]], [7, [64, 192, 87]], [9, [28, 126, 214]], [11, [59, 91, 219]], [14, [112, 72, 232]]]; for (let i = 1; i < st.length; i++) if (ph <= st[i][0]) { const [a, ca] = st[i - 1], [b, cb] = st[i], t = (ph - a) / (b - a); return `rgb(${ca.map((c, k) => Math.round(c + (cb[k] - c) * t)).join(',')})`; } return 'rgb(112,72,232)'; };
    let mode = 'items', ph = 7, base = 0, hist = [], raf;
    root.innerHTML = '<div class="row" id="phM"></div><div class="col2"><svg class="fig" viewBox="0 0 520 420" id="ph"></svg><div class="box" id="phR"></div></div><div id="phX"></div>';
    const svg = root.querySelector('#ph');
    const titPH = vb => { const na = 20 * .1, nb = vb * .1, V = (20 + vb) / 1000; if (Math.abs(na - nb) < 1e-9) return 7; if (na > nb) return -Math.log10((na - nb) / 1000 / V); return 14 + Math.log10((nb - na) / 1000 / V); };
    function draw() {
      svg.innerHTML = ''; const c = mode === 'items' ? color(ph) : (ph > 8.2 ? `rgba(230,73,128,${Math.min(.85, (ph - 8.2) / 3 + .3)})` : 'rgba(208,235,255,.6)');
      // বিকার
      U.svg('path', { d: 'M120 120v240a20 20 0 0 0 20 20h160a20 20 0 0 0 20-20V120', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 5 }, svg);
      const lvl = mode === 'items' ? 200 : 260 - Math.min(80, base * 1.6);
      U.svg('path', { d: `M123 ${lvl}H317V360a17 17 0 0 1-17 17H140a17 17 0 0 1-17-17Z`, fill: c, style: 'transition:fill .4s' }, svg);
      if (mode === 'titrate') { U.svg('rect', { x: 205, y: 0, width: 30, height: 90, fill: 'rgba(116,192,252,.35)', stroke: 'var(--ink)', 'stroke-width': 3 }, svg); U.svg('path', { d: 'M212 90l8 18 8-18', fill: 'var(--ink)' }, svg); const t = U.svg('text', { x: 250, y: 50, 'font-size': 14, fill: 'var(--ink)' }, svg); t.textContent = 'NaOH (০.১ M)'; }
      // pH স্কেল
      for (let i = 0; i < 14; i++) U.svg('rect', { x: 360 + 0, y: 30 + i * 25, width: 50, height: 25, fill: color(i + .5) }, svg);
      for (let i = 0; i <= 14; i += 2) { const t = U.svg('text', { x: 418, y: 34 + i * 25, 'font-size': 13, fill: 'var(--ink)' }, svg); t.textContent = U.bn(i); }
      U.svg('path', { d: `M352 ${30 + ph * 25}l-14-8v16z`, fill: 'var(--ink)' }, svg);
      const lit = ph < 4.5 ? '#e03131' : ph > 8.3 ? '#1c7ed6' : '#ae3ec9';
      const kind = ph < 6.8 ? 'অম্লীয়' : ph > 7.2 ? 'ক্ষারীয়' : 'নিরপেক্ষ';
      root.querySelector('#phR').innerHTML = `<div class="big" style="color:${color(ph)}">pH ${U.num(ph, 2)}</div><b style="font-size:20px">${kind}</b><div class="kv" style="margin-top:8px"><span>লিটমাস কাগজ:</span><b><i style="display:inline-block;width:40px;height:16px;background:${lit};border-radius:3px;vertical-align:middle"></i> ${ph < 4.5 ? 'নীল→লাল' : ph > 8.3 ? 'লাল→নীল' : 'বদলায় না'}</b><span>ফেনলফথ্যালিন:</span><b>${ph > 8.2 ? 'গোলাপি' : 'বর্ণহীন'}</b><span>[H⁺] =</span><b>১০<sup>−${U.num(ph, 1)}</sup> মোল/লিটার</b></div>${mode === 'titrate' ? `<p>যোগ করা NaOH: <b>${U.num(base, 1)} মিলি</b></p>` : ''}<p class="hint">pH এক একক কমলে অম্লতা ১০ গুণ বাড়ে!</p>`;
      if (mode === 'titrate') { const X = root.querySelector('#phX'); X.innerHTML = '<svg class="fig" viewBox="0 0 700 220" id="phG"></svg>'; const g = X.firstChild, G = U.graph(g, { W: 700, H: 220, x0: 0, x1: 40, y0: 0, y1: 14, ystep: 2 }); G.axes(5); G.text(30, 12.5, 'pH বনাম NaOH (মিলি)', { fill: 'var(--mute)', 'font-size': 12 }); if (hist.length > 1) U.svg('path', { d: hist.map((p, i) => (i ? 'L' : 'M') + G.X(p[0]) + ' ' + G.Y(p[1])).join(''), fill: 'none', stroke: '#ae3ec9', 'stroke-width': 3 }, g); G.dot(base, ph, { r: 6 }); }
      else root.querySelector('#phX').innerHTML = '<div class="row" id="phB"></div>';
      if (mode === 'items') { const B = root.querySelector('#phB'); S.forEach(([n, p]) => { const b = U.btn(n, () => { ph = p; Snd.play('water'); draw(); }); b.style.borderColor = color(p); B.appendChild(b); }); }
    }
    let ctl;
    function setMode(m) { mode = m; ph = m === 'items' ? 7 : titPH(0); base = 0; hist = [[0, ph]]; if (ctl) ctl.remove(); ctl = U.el('div', { class: 'row' }); if (m === 'titrate') { ctl.append(U.btn('১ ফোঁটা (০.১ মিলি)', () => add(.1)), U.btn('১ মিলি', () => add(1), 'pri'), U.btn('৫ মিলি', () => add(5)), U.btn('আবার শুরু', () => setMode('titrate'))); } root.querySelector('#phM').after(ctl); draw(); }
    function add(v) { if (base >= 40) return; const old = ph; base = Math.min(40, +(base + v).toFixed(1)); ph = titPH(base); hist.push([base, ph]); Snd.play('water'); draw(); if (old < 8.2 && ph >= 8.2) { if (base <= 20.5) U.win('সমাপ্তি বিন্দু! ঠিক ২০ মিলিতে প্রশমিত'); else U.toast('গোলাপি হয়েছে — কিন্তু একটু বেশি দিয়ে ফেলেছ', 'bad'); } }
    root.querySelector('#phM').append(U.seg([['items', 'দৈনন্দিন পদার্থ'], ['titrate', 'প্রশমন (টাইট্রেশন)']], 'items', setMode));
    setMode('items');
  }
});
