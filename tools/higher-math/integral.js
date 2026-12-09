// যোগজীকরণ — রিম্যান যোগফল থেকে নির্দিষ্ট যোগজ (ক্ষেত্রফল)
Lab.register({
  id: 'integral', order: 141, name: 'যোগজীকরণ (ইন্টিগ্রেশন)', en: 'Integral', zh: '定积分', cat: 'calculus', grades: [11, 12],
  desc: 'আয়তক্ষেত্র জুড়ে বক্ররেখার নিচের ক্ষেত্রফল',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 56h52" stroke="#1d2340" stroke-width="2"/><g fill="#ffd8a8" stroke="#e67700" stroke-width="1.5"><rect x="12" y="40" width="8" height="16"/><rect x="20" y="32" width="8" height="24"/><rect x="28" y="24" width="8" height="32"/><rect x="36" y="18" width="8" height="38"/><rect x="44" y="14" width="8" height="42"/></g><path d="M8 50Q30 30 56 8" fill="none" stroke="#1c7ed6" stroke-width="3"/></svg>',
  help: '<p><b>কী শিখবে:</b> নির্দিষ্ট যোগজ ∫ₐᵇ f(x) dx = বক্ররেখা আর x-অক্ষের মাঝের ক্ষেত্রফল। সরু সরু আয়তক্ষেত্রের ক্ষেত্রফল যোগ করে আনুমানিক মান পাওয়া যায় (রিম্যান যোগফল); আয়তক্ষেত্র যত বেশি, মান তত নিখুঁত।</p><ul><li>a, b আর আয়তক্ষেত্রের সংখ্যা n বদলাও। বাম/ডান/মধ্য বিন্দু বা ট্রাপিজিয়াম পদ্ধতি তুলনা করো।</li><li>“n বাড়াও ▶” চাপলে আয়তক্ষেত্র দ্বিগুণ হতে থাকবে — আনুমানিক মান আসল মানের কাছে চলে আসবে।</li><li>x-অক্ষের নিচের অংশ ঋণাত্মক ক্ষেত্রফল হিসেবে গোনা হয় (লাল)।</li></ul>',
  mount(root, U) {
    const FN = { sq: ['x²', x => x * x, x => x ** 3 / 3], lin: ['2x + 1', x => 2 * x + 1, x => x * x + x], sin: ['sin x', Math.sin, x => -Math.cos(x)], cube: ['x³ − 2x', x => x ** 3 - 2 * x, x => x ** 4 / 4 - x * x], exp: ['eˣ', Math.exp, Math.exp] };
    let fk = 'sq', a = 0, b = 2, n = 4, m = 'left', timer;
    root.innerHTML = '<div class="row" id="inM"></div><div class="row" id="inR"></div><div class="col2"><svg class="fig" viewBox="0 0 560 460" id="in"></svg><div class="box"><div id="inS"></div><div id="inI" style="font-size:18px"></div></div></div><div class="row" id="inC"></div>';
    const svg = root.querySelector('#in');
    const ns = U.slider('n (আয়তক্ষেত্র)', 1, 100, n, 1, v => { n = v; draw(); });
    root.querySelector('#inS').append(U.slider('a (নিম্নসীমা)', -3, 3, a, .5, v => { a = Math.min(v, b - .5); draw(); }, v => U.num(v, 1)), U.slider('b (ঊর্ধ্বসীমা)', -3, 4, b, .5, v => { b = Math.max(v, a + .5); draw(); }, v => U.num(v, 1)), ns);
    function draw() {
      const [name, f, F] = FN[fk]; svg.innerHTML = ''; const G = U.graph(svg, { W: 560, H: 460, x0: -3.5, x1: 4.5, y0: -4, y1: fk === 'exp' ? 12 : 8, ystep: fk === 'exp' ? 2 : 1 }); G.axes(1);
      const dx = (b - a) / n; let sum = 0;
      for (let i = 0; i < n; i++) { const xl = a + i * dx, xr = xl + dx; let y;
        if (m === 'trap') { const y1 = f(xl), y2 = f(xr); sum += (y1 + y2) / 2 * dx; U.svg('polygon', { points: `${G.X(xl)},${G.Y(0)} ${G.X(xl)},${G.Y(y1)} ${G.X(xr)},${G.Y(y2)} ${G.X(xr)},${G.Y(0)}`, fill: (y1 + y2) >= 0 ? 'rgba(255,169,77,.55)' : 'rgba(255,135,135,.6)', stroke: '#e67700', 'stroke-width': n > 40 ? .5 : 1.5 }, svg); continue; }
        y = f(m === 'left' ? xl : m === 'right' ? xr : (xl + xr) / 2); sum += y * dx;
        U.svg('rect', { x: G.X(xl), y: Math.min(G.Y(y), G.Y(0)), width: Math.max(0, G.X(xr) - G.X(xl)), height: Math.abs(G.Y(y) - G.Y(0)), fill: y >= 0 ? 'rgba(255,169,77,.55)' : 'rgba(255,135,135,.6)', stroke: '#e67700', 'stroke-width': n > 40 ? .5 : 1.5 }, svg); }
      G.fn(f, { stroke: '#1c7ed6', 'stroke-width': 4 });
      [a, b].forEach((x, i) => { U.svg('line', { x1: G.X(x), x2: G.X(x), y1: G.Y(-4), y2: G.Y(fk === 'exp' ? 12 : 8), stroke: '#2b8a3e', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg); G.text(x, -3.4, i ? 'b' : 'a', { 'text-anchor': 'middle', fill: '#2b8a3e' }); });
      const exact = F(b) - F(a), err = Math.abs(sum - exact);
      root.querySelector('#inI').innerHTML = `<div class="formula">∫<sub>${U.num(a, 1)}</sub><sup>${U.num(b, 1)}</sup> ${name} dx</div><div class="kv" style="margin-top:6px"><span>আনুমানিক (n = ${U.bn(n)}) =</span><b style="color:#e67700">${U.num(sum, 4)}</b><span>আসল মান =</span><b style="color:#2b8a3e">${U.num(exact, 4)}</b><span>ভুলের পরিমাণ =</span><b>${U.num(err, 4)}</b></div><div class="prog" style="height:12px;background:var(--line);border-radius:6px;overflow:hidden;margin-top:8px"><i style="display:block;height:100%;width:${Math.max(2, 100 - Math.min(100, err / Math.max(Math.abs(exact), .5) * 100))}%;background:#2b8a3e"></i></div><p class="hint">আদি ফাংশন F(x) দিয়ে: F(b) − F(a) — এটাই ক্যালকুলাসের মৌলিক উপপাদ্য।</p>`;
    }
    root.querySelector('#inM').append(U.seg(Object.keys(FN).map(k => [k, FN[k][0]]), fk, v => { fk = v; draw(); Snd.play('whoosh'); }));
    root.querySelector('#inR').append(U.seg([['left', 'বাম বিন্দু'], ['right', 'ডান বিন্দু'], ['mid', 'মধ্য বিন্দু'], ['trap', 'ট্রাপিজিয়াম']], m, v => { m = v; draw(); }));
    root.querySelector('#inC').append(U.btn('n বাড়াও ▶', () => { clearInterval(timer); n = 1; ns.set(1); draw(); timer = setInterval(() => { if (!svg.isConnected) return clearInterval(timer); n = Math.min(100, n * 2); ns.set(n); Snd.play('pop', 1 + Math.log2(n) / 8); draw(); if (n >= 100) { clearInterval(timer); Snd.play('magic'); U.toast('প্রায় নিখুঁত!'); } }, 800); }, 'pri'));
    draw();
    return () => clearInterval(timer);
  }
});
