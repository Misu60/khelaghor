// বীজগণিতের সূত্র ছবিতে: (a+b)², (a−b)², a²−b²
Lab.register({
  id: 'algebra-identity', order: 110, name: 'বীজগণিতের সূত্র ছবিতে', en: 'Algebraic identities', zh: '完全平方公式', cat: 'algebra', grades: [7, 8, 9, 10],
  desc: '(a+b)² = a² + 2ab + b² কেন',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="6" width="32" height="32" fill="#74c0fc" stroke="#1d2340"/><rect x="38" y="6" width="20" height="32" fill="#ffd43b" stroke="#1d2340"/><rect x="6" y="38" width="32" height="20" fill="#ffd43b" stroke="#1d2340"/><rect x="38" y="38" width="20" height="20" fill="#ff8787" stroke="#1d2340"/></svg>',
  help: '<p><b>কী শিখবে:</b> বীজগণিতের সূত্রগুলো আসলে ক্ষেত্রফলের ছবি। মুখস্থ না করে দেখে বুঝে নাও।</p><ul><li><b>(a+b)²</b>: (a+b) বাহুর বর্গ = একটা a², একটা b² আর দুটো ab আয়ত।</li><li><b>(a−b)²</b>: a² থেকে দুটো ab ফালি কাটলে b² দুবার কাটা হয় — তাই + b²।</li><li><b>a² − b²</b>: বাকি অংশ কেটে সরালে (a+b)(a−b) আয়ত হয় — অ্যানিমেশনে দেখো।</li></ul>',
  mount(root, U) {
    let a = 6, b = 3, mode = 'sum', t = 0, raf;
    root.innerHTML = '<div class="row" id="aiM"></div><div id="aiS"></div><div class="col2"><svg class="fig" viewBox="0 0 520 460" id="ai"></svg><div class="box" id="aiI"></div></div>';
    const svg = root.querySelector('#ai');
    const R = (x, y, w, h, col, lab) => { U.svg('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), fill: col, stroke: '#1d2340', 'stroke-width': 2 }, svg); if (lab && w > 30 && h > 22) { const e = U.svg('text', { x: x + w / 2, y: y + h / 2 + 7, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#1d2340' }, svg); e.textContent = lab; } };
    const tag = (x, y, s) => { const e = U.svg('text', { x, y, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: 'var(--ink)' }, svg); e.textContent = s; };
    function draw() {
      svg.innerHTML = ''; const k = mode === 'sum' ? 400 / (a + b) : mode === 'sq' ? 400 / (a + b) : 400 / a, o = 50;
      if (mode === 'sum') { R(o, o, a * k, a * k, '#74c0fc', 'a²'); R(o + a * k, o, b * k, a * k, '#ffd43b', 'ab'); R(o, o + a * k, a * k, b * k, '#ffd43b', 'ab'); R(o + a * k, o + a * k, b * k, b * k, '#ff8787', 'b²'); tag(o + a * k / 2, o - 10, 'a'); tag(o + a * k + b * k / 2, o - 10, 'b'); tag(o - 14, o + a * k / 2, 'a'); tag(o - 14, o + a * k + b * k / 2, 'b'); }
      else if (mode === 'diff') { const c = a - b; R(o, o, a * k, a * k, '#e9ecef'); R(o, o, c * k, c * k, '#74c0fc', '(a−b)²'); R(o + c * k, o, b * k, a * k, 'rgba(255,212,59,.7)', 'ab'); R(o, o + c * k, a * k, b * k, 'rgba(255,212,59,.7)', 'ab'); R(o + c * k, o + c * k, b * k, b * k, '#ff8787', 'b²'); tag(o + a * k / 2, o - 10, 'a'); tag(o + c * k / 2, o + a * k + 20, 'a−b'); tag(o + c * k + b * k / 2, o + a * k + 20, 'b'); }
      else { const c = a - b, e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        R(o, o, c * k, a * k, '#74c0fc', 'a × (a−b)');
        if (t < .02) { U.svg('rect', { x: o + c * k, y: o + c * k, width: b * k, height: b * k, fill: 'none', stroke: '#e03131', 'stroke-width': 3, 'stroke-dasharray': '8 5' }, svg); tag(o + c * k + b * k / 2, o + c * k + b * k / 2 + 6, 'b² বাদ'); }
        // ওপরের-ডানের টুকরো (b × (a−b)) ঘুরিয়ে বাঁ ফালির নিচে বসানো
        const g = U.svg('g', { transform: `translate(${o + c * k} ${o + a * k * e}) rotate(${90 * e})` }, svg);
        U.svg('rect', { x: 0, y: 0, width: b * k, height: c * k, fill: '#ffd43b', stroke: '#1d2340', 'stroke-width': 2 }, g);
        const lt = U.svg('text', { x: b * k / 2, y: c * k / 2 + 7, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#1d2340', transform: `rotate(${-90 * e} ${b * k / 2} ${c * k / 2})` }, g); lt.textContent = 'b × (a−b)';
        tag(o + c * k / 2, o - 10, 'a−b'); if (t > .98) tag(o - 20, o + (a + b) * k / 2 - 40, 'a+b');
      }
      const v = mode === 'sum' ? [(a + b) ** 2, `${U.bn(a * a)} + ২×${U.bn(a * b)} + ${U.bn(b * b)}`, `(a+b)² = a² + 2ab + b²`] : mode === 'diff' ? [(a - b) ** 2, `${U.bn(a * a)} − ২×${U.bn(a * b)} + ${U.bn(b * b)}`, `(a−b)² = a² − 2ab + b²`] : [a * a - b * b, `(${U.bn(a)}+${U.bn(b)}) × (${U.bn(a)}−${U.bn(b)}) = ${U.bn(a + b)} × ${U.bn(a - b)}`, `a² − b² = (a+b)(a−b)`];
      root.querySelector('#aiI').innerHTML = `<div class="formula" style="font-size:24px">${v[2]}</div><p>a = ${U.bn(a)}, b = ${U.bn(b)} হলে:<br>${v[1]} = <b>${U.bn(v[0])}</b></p><p class="hint">${mode === 'sum' ? 'নীল + দুটো হলুদ + লাল = পুরো বড় বর্গ।' : mode === 'diff' ? 'দুটো হলুদ ফালি কাটলে লাল কোণটা দুবার কাটা হয়, তাই একবার ফিরিয়ে দিতে + b²।' : '“কেটে জোড়া দাও” চাপো — a² থেকে b² বাদ দিলে যা থাকে, তা (a+b) × (a−b) আয়ত।'}</p>`;
    }
    const sl = [U.slider('a', 3, 10, a, 1, v => { a = v; if (b >= a) b = a - 1; sl[1].set(b); draw(); }), U.slider('b', 1, 9, b, 1, v => { b = Math.min(v, a - 1); sl[1].set(b); draw(); })];
    root.querySelector('#aiS').append(...sl);
    const cut = U.btn('কেটে জোড়া দাও ▶', () => { cancelAnimationFrame(raf); t = 0; Snd.play('whoosh'); const go = () => { if (!svg.isConnected) return; t = Math.min(1, t + .02); draw(); if (t < 1) raf = requestAnimationFrame(go); else Snd.play('magic'); }; go(); }, 'pri');
    root.querySelector('#aiM').append(U.seg([['sum', '(a+b)²'], ['diff', '(a−b)²'], ['sq', 'a² − b²']], 'sum', v => { mode = v; t = 0; cut.style.display = v === 'sq' ? '' : 'none'; Snd.play('whoosh'); draw(); }), cut);
    cut.style.display = 'none'; draw();
    return () => cancelAnimationFrame(raf);
  }
});
