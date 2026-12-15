// ঘড়ি চেনা (认识时间) — কাঁটা টেনে সময় মেলাও
Lab.register({
  id: 'clock', order: 40, name: 'ঘড়ি চেনা', en: 'Telling time', zh: '认识时间', cat: 'measure', grades: [1, 2, 3],
  desc: 'কাঁটা ঘুরিয়ে সময় শেখো',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#fff" stroke="#0ca678" stroke-width="5"/><path d="M32 32V16M32 32l10 6" stroke="#1d2340" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="3" fill="#e03131"/></svg>',
  help: '<p><b>কী শিখবে:</b> ছোট কাঁটা ঘণ্টা, বড় কাঁটা মিনিট। বড় কাঁটা এক পাক ঘুরলে ছোট কাঁটা এক ঘর এগোয়।</p><ul><li>বড় কাঁটা (নীল) টেনে ঘোরাও — ছোট কাঁটাও সাথে ঘুরবে।</li><li>“ধাঁধা”: লেখা সময়ের সাথে ঘড়ি মেলাও (৫ মিনিটের ঘরে)।</li><li>দিনের কোন সময় (সকাল/দুপুর/বিকেল/রাত) সেটাও দেখাবে।</li></ul>',
  mount(root, U) {
    let m = 10 * 60 + 10, target = null;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 420 420" id="ck" style="max-width:480px;touch-action:none"></svg><div class="box"><div class="big" id="ckD"></div><div id="ckW" style="font-size:20px"></div><div class="row" id="ckC"></div><div id="ckQ"></div></div></div>';
    const svg = root.querySelector('#ck'), cx = 210, cy = 210;
    function draw() {
      svg.innerHTML = ''; U.svg('circle', { cx, cy, r: 196, fill: '#0ca678' }, svg); U.svg('circle', { cx, cy, r: 180, fill: 'var(--bg)' }, svg);
      for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 168 : 158; U.svg('line', { x1: cx + r1 * Math.sin(a), y1: cy - r1 * Math.cos(a), x2: cx + 176 * Math.sin(a), y2: cy - 176 * Math.cos(a), stroke: 'var(--ink)', 'stroke-width': i % 5 ? 2 : 4 }, svg); }
      for (let h = 1; h <= 12; h++) { const a = h * 30 * Math.PI / 180, t = U.svg('text', { x: cx + 132 * Math.sin(a), y: cy - 132 * Math.cos(a) + 12, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 800, fill: 'var(--ink)' }, svg); t.textContent = U.bn(h); }
      const mm = m % 60, hh = (m / 60) % 12, ma = mm * 6, ha = hh * 30;
      U.svg('line', { x1: cx, y1: cy, x2: cx + 90 * Math.sin(ha * Math.PI / 180), y2: cy - 90 * Math.cos(ha * Math.PI / 180), stroke: '#e03131', 'stroke-width': 12, 'stroke-linecap': 'round' }, svg);
      const mh = U.svg('line', { x1: cx, y1: cy, x2: cx + 150 * Math.sin(ma * Math.PI / 180), y2: cy - 150 * Math.cos(ma * Math.PI / 180), stroke: '#1c7ed6', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
      U.svg('circle', { cx: cx + 150 * Math.sin(ma * Math.PI / 180), cy: cy - 150 * Math.cos(ma * Math.PI / 180), r: 16, fill: '#1c7ed6', class: 'drag' }, svg);
      U.svg('circle', { cx, cy, r: 10, fill: 'var(--ink)' }, svg);
      const H = Math.floor(m / 60) % 24, h12 = H % 12 || 12, part = H < 4 ? 'রাত' : H < 6 ? 'ভোর' : H < 12 ? 'সকাল' : H < 15 ? 'দুপুর' : H < 18 ? 'বিকেল' : H < 20 ? 'সন্ধ্যা' : 'রাত';
      root.querySelector('#ckD').textContent = U.bn(String(h12)) + ':' + U.bn(String(mm).padStart(2, '0'));
      if (U.lang === 'en') { const nx = h12 % 12 + 1, ap = H < 12 ? 'am' : 'pm', ph = H < 5 ? 'at night' : H < 12 ? 'in the morning' : H < 17 ? 'in the afternoon' : H < 20 ? 'in the evening' : 'at night';
        root.querySelector('#ckW').innerHTML = `${h12}:${String(mm).padStart(2, '0')} ${ap} (${ph})${mm === 0 ? ` — ${h12} o’clock` : mm === 15 ? ` — quarter past ${h12}` : mm === 30 ? ` — half past ${h12}` : mm === 45 ? ` — quarter to ${nx}` : ''}<br><span class="hint">24-hour time: ${String(H).padStart(2, '0')}:${String(mm).padStart(2, '0')}</span>`; return; }
      root.querySelector('#ckW').innerHTML = `${part} ${U.words(h12)}টা ${mm ? U.words(mm) + ' মিনিট' : ''}${mm === 15 ? ' (সোয়া ' + U.words(h12) + 'টা)' : mm === 30 ? ' (সাড়ে ' + U.words(h12) + 'টা)' : mm === 45 ? ' (পৌনে ' + U.words(h12 % 12 + 1) + 'টা)' : ''}<br><span class="hint">২৪ ঘণ্টার হিসাবে ${U.bn(String(H).padStart(2, '0'))}:${U.bn(String(mm).padStart(2, '0'))}</span>`;
    }
    let lastA = null;
    U.drag(svg, { start(e) { const p = U.pt(svg, e); lastA = Math.atan2(p.x - cx, cy - p.y); }, move(e) { const p = U.pt(svg, e), a = Math.atan2(p.x - cx, cy - p.y); let d = a - lastA; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const dm = d * 30 / Math.PI; if (Math.abs(dm) >= 1) { const old = m; m = ((Math.round(m + dm)) % 1440 + 1440) % 1440; lastA = a; if (Math.floor(old / 5) !== Math.floor(m / 5)) Snd.play('tick'); draw(); } } });
    root.querySelector('#ckC').append(U.btn('এখনকার সময়', () => { const d = new Date(); m = d.getHours() * 60 + d.getMinutes(); Snd.play('magic'); draw(); }), U.btn('ধাঁধা', () => { target = U.rand(0, 143) * 10 % 1440; const q = root.querySelector('#ckQ'); const t = target, h = Math.floor(t / 60) % 12 || 12; q.innerHTML = `<p style="font-size:22px">ঘড়িতে দেখাও: <b>${U.bn(h)}:${U.bn(String(t % 60).padStart(2, '0'))}</b></p>`; q.append(U.btn('যাচাই', () => { (m % 720) === (t % 720) ? (U.good(), q.innerHTML = '') : U.bad(); }, 'pri')); }, 'pri'));
    draw();
  }
});
