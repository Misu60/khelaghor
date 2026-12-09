// ঘনক সাজাও (搭积木 / 数正方体 / 观察物体) — ব্লক গোনা ও তিন দিক থেকে দেখা
Lab.register({
  id: 'cube-builder', order: 33, name: 'ঘনক সাজাও', en: 'Cube builder', zh: '搭积木 · 观察物体', cat: 'geometry', grades: [2, 3, 4, 5],
  desc: 'ব্লক গোনো, সামনে-পাশ-ওপর থেকে দেখো',
  icon: '<svg viewBox="0 0 64 64"><g stroke="#1d2340" stroke-width="1.5" stroke-linejoin="round"><path d="M22 30l10-6 10 6-10 6z" fill="#74c0fc"/><path d="M22 30v12l10 6V36z" fill="#1c7ed6"/><path d="M42 30v12l-10 6V36z" fill="#1864ab"/><path d="M12 42l10-6 10 6-10 6z" fill="#ffd43b"/><path d="M12 42v10l10 6V48z" fill="#fab005"/><path d="M32 42v10l-10 6V48z" fill="#e67700"/></g></svg>',
  help: '<p><b>কী শিখবে:</b> ত্রিমাত্রিক আকার গোনা (লুকানো ব্লকও!), আর সামনে/পাশ/ওপর থেকে কেমন দেখায় (观察物体)।</p><ul><li>নিচের নকশা-ছকে (ওপর থেকে দেখা) একটা ঘরে চাপ দিলে সেখানে একটা ব্লক ওঠে; “সরাও” মোডে চাপলে নামে।</li><li>ডানে তিন দিকের ছবি। “ধাঁধা” চাপলে একটা আকার আসবে — ব্লক কয়টা গোনো।</li></ul>',
  mount(root, U) {
    const N = 4; let h = Array(N * N).fill(0), mode = 'add', rot = 0; h[5] = 2; h[6] = 1; h[9] = 1;
    root.innerHTML = '<div class="row" id="cbC"></div><div class="col2"><div><svg class="fig" viewBox="0 0 520 420" id="cb"></svg></div><div class="box"><div class="hint">নকশা (ওপর থেকে) — ঘরে চাপো</div><div id="cbG" style="display:grid;grid-template-columns:repeat(4,52px);gap:4px;margin:6px 0"></div><div class="big" id="cbN"></div><div class="row" id="cbV" style="align-items:flex-start"></div><div id="cbQ"></div></div></div>';
    const svg = root.querySelector('#cb'), G = root.querySelector('#cbG');
    const at = (x, y) => { [x, y] = rot === 0 ? [x, y] : rot === 1 ? [N - 1 - y, x] : rot === 2 ? [N - 1 - x, N - 1 - y] : [y, N - 1 - x]; return h[y * N + x]; };
    function iso() {
      svg.innerHTML = ''; const w = 46, c = Math.cos(Math.PI / 6) * w, s = Math.sin(Math.PI / 6) * w, ox = 260, oy = 130;
      const P = (x, y, z) => [ox + (x - y) * c, oy + (x + y) * s - z * w];
      for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) { const a = P(x, y, 0), b = P(x + 1, y, 0), d = P(x + 1, y + 1, 0), e = P(x, y + 1, 0); U.svg('path', { d: `M${a}L${b}L${d}L${e}Z`, fill: 'var(--bg)', stroke: 'var(--line)' }, svg); }
      for (let sum = 0; sum <= 2 * N - 2; sum++) for (let x = 0; x < N; x++) { const y = sum - x; if (y < 0 || y >= N) continue; const H = at(x, y);
        for (let z = 0; z < H; z++) { const q = (X, Y, Z) => P(x + X, y + Y, z + Z).join(' ');
          U.svg('path', { d: `M${q(0, 0, 1)}L${q(1, 0, 1)}L${q(1, 1, 1)}L${q(0, 1, 1)}Z`, fill: '#74c0fc', stroke: '#1d2340', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, svg);
          U.svg('path', { d: `M${q(0, 1, 1)}L${q(1, 1, 1)}L${q(1, 1, 0)}L${q(0, 1, 0)}Z`, fill: '#1c7ed6', stroke: '#1d2340', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, svg);
          U.svg('path', { d: `M${q(1, 0, 1)}L${q(1, 1, 1)}L${q(1, 1, 0)}L${q(1, 0, 0)}Z`, fill: '#1864ab', stroke: '#1d2340', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, svg); } }
    }
    function view(name, f, W2, H2) { let s = `<div><div class="hint" style="text-align:center">${name}</div><svg viewBox="0 0 ${W2 * 22} ${H2 * 22}" width="${W2 * 22}" height="${H2 * 22}" style="background:var(--paper);border-radius:6px">`; for (let i = 0; i < W2; i++) for (let j = 0; j < H2; j++) if (f(i, j)) s += `<rect x="${i * 22 + 1}" y="${j * 22 + 1}" width="20" height="20" fill="#1c7ed6" rx="2"/>`; return s + '</svg></div>'; }
    function draw() {
      iso(); const mx = Math.max(1, ...h);
      G.innerHTML = h.map((v, i) => `<button data-i="${i}" style="height:52px;border-radius:8px;border:2px solid var(--line);background:${v ? `rgba(28,126,214,${.25 + v * .18})` : 'var(--bg)'};font-weight:800;font-size:20px;color:${v > 2 ? '#fff' : 'var(--ink)'}">${v ? U.bn(v) : ''}</button>`).join('');
      root.querySelector('#cbN').innerHTML = `${U.bn(h.reduce((a, b) => a + b, 0))} <span style="font-size:18px">টা ব্লক</span>`;
      const colMax = x => Math.max(...[0, 1, 2, 3].map(y => h[y * N + x])), rowMax = y => Math.max(...[0, 1, 2, 3].map(x => h[y * N + x]));
      root.querySelector('#cbV').innerHTML = view('সামনে থেকে', (i, j) => colMax(i) >= mx - j, N, mx) + view('বাঁ পাশ থেকে', (i, j) => rowMax(N - 1 - i) >= mx - j, N, mx) + view('ওপর থেকে', (i, j) => h[j * N + i] > 0, N, N);
    }
    G.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; if (mode === 'add' && h[i] < 5) { h[i]++; Snd.play('pop', .8 + h[i] * .1); } else if (mode === 'del' && h[i] > 0) { h[i]--; Snd.play('drop'); } draw(); };
    root.querySelector('#cbC').append(U.seg([['add', '+ ব্লক বসাও'], ['del', '− সরাও']], 'add', v => mode = v), U.btn('⟳ ঘোরাও', () => { rot = (rot + 1) % 4; Snd.play('whoosh'); iso(); }), U.btn('সব মুছো', () => { h.fill(0); draw(); }),
      U.btn('ধাঁধা: কয়টা ব্লক?', () => { h = h.map(() => Math.random() < .55 ? U.rand(1, 4) : 0); draw(); const n = h.reduce((a, b) => a + b, 0); root.querySelector('#cbN').textContent = '?'; G.style.visibility = 'hidden'; const q = root.querySelector('#cbQ'); q.innerHTML = '<p class="hint">লুকানো ব্লকও গুনতে ভুলো না! ঘোরাতে পারো।</p>'; U.ask(q, 'মোট ব্লক =', n, () => { G.style.visibility = ''; q.innerHTML = ''; draw(); }); }, 'pri'));
    draw();
  }
});
