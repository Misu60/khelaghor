// অন্তরীকরণ — ছেদক রেখা থেকে স্পর্শক (h → 0)
Lab.register({
  id: 'derivative', order: 140, name: 'অন্তরীকরণ (ডিফারেন্সিয়েশন)', en: 'Derivative', zh: '导数', cat: 'calculus', grades: [11, 12],
  desc: 'h → ০ হলে ছেদক থেকে স্পর্শক',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 54Q30 54 58 8" fill="none" stroke="#1c7ed6" stroke-width="3"/><path d="M8 52L56 20" stroke="#e67700" stroke-width="3"/><circle cx="30" cy="38" r="4" fill="#e03131"/></svg>',
  help: '<p><b>কী শিখবে:</b> অন্তরজ f′(x) মানে কোনো বিন্দুতে বক্ররেখার ঢাল (কত দ্রুত বাড়ছে)। দুই বিন্দু P আর Q-এর মাঝের ছেদক রেখার ঢাল = [f(x+h) − f(x)] / h। h যত ছোট হয়, ছেদক তত স্পর্শকের কাছাকাছি — সীমায় সেটাই অন্তরজ।</p><ul><li>ফাংশন বাছো, P বিন্দু টেনে সরাও।</li><li>“h → ০” চাপলে Q ধীরে ধীরে P-এর দিকে আসবে — ঢালের মান স্থির হতে দেখো।</li><li>“f′(x) আঁকো” চালু করলে P সরানোর সাথে সাথে অন্তরজের লেখচিত্র আঁকা হবে।</li></ul>',
  mount(root, U) {
    const FN = { sq: ['x²', x => x * x, x => 2 * x, '2x'], cube: ['x³ − 3x', x => x ** 3 - 3 * x, x => 3 * x * x - 3, '3x² − 3'], sin: ['sin x', Math.sin, Math.cos, 'cos x'], exp: ['eˣ', Math.exp, Math.exp, 'eˣ'], ln: ['ln x', x => Math.log(x), x => 1 / x, '1/x'] };
    let fk = 'sq', x0 = 1, h = 2, trace = false, pts = [], raf;
    root.innerHTML = '<div class="row" id="dvM"></div><div class="col2"><svg class="fig" viewBox="0 0 560 480" id="dv" style="touch-action:none"></svg><div class="box"><div id="dvS"></div><div id="dvI" style="font-size:18px"></div></div></div><div class="row" id="dvC"></div>';
    const svg = root.querySelector('#dv'); let G;
    const hs = U.slider('h', .01, 3, h, .01, v => { h = v; draw(); }, v => U.num(v, 2));
    root.querySelector('#dvS').append(hs);
    function draw() {
      const [name, f, df, dname] = FN[fk]; svg.innerHTML = '';
      G = U.graph(svg, { W: 560, H: 480, x0: -4, x1: 4, y0: -4, y1: fk === 'exp' ? 8 : 6 }); G.axes(1);
      if (trace && pts.length > 1) { const ps = pts.slice().sort((a, b) => a[0] - b[0]); U.svg('path', { d: ps.map((p, i) => (i ? 'L' : 'M') + G.X(p[0]) + ' ' + G.Y(p[1])).join(''), fill: 'none', stroke: '#2b8a3e', 'stroke-width': 3, 'stroke-dasharray': '2 0' }, svg); }
      G.fn(x => fk === 'ln' && x <= 0 ? NaN : f(x), { stroke: '#1c7ed6', 'stroke-width': 4 });
      const y0 = f(x0), x1 = x0 + h, y1 = f(x1), ms = (y1 - y0) / h, mt = df(x0);
      G.fn(x => y0 + mt * (x - x0), { stroke: '#e67700', 'stroke-width': 2, 'stroke-dasharray': '8 6' });
      G.fn(x => y0 + ms * (x - x0), { stroke: '#ae3ec9', 'stroke-width': 3 });
      U.svg('path', { d: `M${G.X(x0)} ${G.Y(y0)}H${G.X(x1)}V${G.Y(y1)}`, fill: 'none', stroke: '#868e96', 'stroke-dasharray': '4 4' }, svg);
      G.dot(x1, y1, { fill: '#ae3ec9' }); G.text(x1 + .1, y1 + .3, 'Q', { fill: '#ae3ec9' });
      const p = G.dot(x0, y0, { r: 11, fill: '#e03131', stroke: '#fff', 'stroke-width': 3, class: 'drag' }); G.text(x0 - .4, y0 + .4, 'P', { fill: '#e03131' });
      root.querySelector('#dvI').innerHTML = `<div class="formula">f(x) = ${name}</div><div class="formula" style="color:#2b8a3e">f′(x) = ${dname}</div><div class="kv" style="margin-top:8px"><span>x =</span><b>${U.num(x0)}</b><span style="color:#ae3ec9">ছেদকের ঢাল =</span><b>${U.num(ms, 4)}</b><span style="color:#e67700">স্পর্শকের ঢাল f′(x) =</span><b>${U.num(mt, 4)}</b><span>পার্থক্য =</span><b>${U.num(Math.abs(ms - mt), 4)}</b></div><p class="hint">f′(x) = lim<sub>h→0</sub> [f(x+h) − f(x)] / h</p>`;
    }
    U.drag(svg, { start(e) { if (!e.target.closest('.drag')) return false; }, move(e) { const p = U.pt(svg, e); let x = U.clamp(G.IX(p.x), fk === 'ln' ? .1 : -3.9, 3.9); x0 = Math.round(x * 20) / 20; if (trace) pts.push([x0, FN[fk][2](x0)]); Snd.play('tick', 1 + (x0 + 4) / 8); draw(); } });
    root.querySelector('#dvM').append(U.seg(Object.keys(FN).map(k => [k, FN[k][0]]), fk, v => { fk = v; pts = []; x0 = 1; draw(); Snd.play('whoosh'); }));
    root.querySelector('#dvC').append(U.btn('h → ০ ▶', () => { cancelAnimationFrame(raf); h = 2; const go = () => { if (!svg.isConnected) return; h *= .97; if (h < .01) { h = .01; Snd.play('magic'); U.toast('ছেদক এখন স্পর্শক!'); } else if (Math.random() < .2) Snd.play('tick', 1 + (2 - h)); hs.set(+h.toFixed(2)); draw(); if (h > .01) raf = requestAnimationFrame(go); }; go(); }, 'pri'), U.btn('f′(x) আঁকো: বন্ধ', function () { trace = !trace; pts = []; this.textContent = 'f′(x) আঁকো: ' + (trace ? 'চালু (P টেনে সরাও)' : 'বন্ধ'); draw(); }), U.btn('পুরো f′(x) দেখাও', () => { trace = true; pts = []; for (let x = -3.9; x <= 3.9; x += .05) if (fk !== 'ln' || x > .05) pts.push([x, FN[fk][2](x)]); Snd.play('magic'); draw(); }));
    draw();
    return () => cancelAnimationFrame(raf);
  }
});
