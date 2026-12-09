// সংখ্যার স্লাইড ধাঁধা (数字华容道)
Lab.register({
  id: 'slide-puzzle', order: 60, name: 'সংখ্যা সরানো ধাঁধা', en: 'Slide puzzle', zh: '数字华容道', cat: 'puzzle', grades: [2, 3, 4, 5, 6],
  desc: 'টালি সরিয়ে ক্রমে সাজাও',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="8" fill="#ae3ec9"/><g fill="#fff"><rect x="9" y="9" width="14" height="14" rx="3"/><rect x="25" y="9" width="14" height="14" rx="3"/><rect x="41" y="9" width="14" height="14" rx="3"/><rect x="9" y="25" width="14" height="14" rx="3"/><rect x="25" y="25" width="14" height="14" rx="3"/><rect x="9" y="41" width="14" height="14" rx="3"/><rect x="25" y="41" width="14" height="14" rx="3"/><rect x="41" y="41" width="14" height="14" rx="3"/></g></svg>',
  help: '<p><b>কী শিখবে:</b> পরিকল্পনা আর ধৈর্য — মাথায় কয়েক চাল আগে ভাবা।</p><ul><li>ফাঁকা ঘরের পাশের টালিতে চাপ দিলে সেটা সরে যায় (তীর-চাবিও কাজ করে)।</li><li>১, ২, ৩ … ক্রমে সাজাও, ফাঁকা ঘর থাকবে শেষে। ৩×৩ দিয়ে শুরু করো।</li></ul>',
  mount(root, U) {
    let n = 3, b = [], moves = 0, t0, timer;
    root.innerHTML = '<div class="row" id="spC"></div><div class="row hint" style="font-size:17px"><span id="spM"></span><span id="spT"></span><span id="spB"></span></div><div id="spG" style="position:relative;width:min(100%,440px);aspect-ratio:1;background:#ae3ec9;border-radius:18px;margin:8px 0"></div>';
    const G = root.querySelector('#spG');
    const solved = () => b.every((v, i) => v === (i + 1) % (n * n));
    function shuffle() { b = Array.from({ length: n * n }, (_, i) => (i + 1) % (n * n)); let e = n * n - 1, prev = -1; for (let k = 0; k < 300 * n; k++) { const r = Math.floor(e / n), c = e % n, nb = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([y, x]) => y >= 0 && y < n && x >= 0 && x < n).map(([y, x]) => y * n + x).filter(i => i !== prev); const j = nb[Math.random() * nb.length | 0]; [b[e], b[j]] = [b[j], b[e]]; prev = e; e = j; } if (solved()) return shuffle(); moves = 0; t0 = Date.now(); clearInterval(timer); timer = setInterval(() => root.querySelector('#spT') && (root.querySelector('#spT').textContent = ' · সময় ' + U.bn(Math.floor((Date.now() - t0) / 1000)) + ' সে.'), 1000); build(); }
    function build() { G.innerHTML = ''; b.forEach((v, i) => { if (!v) return; const d = U.el('button', { 'data-v': v, style: `position:absolute;width:calc(${100 / n}% - 8px);height:calc(${100 / n}% - 8px);border:0;border-radius:12px;background:#fff;color:#ae3ec9;font-weight:800;font-size:clamp(22px,${16 / n}vw,46px);transition:left .15s,top .15s;box-shadow:0 4px 0 rgba(0,0,0,.2)` }, U.bn(v)); d.onclick = () => move(b.indexOf(v)); G.appendChild(d); }); place(); }
    function place() { b.forEach((v, i) => { if (!v) return; const d = G.querySelector(`[data-v="${v}"]`); d.style.left = `calc(${(i % n) * 100 / n}% + 4px)`; d.style.top = `calc(${Math.floor(i / n) * 100 / n}% + 4px)`; d.style.background = v === i + 1 ? '#ffe066' : '#fff'; }); root.querySelector('#spM').textContent = 'চাল: ' + U.bn(moves); const best = U.store.get('slide' + n); root.querySelector('#spB').textContent = best ? ' · সেরা: ' + U.bn(best) + ' চাল' : ''; }
    function move(i) { const e = b.indexOf(0), r = Math.floor(i / n), c = i % n, er = Math.floor(e / n), ec = e % n; if (Math.abs(r - er) + Math.abs(c - ec) !== 1) { Snd.play('drop', .7); return; } [b[i], b[e]] = [b[e], b[i]]; moves++; Snd.play('slide'); place(); if (solved()) { clearInterval(timer); const best = U.store.get('slide' + n); if (!best || moves < best) U.store.set('slide' + n, moves); setTimeout(() => U.win(U.bn(moves) + ' চালে সমাধান!'), 200); } }
    const key = e => { const k = { ArrowUp: n, ArrowDown: -n, ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (k === undefined) return; e.preventDefault(); const em = b.indexOf(0), j = em + k; if (j >= 0 && j < n * n && (Math.abs(k) === n || Math.floor(j / n) === Math.floor(em / n))) move(j); };
    addEventListener('keydown', key);
    root.querySelector('#spC').append(U.seg([['3', '৩×৩'], ['4', '৪×৪'], ['5', '৫×৫']], '3', v => { n = +v; shuffle(); }), U.btn('নতুন করে এলোমেলো', shuffle, 'pri'));
    shuffle();
    return () => { clearInterval(timer); removeEventListener('keydown', key); };
  }
});
