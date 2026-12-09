// জাদুর বর্গ (九宫格) — প্রতিটি সারি, কলাম, কর্ণের যোগফল সমান
Lab.register({
  id: 'magic-square', order: 61, name: 'জাদুর বর্গ', en: 'Magic square', zh: '九宫格', cat: 'puzzle', grades: [3, 4, 5, 6],
  desc: 'সব দিকের যোগফল ১৫ বানাও',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="6" fill="#fff" stroke="#ae3ec9" stroke-width="3"/><path d="M23 6v52M41 6v52M6 23h52M6 41h52" stroke="#ae3ec9" stroke-width="2"/><g font-family="sans-serif" font-weight="800" font-size="12" text-anchor="middle" fill="#ae3ec9"><text x="14.5" y="19">2</text><text x="32" y="19">7</text><text x="49.5" y="19">6</text><text x="14.5" y="37">9</text><text x="32" y="37">5</text><text x="49.5" y="37">1</text><text x="14.5" y="54">4</text><text x="32" y="54">3</text><text x="49.5" y="54">8</text></g></svg>',
  help: '<p><b>কী শিখবে:</b> ১ থেকে ৯ — প্রতিটি একবার ব্যবহার করে এমনভাবে বসাও যেন প্রতিটি সারি, কলাম আর দুই কর্ণের যোগফল ১৫ হয়। প্রায় ৪০০০ বছর পুরনো চীনা ধাঁধা “লো শু”।</p><ul><li>নিচ থেকে একটা সংখ্যা বেছে ঘরে চাপো। ঘরে আবার চাপলে সংখ্যা উঠে যাবে।</li><li>পাশের ছোট সংখ্যাগুলো প্রতিটি সারি/কলামের এখনকার যোগফল দেখায়।</li><li>ইঙ্গিত: ৫ মাঝখানে বসাও!</li></ul>',
  mount(root, U) {
    let g = Array(9).fill(0), pick = 1;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 420 420" id="ms" style="max-width:460px"></svg><div class="box"><div class="hint">বসানোর সংখ্যা বাছো</div><div class="row" id="msP"></div><div class="row" id="msC"></div><p class="hint" id="msT"></p></div></div>';
    const svg = root.querySelector('#ms'), L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    function draw() {
      svg.innerHTML = '';
      g.forEach((v, i) => { const x = 40 + (i % 3) * 110, y = 40 + Math.floor(i / 3) * 110; const r = U.svg('rect', { x, y, width: 104, height: 104, rx: 14, fill: v ? '#f3d9fa' : 'var(--bg)', stroke: '#ae3ec9', 'stroke-width': 3, style: 'cursor:pointer' }, svg); r.onclick = () => put(i); if (v) { const t = U.svg('text', { x: x + 52, y: y + 70, 'text-anchor': 'middle', 'font-size': 56, 'font-weight': 800, fill: '#ae3ec9', 'pointer-events': 'none' }, svg); t.textContent = U.bn(v); } });
      L.forEach((l, k) => { const s = l.reduce((a, i) => a + g[i], 0), full = l.every(i => g[i]); const [x, y] = k < 3 ? [385, 98 + k * 110] : k < 6 ? [93 + (k - 3) * 110, 395] : k === 6 ? [385, 395] : [25, 395]; const t = U.svg('text', { x, y, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: full ? (s === 15 ? 'var(--ok,#2b8a3e)' : '#e03131') : 'var(--mute)' }, svg); t.textContent = U.bn(s); });
      const P = root.querySelector('#msP'); P.innerHTML = ''; for (let n = 1; n <= 9; n++) { const used = g.includes(n), b = U.el('button', { class: 'btn', style: `min-width:48px;font-size:22px;${n === pick ? 'background:#ae3ec9;color:#fff;border-color:#ae3ec9' : ''};${used ? 'opacity:.3' : ''}` }, U.bn(n)); b.onclick = () => { if (!used) { pick = n; Snd.play('click'); draw(); } }; P.appendChild(b); }
    }
    function put(i) { if (g[i]) { g[i] = 0; Snd.play('drop'); } else { if (g.includes(pick)) return; g[i] = pick; Snd.play('pop', .8 + pick * .05); const nx = [1, 2, 3, 4, 5, 6, 7, 8, 9].find(n => !g.includes(n)); if (nx) pick = nx; }
      draw(); if (g.every(Boolean)) { if (L.every(l => l.reduce((a, j) => a + g[j], 0) === 15)) U.win('জাদুর বর্গ সম্পূর্ণ!'); else U.bad('কিছু যোগফল ১৫ হয়নি — লাল সংখ্যাগুলো দেখো'); } }
    root.querySelector('#msC').append(U.btn('মুছে ফেলো', () => { g.fill(0); pick = 1; draw(); }), U.btn('ইঙ্গিত', () => { if (!g[4]) { g[4] = 5; } else { const sol = [2, 7, 6, 9, 5, 1, 4, 3, 8]; const i = g.findIndex((v, k) => v !== sol[k]); if (i >= 0) { const o = g.indexOf(sol[i]); if (o >= 0) g[o] = 0; g[i] = sol[i]; } } Snd.play('magic'); draw(); }));
    root.querySelector('#msT').textContent = 'কৌশল: জোড় সংখ্যা (২, ৪, ৬, ৮) কোণগুলোতে যায়।';
    draw();
  }
});
