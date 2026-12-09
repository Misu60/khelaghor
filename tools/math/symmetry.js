// প্রতিসাম্য (轴对称/图形对称) — আয়নার মতো উল্টো ছবি
Lab.register({
  id: 'symmetry', order: 31, name: 'প্রতিসাম্য', en: 'Symmetry', zh: '轴对称', cat: 'geometry', grades: [2, 3, 4],
  desc: 'এক পাশে আঁকো, আয়নায় অন্য পাশ',
  icon: '<svg viewBox="0 0 64 64"><path d="M32 6v52" stroke="#1d2340" stroke-width="2" stroke-dasharray="4 3"/><path d="M30 16C20 4 4 10 8 26c3 10 14 12 22 8z" fill="#d6336c"/><path d="M34 16C44 4 60 10 56 26c-3 10-14 12-22 8z" fill="#d6336c"/><path d="M30 36c-8 0-16 6-12 16 4 6 10 2 12-4z" fill="#f783ac"/><path d="M34 36c8 0 16 6 12 16-4 6-10 2-12-4z" fill="#f783ac"/></svg>',
  help: '<p><b>কী শিখবে:</b> প্রতিসাম্য রেখা (অক্ষ) বরাবর ভাঁজ করলে দুই পাশ হুবহু মিলে যায় — প্রজাপতি, পাতা, মুখ।</p><ul><li>“আঁকো” মোডে বাঁ পাশে রং করো — ডান পাশে আয়নার ছবি নিজে থেকেই হবে।</li><li>“ধাঁধা” মোডে বাঁ পাশে ছবি দেওয়া — ডান পাশে নিজে মিলিয়ে আঁকো, তারপর যাচাই।</li><li>অক্ষ বদলে আড়াআড়ি (উপর-নিচ) প্রতিসাম্যও দেখো।</li></ul>',
  mount(root, U) {
    const N = 12; let g = Array(N * N).fill(0), mode = 'draw', axis = 'v', col = 1, target = null, paint = 1;
    const COL = ['var(--bg)', '#d6336c', '#1c7ed6', '#fab005', '#0ca678'];
    root.innerHTML = '<div class="row" id="syC"></div><div class="col2"><svg class="fig" viewBox="0 0 480 480" id="sy" style="max-width:560px;touch-action:none"></svg><div class="box"><div class="row" id="syP"></div><div id="syT" class="hint"></div><div id="syQ"></div></div></div>';
    const svg = root.querySelector('#sy'), S = 38, O = 12;
    const mir = i => { const r = Math.floor(i / N), c = i % N; return axis === 'v' ? r * N + (N - 1 - c) : (N - 1 - r) * N + c; };
    const free = i => { const r = Math.floor(i / N), c = i % N; return axis === 'v' ? c < N / 2 : r < N / 2; };
    function draw() {
      svg.innerHTML = '';
      g.forEach((v, i) => { const r = Math.floor(i / N), c = i % N; U.svg('rect', { x: O + c * S, y: O + r * S, width: S, height: S, fill: COL[v], stroke: 'var(--line)', opacity: !free(i) && mode === 'draw' && v ? .85 : 1 }, svg); });
      const a = axis === 'v' ? `M${O + N / 2 * S} 0V480` : `M0 ${O + N / 2 * S}H480`; U.svg('path', { d: a, stroke: '#1d2340', 'stroke-width': 4, 'stroke-dasharray': '10 6' }, svg);
      root.querySelector('#syT').textContent = mode === 'draw' ? 'বাঁ/উপরের অর্ধেকে আঁকো, অন্য অর্ধেক আয়নায় তৈরি হবে।' : 'আয়নার মতো করে খালি অর্ধেকটা নিজে রং করো।';
    }
    const idx = e => { const p = U.pt(svg, e), c = Math.floor((p.x - O) / S), r = Math.floor((p.y - O) / S); return c >= 0 && c < N && r >= 0 && r < N ? r * N + c : -1; };
    function set(i) { if (i < 0) return; if (mode === 'draw' && !free(i)) return; if (mode === 'puzzle' && free(i)) return; if (g[i] === paint) return; g[i] = paint; if (mode === 'draw') g[mir(i)] = paint; Snd.play(paint ? 'tick' : 'drop', 1 + (i % N) / 20); draw(); }
    U.drag(svg, { start(e) { const i = idx(e); if (i < 0) return false; paint = g[i] === col ? 0 : col; set(i); }, move(e) { set(idx(e)); } });
    const P = root.querySelector('#syP'); [1, 2, 3, 4].forEach(c => { const b = U.el('button', { class: 'iconBtn', style: `background:${COL[c]};border:3px solid ${c === col ? 'var(--ink)' : 'transparent'}`, 'aria-label': 'রং' }); b.onclick = () => { col = c; P.querySelectorAll('button').forEach((x, k) => x.style.borderColor = k + 1 === col ? 'var(--ink)' : 'transparent'); Snd.play('click'); }; P.appendChild(b); });
    function puzzle() { mode = 'puzzle'; g.fill(0); for (let k = 0; k < 14; k++) { let i; do i = U.rand(0, N * N - 1); while (!free(i)); g[i] = U.rand(1, 4); } target = g.map((v, i) => free(i) ? v : g[mir(i)]); draw(); const q = root.querySelector('#syQ'); q.innerHTML = ''; q.append(U.btn('যাচাই', () => { const wrong = g.filter((v, i) => v !== target[i]).length; wrong ? U.bad(U.bn(wrong) + 'টা ঘর মেলেনি') : (U.win('নিখুঁত প্রতিসাম্য!'), q.innerHTML = ''); }, 'pri')); }
    root.querySelector('#syC').append(U.seg([['draw', 'আঁকো'], ['puzzle', 'ধাঁধা']], 'draw', v => { if (v === 'puzzle') puzzle(); else { mode = 'draw'; g.fill(0); root.querySelector('#syQ').innerHTML = ''; draw(); } }), U.seg([['v', 'খাড়া অক্ষ │'], ['h', 'আড়াআড়ি অক্ষ ─']], 'v', v => { axis = v; mode === 'puzzle' ? puzzle() : (g.fill(0), draw()); }), U.btn('মুছে ফেলো', () => { mode === 'puzzle' ? puzzle() : (g.fill(0), draw()); }));
    draw();
  }
});
