// দ্বিঘাত সমীকরণ ও অধিবৃত্ত y = ax² + bx + c
Lab.register({
  id: 'quadratic', order: 112, name: 'দ্বিঘাত সমীকরণ ও অধিবৃত্ত', en: 'Quadratic', zh: '二次函数', cat: 'algebra', grades: [9, 10, 11],
  desc: 'মূল, শীর্ষবিন্দু, নিশ্চায়ক',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 32h52M32 6v52" stroke="#1d2340" stroke-width="2"/><path d="M12 8Q32 80 52 8" fill="none" stroke="#c2255c" stroke-width="4"/><circle cx="21" cy="32" r="4" fill="#fab005"/><circle cx="43" cy="32" r="4" fill="#fab005"/></svg>',
  help: '<p><b>কী শিখবে:</b> ax² + bx + c = 0 সমীকরণের মূল হলো অধিবৃত্ত যেখানে x-অক্ষ ছোঁয়। নিশ্চায়ক D = b² − 4ac দেখে বলা যায় মূল কয়টা।</p><ul><li>D > ০: দুটো বাস্তব মূল (দুই জায়গায় কাটে)। D = ০: একটা মূল (ছুঁয়ে যায়)। D < ০: বাস্তব মূল নেই (কাটে না)।</li><li>a ধনাত্মক হলে মুখ ওপরে ∪, ঋণাত্মক হলে নিচে ∩।</li></ul>',
  mount(root, U) {
    let a = 1, b = -2, c = -3;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 520 520" id="qd"></svg><div class="box"><div id="qdS"></div><div id="qdI" style="font-size:18px"></div></div></div>';
    const svg = root.querySelector('#qd');
    root.querySelector('#qdS').append(U.slider('a', -3, 3, a, .5, v => { a = v || .5; draw(); }, v => U.num(v || .5, 1)), U.slider('b', -6, 6, b, 1, v => { b = v; draw(); }, v => U.num(v, 0)), U.slider('c', -8, 8, c, 1, v => { c = v; draw(); }, v => U.num(v, 0)));
    let lastD = null;
    function draw() {
      svg.innerHTML = ''; const G = U.graph(svg, { W: 520, H: 520, x0: -8, x1: 8, y0: -10, y1: 10, ystep: 2 }); G.axes(1);
      const D = b * b - 4 * a * c, h = -b / (2 * a), k = a * h * h + b * h + c;
      U.svg('line', { x1: G.X(h), x2: G.X(h), y1: G.Y(-10), y2: G.Y(10), stroke: '#868e96', 'stroke-dasharray': '6 5', 'stroke-width': 2 }, svg);
      G.fn(x => a * x * x + b * x + c, { stroke: '#c2255c', 'stroke-width': 4 });
      G.dot(h, k, { fill: '#7048e8' }); G.text(h + .3, k + (a > 0 ? -1 : 1), 'শীর্ষ', { fill: '#7048e8' });
      const roots = D > 0 ? [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)] : D === 0 ? [h] : [];
      roots.forEach(r => G.dot(r, 0, { fill: '#fab005', r: 9, stroke: '#1d2340', 'stroke-width': 2 }));
      const s = v => (v < 0 ? ' − ' : ' + ') + U.num(Math.abs(v), 2);
      root.querySelector('#qdI').innerHTML = `<div class="formula">${U.num(a, 1)}x²${s(b)}x${s(c)} = ০</div><div class="kv" style="margin-top:6px"><span>নিশ্চায়ক D = b² − 4ac =</span><b style="color:${D > 0 ? 'var(--ok)' : D === 0 ? '#e67700' : '#e03131'}">${U.num(D)}</b><span>শীর্ষবিন্দু =</span><b>(${U.num(h)}, ${U.num(k)})</b><span>প্রতিসাম্য অক্ষ x =</span><b>${U.num(h)}</b></div><p>${D > 0 ? `দুটো বাস্তব মূল: <b>x = ${U.num(roots[0])}</b> ${U.t('ও', 'and')} <b>x = ${U.num(roots[1])}</b>` : D === 0 ? `একটাই মূল (দুটো সমান): <b>x = ${U.num(h)}</b>` : 'বাস্তব মূল নেই — অধিবৃত্ত x-অক্ষ ছোঁয় না।'}</p><p class="hint">সূত্র: x = (−b ± √D) / 2a</p>`;
      const sg = Math.sign(D); if (lastD !== null && sg !== lastD) Snd.play(sg > 0 ? 'good' : sg === 0 ? 'magic' : 'drop'); lastD = sg;
    }
    draw();
  }
});
