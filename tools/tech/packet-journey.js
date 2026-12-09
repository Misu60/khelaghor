// প্যাকেটের যাত্রা — ব্রাউজারে ঠিকানা লিখলে কী ঘটে: DNS → TCP → HTTPS → উত্তর
Lab.register({
  id: 'packet-journey', order: 460, name: 'প্যাকেটের যাত্রা', en: 'How the internet works', zh: '数据包之旅', cat: 'network', grades: [6, 7, 8, 9, 10, 11, 12, 13],
  desc: 'ওয়েবসাইট খুললে ভেতরে কী হয় — ধাপে ধাপে',
  icon: '<svg viewBox="0 0 64 64"><rect x="2" y="22" width="16" height="20" rx="3" fill="#0b7285"/><rect x="46" y="18" width="16" height="28" rx="3" fill="#495057"/><path d="M18 32H46" stroke="#adb5bd" stroke-width="3" stroke-dasharray="4 4"/><rect x="26" y="26" width="12" height="12" rx="2" fill="#fab005"/></svg>',
  help: '<p><b>কী শিখবে:</b> তুমি <code>example.com</code> লিখে এন্টার চাপলে এক সেকেন্ডের কম সময়ে এত কিছু ঘটে:</p><ol><li><b>DNS:</b> নাম → IP ঠিকানা (যেমন ফোনবুকে নাম দেখে নম্বর)।</li><li><b>TCP হ্যান্ডশেক:</b> SYN → SYN-ACK → ACK — “শুনছো? শুনছি! ঠিক আছে।”</li><li><b>TLS:</b> তালা লাগানো — এরপর সব কথা এনক্রিপ্টেড (🔒 https)।</li><li><b>HTTP:</b> “GET /” অনুরোধ, সার্ভার পাঠায় “200 OK” আর পেজ।</li><li>বড় ডেটা ছোট ছোট <b>প্যাকেটে</b> ভাগ হয়, রাউটার ঘুরে ঘুরে যায়, ওপারে আবার জোড়া লাগে।</li></ol><p>“প্যাকেট হারাও” চালু করলে দেখবে TCP হারানো প্যাকেট আবার পাঠায়।</p>',
  mount(root, U) {
    const N = { pc: [60, 170, '💻', 'তোমার ফোন/পিসি'], rt: [190, 90, '📶', 'ওয়াইফাই রাউটার'], isp: [310, 170, '🏢', 'ISP'], dns: [310, 50, '📖', 'DNS সার্ভার'], ix: [430, 90, '🌐', 'ইন্টারনেট রাউটার'], sv: [540, 170, '🖥️', 'example.com সার্ভার'] };
    const STEPS = [
      ['DNS প্রশ্ন', 'example.com-এর IP কত?', ['pc', 'rt', 'isp', 'dns'], '#7048e8'], ['DNS উত্তর', 'IP = 93.184.215.14', ['dns', 'isp', 'rt', 'pc'], '#7048e8'],
      ['TCP: SYN', '“হ্যালো, কথা বলতে চাই”', ['pc', 'rt', 'isp', 'ix', 'sv'], '#1c7ed6'], ['TCP: SYN-ACK', '“হ্যালো, শুনছি!”', ['sv', 'ix', 'isp', 'rt', 'pc'], '#1c7ed6'], ['TCP: ACK', '“ঠিক আছে, শুরু করি”', ['pc', 'rt', 'isp', 'ix', 'sv'], '#1c7ed6'],
      ['TLS 🔒', 'চাবি বিনিময় — এখন থেকে গোপন', ['pc', 'rt', 'isp', 'ix', 'sv'], '#2b8a3e'], ['HTTP GET /', 'পেজটা দাও (এনক্রিপ্টেড)', ['pc', 'rt', 'isp', 'ix', 'sv'], '#e8590c'],
      ['200 OK', 'এই নাও HTML পেজ (৩টা প্যাকেটে)', ['sv', 'ix', 'isp', 'rt', 'pc'], '#e8590c', 3]];
    let k = -1, auto = false, lose = false, anim = null, raf, ms = 0, log = [];
    root.innerHTML = '<div class="row" id="pjC"></div><svg class="fig" viewBox="0 0 600 260" id="pj"></svg><div class="box" id="pjI" style="font-size:18px"></div><div id="pjL" class="hint" style="font-family:monospace;font-size:13px"></div>';
    const svg = root.querySelector('#pj');
    function draw() { svg.innerHTML = ''; const E = [['pc', 'rt'], ['rt', 'isp'], ['isp', 'dns'], ['isp', 'ix'], ['ix', 'sv']];
      E.forEach(([a, b]) => U.svg('line', { x1: N[a][0], y1: N[a][1], x2: N[b][0], y2: N[b][1], stroke: 'var(--line)', 'stroke-width': 6, 'stroke-linecap': 'round' }, svg));
      Object.values(N).forEach(([x, y, e, n]) => { U.svg('circle', { cx: x, cy: y, r: 30, fill: 'var(--bg)', stroke: 'var(--line)', 'stroke-width': 3 }, svg); const t = U.svg('text', { x, y: y + 11, 'text-anchor': 'middle', 'font-size': 30 }, svg); t.textContent = e; const l = U.svg('text', { x, y: y + 50, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: 'var(--mute)' }, svg); l.textContent = n; });
      if (anim) anim.pk.forEach(p => { if (p.t < 0 || p.done) return; const path = anim.path, seg = Math.min(path.length - 2, Math.floor(p.t)), f = p.t - seg; const A = N[path[seg]], B = N[path[seg + 1]]; const x = A[0] + (B[0] - A[0]) * f, y = A[1] + (B[1] - A[1]) * f;
        if (p.lost) { const t = U.svg('text', { x, y: y + 8, 'text-anchor': 'middle', 'font-size': 24 }, svg); t.textContent = '💥'; return; }
        U.svg('rect', { x: x - 16, y: y - 12, width: 32, height: 24, rx: 5, fill: anim.c, stroke: '#fff', 'stroke-width': 2 }, svg); if (k >= 5) { const t = U.svg('text', { x, y: y + 6, 'text-anchor': 'middle', 'font-size': 14 }, svg); t.textContent = '🔒'; } }); }
    function step() { if (anim) return; k++; if (k >= STEPS.length) { U.win('পেজ লোড হয়েছে! মোট ' + U.bn(Math.round(ms)) + ' মিলিসেকেন্ড'); auto = false; return; }
      const [n, d, path, c, cnt] = STEPS[k]; const pk = Array.from({ length: cnt || 1 }, (_, i) => ({ t: -i * .6, lost: false, tries: 0, done: false }));
      if (lose && cnt) pk[1].willLose = true;
      anim = { path, c, pk }; Snd.play('whoosh');
      root.querySelector('#pjI').innerHTML = `<b style="color:${c}">ধাপ ${U.bn(k + 1)}/${U.bn(STEPS.length)}: ${n}</b> — ${d}`; log.push(`${N[path[0]][3]} → ${N[path[path.length - 1]][3]}: ${n}`); root.querySelector('#pjL').innerHTML = log.map(U.esc).join('<br>'); }
    let last = 0;
    function loop(now) { if (!svg.isConnected) return; const dt = Math.min(50, now - last); last = now;
      if (anim) { ms += dt * .25; anim.pk.forEach(p => { if (p.done) return; if (p.lost) { p.lt = (p.lt || 0) + dt; if (p.lt > 700) { p.lost = false; p.willLose = false; p.t = 0; Snd.play('pop'); root.querySelector('#pjI').innerHTML += '<br>⚠️ একটা প্যাকেট হারিয়েছে — TCP আবার পাঠাচ্ছে!'; } return; }
          p.t += dt / 300; if (p.willLose && p.t > 2.5) { p.lost = true; p.lt = 0; Snd.play('bad'); } if (p.t >= anim.path.length - 1) { p.done = true; Snd.play('tick', 1.4); } });
        if (anim.pk.every(p => p.done)) { anim = null; Snd.play('good'); if (auto) setTimeout(() => svg.isConnected && step(), 400); } }
      draw(); raf = requestAnimationFrame(loop); }
    const lb = U.el('label', { class: 'row', style: 'gap:6px' }, '<input type="checkbox"> প্যাকেট হারাও');
    lb.querySelector('input').onchange = e => lose = e.target.checked;
    root.querySelector('#pjC').append(U.btn('▶ পুরো যাত্রা', () => { k = -1; ms = 0; log = []; anim = null; auto = true; step(); }, 'pri'), U.btn('⏭ এক ধাপ', () => { auto = false; step(); }), U.btn('↺', () => { k = -1; ms = 0; log = []; anim = null; root.querySelector('#pjI').innerHTML = 'ব্রাউজারে <b>https://example.com</b> লিখে এন্টার চাপা হলো…'; root.querySelector('#pjL').innerHTML = ''; }), lb);
    root.querySelector('#pjI').innerHTML = 'ব্রাউজারে <b>https://example.com</b> লিখে এন্টার চাপা হলো… “পুরো যাত্রা” চাপো।';
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }
});
