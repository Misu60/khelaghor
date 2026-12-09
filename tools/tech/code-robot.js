// কোডিং রোবট — কমান্ড সাজিয়ে রোবটকে তারার কাছে নাও (লুপ সহ)
Lab.register({
  id: 'code-robot', order: 450, name: 'কোডিং রোবট', en: 'Code the robot', zh: '编程机器人', cat: 'coding', grades: [2, 3, 4, 5, 6, 7, 8],
  desc: 'কমান্ড ব্লক সাজিয়ে প্রথম প্রোগ্রাম',
  icon: '<svg viewBox="0 0 64 64"><rect x="14" y="18" width="36" height="30" rx="8" fill="#0b7285"/><circle cx="25" cy="31" r="5" fill="#fff"/><circle cx="39" cy="31" r="5" fill="#fff"/><path d="M32 18V8" stroke="#0b7285" stroke-width="4"/><circle cx="32" cy="7" r="4" fill="#e8590c"/><rect x="20" y="50" width="8" height="8" fill="#495057"/><rect x="36" y="50" width="8" height="8" fill="#495057"/></svg>',
  help: '<p><b>কী শিখবে:</b> প্রোগ্রাম মানে ধাপে ধাপে নির্দেশ (অ্যালগরিদম)। কম্পিউটার ঠিক যা বলো তাই করে — একটুও কম-বেশি না।</p><ul><li>নিচের ব্লক চেপে প্রোগ্রাম বানাও: ⬆ সামনে, ↰ বাঁয়ে ঘোরো, ↱ ডানে ঘোরো।</li><li><b>🔁 লুপ:</b> “২× [ ]” — ভেতরের ব্লকগুলো বারবার চলবে। কম ব্লকে লম্বা কাজ!</li><li>▶ চালাও। দেয়ালে ধাক্কা খেলে “বাগ” (ভুল) — ঠিক করো (ডিবাগিং)।</li><li>সব তারা সংগ্রহ করো। কম ব্লকে করলে ⭐⭐⭐।</li></ul>',
  mount(root, U) {
    const LV = [
      { m: ['R..*'], best: 2 }, { m: ['R...', '...*'], best: 4 }, { m: ['R.#.', '..#.', '...*'], best: 6 },
      { m: ['R.*.*.*'], best: 3 }, { m: ['R....', '####.', '*....'], best: 8 }, { m: ['R*...', '.#*#.', '..*..', '.#.#.', '....*'], best: 8 },
      { m: ['R.....', '.####.', '.#..#.', '.#..#.', '.####.', '*.....'], best: 4 }
    ];
    let L = +(U.store.get('robotL') || 0), prog = [], open = null, run = null, raf;
    root.innerHTML = '<div class="row" id="crL"></div><div class="col2"><svg class="fig" viewBox="0 0 420 420" id="cr"></svg><div><div class="box" id="crP" style="min-height:120px;font-size:22px"></div><div class="row" id="crK"></div><div class="row" id="crR"></div><div id="crO" style="font-size:20px"></div></div></div>';
    const svg = root.querySelector('#cr');
    let st;
    function load() { const m = LV[L].m; st = { stars: [], walls: [], W: m[0].length, H: m.length };
      m.forEach((row, y) => row.split('').forEach((c, x) => { if (c === 'R') { st.x = x; st.y = y; } if (c === '*') st.stars.push([x, y]); if (c === '#') st.walls.push([x, y]); }));
      st.d = 1; st.sx = st.x; st.sy = st.y; st.got = new Set(); st.ax = st.x; st.ay = st.y; st.ad = 1; st.bump = 0; draw(); lv(); }
    function draw() { svg.innerHTML = ''; const s = Math.min(400 / st.W, 400 / st.H), ox = (420 - s * st.W) / 2, oy = (420 - s * st.H) / 2;
      for (let y = 0; y < st.H; y++) for (let x = 0; x < st.W; x++) U.svg('rect', { x: ox + x * s + 2, y: oy + y * s + 2, width: s - 4, height: s - 4, rx: 8, fill: (x + y) % 2 ? 'var(--bg)' : 'var(--line)' }, svg);
      st.walls.forEach(([x, y]) => U.svg('rect', { x: ox + x * s + 4, y: oy + y * s + 4, width: s - 8, height: s - 8, rx: 6, fill: '#495057' }, svg));
      st.stars.forEach(([x, y], i) => { if (st.got.has(i)) return; const t = U.svg('text', { x: ox + (x + .5) * s, y: oy + (y + .5) * s + s * .17, 'text-anchor': 'middle', 'font-size': s * .5 }, svg); t.textContent = '⭐'; });
      const cx = ox + (st.ax + .5) * s + Math.sin(st.bump * 20) * st.bump * 20, cy = oy + (st.ay + .5) * s;
      const g = U.svg('g', { transform: `translate(${cx} ${cy}) rotate(${st.ad * 90})` }, svg); const r = s * .34;
      U.svg('rect', { x: -r, y: -r, width: 2 * r, height: 2 * r, rx: r * .3, fill: '#0b7285' }, g); U.svg('circle', { cx: -r * .4, cy: -r * .25, r: r * .2, fill: '#fff' }, g); U.svg('circle', { cx: r * .4, cy: -r * .25, r: r * .2, fill: '#fff' }, g); U.svg('path', { d: `M${-r * .4} ${-r - 2}L0 ${-r * 1.5}L${r * .4} ${-r - 2}z`, fill: '#e8590c' }, g); }
    function lv() { const B = root.querySelector('#crL'); B.innerHTML = ''; B.append(U.el('b', {}, 'লেভেল:')); LV.forEach((_, i) => B.append(U.btn(U.bn(i + 1), () => { L = i; prog = []; open = null; load(); showP(); }, i === L ? 'pri sm' : 'sm'))); }
    const ICON = { F: '⬆', L: '↰', R: '↱' };
    function showP() { const P = root.querySelector('#crP'); const blk = (b, path) => b.t === 'loop' ? `<span style="display:inline-block;border:3px solid #7048e8;border-radius:12px;padding:2px 6px;margin:3px;background:${open === b ? 'rgba(112,72,232,.12)' : ''}" data-p="${path}">🔁${U.bn(b.n)}× [ ${b.body.map((c, k) => blk(c, path + '.' + k)).join('')} ]</span>` : `<span data-p="${path}" style="display:inline-block;background:#0b7285;color:#fff;border-radius:10px;padding:4px 10px;margin:3px;transition:transform .2s" class="crb">${ICON[b.t]}</span>`;
      P.innerHTML = prog.length ? prog.map((b, i) => blk(b, '' + i)).join('') : '<span class="hint">ব্লক চেপে প্রোগ্রাম বানাও…</span>';
      P.innerHTML += `<div class="hint" style="font-size:14px">ব্লক: ${U.bn(count(prog))}${open ? ' · এখন লুপের ভেতরে লিখছ' : ''}</div>`; }
    const count = p => p.reduce((s, b) => s + 1 + (b.t === 'loop' ? count(b.body) : 0), 0);
    const tgt = () => open ? open.body : prog;
    const K = root.querySelector('#crK');
    [['F', '⬆ সামনে'], ['L', '↰ বাঁয়ে'], ['R', '↱ ডানে']].forEach(([t, n]) => K.append(U.btn(n, () => { if (run) return; tgt().push({ t }); Snd.play('pop'); showP(); })));
    [2, 3, 4].forEach(k => K.append(U.btn(`🔁 ${U.bn(k)}× লুপ`, () => { if (run || open) return; const b = { t: 'loop', n: k, body: [] }; prog.push(b); open = b; Snd.play('magic'); showP(); })));
    K.append(U.btn('লুপ বন্ধ ]', () => { open = null; showP(); }), U.btn('⌫', () => { if (run) return; const a = tgt(); if (a.length) a.pop(); else if (open) { prog.pop(); open = null; } showP(); }), U.btn('🗑️', () => { if (run) return; prog = []; open = null; showP(); }));
    root.querySelector('#crR').append(U.btn('▶ চালাও', go, 'pri'), U.btn('↺ শুরুতে', () => { cancelAnimationFrame(raf); run = null; load(); }));
    function flat(p) { const o = []; p.forEach(b => { if (b.t === 'loop') for (let i = 0; i < b.n; i++) o.push(...flat(b.body)); else o.push(b.t); }); return o; }
    function go() { if (run || !prog.length) return; open = null; showP(); load(); const ops = flat(prog); let i = 0, t0 = performance.now(), from;
      root.querySelector('#crO').innerHTML = '';
      const tick = now => { if (!svg.isConnected) return;
        if (!from) { if (i >= ops.length) return finish(); const op = ops[i]; from = { op, t: now, x: st.x, y: st.y, d: st.d };
          if (op === 'F') { const nx = st.x + [0, 1, 0, -1][st.d], ny = st.y + [-1, 0, 1, 0][st.d]; if (nx < 0 || ny < 0 || nx >= st.W || ny >= st.H || st.walls.some(([a, b]) => a === nx && b === ny)) { from.bad = true; Snd.play('bad'); } else { st.x = nx; st.y = ny; Snd.play('step'); } }
          else { st.d = (st.d + (op === 'R' ? 1 : 3)) % 4; Snd.play('slide'); } }
        const k = Math.min(1, (now - from.t) / 380), e = k * k * (3 - 2 * k);
        if (from.bad) st.bump = Math.sin(k * Math.PI) * .3; else { st.ax = from.x + (st.x - from.x) * e; st.ay = from.y + (st.y - from.y) * e; let dd = st.d - from.d; if (dd === 3) dd = -1; if (dd === -3) dd = 1; st.ad = from.d + dd * e; }
        st.stars.forEach(([x, y], j) => { if (!st.got.has(j) && Math.round(st.ax) === x && Math.round(st.ay) === y && k > .7) { st.got.add(j); Snd.play('magic', 1.5); } });
        draw();
        if (k >= 1) { if (from.bad) { root.querySelector('#crO').innerHTML = `🐞 বাগ! ${U.bn(i + 1)} নম্বর ধাপে দেয়ালে ধাক্কা। প্রোগ্রাম ঠিক করো।`; U.bad(); run = null; return; } st.ad = st.d; st.bump = 0; from = null; i++; }
        raf = requestAnimationFrame(tick); };
      const finish = () => { run = null; if (st.got.size === st.stars.length) { const c = count(prog), sr = c <= LV[L].best ? 3 : c <= LV[L].best + 3 ? 2 : 1; root.querySelector('#crO').innerHTML = `${'⭐'.repeat(sr)} সব তারা! ${U.bn(c)} ব্লকে।${sr < 3 ? ` (সেরা: ${U.bn(LV[L].best)} ব্লক — লুপ ব্যবহার করো!)` : ''}`; U.win(); if (L < LV.length - 1) { root.querySelector('#crO').append(U.btn('পরের লেভেল ▶', () => { L++; U.store.set('robotL', L); prog = []; load(); showP(); }, 'pri')); } } else { root.querySelector('#crO').innerHTML = `😕 ${U.bn(st.stars.length - st.got.size)}টা তারা বাকি। প্রোগ্রামে আরও ধাপ লাগবে।`; Snd.play('drop'); } };
      run = 1; raf = requestAnimationFrame(tick); }
    load(); showP();
    return () => cancelAnimationFrame(raf);
  }
});
