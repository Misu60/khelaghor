// পেরেক বোর্ড (虚拟钉子板) — রাবার ব্যান্ড দিয়ে আকার বানাও, ক্ষেত্রফল ও পরিসীমা দেখো
Lab.register({
  id: 'geoboard', order: 30, name: 'পেরেক বোর্ড', en: 'Geoboard', zh: '虚拟钉子板', cat: 'geometry', grades: [2, 3, 4, 5],
  desc: 'রাবার ব্যান্ডে আকার বানাও',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="8" fill="#1c7ed6"/><g fill="#fff">' + [12, 25, 38, 51].map(y => [12, 25, 38, 51].map(x => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')).join('') + '</g><path d="M12 51L25 12L51 38Z" fill="rgba(250,176,5,.4)" stroke="#fab005" stroke-width="3" stroke-linejoin="round"/></svg>',
  help: '<p><b>কী শিখবে:</b> আকার, কোণ, বাহু; ঘর গুনে ক্ষেত্রফল, ধার মেপে পরিসীমা।</p><ul><li>পেরেকে একে একে চাপো — রাবার ব্যান্ড টান হবে। প্রথম পেরেকে আবার চাপলে আকার বন্ধ হবে।</li><li>“নতুন ব্যান্ড” দিয়ে অন্য রঙে আরেকটা আকার বানাও।</li><li>ক্ষেত্রফল ঘর-একক (□) হিসেবে দেখায়; আধা ঘরও গোনা হয়।</li></ul>',
  mount(root, U) {
    const N = 9, S = 50, O = 30, cols = ['#fab005', '#e03131', '#0ca678', '#d6336c', '#7048e8'];
    let bands = [{ pts: [], closed: false }], grid = true;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 460 460" id="gb" style="max-width:560px"></svg><div class="box"><div id="gbI" style="font-size:19px"></div><div class="row" id="gbC"></div><div id="gbQ"></div></div></div>';
    const svg = root.querySelector('#gb');
    const area = p => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
    const per = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + Math.hypot(a[0] - b[0], a[1] - b[1]); }, 0);
    const names = { 3: 'ত্রিভুজ', 4: 'চতুর্ভুজ', 5: 'পঞ্চভুজ', 6: 'ষড়ভুজ', 7: 'সপ্তভুজ', 8: 'অষ্টভুজ' };
    function quadName(p) { if (p.length !== 4) return ''; const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), s = [0, 1, 2, 3].map(i => d(p[i], p[(i + 1) % 4])), dot = i => { const a = p[i], b = p[(i + 1) % 4], c = p[(i + 2) % 4]; return (a[0] - b[0]) * (c[0] - b[0]) + (a[1] - b[1]) * (c[1] - b[1]); }; const right = [0, 1, 2, 3].every(i => Math.abs(dot(i)) < 1e-9), eq = s.every(x => Math.abs(x - s[0]) < 1e-9); return right && eq ? ' (বর্গ)' : right ? ' (আয়ত)' : eq ? ' (রম্বস)' : ''; }
    function draw() {
      svg.innerHTML = ''; U.svg('rect', { x: 0, y: 0, width: 460, height: 460, rx: 24, fill: '#1c7ed6' }, svg);
      if (grid) for (let i = 0; i < N; i++) { U.svg('path', { d: `M${O + i * S} ${O}V${O + 8 * S}M${O} ${O + i * S}H${O + 8 * S}`, stroke: 'rgba(255,255,255,.15)' }, svg); }
      bands.forEach((b, k) => { if (!b.pts.length) return; const d = b.pts.map((p, i) => (i ? 'L' : 'M') + (O + p[0] * S) + ' ' + (O + p[1] * S)).join(' ') + (b.closed ? 'Z' : ''); U.svg('path', { d, fill: b.closed ? cols[k % 5] + '55' : 'none', stroke: cols[k % 5], 'stroke-width': 7, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg); });
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = U.svg('circle', { cx: O + x * S, cy: O + y * S, r: 8, fill: '#fff', stroke: '#1d2340', 'stroke-width': 2, style: 'cursor:pointer' }, svg); c.onclick = () => peg(x, y); }
      const b = bands[bands.length - 1], I = root.querySelector('#gbI');
      I.innerHTML = bands.filter(b => b.closed).map((b, k) => `<div style="border-left:6px solid ${cols[bands.indexOf(b) % 5]};padding-left:8px;margin:6px 0"><b>${names[b.pts.length] || b.pts.length + 'ভুজ'}${quadName(b.pts)}</b><br>ক্ষেত্রফল: <b>${U.bn(area(b.pts))}</b> বর্গ-একক · পরিসীমা: <b>${U.bn(Math.round(per(b.pts) * 100) / 100)}</b> একক</div>`).join('') + (b.closed || !b.pts.length ? '<p class="hint">পেরেকে চাপ দিয়ে আকার বানাও।</p>' : `<p class="hint">${U.bn(b.pts.length)}টা কোণ — প্রথম পেরেকে চাপলে বন্ধ হবে।</p>`);
    }
    function peg(x, y) {
      let b = bands[bands.length - 1]; if (b.closed) { b = { pts: [], closed: false }; bands.push(b); }
      if (b.pts.length >= 3 && b.pts[0][0] === x && b.pts[0][1] === y) { b.closed = true; Snd.play('good'); U.toast('আকার তৈরি!'); }
      else if (!b.pts.some(p => p[0] === x && p[1] === y)) { b.pts.push([x, y]); Snd.play('pop', 0.8 + b.pts.length * .08); }
      draw();
    }
    root.querySelector('#gbC').append(U.btn('নতুন ব্যান্ড', () => { const b = bands[bands.length - 1]; if (b.pts.length) bands.push({ pts: [], closed: false }); draw(); }), U.btn('শেষটা মুছো', () => { const b = bands[bands.length - 1]; if (b.closed) b.closed = false; else b.pts.pop(); if (!b.pts.length && bands.length > 1) bands.pop(); Snd.play('drop'); draw(); }), U.btn('সব মুছো', () => { bands = [{ pts: [], closed: false }]; draw(); }),
      U.btn('চ্যালেঞ্জ', () => { const t = U.rand(2, 12); const q = root.querySelector('#gbQ'); q.innerHTML = `<p style="font-size:20px">ক্ষেত্রফল <b>${U.bn(t)}</b> বর্গ-একক — এমন একটা আকার বানাও!</p>`; q.append(U.btn('যাচাই', () => { const done = bands.filter(b => b.closed); done.some(b => area(b.pts) === t) ? (U.good(), q.innerHTML = '') : U.bad(done.length ? 'ক্ষেত্রফল এখন ' + U.bn(area(done[done.length - 1].pts)) : 'আগে আকার বন্ধ করো'); }, 'pri')); }, 'pri'));
    draw();
  }
});
