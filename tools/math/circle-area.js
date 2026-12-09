// বৃত্তের ক্ষেত্রফল (圆的面积展开) — বৃত্ত কেটে আয়তক্ষেত্র বানানো
Lab.register({
  id: 'circle-area', order: 32, name: 'বৃত্তের ক্ষেত্রফল', en: 'Circle area', zh: '圆的面积', cat: 'geometry', grades: [5, 6],
  desc: 'বৃত্ত কেটে আয়ত বানিয়ে πr² বোঝো',
  icon: '<svg viewBox="0 0 64 64"><circle cx="20" cy="22" r="14" fill="#e03131"/><path d="M20 22V8A14 14 0 0 1 34 22Z" fill="#1c7ed6"/><path d="M8 50l5-12 5 12 5-12 5 12 5-12 5 12 5-12 5 12" fill="none" stroke="#1c7ed6" stroke-width="3"/><path d="M8 50h45" stroke="#e03131" stroke-width="3"/></svg>',
  help: '<p><b>কী শিখবে:</b> কেন বৃত্তের ক্ষেত্রফল = πr²।</p><ul><li>বৃত্তকে অনেকগুলো সরু টুকরোয় কাটো (স্লাইডার)। “খোলো” চাপলে টুকরোগুলো উল্টেপাল্টে সাজিয়ে প্রায় আয়তক্ষেত্র হয়ে যায়।</li><li>আয়তের দৈর্ঘ্য = পরিধির অর্ধেক = πr, প্রস্থ = r। তাই ক্ষেত্রফল = πr × r = πr²।</li><li>টুকরো যত বেশি, আকার তত নিখুঁত আয়ত!</li></ul>',
  mount(root, U) {
    let n = 16, t = 0, goal = 0, raf, r = 120;
    root.innerHTML = '<div id="caS"></div><svg class="fig" viewBox="0 0 680 420" id="ca"></svg><div class="row" id="caC"></div><div class="box" id="caF" style="font-size:20px"></div>';
    const svg = root.querySelector('#ca');
    root.querySelector('#caS').append(U.slider('টুকরো', 4, 64, n, 2, v => { n = v; render(); }), U.slider('ব্যাসার্ধ r', 60, 140, r, 10, v => { r = v; render(); }));
    const lerp = (a, b, k) => a + (b - a) * k, ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    function render() {
      svg.innerHTML = ''; const d = 2 * Math.PI / n, k = ease(t), chord = 2 * r * Math.sin(d / 2), W = n / 2 * chord, x0 = 340 - W / 2, y0 = 400 - r - 20;
      const wedge = `M0 0 L${-r * Math.sin(d / 2)} ${r * Math.cos(d / 2)} A${r} ${r} 0 0 0 ${r * Math.sin(d / 2)} ${r * Math.cos(d / 2)} Z`;
      for (let i = 0; i < n; i++) {
        const top = i < n / 2; // উপরের অর্ধেক লাল, নিচের অর্ধেক নীল
        const cRot = (i + .5) * d * 180 / Math.PI - 90 + 180, cx = 160 + (k > 0 ? 0 : 0), cy = 200;
        const even = i % 2 === 0, j = top ? i : i - n / 2, slot = top ? 2 * j : 2 * j + 1;
        const sRot = slot % 2 === 0 ? 0 : 180, sx = x0 + slot * chord / 2 + chord / 2, sy = slot % 2 === 0 ? y0 : y0 + r * Math.cos(d / 2);
        let dr = sRot - cRot; dr = ((dr % 360) + 540) % 360 - 180;
        const X = lerp(170, sx, k), Y = lerp(190, sy, k), R = cRot + dr * k;
        U.svg('path', { d: wedge, transform: `translate(${X} ${Y}) rotate(${R})`, fill: top ? '#e03131' : '#1c7ed6', stroke: '#fff', 'stroke-width': n > 40 ? .5 : 1.5 }, svg);
      }
      if (k > .98) { U.svg('path', { d: `M${x0} ${y0 + r + 14}h${W}`, stroke: 'var(--ink)', 'stroke-width': 2 }, svg); const a = U.svg('text', { x: 340, y: y0 + r + 36, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: 'var(--ink)' }, svg); a.textContent = 'দৈর্ঘ্য ≈ πr (পরিধির অর্ধেক)'; const b = U.svg('text', { x: x0 - 12, y: y0 + r / 2 + 6, 'text-anchor': 'end', 'font-size': 18, 'font-weight': 700, fill: 'var(--ink)' }, svg); b.textContent = 'r'; }
      const A = Math.PI * (r / 20) ** 2;
      root.querySelector('#caF').innerHTML = `r = ${U.bn(r / 20)} সেমি হলে: ক্ষেত্রফল = π × ${U.bn(r / 20)}² ≈ <b>${U.bn(A.toFixed(2))}</b> বর্গ সেমি<br><span class="hint">আয়ত = দৈর্ঘ্য × প্রস্থ = πr × r = πr²</span>`;
    }
    function go(to) { goal = to; cancelAnimationFrame(raf); Snd.play('whoosh'); const step = () => { if (!svg.isConnected) return; t += (goal - t) > 0 ? .02 : -.02; t = U.clamp(t, 0, 1); render(); if ((goal === 1 && t < 1) || (goal === 0 && t > 0)) raf = requestAnimationFrame(step); else if (goal === 1) Snd.play('magic'); }; step(); }
    root.querySelector('#caC').append(U.btn('খোলো ▶', () => go(1), 'pri'), U.btn('◀ আবার বৃত্ত', () => go(0)));
    render();
    return () => cancelAnimationFrame(raf);
  }
});
