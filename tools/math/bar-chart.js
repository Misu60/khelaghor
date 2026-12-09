// ছক্কা ও দণ্ড লেখ (统计图) — ছক্কা চেলে তথ্য জমাও
Lab.register({
  id: 'bar-chart', order: 51, name: 'ছক্কা ও দণ্ড লেখ', en: 'Dice bar chart', zh: '条形统计图', cat: 'data', grades: [3, 4, 5, 6],
  desc: 'ছক্কা চালো, কোন সংখ্যা বেশি আসে?',
  icon: '<svg viewBox="0 0 64 64"><path d="M8 56h50" stroke="#1d2340" stroke-width="3"/><rect x="12" y="34" width="8" height="22" fill="#f08c00"/><rect x="24" y="20" width="8" height="36" fill="#f08c00"/><rect x="36" y="28" width="8" height="28" fill="#f08c00"/><rect x="40" y="6" width="18" height="18" rx="4" fill="#fff" stroke="#1d2340" stroke-width="2"/><circle cx="45" cy="11" r="2"/><circle cx="53" cy="19" r="2"/><circle cx="49" cy="15" r="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> তথ্য সংগ্রহ, দণ্ড লেখ আঁকা, আর সম্ভাবনা — অনেকবার চাললে প্রতিটি সংখ্যা প্রায় সমান বার আসে; দুই ছক্কার যোগফলে ৭ সবচেয়ে বেশি!</p><ul><li>“চালো” বা “১০০ বার” চাপো।</li><li>দুই ছক্কা মোডে যোগফলের লেখ পাহাড়ের মতো দেখায় কেন — ভেবে দেখো।</li></ul>',
  mount(root, U) {
    let two = false, cnt = {}, total = 0, timer;
    root.innerHTML = '<div class="row" id="bcC"></div><div class="col2"><svg class="fig" viewBox="0 0 560 360" id="bc"></svg><div class="box"><div id="bcD" style="font-size:64px;text-align:center;letter-spacing:8px">🎲</div><div id="bcI" class="hint" style="font-size:17px"></div></div></div>';
    const svg = root.querySelector('#bc'), faces = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    const keys = () => two ? [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [1, 2, 3, 4, 5, 6];
    function draw(hit) {
      svg.innerHTML = ''; const K = keys(), mx = Math.max(5, ...K.map(k => cnt[k] || 0)), w = 480 / K.length;
      U.svg('path', { d: 'M50 20V320H540', stroke: 'var(--ink)', 'stroke-width': 3, fill: 'none' }, svg);
      for (let g = 0; g <= 4; g++) { const yy = 320 - g * 70; U.svg('line', { x1: 50, x2: 540, y1: yy, y2: yy, stroke: 'var(--line)' }, svg); const t = U.svg('text', { x: 42, y: yy + 5, 'text-anchor': 'end', 'font-size': 13, fill: 'var(--mute)' }, svg); t.textContent = U.bn(Math.round(mx * g / 4)); }
      K.forEach((k, i) => { const n = cnt[k] || 0, h = n / mx * 280, x = 56 + i * w; U.svg('rect', { x: x + w * .12, y: 320 - h, width: w * .76, height: h, rx: 4, fill: k === hit ? '#e8590c' : '#f08c00', style: 'transition:all .2s' }, svg); const t = U.svg('text', { x: x + w / 2, y: 342, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: 'var(--ink)' }, svg); t.textContent = U.bn(k); if (n) { const tt = U.svg('text', { x: x + w / 2, y: 314 - h, 'text-anchor': 'middle', 'font-size': 13, fill: 'var(--ink)' }, svg); tt.textContent = U.bn(n); } });
      const best = K.reduce((b, k) => (cnt[k] || 0) > (cnt[b] || 0) ? k : b, K[0]);
      root.querySelector('#bcI').innerHTML = `মোট চাল: <b>${U.bn(total)}</b>${total ? `<br>সবচেয়ে বেশি এসেছে: <b>${U.bn(best)}</b> (${U.bn(cnt[best] || 0)} বার, ${U.bn(Math.round((cnt[best] || 0) / total * 100))}%)` : ''}`;
    }
    function roll(n, silent) { let hit; for (let i = 0; i < n; i++) { const a = U.rand(1, 6), b = U.rand(1, 6), k = two ? a + b : a; cnt[k] = (cnt[k] || 0) + 1; total++; hit = k; if (i === n - 1) root.querySelector('#bcD').textContent = two ? faces[a] + faces[b] : faces[a]; } if (!silent) Snd.play('pop', .9 + Math.random() * .3); draw(hit); }
    root.querySelector('#bcC').append(U.seg([['1', 'এক ছক্কা'], ['2', 'দুই ছক্কা (যোগফল)']], '1', m => { two = m === '2'; cnt = {}; total = 0; draw(); }), U.btn('🎲 চালো', () => { Snd.play('slide'); let k = 0; clearInterval(timer); timer = setInterval(() => { root.querySelector('#bcD').textContent = faces[U.rand(1, 6)] + (two ? faces[U.rand(1, 6)] : ''); if (++k > 6) { clearInterval(timer); roll(1); } }, 60); }, 'pri'), U.btn('১০০ বার', () => { let k = 0; clearInterval(timer); timer = setInterval(() => { roll(5, k % 2); if ((k += 5) >= 100) { clearInterval(timer); Snd.play('magic'); } }, 40); }), U.btn('মুছে ফেলো', () => { cnt = {}; total = 0; draw(); }));
    draw();
    return () => clearInterval(timer);
  }
});
