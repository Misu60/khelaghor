// ত্রিকোণমিতির প্রয়োগ: উচ্চতা ও দূরত্ব
Lab.register({
  id: 'height-distance', order: 121, name: 'উচ্চতা ও দূরত্ব', en: 'Heights & distances', zh: '解直角三角形', cat: 'trig', grades: [9, 10],
  desc: 'উন্নতি কোণ দিয়ে গাছের উচ্চতা মাপো',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 56h56" stroke="#1d2340" stroke-width="3"/><path d="M48 56V22" stroke="#8d5a2b" stroke-width="4"/><circle cx="48" cy="18" r="10" fill="#2b8a3e"/><path d="M10 56L48 14" stroke="#5f3dc4" stroke-width="2" stroke-dasharray="4 3"/><circle cx="10" cy="52" r="3" fill="#e03131"/></svg>',
  help: '<p><b>কী শিখবে:</b> মাটিতে দাঁড়িয়ে গাছের মাথার দিকে তাকালে যে কোণ হয় সেটা <b>উন্নতি কোণ</b>। গাছের উচ্চতা = দূরত্ব × tan(উন্নতি কোণ)।</p><ul><li>গাছ থেকে দূরত্ব আর উন্নতি কোণ বদলাও।</li><li>“প্রশ্ন” চাপলে ৩০°, ৪৫°, ৬০°-এর পাঠ্যবইয়ের মতো অঙ্ক আসবে।</li></ul>',
  mount(root, U) {
    let d = 20, th = 45;
    root.innerHTML = '<div id="hdS"></div><div class="col2"><svg class="fig" viewBox="0 0 620 420" id="hd"></svg><div class="box" id="hdI" style="font-size:18px"></div></div><div id="hdQ"></div>';
    const svg = root.querySelector('#hd');
    root.querySelector('#hdS').append(U.slider('দূরত্ব (মিটার)', 5, 50, d, 1, v => { d = v; draw(); }), U.slider('উন্নতি কোণ θ', 5, 80, th, 1, v => { th = v; draw(); }, v => U.bn(v) + '°'));
    function draw() {
      const h = d * Math.tan(th * Math.PI / 180), k = Math.min(440 / d, 330 / Math.max(h, 1)), gx = 80, gy = 380, tx = gx + d * k, ty = gy - h * k;
      svg.innerHTML = `<rect x="0" y="0" width="620" height="${gy}" fill="#e7f5ff"/><rect x="0" y="${gy}" width="620" height="40" fill="#8ce99a"/>`;
      U.svg('rect', { x: tx - 7, y: Math.max(ty, 10) + 20, width: 14, height: gy - Math.max(ty, 10) - 20, fill: '#8d5a2b' }, svg);
      U.svg('ellipse', { cx: tx, cy: Math.max(ty, 10) + 30, rx: 40, ry: 42, fill: '#2b8a3e' }, svg); U.svg('circle', { cx: tx, cy: ty, r: 6, fill: '#e03131' }, svg);
      U.svg('path', { d: `M${gx - 8} ${gy}v-22`, stroke: 'var(--ink)', 'stroke-width': 3 }, svg); U.svg('circle', { cx: gx - 8, cy: gy - 28, r: 7, fill: 'var(--ink)' }, svg);
      U.svg('line', { x1: gx, y1: gy, x2: tx, y2: ty, stroke: '#5f3dc4', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, svg);
      U.svg('line', { x1: gx, y1: gy - 2, x2: tx, y2: gy - 2, stroke: '#1c7ed6', 'stroke-width': 4 }, svg); U.svg('line', { x1: tx + 50, y1: gy, x2: tx + 50, y2: ty, stroke: '#e03131', 'stroke-width': 3 }, svg);
      const r = 60, a = th * Math.PI / 180; U.svg('path', { d: `M${gx + r} ${gy}A${r} ${r} 0 0 0 ${gx + r * Math.cos(a)} ${gy - r * Math.sin(a)}`, fill: 'none', stroke: '#5f3dc4', 'stroke-width': 3 }, svg);
      const T = (x, y, s, c) => { const e = U.svg('text', { x, y, 'font-size': 17, 'font-weight': 800, fill: c, 'text-anchor': 'middle' }, svg); e.textContent = s; };
      T(gx + r + 26, gy - 12, U.bn(th) + '°', '#5f3dc4'); T((gx + tx) / 2, gy + 26, U.bn(d) + ' মি', '#1c7ed6'); T(tx + 50, (gy + ty) / 2, 'h = ?', '#e03131');
      root.querySelector('#hdI').innerHTML = `<div class="formula">tan θ = লম্ব / ভূমি = h / d</div><p>h = d × tan θ<br>= ${U.bn(d)} × tan ${U.bn(th)}°<br>= ${U.bn(d)} × ${U.num(Math.tan(a), 3)}<br>= <b style="font-size:24px;color:#e03131">${U.num(h, 2)} মিটার</b></p><p class="hint">চোখের উচ্চতা ধরা হয়নি; বাস্তবে সেটাও যোগ করতে হয়।</p>`;
    }
    root.querySelector('#hdS').append(U.btn('প্রশ্ন', () => { const A = [[30, '১/√৩', 1 / Math.sqrt(3)], [45, '১', 1], [60, '√৩', Math.sqrt(3)]][U.rand(0, 2)], dd = [10, 15, 20, 30][U.rand(0, 3)], ans = Math.round(dd * A[2] * 100) / 100; const q = root.querySelector('#hdQ'); q.innerHTML = ''; U.ask(q, `একটা মিনার থেকে ${U.bn(dd)} মিটার দূরে দাঁড়ালে মিনারের চূড়ার উন্নতি কোণ ${U.bn(A[0])}° (tan ${U.bn(A[0])}° = ${A[1]})। মিনারের উচ্চতা কত মিটার? (দুই দশমিক পর্যন্ত)`, ans, () => { q.innerHTML = ''; d = dd; th = A[0]; root.querySelectorAll('#hdS input')[0].value = dd; root.querySelectorAll('#hdS input')[1].value = A[0]; draw(); }); }, 'pri'));
    draw();
  }
});
