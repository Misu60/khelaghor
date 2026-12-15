// ইলেকট্রনিক্স বেঞ্চ — রেজিস্টরের রং কোড, LED-এর রেজিস্টর, ক্যাপাসিটরের চার্জ
Lab.register({
  id: 'electronics-bench', order: 420, name: 'ইলেকট্রনিক্স বেঞ্চ', en: 'Electronics bench', zh: '电子工作台', cat: 'electronics', grades: [8, 9, 10, 11, 12, 13],
  desc: 'রেজিস্টর কালার কোড, LED বাঁচাও, ক্যাপাসিটর',
  icon: '<svg viewBox="0 0 64 64"><path d="M2 32h12M50 32h12" stroke="#868e96" stroke-width="4"/><rect x="14" y="22" width="36" height="20" rx="9" fill="#e9d8a6"/><rect x="20" y="22" width="4" height="20" fill="#8b4513"/><rect x="28" y="22" width="4" height="20" fill="#1d2340"/><rect x="36" y="22" width="4" height="20" fill="#e03131"/><rect x="43" y="22" width="3" height="20" fill="#d4af37"/></svg>',
  help: '<p><b>হাতে-কলমে ইলেকট্রনিক্স:</b> কি-বোর্ড, মাউস, চার্জার মেরামতে এগুলোই সবচেয়ে বেশি লাগে।</p><ul><li><b>রং কোড:</b> রেজিস্টরের গায়ের রঙের দাগ পড়ে মান বের করো। মনে রাখার ছড়া: “<span lang="bn"><b>কা</b>লো <b>বা</b>দামি <b>লা</b>ল <b>ক</b>মলা <b>হ</b>লুদ <b>স</b>বুজ <b>নী</b>ল <b>বে</b>গুনি <b>ধূ</b>সর <b>সা</b>দা</span>” = ০–৯ (ইংরেজিতে: BB ROY of Great Britain had a Very Good Wife)।</li><li><b>LED বাঁচাও:</b> LED-এর সাথে রেজিস্টর না দিলে বেশি কারেন্টে পুড়ে যায়। R = (V − V<sub>LED</sub>) ÷ I।</li><li><b>ক্যাপাসিটর:</b> চার্জ হতে সময় লাগে — τ = RC। ৫τ পরে প্রায় পুরো চার্জ।</li></ul>',
  mount(root, U) {
    const C = [[U.t('কালো', 'black'), '#1d2340'], [U.t('বাদামি', 'brown'), '#8b4513'], [U.t('লাল', 'red'), '#e03131'], [U.t('কমলা', 'orange'), '#f76707'], [U.t('হলুদ', 'yellow'), '#fcc419'], [U.t('সবুজ', 'green'), '#2b8a3e'], [U.t('নীল', 'blue'), '#1c7ed6'], [U.t('বেগুনি', 'violet'), '#7048e8'], [U.t('ধূসর', 'grey'), '#868e96'], [U.t('সাদা', 'white'), '#f8f9fa']];
    const TOL = [[U.t('সোনালি ±৫%', 'gold ±5%'), '#d4af37'], [U.t('রুপালি ±১০%', 'silver ±10%'), '#ced4da'], [U.t('বাদামি ±১%', 'brown ±1%'), '#8b4513']];
    let mode = 'code', b = [4, 7, 2], tol = 0, quiz = null, V = 9, led = 0, R = 470, raf;
    const LEDS = [['লাল', 2.0, '#fa5252'], ['সবুজ', 2.2, '#40c057'], ['নীল', 3.2, '#339af0'], ['সাদা', 3.2, '#f1f3f5']];
    root.innerHTML = '<div class="row" id="ebM"></div><div id="ebB"></div>';
    const fmtR = r => r >= 1e6 ? U.num(r / 1e6, 2) + ' MΩ' : r >= 1e3 ? U.num(r / 1e3, 2) + ' kΩ' : U.num(r, 1) + ' Ω';
    const val = () => (b[0] * 10 + b[1]) * Math.pow(10, b[2]);
    function code() {
      const B = root.querySelector('#ebB');
      B.innerHTML = `<svg class="fig" viewBox="0 0 520 140" id="ebR"></svg><div id="ebP"></div><div class="box" id="ebV" style="font-size:22px;text-align:center"></div><div class="row" id="ebQ"></div>`;
      const s = B.querySelector('#ebR');
      const draw = () => { s.innerHTML = ''; U.svg('path', { d: 'M10 70H130M390 70H510', stroke: '#adb5bd', 'stroke-width': 8 }, s); U.svg('rect', { x: 120, y: 30, width: 280, height: 80, rx: 36, fill: '#e9d8a6', stroke: '#c9b37e', 'stroke-width': 3 }, s);
        [[170, C[b[0]][1]], [215, C[b[1]][1]], [260, C[b[2]][1]], [345, TOL[tol][1]]].forEach(([x, c], i) => { const r = U.svg('rect', { x, y: 30, width: 22, height: 80, fill: c, style: 'cursor:pointer' }, s); r.onclick = () => pick(i); }); };
      const P = B.querySelector('#ebP');
      let cur = 0;
      function pick(i) { cur = i; Snd.play('tick'); pal(); }
      function pal() { const list = cur === 3 ? TOL : (cur === 2 ? C.slice(0, 7) : cur === 0 ? C.slice(1) : C); const off = cur === 0 ? 1 : 0;
        P.innerHTML = `<p class="hint">${['১ম দাগ (প্রথম অঙ্ক)', '২য় দাগ (দ্বিতীয় অঙ্ক)', '৩য় দাগ (গুণক: কয়টা শূন্য)', '৪র্থ দাগ (সহনশীলতা)'][cur]} — রং বাছো:</p><div class="row">${list.map((c, k) => `<button class="btn sm" data-k="${k + off}" style="background:${c[1]};color:${['#1d2340', '#8b4513', '#e03131', '#2b8a3e', '#1c7ed6', '#7048e8', '#868e96'].includes(c[1]) ? '#fff' : '#1d2340'};border:2px solid ${(cur === 3 ? tol : b[cur]) === k + off ? '#e8590c' : 'transparent'}">${c[0]}${cur < 3 ? ' ' + U.bn(k + off) : ''}</button>`).join('')}</div>`;
        P.querySelectorAll('[data-k]').forEach(x => x.onclick = () => { const k = +x.dataset.k; if (cur === 3) tol = k; else b[cur] = k; Snd.play('pop'); draw(); pal(); out(); if (cur < 3) { cur++; pal(); } }); }
      function out() { const v = val(); B.querySelector('#ebV').innerHTML = `${C[b[0]][0]}(${U.bn(b[0])}) ${C[b[1]][0]}(${U.bn(b[1])}) × ১০<sup>${U.bn(b[2])}</sup> = <b style="color:#e8590c;font-size:30px">${fmtR(v)}</b> <span class="hint">${TOL[tol][0]}</span>`; if (quiz && v === quiz) { U.good('ঠিক রং!'); quiz = null; B.querySelector('#ebQ').innerHTML = ''; qBtn(); } }
      function qBtn() { B.querySelector('#ebQ').append(U.btn('🎯 চ্যালেঞ্জ: রং বানাও', () => { const std = [10, 22, 47, 100, 220, 330, 470, 680, 1000, 2200, 4700, 10000, 47000, 100000]; quiz = std[U.rand(0, std.length - 1)]; B.querySelector('#ebQ').innerHTML = `<p style="font-size:20px">বানাও: <b>${fmtR(quiz)}</b> (প্রথম দাগে চাপ দিয়ে শুরু করো)</p>`; cur = 0; pal(); }, 'pri')); }
      draw(); pal(); out(); qBtn();
    }
    function ledUI() {
      const B = root.querySelector('#ebB');
      B.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 400 300" id="ebL"></svg><div><div id="ebS"></div><div class="box" id="ebO"></div></div></div>';
      const S = B.querySelector('#ebS');
      S.append(U.seg(LEDS.map((l, i) => [i, l[0] + ' LED']), led, v => { led = +v; draw(); }), U.slider('ব্যাটারি V', 3, 12, V, 0.5, v => { V = v; draw(); }, v => U.num(v, 1) + ' V'), U.slider('রেজিস্টর R', 0, 1000, R, 10, v => { R = v; draw(); }, v => U.bn(v) + ' Ω'));
      const s = B.querySelector('#ebL'); let last = 0;
      function draw() { const L = LEDS[led], I = R > 0 ? Math.max(0, (V - L[1]) / R) * 1000 : 999, burnt = I > 30, br = Math.min(1, I / 20);
        s.innerHTML = '';
        U.svg('path', { d: 'M60 240V60H340V240H60', fill: 'none', stroke: '#495057', 'stroke-width': 5 }, s);
        U.svg('rect', { x: 30, y: 120, width: 60, height: 90, rx: 8, fill: '#343a40' }, s); const tv = U.svg('text', { x: 60, y: 172, 'text-anchor': 'middle', fill: '#fff', 'font-weight': 800, 'font-size': 18 }, s); tv.textContent = U.num(V, 1) + 'V';
        U.svg('rect', { x: 160, y: 46, width: 90, height: 28, rx: 12, fill: R ? '#e9d8a6' : '#ffc9c9', stroke: '#c9b37e', 'stroke-width': 2 }, s); const tr = U.svg('text', { x: 205, y: 66, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800 }, s); tr.textContent = R ? U.bn(R) + 'Ω' : 'রেজিস্টর নেই!';
        if (!burnt && br > 0) U.svg('circle', { cx: 340, cy: 150, r: 30 + 30 * br, fill: L[2], opacity: 0.35 * br }, s);
        U.svg('path', { d: 'M320 170a20 20 0 0 1 40 0v26h-40z', fill: burnt ? '#495057' : L[2], stroke: '#1d2340', 'stroke-width': 3, opacity: burnt ? 1 : 0.4 + 0.6 * br }, s);
        if (burnt) { for (let k = 0; k < 4; k++) U.svg('circle', { cx: 330 + k * 8, cy: 140 - k * 14, r: 6 + k * 3, fill: '#adb5bd', opacity: 0.6 - k * 0.1 }, s); }
        const Rneed = Math.max(0, (V - L[1]) / 0.02);
        root.querySelector('#ebO').innerHTML = `<div class="kv"><span>কারেন্ট I =</span><b style="color:${burnt ? '#e03131' : '#2b8a3e'}">${R ? U.num(I, 1) + ' mA' : '∞ (শর্ট!)'}</b><span>LED ভোল্টেজ =</span><b>${U.num(L[1], 1)} V</b><span>নিরাপদ R (২০mA) =</span><b>${U.num(Rneed, 0)} Ω বা বেশি</b></div><p class="formula">R = (${U.num(V, 1)} − ${U.num(L[1], 1)}) ÷ ০.০২ = ${U.num(Rneed, 0)} Ω</p><p style="font-size:20px">${burnt ? '🔥 LED পুড়ে গেল! R বাড়াও।' : I < 1 ? '😴 খুব কম আলো — R কমাও।' : '✅ LED নিরাপদে জ্বলছে।'}</p>`;
        const st = burnt ? 2 : I < 1 ? 0 : 1; if (st !== last) { Snd.play(st === 2 ? 'bad' : st === 1 ? 'good' : 'drop'); last = st; } }
      draw();
    }
    function capUI() {
      const B = root.querySelector('#ebB');
      B.innerHTML = '<div class="row" id="ebCB"></div><svg class="fig" viewBox="0 0 560 300" id="ebC"></svg><div class="box" id="ebCO"></div>';
      let Rk = 10, Cu = 100, t = 0, charging = true, run = false, v = 0, last = performance.now();
      const s = B.querySelector('#ebC');
      B.querySelector('#ebCB').append(U.slider('R (kΩ)', 1, 50, Rk, 1, x => { Rk = x; }), U.slider('C (µF)', 10, 500, Cu, 10, x => { Cu = x; }), U.btn('⚡ চার্জ', () => { charging = true; t = 0; run = true; pts = []; Snd.play('whoosh'); }, 'pri'), U.btn('🔻 ডিসচার্জ', () => { charging = false; t = 0; run = true; pts = []; Snd.play('slide'); }));
      let pts = [];
      function loop(now) { if (!s.isConnected) return; const dt = Math.min(0.05, (now - last) / 1000); last = now;
        const tau = Rk * 1e3 * Cu * 1e-6, T = 6 * tau;
        if (run) { t += dt * T / 6; const n = t / tau; v = charging ? 1 - Math.exp(-n) : Math.exp(-n); pts.push([t / T, v]); if (t >= T) { run = false; Snd.play('tick'); } }
        s.innerHTML = '';
        const g = U.graph(s, { W: 560, H: 300, pad: 40, x0: 0, x1: 6, y0: 0, y1: 1.1, ystep: 0.2 });
        g.axes(1, k => k + 'τ');
        for (let k = 1; k <= 5; k++) U.svg('line', { x1: g.X(k), x2: g.X(k), y1: g.Y(0), y2: g.Y(1.05), stroke: 'var(--line)', 'stroke-dasharray': '4 4' }, s);
        if (pts.length > 1) U.svg('polyline', { points: pts.map(([x, y]) => g.X(x * 6) + ',' + g.Y(y)).join(' '), fill: 'none', stroke: charging ? '#1c7ed6' : '#e8590c', 'stroke-width': 4 }, s);
        U.svg('rect', { x: 480, y: g.Y(1), width: 40, height: g.Y(0) - g.Y(1), fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, s);
        U.svg('rect', { x: 480, y: g.Y(v), width: 40, height: g.Y(0) - g.Y(v), fill: '#4dabf7', opacity: 0.7 }, s);
        B.querySelector('#ebCO').innerHTML = `<div class="kv"><span>τ = R × C =</span><b>${U.num(tau, 2)} সেকেন্ড</b><span>এখন চার্জ =</span><b style="color:#1c7ed6">${U.num(v * 100, 0)}%</b></div><p class="hint">১τ পরে ৬৩%, ৫τ পরে ৯৯% চার্জ হয়। ক্যামেরার ফ্ল্যাশ, পাওয়ার সাপ্লাই আর কি-বোর্ডের “ডিবাউন্স” সার্কিটে এটা লাগে।</p>`;
        raf = requestAnimationFrame(loop); }
      raf = requestAnimationFrame(loop);
    }
    root.querySelector('#ebM').append(U.seg([['code', '🎨 রং কোড'], ['led', '💡 LED বাঁচাও'], ['cap', '🔋 ক্যাপাসিটর']], mode, m => { mode = m; cancelAnimationFrame(raf); ({ code, led: ledUI, cap: capUI })[m](); }));
    code();
    return () => cancelAnimationFrame(raf);
  }
});
