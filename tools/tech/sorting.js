// সাজানোর অ্যালগরিদম — বাবল, সিলেকশন, ইনসারশন, মার্জ, কুইক — শব্দ আর রঙে
Lab.register({
  id: 'sorting', order: 430, name: 'সাজানোর দৌড়', en: 'Sorting algorithms', zh: '排序算法', cat: 'coding', grades: [7, 8, 9, 10, 11, 12, 13],
  desc: '৫টা অ্যালগরিদম দেখো, শোনো, তুলনা করো',
  icon: '<svg viewBox="0 0 64 64"><g fill="#0b7285"><rect x="4" y="40" width="8" height="18" rx="2"/><rect x="15" y="32" width="8" height="26" rx="2"/><rect x="26" y="24" width="8" height="34" rx="2" fill="#e8590c"/><rect x="37" y="16" width="8" height="42" rx="2" fill="#e8590c"/><rect x="48" y="6" width="8" height="52" rx="2"/></g></svg>',
  help: '<p><b>কী শিখবে:</b> কম্পিউটার কীভাবে তালিকা সাজায় আর কেন কিছু পদ্ধতি অনেক দ্রুত।</p><ul><li>দণ্ডের উচ্চতা = সংখ্যা। <b style="color:#e8590c">কমলা</b> = তুলনা হচ্ছে, <b style="color:#e03131">লাল</b> = জায়গা বদল, <b style="color:#2b8a3e">সবুজ</b> = ঠিক জায়গায়।</li><li>প্রতিটি তুলনায় একটা সুর বাজে — দণ্ড যত লম্বা, সুর তত উঁচু।</li><li><b>বাবল/সিলেকশন/ইনসারশন:</b> প্রায় n² ধাপ (ধীর)। <b>মার্জ/কুইক:</b> প্রায় n·log n (দ্রুত)।</li><li><b>নিজে করো:</b> “আমি সাজাবো” মোডে পাশাপাশি দুটো দণ্ডে চাপ দিয়ে বদলাও — কম ধাপে পারো?</li></ul>',
  mount(root, U) {
    let n = 24, arr = [], algo = 'bubble', steps = [], si = 0, speed = 30, raf, playing = false, acc = 0, cmp = 0, swp = 0, hl = {}, done = new Set(), last = 0, mine = null;
    const NAMES = { bubble: 'বাবল', selection: 'সিলেকশন', insertion: 'ইনসারশন', merge: 'মার্জ', quick: 'কুইক' };
    root.innerHTML = '<div class="row" id="soM"></div><div class="row" id="soC"></div><svg class="fig" viewBox="0 0 600 300" id="so"></svg><div class="box" id="soI"></div>';
    const svg = root.querySelector('#so');
    function fresh() { arr = U.shuffle(Array.from({ length: n }, (_, i) => i + 1)); reset(); }
    function reset() { steps = record(algo, arr.slice()); si = 0; cmp = swp = 0; hl = {}; done = new Set(); playing = false; draw(); info(); }
    function record(a, x) { const S = [], c = (i, j) => S.push(['c', i, j]), w = (i, j) => { S.push(['s', i, j]); [x[i], x[j]] = [x[j], x[i]]; }, st = (i, v) => { S.push(['w', i, v]); x[i] = v; }, d = i => S.push(['d', i]);
      if (a === 'bubble') { for (let i = 0; i < x.length; i++) { for (let j = 0; j < x.length - i - 1; j++) { c(j, j + 1); if (x[j] > x[j + 1]) w(j, j + 1); } d(x.length - i - 1); } }
      if (a === 'selection') { for (let i = 0; i < x.length; i++) { let m = i; for (let j = i + 1; j < x.length; j++) { c(m, j); if (x[j] < x[m]) m = j; } if (m !== i) w(i, m); d(i); } }
      if (a === 'insertion') { for (let i = 1; i < x.length; i++) { let j = i; while (j > 0) { c(j - 1, j); if (x[j - 1] > x[j]) { w(j - 1, j); j--; } else break; } } for (let i = 0; i < x.length; i++) d(i); }
      if (a === 'merge') { const ms = (l, r) => { if (r - l < 1) return; const m = (l + r) >> 1; ms(l, m); ms(m + 1, r); const L = x.slice(l, m + 1), R = x.slice(m + 1, r + 1); let i = 0, j = 0, k = l; while (i < L.length && j < R.length) { c(l + i, m + 1 + j); st(k++, L[i] <= R[j] ? L[i++] : R[j++]); } while (i < L.length) st(k++, L[i++]); while (j < R.length) st(k++, R[j++]); }; ms(0, x.length - 1); for (let i = 0; i < x.length; i++) d(i); }
      if (a === 'quick') { const qs = (l, r) => { if (l >= r) { if (l === r) d(l); return; } const p = x[r]; let i = l; for (let j = l; j < r; j++) { c(j, r); if (x[j] < p) { if (i !== j) w(i, j); i++; } } if (i !== r) w(i, r); d(i); qs(l, i - 1); qs(i + 1, r); }; qs(0, x.length - 1); }
      return S; }
    function apply(s) { hl = {}; if (s[0] === 'c') { cmp++; hl[s[1]] = hl[s[2]] = '#e8590c'; Snd.play('tick', 0.5 + arr[s[2]] / n * 1.5); }
      if (s[0] === 's') { swp++; [arr[s[1]], arr[s[2]]] = [arr[s[2]], arr[s[1]]]; hl[s[1]] = hl[s[2]] = '#e03131'; }
      if (s[0] === 'w') { swp++; arr[s[1]] = s[2]; hl[s[1]] = '#e03131'; Snd.play('tick', 0.5 + s[2] / n * 1.5); }
      if (s[0] === 'd') done.add(s[1]); }
    function draw() { svg.innerHTML = ''; const w = 600 / n;
      arr.forEach((v, i) => { const h = v / n * 270; const r = U.svg('rect', { x: i * w + 1, y: 290 - h, width: w - 2, height: h, rx: 3, fill: hl[i] || (done.has(i) ? '#2b8a3e' : mine && mine.sel === i ? '#7048e8' : '#0b7285'), style: 'transition:y .08s,height .08s' }, svg); r.dataset.i = i; if (n <= 16) { const t = U.svg('text', { x: i * w + w / 2, y: 285 - h, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: 'var(--ink)' }, svg); t.textContent = U.bn(v); } }); }
    function info() { root.querySelector('#soI').innerHTML = mine ? `<b>তোমার ধাপ: ${U.bn(mine.moves)}</b> <span class="hint">পাশাপাশি দুটো দণ্ডে পরপর চাপ দিলে বদল হবে। বাবল সর্ট লাগত ${U.bn(record('bubble', arr.slice()).filter(s => s[0] === 's').length)} বদল।</span>` : `<div class="kv"><span>অ্যালগরিদম</span><b>${NAMES[algo]} সর্ট</b><span>তুলনা</span><b style="color:#e8590c">${U.bn(cmp)}</b><span>বদল/লেখা</span><b style="color:#e03131">${U.bn(swp)}</b><span>ধাপ</span><b>${U.bn(si)} / ${U.bn(steps.length)}</b><span>জটিলতা</span><b>${['merge', 'quick'].includes(algo) ? 'O(n log n) ⚡' : 'O(n²) 🐢'}</b></div>`; }
    function loop(now) { if (!svg.isConnected) return; if (playing) { acc += (now - last) * speed / 300; while (acc >= 1 && si < steps.length) { apply(steps[si++]); acc--; } draw(); info(); if (si >= steps.length) { playing = false; hl = {}; draw(); U.win(); } } last = now; raf = requestAnimationFrame(loop); }
    svg.onclick = e => { if (!mine) return; const r = e.target.closest('rect'); if (!r) return; const i = +r.dataset.i; if (mine.sel == null) { mine.sel = i; Snd.play('pop'); } else { if (Math.abs(mine.sel - i) === 1) { [arr[i], arr[mine.sel]] = [arr[mine.sel], arr[i]]; mine.moves++; Snd.play('slide'); } else Snd.play('bad'); mine.sel = null; } draw(); info(); if (arr.every((v, k) => !k || arr[k - 1] <= v)) { arr.forEach((_, k) => done.add(k)); draw(); U.win('সাজানো শেষ! ' + U.bn(mine.moves) + ' ধাপে'); } };
    root.querySelector('#soM').append(U.seg(Object.entries(NAMES).map(([k, v]) => [k, v]).concat([['me', '🙋 আমি সাজাবো']]), algo, v => { if (v === 'me') { mine = { sel: null, moves: 0 }; n = 8; fresh(); return; } mine = null; algo = v; if (n < 12) n = 24; reset(); }));
    root.querySelector('#soC').append(U.btn('▶ চালাও / থামাও', () => { if (mine) return; if (si >= steps.length) reset(); playing = !playing; }, 'pri'), U.btn('⏭ এক ধাপ', () => { if (!mine && si < steps.length) { apply(steps[si++]); draw(); info(); } }), U.btn('🔀 এলোমেলো', () => { if (mine) mine.moves = 0; fresh(); }), U.slider('সংখ্যা', 8, 60, n, 1, v => { n = v; fresh(); }), U.slider('গতি', 1, 100, speed, 1, v => speed = v));
    fresh(); raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }
});
