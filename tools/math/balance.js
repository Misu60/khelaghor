// দাঁড়িপাল্লা (有趣平衡) — সমীকরণের ধারণা: দুই পাশ সমান রাখো
Lab.register({
  id: 'balance', order: 11, name: 'দাঁড়িপাল্লা', en: 'Balance scale', zh: '有趣平衡', cat: 'operation', grades: [1, 2, 3, 4, 5],
  desc: 'দুই পাশ সমান করো, অজানা ওজন বের করো',
  icon: '<svg viewBox="0 0 64 64"><path d="M32 10v44M14 56h36" stroke="#1d2340" stroke-width="4" stroke-linecap="round"/><path d="M8 18h48" stroke="#d6336c" stroke-width="4" stroke-linecap="round"/><path d="M8 18l-6 14h12zM56 18l-6 14h12z" fill="#fab005"/><rect x="3" y="26" width="8" height="6" fill="#1c7ed6"/></svg>',
  help: '<p><b>কী শিখবে:</b> “=” চিহ্নের আসল মানে — দুই পাশ সমান। এটাই বীজগণিতের শুরু।</p><ul><li>নিচের ওজনে চাপ দিয়ে বাঁ বা ডান পাল্লায় রাখো; পাল্লার ওপর ওজনে চাপ দিলে সরে যাবে।</li><li>“ধাঁধা” মোডে বাঁ পাশে একটা অজানা বাক্স (?) থাকবে — পাল্লা সমান করে বাক্সের ওজন বের করো।</li></ul>',
  mount(root, U) {
    let L = [], R = [], side = 'L', x = 0, puzzle = false, ang = 0, raf;
    root.innerHTML = '<svg class="fig" viewBox="0 0 640 360" id="bl"></svg><div class="row" id="blC"></div><div class="row" id="blW"></div><div class="big" id="blE" style="font-size:28px;text-align:center"></div><div id="blQ"></div>';
    const svg = root.querySelector('#bl'), sum = a => a.reduce((s, v) => s + (v === 'x' ? x : v), 0);
    function draw() {
      const target = U.clamp((sum(R) - sum(L)) * 2.2, -16, 16);
      cancelAnimationFrame(raf); const step = () => { ang += (target - ang) * .15; render(); if (Math.abs(target - ang) > .05) raf = requestAnimationFrame(step); else { ang = target; render(); } }; step();
      const fmt = a => a.length ? a.map(v => v === 'x' ? '?' : U.bn(v)).join(' + ') : '০';
      const eq = sum(L) === sum(R), sym = eq ? '=' : sum(L) > sum(R) ? '>' : '<';
      root.querySelector('#blE').innerHTML = `${fmt(L)} <span style="color:${eq ? 'var(--ok)' : '#d6336c'}">${sym}</span> ${fmt(R)}`;
    }
    function render() {
      svg.innerHTML = ''; const cx = 320, cy = 110, a = ang * Math.PI / 180, arm = 230;
      U.svg('path', { d: 'M300 340 L340 340 L326 110 L314 110 Z', fill: '#1d2340' }, svg); U.svg('rect', { x: 240, y: 336, width: 160, height: 14, rx: 6, fill: '#1d2340' }, svg);
      const g = U.svg('g', { transform: `rotate(${ang} ${cx} ${cy})` }, svg); U.svg('rect', { x: cx - arm, y: cy - 6, width: arm * 2, height: 12, rx: 6, fill: '#d6336c' }, g);
      U.svg('circle', { cx, cy, r: 12, fill: '#fab005' }, svg);
      [[L, -1, 'L'], [R, 1, 'R']].forEach(([arr, s, k]) => {
        const px = cx + s * arm * Math.cos(a), py = cy + s * arm * Math.sin(a);
        U.svg('path', { d: `M${px} ${py} L${px - 70} ${py + 110} M${px} ${py} L${px + 70} ${py + 110}`, stroke: 'var(--mute)', 'stroke-width': 2 }, svg);
        U.svg('path', { d: `M${px - 90} ${py + 110} Q${px} ${py + 150} ${px + 90} ${py + 110} Z`, fill: '#fab005' }, svg);
        arr.forEach((v, i) => { const w = v === 'x' ? 50 : 22 + Math.min(v, 10) * 3, bx = px - 80 + (i % 4) * 42, by = py + 106 - Math.floor(i / 4) * 44 - w * .8; const gg = U.svg('g', { style: 'cursor:pointer' }, svg);
          U.svg('rect', { x: bx, y: by, width: 40, height: w * .8, rx: 6, fill: v === 'x' ? '#7048e8' : '#1c7ed6' }, gg); const t = U.svg('text', { x: bx + 20, y: by + w * .4 + 7, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#fff' }, gg); t.textContent = v === 'x' ? '?' : U.bn(v);
          gg.onclick = () => { if (v === 'x') return; arr.splice(i, 1); Snd.play('drop'); draw(); }; });
      });
    }
    const W = root.querySelector('#blW');
    root.querySelector('#blC').append(U.seg([['L', 'বাঁ পাল্লায় রাখো'], ['R', 'ডান পাল্লায় রাখো']], 'L', v => side = v), U.btn('খালি করো', () => { L = puzzle ? ['x'] : []; R = []; draw(); }), U.btn('ধাঁধা', () => { puzzle = true; x = U.rand(2, 12); L = ['x', U.rand(1, 5)]; R = []; draw(); const q = root.querySelector('#blQ'); q.innerHTML = '<p class="hint">ডান পাল্লায় ওজন রেখে সমান করো, তারপর ? কত লেখো।</p>'; U.ask(q, '? =', x, () => { L = L.map(v => v === 'x' ? x : v); puzzle = false; draw(); q.innerHTML = ''; }); }, 'pri'));
    [1, 2, 3, 5, 10].forEach(v => W.append(U.btn('⚖ ' + U.bn(v), () => { const arr = side === 'L' ? L : R; if (arr.length >= 8) { U.bad('পাল্লা ভর্তি!'); return; } arr.push(v); Snd.play('pop'); const was = sum(L) === sum(R); draw(); if (sum(L) === sum(R) && L.length && R.length) { Snd.play('good'); U.toast('সমান! =', 'good'); } })));
    draw();
    return () => cancelAnimationFrame(raf);
  }
});
