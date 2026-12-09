// সংকেত ল্যাব — সিজার চাকা, ফ্রিকোয়েন্সি দিয়ে ভাঙা, ভিজেনের, XOR, হ্যাশ
Lab.register({
  id: 'cipher-lab', order: 490, name: 'গোপন সংকেত ল্যাব', en: 'Cryptography lab', zh: '密码学实验室', cat: 'security', grades: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
  desc: 'সিজার চাকা ঘোরাও, কোড ভাঙো, হ্যাশ দেখো',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#c5f6fa" stroke="#0b7285" stroke-width="3"/><circle cx="32" cy="32" r="17" fill="#fff" stroke="#e8590c" stroke-width="3"/><text x="32" y="38" text-anchor="middle" font-weight="800" font-size="16" fill="#e8590c" font-family="monospace">A→D</text></svg>',
  help: '<p><b>কী শিখবে:</b> হাজার বছরের গোপন লেখার ইতিহাস থেকে আজকের ইন্টারনেট নিরাপত্তা।</p><ul><li><b>সিজার:</b> প্রতিটি অক্ষর k ঘর সরাও। চাকা ঘুরিয়ে দেখো। মাত্র ২৫টা চাবি — সহজে ভাঙে।</li><li><b>কোড ভাঙো:</b> ইংরেজিতে E, T, A সবচেয়ে বেশি আসে — বার চার্ট মিলিয়ে চাবি বের করো (ফ্রিকোয়েন্সি অ্যানালাইসিস, আল-কিন্দি, ৯ম শতক)।</li><li><b>ভিজেনের:</b> একটা শব্দ চাবি — প্রতিটি অক্ষর আলাদা ঘর সরে।</li><li><b>XOR:</b> কম্পিউটারের এনক্রিপশনের মূল — একই চাবি দিয়ে দুবার XOR করলে আগের লেখা ফেরত।</li><li><b>হ্যাশ (SHA-256):</b> এক অক্ষর বদলালে পুরো আঙুলের ছাপ বদলে যায় (avalanche)। পাসওয়ার্ড এভাবেই সংরক্ষণ হয়।</li></ul>',
  mount(root, U) {
    const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', EN = [8.2, 1.5, 2.8, 4.3, 12.7, 2.2, 2.0, 6.1, 7.0, .15, .77, 4.0, 2.4, 6.7, 7.5, 1.9, .095, 6.0, 6.3, 9.1, 2.8, .98, 2.4, .15, 2.0, .074];
    const caesar = (s, k) => s.toUpperCase().replace(/[A-Z]/g, c => AB[(AB.indexOf(c) + k + 26 * 9) % 26]);
    const MSGS = ['MEET ME AT THE LIBRARY AFTER SCHOOL TOMORROW', 'THE TREASURE IS HIDDEN UNDER THE OLD MANGO TREE NEAR THE RIVER', 'SECURITY IS NOT A PRODUCT BUT A PROCESS', 'ALWAYS CHECK THE ADDRESS BAR BEFORE TYPING YOUR PASSWORD', 'PRACTICE EVERY DAY AND YOU WILL BECOME AN EXPERT'];
    let mode = 'caesar', k = 3, rot = 3, raf;
    root.innerHTML = '<div class="row" id="ciM"></div><div id="ciB"></div>';
    function wheel(B) { B.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 320 320" id="ciW"></svg><div><textarea id="ciT" rows="3" style="width:100%;font-size:18px;padding:8px;border-radius:12px;border:2px solid var(--line);font-family:monospace">HELLO BANGLADESH</textarea><div id="ciS"></div><div class="box" style="font-family:monospace;font-size:20px;word-break:break-all" id="ciO"></div><div id="ciQ"></div></div></div>';
      const s = B.querySelector('#ciW');
      const draw = () => { if (!s.isConnected) return; rot += (k - rot) * .15; s.innerHTML = ''; U.svg('circle', { cx: 160, cy: 160, r: 150, fill: '#c5f6fa', stroke: '#0b7285', 'stroke-width': 3 }, s); U.svg('circle', { cx: 160, cy: 160, r: 105, fill: '#fff4e6', stroke: '#e8590c', 'stroke-width': 3 }, s);
        for (let i = 0; i < 26; i++) { const a = i / 26 * 2 * Math.PI - Math.PI / 2, a2 = (i - rot) / 26 * 2 * Math.PI - Math.PI / 2;
          const t = U.svg('text', { x: 160 + 128 * Math.cos(a), y: 166 + 128 * Math.sin(a), 'text-anchor': 'middle', 'font-weight': 800, 'font-size': 17, fill: '#0b7285', 'font-family': 'monospace' }, s); t.textContent = AB[i];
          const t2 = U.svg('text', { x: 160 + 84 * Math.cos(a2), y: 166 + 84 * Math.sin(a2), 'text-anchor': 'middle', 'font-weight': 800, 'font-size': 16, fill: '#e8590c', 'font-family': 'monospace' }, s); t2.textContent = AB[i]; }
        U.svg('path', { d: 'M160 4l-8 14h16z', fill: '#e03131' }, s); const c = U.svg('text', { x: 160, y: 172, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800 }, s); c.textContent = 'k = ' + U.bn(k);
        raf = requestAnimationFrame(draw); };
      const out = () => { B.querySelector('#ciO').innerHTML = `🔒 ${U.esc(caesar(B.querySelector('#ciT').value, k))}`; };
      // চাকার বাইরের অক্ষর = আসল, ভেতরের = সংকেত: ভেতরের চাকা উল্টো দিকে ঘুরিয়ে দেখাই A→(A+k)
      B.querySelector('#ciS').append(U.slider('চাবি k', 0, 25, k, 1, v => { k = v; Snd.play('tick', 0.7 + v / 30); out(); }));
      B.querySelector('#ciT').oninput = out; out(); cancelAnimationFrame(raf); draw();
      s.onclick = () => { k = (k + 1) % 26; const sl = B.querySelector('#ciS').firstChild; if (sl.set) sl.set(k); Snd.play('tick'); out(); }; }
    function crack(B) { const msg = MSGS[U.rand(0, MSGS.length - 1)], key = U.rand(1, 25), ct = caesar(msg, key); let g = 0;
      B.innerHTML = `<p>গুপ্তচরের ধরা পড়া বার্তা:</p><div class="box" style="font-family:monospace;font-size:20px;word-break:break-all">${ct}</div><svg class="fig" viewBox="0 0 600 220" id="ciF"></svg><div id="ciS"></div><div class="box" style="font-family:monospace;font-size:20px;word-break:break-all" id="ciO"></div>`;
      const cnt = Array(26).fill(0); ct.replace(/[A-Z]/g, c => cnt[AB.indexOf(c)]++); const tot = cnt.reduce((a, b) => a + b, 0);
      const draw = () => { const s = B.querySelector('#ciF'); s.innerHTML = ''; for (let i = 0; i < 26; i++) { const w = 600 / 26, h1 = cnt[(i + g) % 26] / tot * 100 * 12, h2 = EN[i] * 12;
          U.svg('rect', { x: i * w + 2, y: 190 - h2, width: w - 4, height: h2, fill: 'none', stroke: '#868e96', 'stroke-dasharray': '3 2', 'stroke-width': 2 }, s);
          U.svg('rect', { x: i * w + 5, y: 190 - h1, width: w - 10, height: h1, fill: '#0b7285', opacity: .8, style: 'transition:all .3s' }, s);
          const t = U.svg('text', { x: i * w + w / 2, y: 210, 'text-anchor': 'middle', 'font-size': 13, 'font-family': 'monospace', 'font-weight': 700 }, s); t.textContent = AB[i]; }
        const t = U.svg('text', { x: 10, y: 20, 'font-size': 13, fill: 'var(--mute)' }, s); t.textContent = 'নীল = বার্তার অক্ষর, ফাঁপা = সাধারণ ইংরেজি (E সবচেয়ে উঁচু)';
        const pt = caesar(ct, -g); B.querySelector('#ciO').textContent = pt;
        if (g === key) { U.win('কোড ভেঙেছো! চাবি = ' + U.bn(key)); B.querySelector('#ciO').style.color = '#2b8a3e'; B.append(U.btn('নতুন বার্তা', () => crack(B), 'pri')); } };
      B.querySelector('#ciS').append(U.slider('চাবি আন্দাজ (বার মিলাও)', 0, 25, 0, 1, v => { g = v; Snd.play('tick', 0.7 + v / 30); draw(); })); draw(); }
    function vig(B) { B.innerHTML = '<div class="row"><input id="vT" value="ATTACK AT DAWN" style="flex:2;font-size:18px;padding:8px;border-radius:10px;border:2px solid var(--line);font-family:monospace"><input id="vK" value="LEMON" style="flex:1;font-size:18px;padding:8px;border-radius:10px;border:2px solid var(--line);font-family:monospace"></div><div id="vO"></div>';
      const go = () => { const t = B.querySelector('#vT').value.toUpperCase(), kk = (B.querySelector('#vK').value.toUpperCase().replace(/[^A-Z]/g, '') || 'A'); let j = 0, rows = '';
        const cells = t.split('').map(c => { if (!/[A-Z]/.test(c)) return [c, '', c]; const s = kk[j++ % kk.length]; return [c, s, AB[(AB.indexOf(c) + AB.indexOf(s)) % 26]]; });
        rows = `<div style="display:flex;flex-wrap:wrap;gap:3px;font-family:monospace;font-size:18px;margin-top:10px">${cells.map(([a, b, c], i) => `<div style="text-align:center;min-width:28px;animation:pop .3s ${i * 40}ms both"><div>${U.esc(a)}</div><div style="color:#7048e8">${b ? '+' + b : '&nbsp;'}</div><div style="background:#0b7285;color:#fff;border-radius:6px;font-weight:800">${U.esc(c) || '&nbsp;'}</div></div>`).join('')}</div><p class="hint">চাবির প্রতিটি অক্ষর একটা সিজার শিফট (A=০, B=১…)। ৩০০ বছর একে “অভেদ্য সংকেত” বলা হত — চার্লস ব্যাবেজ আর কাসিস্কি শেষে ভাঙেন।</p>`;
        B.querySelector('#vO').innerHTML = rows; Snd.play('whoosh'); };
      B.querySelector('#vT').oninput = go; B.querySelector('#vK').oninput = go; go(); }
    function xor(B) { B.innerHTML = '<div class="row"><input id="xT" value="Hi!" maxlength="6" style="flex:1;font-size:20px;padding:8px;border-radius:10px;border:2px solid var(--line);font-family:monospace"><span>চাবি (০–২৫৫):</span><input id="xK" type="number" value="42" min="0" max="255" style="width:90px;font-size:20px;padding:8px;border-radius:10px;border:2px solid var(--line)"></div><div id="xO" style="font-family:monospace;overflow-x:auto"></div>';
      const go = () => { const t = B.querySelector('#xT').value, kk = U.clamp(+B.querySelector('#xK').value || 0, 0, 255); const b8 = n => n.toString(2).padStart(8, '0'), col = s => s.split('').map(c => `<span style="color:${c === '1' ? '#e8590c' : 'var(--mute)'}">${c}</span>`).join('');
        B.querySelector('#xO').innerHTML = `<table style="font-size:16px;border-collapse:collapse;margin-top:8px">${[...t].map(c => { const v = c.charCodeAt(0) & 255, e = v ^ kk; return `<tr><td>${U.esc(c)}</td><td>${col(b8(v))}</td><td>⊕</td><td>${col(b8(kk))}</td><td>=</td><td style="background:#e3fafc">${col(b8(e))}</td><td>→ ⊕ আবার →</td><td>${col(b8(e ^ kk))}</td><td><b>${U.esc(String.fromCharCode(e ^ kk))}</b> ✅</td></tr>`; }).join('')}</table><p class="hint">XOR নিয়ম: একই হলে ০, আলাদা হলে ১। একই চাবি দুবার → আসল লেখা ফেরত। চাবি যদি বার্তার সমান লম্বা আর সম্পূর্ণ এলোমেলো হয় (one-time pad) — গাণিতিকভাবে ভাঙা অসম্ভব!</p>`; Snd.play('pop'); };
      B.querySelector('#xT').oninput = go; B.querySelector('#xK').oninput = go; go(); }
    function hash(B) { B.innerHTML = '<input id="hT" value="khelaghor" style="width:100%;font-size:20px;padding:8px;border-radius:10px;border:2px solid var(--line);font-family:monospace"><div id="hO" style="margin-top:10px"></div><p class="hint">একটা অক্ষর বদলে দেখো — প্রায় অর্ধেক বিট বদলে যায়। হ্যাশ থেকে আসল লেখা ফেরত পাওয়া যায় না (একমুখী)। ওয়েবসাইট তোমার পাসওয়ার্ড নয়, তার হ্যাশ রাখে।</p>';
      let prev = null; const go = async () => { const t = B.querySelector('#hT').value; let h; try { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); h = [...new Uint8Array(d)]; } catch (e) { B.querySelector('#hO').textContent = 'এই ব্রাউজারে SHA-256 নেই (https বা localhost লাগে)।'; return; }
        const hex = h.map(x => x.toString(16).padStart(2, '0')).join(''); let diff = 0; const bits = h.map(x => x.toString(2).padStart(8, '0')).join('');
        const pb = prev ? prev.map(x => x.toString(2).padStart(8, '0')).join('') : bits; for (let i = 0; i < 256; i++) if (bits[i] !== pb[i]) diff++;
        B.querySelector('#hO').innerHTML = `<div style="font-family:monospace;font-size:15px;word-break:break-all;background:var(--bg);padding:8px;border-radius:10px">${hex}</div><div style="display:grid;grid-template-columns:repeat(32,1fr);gap:1px;margin-top:8px">${bits.split('').map((b, i) => `<i style="aspect-ratio:1;display:block;border-radius:2px;background:${b === '1' ? '#0b7285' : 'var(--line)'};outline:${b !== pb[i] ? '2px solid #e8590c' : 'none'}"></i>`).join('')}</div><p><b>${U.bn(diff)}</b> / ২৫৬ বিট বদলেছে ${prev ? (diff > 100 ? '🌊 অ্যাভাল্যাঞ্চ!' : '') : ''}</p>`; prev = h; Snd.play(diff > 100 ? 'whoosh' : 'tick'); };
      B.querySelector('#hT').oninput = go; go(); }
    root.querySelector('#ciM').append(U.seg([['caesar', '🎡 সিজার চাকা'], ['crack', '🕵️ কোড ভাঙো'], ['vig', '🔑 ভিজেনের'], ['xor', '⊕ XOR'], ['hash', '#️⃣ হ্যাশ']], mode, m => { mode = m; cancelAnimationFrame(raf); const B = root.querySelector('#ciB'); ({ caesar: wheel, crack, vig, xor, hash })[m](B); }));
    wheel(root.querySelector('#ciB'));
    return () => cancelAnimationFrame(raf);
  }
});
