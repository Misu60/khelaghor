// ক্ষেত্রফল ও পরিসীমা (铺地毯 / 面定周长短) — কার্পেট বিছাও
Lab.register({
  id: 'area-perimeter', order: 36, name: 'কার্পেট বিছাও', en: 'Area & perimeter', zh: '铺地毯 · 面定周长短', cat: 'measure', grades: [3, 4, 5],
  desc: 'ক্ষেত্রফল এক, পরিসীমা আলাদা',
  icon: '<svg viewBox="0 0 64 64"><g stroke="#0ca678" stroke-width="1.5"><rect x="6" y="14" width="13" height="13" fill="#63e6be"/><rect x="19" y="14" width="13" height="13" fill="#63e6be"/><rect x="32" y="14" width="13" height="13" fill="#63e6be"/><rect x="6" y="27" width="13" height="13" fill="#63e6be"/><rect x="19" y="27" width="13" height="13" fill="#63e6be"/></g><path d="M6 14h39v13H32v13H6Z" fill="none" stroke="#e8590c" stroke-width="3"/></svg>',
  help: '<p><b>কী শিখবে:</b> ক্ষেত্রফল = ভেতরের ঘরের সংখ্যা; পরিসীমা = চারপাশের ধারের মোট দৈর্ঘ্য। একই ক্ষেত্রফলের আকারের পরিসীমা আলাদা হতে পারে!</p><ul><li>“নিজে বিছাও”: ঘরের ওপর আঙুল টেনে কার্পেট বিছাও/তোলো।</li><li>“একই ক্ষেত্রফল”: একই সংখ্যক টালি দিয়ে সব রকম আয়ত — কোনটার পরিসীমা সবচেয়ে কম?</li></ul>',
  mount(root, U) {
    const C = 14, R = 9, S = 34; let g = Array(C * R).fill(0), mode = 'free', N = 24, paint = 1, timers = [];
    root.innerHTML = '<div class="row" id="apC"></div><div class="col2"><svg class="fig" viewBox="0 0 496 326" id="ap" style="touch-action:none"></svg><div class="box" id="apI" style="font-size:19px"></div></div>';
    const svg = root.querySelector('#ap'), I = root.querySelector('#apI');
    const at = (c, r) => c >= 0 && c < C && r >= 0 && r < R && g[r * C + c];
    function draw() {
      svg.innerHTML = '';
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) U.svg('rect', { x: 10 + c * S, y: 10 + r * S, width: S, height: S, fill: g[r * C + c] ? '#63e6be' : 'var(--bg)', stroke: g[r * C + c] ? '#0ca678' : 'var(--line)' }, svg);
      let p = 0; const P = [];
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (g[r * C + c]) { const x = 10 + c * S, y = 10 + r * S; if (!at(c, r - 1)) P.push(`M${x} ${y}h${S}`); if (!at(c, r + 1)) P.push(`M${x} ${y + S}h${S}`); if (!at(c - 1, r)) P.push(`M${x} ${y}v${S}`); if (!at(c + 1, r)) P.push(`M${x + S} ${y}v${S}`); }
      p = P.length; if (p) U.svg('path', { d: P.join(''), stroke: '#e8590c', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
      const A = g.filter(Boolean).length;
      if (mode === 'free') I.innerHTML = `ক্ষেত্রফল: <b class="big" style="font-size:32px;color:#0ca678">${U.bn(A)}</b> বর্গ-একক<br>পরিসীমা: <b class="big" style="font-size:32px;color:#e8590c">${U.bn(p)}</b> একক<p class="hint">টালি গুনে ক্ষেত্রফল, কমলা দাগ গুনে পরিসীমা।</p>`;
      return [A, p];
    }
    const idx = e => { const q = U.pt(svg, e), c = Math.floor((q.x - 10) / S), r = Math.floor((q.y - 10) / S); return c >= 0 && c < C && r >= 0 && r < R ? r * C + c : -1; };
    U.drag(svg, { start(e) { if (mode !== 'free') return false; const i = idx(e); if (i < 0) return false; paint = g[i] ? 0 : 1; set(i); }, move(e) { const i = idx(e); if (i >= 0 && g[i] !== paint) set(i); } });
    function set(i) { g[i] = paint; Snd.play(paint ? 'tick' : 'drop', 1 + (i % C) / 20); draw(); }
    function same() {
      timers.forEach(clearTimeout); timers = []; const pairs = []; for (let w = 1; w <= N; w++) if (N % w === 0 && w <= C && N / w <= R) pairs.push([w, N / w]);
      let i = 0; const show = () => { const [w, h] = pairs[i]; g.fill(0); for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) g[r * C + c] = 1; const [, p] = draw(); Snd.play('magic');
        I.innerHTML = `<b>${U.bn(N)}</b>টা টালি:<br>` + pairs.map(([a, b], k) => `<div style="${k === i ? 'font-weight:800;color:#e8590c' : ''}">${U.bn(a)} × ${U.bn(b)} → পরিসীমা ${U.bn(2 * (a + b))}</div>`).join('') + (i === pairs.length - 1 ? '<p class="hint">বর্গের কাছাকাছি আকারের পরিসীমা সবচেয়ে কম, লম্বা-সরু আকারের সবচেয়ে বেশি!</p>' : '');
        if (++i < pairs.length) timers.push(setTimeout(show, 1600)); };
      if (pairs.length) show(); else I.textContent = 'এই সংখ্যার আয়ত বোর্ডে ধরে না।';
    }
    const ns = U.slider('টালি', 4, 36, N, 1, v => { N = v; if (mode === 'same') same(); });
    root.querySelector('#apC').append(U.seg([['free', 'নিজে বিছাও'], ['same', 'একই ক্ষেত্রফল']], 'free', v => { mode = v; ns.style.display = v === 'same' ? '' : 'none'; g.fill(0); timers.forEach(clearTimeout); v === 'same' ? same() : draw(); }), U.btn('মুছে ফেলো', () => { g.fill(0); draw(); }), ns);
    ns.style.display = 'none'; ns.style.minWidth = '260px'; draw();
    return () => timers.forEach(clearTimeout);
  }
});
