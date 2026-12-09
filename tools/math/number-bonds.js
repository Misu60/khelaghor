// ভাঙা ও জোড়া (分与合) — একটা সংখ্যাকে দুই ভাগে ভাঙা
Lab.register({
  id: 'number-bonds', order: 2, name: 'ভাঙা ও জোড়া', en: 'Number bonds', zh: '分与合', cat: 'number', grades: [1, 2],
  desc: 'একটা সংখ্যা কত রকমে দুই ভাগ হয়',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="14" r="10" fill="#e8590c"/><circle cx="14" cy="48" r="10" fill="#1c7ed6"/><circle cx="50" cy="48" r="10" fill="#0ca678"/><path d="M27 22L18 39M37 22l9 17" stroke="#1d2340" stroke-width="3"/><g fill="#fff" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif"><text x="32" y="18">7</text><text x="14" y="52">3</text><text x="50" y="52">4</text></g></svg>',
  help: '<p><b>কী শিখবে:</b> ৭ = ৩ + ৪ = ২ + ৫ … একটা সংখ্যার সব জোড়া। এটা যোগ-বিয়োগের ভিত্তি।</p><ul><li>উপরের স্লাইডারে মোট সংখ্যা বাছো।</li><li>মাঝের দাগটা টেনে বা বলে চাপ দিয়ে ভাগ বদলাও।</li><li>“প্রশ্ন” চাপলে একটা ভাগ লুকিয়ে যাবে — খুঁজে বের করো।</li></ul>',
  mount(root, U) {
    let n = 7, a = 3, hide = false;
    root.innerHTML = '<div id="nbS"></div><svg class="fig" viewBox="0 0 640 380" id="nb"></svg><div class="row" id="nbC"></div><div id="nbAll" class="hint" style="font-size:18px"></div><div id="nbQ"></div>';
    const svg = root.querySelector('#nb');
    root.querySelector('#nbS').append(U.slider('মোট সংখ্যা', 2, 20, n, 1, v => { n = v; a = Math.min(a, n); hide = false; draw(); }));
    function node(x, y, r, txt, col) { U.svg('circle', { cx: x, cy: y, r, fill: col }, svg); const t = U.svg('text', { x, y: y + 12, 'text-anchor': 'middle', 'font-size': 36, 'font-weight': 800, fill: '#fff' }, svg); t.textContent = txt; }
    function draw() {
      svg.innerHTML = ''; const b = n - a;
      U.svg('path', { d: 'M320 82 L150 182 M320 82 L490 182', stroke: 'var(--ink)', 'stroke-width': 4 }, svg);
      node(320, 60, 40, U.bn(n), '#e8590c'); node(150, 200, 40, U.bn(a), '#1c7ed6'); node(490, 200, 40, hide ? '?' : U.bn(b), '#0ca678');
      const w = Math.min(28, 560 / n), x0 = 320 - (n * w + 30) / 2;
      for (let i = 0; i < n; i++) { const left = i < a, x = x0 + i * w + (left ? 0 : 30) + w / 2; const c = U.svg('circle', { cx: x, cy: 320, r: w / 2 - 2, fill: left ? '#1c7ed6' : '#0ca678', style: 'cursor:pointer;transition:cx .25s' }, svg); c.onclick = () => { a = i < a ? i : i + 1; Snd.play('slide'); hide = false; draw(); }; }
      const dx = x0 + a * w + 15; const bar = U.svg('rect', { x: dx - 6, y: 280, width: 12, height: 80, rx: 6, fill: '#e8590c', class: 'drag' }, svg);
      U.drag(bar, { move(e) { const p = U.pt(svg, e); const na = U.clamp(Math.round((p.x - x0 - 15) / w), 0, n); if (na !== a) { a = na; Snd.play('tick'); draw(); } } });
      root.querySelector('#nbAll').innerHTML = hide ? '' : `${U.bn(n)} = <b style="color:#1c7ed6">${U.bn(a)}</b> + <b style="color:#0ca678">${U.bn(b)}</b>`;
    }
    root.querySelector('#nbC').append(U.btn('সব জোড়া দেখাও', () => { const L = []; for (let i = 0; i <= n; i++) L.push(U.bn(i) + '+' + U.bn(n - i)); root.querySelector('#nbAll').innerHTML = `<b>${U.bn(n)}</b> = ` + L.join(' · '); Snd.play('magic'); }), U.btn('প্রশ্ন', () => { n = U.rand(5, 15); a = U.rand(1, n - 1); hide = true; root.querySelector('#nbS input').value = n; root.querySelector('#nbS b').textContent = U.bn(n); draw(); const q = root.querySelector('#nbQ'); q.innerHTML = ''; U.ask(q, `${U.bn(n)} = ${U.bn(a)} + ?`, n - a, () => { hide = false; draw(); q.innerHTML = ''; }); }, 'pri'));
    draw();
  }
});
