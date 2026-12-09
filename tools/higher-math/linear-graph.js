// সরলরেখার লেখচিত্র y = mx + c ও সহসমীকরণ
Lab.register({
  id: 'linear-graph', order: 111, name: 'সরলরেখা ও সহসমীকরণ', en: 'Linear graphs', zh: '一次函数', cat: 'algebra', grades: [8, 9, 10],
  desc: 'y = mx + c, ঢাল, ছেদবিন্দু',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 32h52M32 6v52" stroke="#1d2340" stroke-width="2"/><path d="M8 54L56 10" stroke="#c2255c" stroke-width="4"/><path d="M8 18L56 46" stroke="#1c7ed6" stroke-width="4"/><circle cx="34" cy="30" r="4" fill="#fab005"/></svg>',
  help: '<p><b>কী শিখবে:</b> y = mx + c-তে m হলো ঢাল (x এক ঘর বাড়লে y কত বাড়ে), c হলো y-অক্ষের ছেদক। দুটো সরলরেখার ছেদবিন্দুই সহসমীকরণের সমাধান।</p><ul><li>স্লাইডারে m আর c বদলাও — রেখা কীভাবে ঘোরে আর সরে দেখো।</li><li>“রেখা মেলাও” খেলায় ড্যাশ দেওয়া রেখার ওপর নিজের রেখা বসাও।</li><li>“সহসমীকরণ” মোডে দুই রেখার ছেদবিন্দু থেকে x আর y-এর মান পাও।</li></ul>',
  mount(root, U) {
    let L = [{ m: 1, c: 1 }, { m: -0.5, c: 4 }], mode = 'one', target = null;
    root.innerHTML = '<div class="row" id="lgM"></div><div class="col2"><svg class="fig" viewBox="0 0 520 520" id="lg"></svg><div class="box"><div id="lgS"></div><div id="lgI" style="font-size:18px"></div><div id="lgQ"></div></div></div>';
    const svg = root.querySelector('#lg'), cols = ['#c2255c', '#1c7ed6'];
    const eq = l => `y = ${l.m === 0 ? '' : (l.m === 1 ? '' : l.m === -1 ? '−' : U.num(l.m, 2)) + 'x'}${l.c === 0 ? (l.m === 0 ? '০' : '') : (l.c > 0 && l.m !== 0 ? ' + ' : l.c < 0 ? ' − ' : '') + U.num(Math.abs(l.c), 2)}`;
    function draw() {
      svg.innerHTML = ''; const G = U.graph(svg, { W: 520, H: 520, x0: -8, x1: 8, y0: -8, y1: 8 }); G.axes(1);
      if (target) G.fn(x => target.m * x + target.c, { stroke: '#868e96', 'stroke-width': 6, 'stroke-dasharray': '10 8' });
      const n = mode === 'two' ? 2 : 1;
      for (let i = 0; i < n; i++) { const l = L[i]; G.fn(x => l.m * x + l.c, { stroke: cols[i], 'stroke-width': 4 }); G.dot(0, l.c, { fill: cols[i] });
        if (i === 0 && mode !== 'two') { const x0 = 1, y0 = l.m + l.c; U.svg('path', { d: `M${G.X(0)} ${G.Y(l.c)}H${G.X(x0)}V${G.Y(y0)}`, fill: 'none', stroke: '#fab005', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, svg); G.text(.5, l.c - (l.m >= 0 ? .5 : -.7), '১', { 'text-anchor': 'middle', fill: '#e67700' }); G.text(1.2, l.c + l.m / 2, 'm = ' + U.num(l.m, 2), { fill: '#e67700' }); }
        if (l.m !== 0) { const xr = -l.c / l.m; if (Math.abs(xr) <= 8) G.dot(xr, 0, { fill: '#fff', stroke: cols[i], 'stroke-width': 3 }); } }
      let info = L.slice(0, n).map((l, i) => `<div style="color:${cols[i]};font-weight:800" class="formula">${eq(l)}</div>`).join('');
      if (mode === 'two') { const [a, b] = L; if (a.m === b.m) info += a.c === b.c ? '<p>দুটো একই রেখা — অসংখ্য সমাধান।</p>' : '<p><b>সমান্তরাল রেখা</b> — কখনো ছেদ করে না, তাই সমাধান নেই।</p>'; else { const x = (b.c - a.c) / (a.m - b.m), y = a.m * x + a.c; G.dot(x, y, { fill: '#fab005', r: 10, stroke: '#1d2340', 'stroke-width': 2 }); info += `<p>ছেদবিন্দু = সমাধান:<br><b style="font-size:22px">x = ${U.num(x)}, y = ${U.num(y)}</b></p>`; } }
      else info += `<div class="kv"><span>ঢাল m =</span><b>${U.num(L[0].m, 2)}</b><span>y-ছেদক c =</span><b>${U.num(L[0].c, 2)}</b>${L[0].m ? `<span>x-ছেদক =</span><b>${U.num(-L[0].c / L[0].m)}</b>` : ''}</div><p class="hint">${L[0].m > 0 ? 'm ধনাত্মক → রেখা ওপরের দিকে ওঠে ↗' : L[0].m < 0 ? 'm ঋণাত্মক → রেখা নিচে নামে ↘' : 'm = ০ → সমান্তরাল আনুভূমিক রেখা'}</p>`;
      root.querySelector('#lgI').innerHTML = info;
      if (target && Math.abs(target.m - L[0].m) < 1e-9 && Math.abs(target.c - L[0].c) < 1e-9) { target = null; U.win('রেখা মিলে গেছে!'); setTimeout(draw, 50); }
    }
    function sliders() { const S = root.querySelector('#lgS'); S.innerHTML = ''; const n = mode === 'two' ? 2 : 1; for (let i = 0; i < n; i++) S.append(U.slider((n > 1 ? (i ? 'নীল ' : 'লাল ') : '') + 'ঢাল m', -4, 4, L[i].m, .5, v => { L[i].m = v; draw(); }, v => U.num(v, 1)), U.slider((n > 1 ? (i ? 'নীল ' : 'লাল ') : '') + 'ছেদক c', -6, 6, L[i].c, 1, v => { L[i].c = v; draw(); }, v => U.num(v, 0))); }
    root.querySelector('#lgM').append(U.seg([['one', 'একটা রেখা'], ['two', 'সহসমীকরণ (দুই রেখা)']], 'one', v => { mode = v; target = null; sliders(); draw(); }), U.btn('রেখা মেলাও (খেলা)', () => { mode = 'one'; target = { m: U.rand(-6, 6) / 2, c: U.rand(-5, 5) }; sliders(); draw(); U.toast('ধূসর রেখার ওপর নিজের রেখা বসাও!'); }, 'pri'));
    sliders(); draw();
  }
});
