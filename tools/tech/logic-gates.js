// লজিক গেট — AND, OR, NOT, XOR… আর হাফ অ্যাডার (কম্পিউটার কীভাবে যোগ করে)
Lab.register({
  id: 'logic-gates', order: 410, name: 'লজিক গেট', en: 'Logic gates', zh: '逻辑门', cat: 'electronics', grades: [8, 9, 10, 11, 12, 13],
  desc: 'সুইচ টিপে গেট চেনো, যোগের সার্কিট বানাও',
  icon: '<svg viewBox="0 0 64 64"><path d="M14 14h16a18 18 0 0 1 0 36H14z" fill="#ffd8a8" stroke="#e8590c" stroke-width="3"/><path d="M2 22h12M2 42h12M48 32h14" stroke="#1d2340" stroke-width="3"/><circle cx="58" cy="32" r="5" fill="#fab005" stroke="#1d2340" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> প্রসেসরের ভেতরে কোটি কোটি ছোট সুইচ (ট্রানজিস্টর) মিলে লজিক গেট বানায়। গেট ইনপুটের ০/১ দেখে আউটপুট ঠিক করে। এগুলো জুড়েই কম্পিউটার যোগ-বিয়োগ করে।</p><ul><li>ইনপুট সুইচে (A, B) চাপো — তার দিয়ে “বিদ্যুৎ” (হলুদ আলো) চলবে, বাতি জ্বলবে/নিভবে।</li><li>সত্যক সারণিতে (truth table) এখনকার সারিটা জ্বলে থাকবে।</li><li><b>হাফ অ্যাডার:</b> XOR আর AND গেট মিলে দুটো বিট যোগ করে — যোগফল (S) আর হাতে-থাকা (C)। ১ + ১ = ১০ (বাইনারিতে দুই)!</li><li><b>চ্যালেঞ্জ:</b> বলা আউটপুট পেতে ঠিক ইনপুট দাও।</li></ul>',
  mount(root, U) {
    const G = { AND: [(a, b) => a & b, 'দুটোই ১ হলে ১', 'A·B'], OR: [(a, b) => a | b, 'যেকোনো একটা ১ হলেই ১', 'A+B'], NOT: [a => 1 - a, 'উল্টে দেয়', "A'"], NAND: [(a, b) => 1 - (a & b), 'AND-এর উল্টো', '(A·B)′'], NOR: [(a, b) => 1 - (a | b), 'OR-এর উল্টো', '(A+B)′'], XOR: [(a, b) => a ^ b, 'দুটো আলাদা হলে ১', 'A⊕B'], HALF: [null, 'হাফ অ্যাডার: S = A⊕B, C = A·B', ''] };
    let g = 'AND', A = 0, B = 1, ph = 0, raf, ch = null;
    root.innerHTML = '<div class="row" id="lgM"></div><div class="col2"><svg class="fig" viewBox="0 0 560 340" id="lg"></svg><div class="box" id="lgI"></div></div><div id="lgQ"></div>';
    const svg = root.querySelector('#lg');
    const wire = (d, on) => { U.svg('path', { d, fill: 'none', stroke: on ? '#fab005' : '#adb5bd', 'stroke-width': on ? 7 : 5, 'stroke-linecap': 'round' }, svg); if (on) U.svg('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': 3, 'stroke-dasharray': '6 14', 'stroke-dashoffset': -ph, 'stroke-linecap': 'round' }, svg); };
    const sw = (x, y, v, n, cb) => { const gg = U.svg('g', { style: 'cursor:pointer', 'data-sw': n }, svg); U.svg('rect', { x: x - 34, y: y - 22, width: 68, height: 44, rx: 22, fill: v ? '#2b8a3e' : '#868e96' }, gg); U.svg('circle', { cx: v ? x + 12 : x - 12, cy: y, r: 17, fill: '#fff', style: 'transition:cx .2s' }, gg); const t = U.svg('text', { x: x - 52, y: y + 7, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: 'var(--ink)' }, svg); t.textContent = n; const t2 = U.svg('text', { x, y: y + 44, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: v ? '#2b8a3e' : 'var(--mute)' }, svg); t2.textContent = v; };
    const lamp = (x, y, v, n) => { if (v) U.svg('circle', { cx: x, cy: y, r: 40, fill: 'rgba(255,212,59,.4)' }, svg); U.svg('circle', { cx: x, cy: y, r: 22, fill: v ? '#ffd43b' : '#dee2e6', stroke: '#1d2340', 'stroke-width': 3 }, svg); const t = U.svg('text', { x, y: y + 48, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: 'var(--ink)' }, svg); t.textContent = n + ' = ' + v; };
    function gate(x, y, type, out) {
      const f = out ? '#ffe8cc' : 'var(--bg)', st = { fill: f, stroke: '#e8590c', 'stroke-width': 3 };
      if (type === 'AND' || type === 'NAND') U.svg('path', Object.assign({ d: `M${x} ${y - 36}h36a36 36 0 0 1 0 72h-36z` }, st), svg);
      else if (type === 'NOT') U.svg('path', Object.assign({ d: `M${x} ${y - 30}L${x + 56} ${y}L${x} ${y + 30}z` }, st), svg);
      else { if (type === 'XOR') U.svg('path', { d: `M${x - 10} ${y - 36}q20 36 0 72`, fill: 'none', stroke: '#e8590c', 'stroke-width': 3 }, svg); U.svg('path', Object.assign({ d: `M${x} ${y - 36}q20 36 0 72q50 0 72-36q-22-36-72-36z` }, st), svg); }
      if (['NAND', 'NOR', 'NOT'].includes(type)) U.svg('circle', { cx: x + (type === 'NOT' ? 62 : 78), cy: y, r: 6, fill: 'var(--bg)', stroke: '#e8590c', 'stroke-width': 3 }, svg);
      const t = U.svg('text', { x: x + 30, y: y + 6, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: '#e8590c' }, svg); t.textContent = type;
    }
    function draw() {
      svg.innerHTML = '';
      if (g === 'HALF') { const S = A ^ B, C = A & B;
        wire(`M110 100H180V110H230`, A); wire(`M180 100V230H230`, A); wire(`M110 240H160V130H230`, B); wire(`M160 240V250H230`, B);
        gate(232, 120, 'XOR', S); gate(232, 240, 'AND', C); wire('M306 120H440', S); wire('M306 240H440', C);
        sw(70, 100, A, 'A', () => tog('A')); sw(70, 240, B, 'B', () => tog('B')); lamp(470, 120, S, 'S'); lamp(470, 240, C, 'C');
      } else { const one = g === 'NOT', out = one ? G[g][0](A) : G[g][0](A, B);
        wire(one ? 'M110 170H250' : 'M110 110H180V140H250', A); if (!one) wire('M110 230H180V200H250', B);
        gate(250, 170, g, out); wire(`M${one ? 318 : 334} 170H440`, out);
        sw(70, one ? 170 : 110, A, 'A', () => tog('A')); if (!one) sw(70, 230, B, 'B', () => tog('B')); lamp(470, 170, out, 'Q'); }
    }
    function table() {
      const I = root.querySelector('#lgI'), one = g === 'NOT';
      const rows = one ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
      const head = g === 'HALF' ? '<th>A</th><th>B</th><th>S (যোগ)</th><th>C (হাতে)</th>' : one ? '<th>A</th><th>Q</th>' : '<th>A</th><th>B</th><th>Q</th>';
      I.innerHTML = `<b style="font-size:20px">${g === 'HALF' ? 'হাফ অ্যাডার' : g + ' গেট'}</b> <span class="formula">${G[g][2]}</span><p class="hint">${G[g][1]}</p><table style="width:100%;border-collapse:collapse;text-align:center;font-size:18px;font-family:monospace"><tr>${head}</tr>${rows.map(r => { const cur = one ? r[0] === A : r[0] === A && r[1] === B; const outs = g === 'HALF' ? [r[0] ^ r[1], r[0] & r[1]] : [one ? G[g][0](r[0]) : G[g][0](r[0], r[1])]; return `<tr style="background:${cur ? 'rgba(250,176,5,.35)' : ''};transition:background .3s">${r.concat(outs).map(v => `<td style="padding:6px;border-top:1px solid var(--line)">${v}</td>`).join('')}</tr>`; }).join('')}</table>${g === 'HALF' ? `<p>বাইনারিতে: ${A} + ${B} = <b>${(A & B)}${A ^ B}</b> (দশমিকে ${U.bn(A + B)})</p>` : ''}`;
    }
    function tog(k) { if (k === 'A') A ^= 1; else B ^= 1; Snd.play('click'); Snd.play((g === 'HALF' ? A ^ B : g === 'NOT' ? 1 - A : G[g][0](A, B)) ? 'pop' : 'drop'); table(); check(); }
    function check() { if (!ch) return; const out = g === 'NOT' ? G[g][0](A) : G[g][0](A, B); if (out === ch.t) { U.good(); ch = null; root.querySelector('#lgQ').innerHTML = ''; } }
    // ছবি প্রতি ফ্রেমে নতুন করে আঁকা হয়, তাই চাপ ধরা হয় pointerdown-এ (click হারিয়ে যেতে পারে)
    svg.addEventListener('pointerdown', e => { const g = e.target.closest('[data-sw]'); if (g) { e.preventDefault(); tog(g.dataset.sw); } });
    const loop = () => { if (!svg.isConnected) return; ph = (ph + 1.2) % 1000; draw(); raf = requestAnimationFrame(loop); };
    root.querySelector('#lgM').append(U.seg(Object.keys(G).map(k => [k, k === 'HALF' ? 'হাফ অ্যাডার' : k]), g, v => { g = v; ch = null; root.querySelector('#lgQ').innerHTML = ''; Snd.play('whoosh'); table(); }), U.btn('চ্যালেঞ্জ', () => { const ks = ['AND', 'OR', 'NAND', 'NOR', 'XOR']; g = ks[U.rand(0, 4)]; root.querySelectorAll('#lgM .seg button').forEach(b => b.classList.toggle('on', b.dataset.v === g)); const t = U.rand(0, 1); ch = { t }; const opts = [[0,0],[0,1],[1,0],[1,1]].filter(([a, b]) => G[g][0](a, b) !== t); [A, B] = opts[U.rand(0, opts.length - 1)]; table(); root.querySelector('#lgQ').innerHTML = `<p style="font-size:20px">🎯 ${g} গেটের আউটপুট <b>${t}</b> বানাও — সুইচ টেপো!</p>`; }, 'pri'));
    table(); loop();
    return () => cancelAnimationFrame(raf);
  }
});
