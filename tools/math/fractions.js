// ভগ্নাংশ চেনা (认识分数) — বৃত্ত ও দণ্ডে ভাগ, তুলনা, সমতুল্য ভগ্নাংশ
Lab.register({
  id: 'fractions', order: 20, name: 'ভগ্নাংশ চেনা', en: 'Fractions', zh: '认识分数', cat: 'fraction', grades: [3, 4, 5],
  desc: 'পিঠা ভাগ করে ভগ্নাংশ বোঝো',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#fff" stroke="#7048e8" stroke-width="3"/><path d="M32 32V6A26 26 0 0 1 58 32Z" fill="#7048e8"/><path d="M32 32H58A26 26 0 0 1 32 58Z" fill="#b197fc"/><path d="M32 6v52M6 32h52" stroke="#7048e8" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> হর (নিচের সংখ্যা) = মোট কয় ভাগ; লব (উপরের সংখ্যা) = কয় ভাগ নিলাম।</p><ul><li>টুকরোতে চাপ দিয়ে রং করো, বা স্লাইডার ব্যবহার করো।</li><li>“তুলনা” মোডে দুটো ভগ্নাংশ পাশাপাশি — কোনটা বড়? ১/২ আর ২/৪ যে সমান, নিজের চোখে দেখো।</li></ul>',
  mount(root, U) {
    let F = [{ n: 1, d: 4 }, { n: 2, d: 8 }], cmp = false;
    root.innerHTML = '<div class="row" id="frM"></div><div id="frB" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px"></div><div class="big" id="frR" style="text-align:center;font-size:30px;margin-top:10px"></div>';
    const cols = ['#7048e8', '#e8590c'];
    function frac(n, d, c) { return `<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;color:${c};font-weight:800;vertical-align:middle"><span>${U.bn(n)}</span><span style="border-top:3px solid;padding-top:2px">${U.bn(d)}</span></span>`; }
    function draw() {
      const B = root.querySelector('#frB'); B.innerHTML = '';
      F.slice(0, cmp ? 2 : 1).forEach((f, k) => {
        const box = U.el('div', { class: 'box' }); const svg = U.svg('svg', { viewBox: '0 0 300 330', class: 'fig' }); box.appendChild(svg); B.appendChild(box);
        for (let i = 0; i < f.d; i++) {
          const a0 = -Math.PI / 2 + i * 2 * Math.PI / f.d, a1 = a0 + 2 * Math.PI / f.d, r = 110, cx = 150, cy = 130;
          const p = f.d === 1 ? U.svg('circle', { cx, cy, r }, svg) : U.svg('path', { d: `M${cx} ${cy} L${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} Z` }, svg);
          p.setAttribute('fill', i < f.n ? cols[k] : 'var(--bg)'); p.setAttribute('stroke', cols[k]); p.setAttribute('stroke-width', 3); p.style.cursor = 'pointer'; p.style.transition = 'fill .2s';
          p.onclick = () => { f.n = i < f.n ? i : i + 1; Snd.play('pop'); draw(); };
          const w = 280 / f.d, rr = U.svg('rect', { x: 10 + i * w, y: 270, width: w, height: 40, fill: i < f.n ? cols[k] : 'var(--bg)', stroke: cols[k], 'stroke-width': 2 }, svg); rr.onclick = p.onclick; rr.style.cursor = 'pointer';
        }
        const s1 = U.slider('হর (মোট ভাগ)', 1, 12, f.d, 1, v => { f.d = v; f.n = Math.min(f.n, v); draw(); });
        const s2 = U.slider('লব (নেওয়া ভাগ)', 0, f.d, f.n, 1, v => { f.n = v; draw(); });
        box.append(s1, s2);
        const h = U.el('div', { style: 'text-align:center;font-size:34px' }, frac(f.n, f.d, cols[k]) + `<div class="hint" style="font-size:16px">${U.bn(f.d)} ভাগের ${U.bn(f.n)} ভাগ = ${U.bn(Math.round(f.n / f.d * 1000) / 10)}%</div>`); box.appendChild(h);
      });
      const R = root.querySelector('#frR');
      if (cmp) { const a = F[0].n * F[1].d, b = F[1].n * F[0].d; R.innerHTML = frac(F[0].n, F[0].d, cols[0]) + ` <span>${a === b ? '=' : a > b ? '>' : '<'}</span> ` + frac(F[1].n, F[1].d, cols[1]) + (a === b ? '<div class="hint">সমান! এরা সমতুল্য ভগ্নাংশ।</div>' : ''); }
      else { const g = (a, b) => b ? g(b, a % b) : a, k = g(F[0].n, F[0].d) || 1; R.innerHTML = F[0].n && k > 1 ? `সরল রূপ: ${frac(F[0].n / k, F[0].d / k, cols[0])}` : ''; }
    }
    root.querySelector('#frM').append(U.seg([['1', 'একটা ভগ্নাংশ'], ['2', 'দুটো তুলনা']], '1', v => { cmp = v === '2'; draw(); }), U.btn('প্রশ্ন: কোনটা বড়?', () => { cmp = true; root.querySelectorAll('#frM .seg button').forEach((b, i) => b.classList.toggle('on', i === 1)); F = [{ n: U.rand(1, 5), d: U.rand(3, 8) }, { n: U.rand(1, 5), d: U.rand(3, 8) }]; F.forEach(f => f.n = Math.min(f.n, f.d)); draw(); U.toast('ছবি দেখে বলো কোনটা বড়!'); }, 'pri'));
    draw();
  }
});
