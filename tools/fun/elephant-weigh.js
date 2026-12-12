// হাতির ওজন মাপো (曹冲称象) — নৌকার পানির দাগ দিয়ে সমান ওজন খোঁজা
Lab.register({
  id: 'elephant-weigh', order: 72, name: 'হাতির ওজন মাপো', en: 'Weigh the elephant', zh: '曹冲称象', cat: 'problem', grades: [1, 2, 3, 4],
  desc: 'নৌকা যতটা ডোবে, পাথর দিয়ে ততটা ডোবাও', descEn: 'Sink the boat to the same mark with stones',
  icon: '<svg viewBox="0 0 64 64"><path d="M0 46h64v18H0z" fill="#74c0fc"/><path d="M6 40h52l-8 12H14z" fill="#8d5a2b"/><ellipse cx="32" cy="28" rx="14" ry="10" fill="#adb5bd"/><circle cx="44" cy="22" r="7" fill="#adb5bd"/><path d="M50 24q4 8 0 12" stroke="#868e96" stroke-width="3" fill="none"/><path d="M6 44h52" stroke="#e03131" stroke-width="2" stroke-dasharray="4 3"/></svg>',
  help: '<p><b>গল্প:</b> প্রায় ১৮০০ বছর আগে চীনে ছোট্ট ছেলে <b>ছাও ছোং</b> (曹冲) এক বিশাল হাতির ওজন মেপেছিল — অত বড় দাঁড়িপাল্লা ছিল না! হাতিকে নৌকায় তুলে পানির দাগ কেটে রাখল। তারপর হাতি নামিয়ে পাথর তুলল যতক্ষণ না নৌকা ঠিক ওই দাগ পর্যন্ত ডোবে। এবার পাথরগুলো আলাদা করে মাপলেই হাতির ওজন!</p><ul><li>প্রথমে “হাতি তোলো” চাপো — লাল দাগ পড়বে।</li><li>পাথরে চাপলে নৌকায় ওঠে, আবার চাপলে নামে। মোট ওজন ঠিক হাতির সমান হলে জিতবে।</li><li>এটাই <b>সমতা</b> আর <b>সমমান প্রতিস্থাপন</b> (等量代换) — বীজগণিতের প্রথম ধাপ।</li></ul>',
  helpEn: '<p><b>The story:</b> about 1800 years ago in China, a young boy named <b>Cao Chong</b> weighed a huge elephant without a giant scale. He put it on a boat and marked the water line, then took it off and loaded stones until the boat sank to the same mark. Weighing the stones gave the elephant’s weight.</p><ul><li>Press “Elephant on board” to mark the red line.</li><li>Tap stones to load or unload them. Make the total exactly equal to the elephant.</li><li>This is <b>equality</b> and <b>substitution</b> — the first idea of algebra.</li></ul>',
  mount(root, U) {
    const t = U.t; let E = 55, stones = [], on = new Set(), phase = 0, lvl = 1, depth = 0, want = 0, raf, mark = null;
    root.innerHTML = '<div id="ewL"></div><div class="box" id="ewQ" style="font-size:19px"></div><svg class="fig" viewBox="0 0 640 300" id="ew" style="max-width:720px"></svg><div class="row" id="ewS" style="justify-content:center"></div><div class="row" id="ewB"></div>';
    const svg = root.querySelector('#ew'), S = root.querySelector('#ewS');
    root.querySelector('#ewL').append(U.seg([[1, t('১০০-এর মধ্যে', 'Up to 100')], [2, t('১০০০-এর মধ্যে', 'Up to 1000')]], 1, v => { lvl = +v; newQ(); }));
    const sum = () => [...on].reduce((a, i) => a + stones[i], 0);
    const draftOf = w => 14 + w / (lvl === 1 ? 100 : 1000) * 70;
    function newQ() {
      const max = lvl === 1 ? 99 : 999, k = U.rand(2, lvl === 1 ? 3 : 4);
      E = U.rand(lvl === 1 ? 25 : 250, max);
      const cut = Array.from({ length: k - 1 }, () => U.rand(1, E - 1)).sort((a, b) => a - b), parts = [];
      let p = 0; cut.concat(E).forEach(c => { if (c - p > 0) parts.push(c - p); p = c; });
      const dec = []; while (parts.length + dec.length < 8) dec.push(U.rand(1, lvl === 1 ? 60 : 600));
      stones = U.shuffle(parts.concat(dec)); on = new Set(); phase = 0; mark = null; want = 0; draw(); list(); quest();
    }
    function quest() {
      const s = sum(), q = root.querySelector('#ewQ');
      if (phase === 0) q.innerHTML = t('হাতির ওজন কত? বড় দাঁড়িপাল্লা নেই! আগে হাতিকে নৌকায় তোলো।', 'How heavy is the elephant? No big scale! First put it on the boat.');
      else if (phase === 1) q.innerHTML = t('দাগ কাটা হলো। এবার হাতি নামাও।', 'Line marked. Now take the elephant off.');
      else q.innerHTML = `${t('পাথর তুলে নৌকাকে লাল দাগ পর্যন্ত ডোবাও।', 'Load stones until the boat reaches the red line.')}<div class="hint">${t('পাথরের মোট ওজন', 'Stones total')}: <b style="font-size:24px;color:${s === E ? 'var(--ok)' : s > E ? '#e03131' : 'var(--ink)'}">${U.bn(s)} kg</b> ${s > E ? t('— বেশি হয়ে গেছে, নৌকা দাগের নিচে!', '— too heavy, below the line!') : s === E ? '✓' : ''}</div>`;
    }
    function list() {
      S.innerHTML = phase < 2 ? '' : stones.map((w, i) => `<button class="btn ${on.has(i) ? 'pri' : ''}" data-i="${i}" style="border-radius:50%;width:64px;height:64px;padding:0;font-weight:800">${U.bn(w)}<br><small>kg</small></button>`).join('');
    }
    S.addEventListener('click', e => {
      const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i;
      on.has(i) ? (on.delete(i), Snd.play('pop')) : (on.add(i), Snd.play('drop'));
      want = draftOf(sum()); list(); quest(); anim();
      if (sum() === E) setTimeout(() => { if (!svg.isConnected) return; U.win(t(`হাতির ওজন ${U.bn(E)} kg — ঠিক ছাও ছোংয়ের মতো!`, `The elephant weighs ${E} kg — just like Cao Chong!`)); Snd.play('water'); }, 700);
    });
    function hull(d) {
      const top = 170 + d - 40, bot = 170 + d + 26;
      return `<path d="M120 ${top}h400l-50 ${bot - top}H170z" fill="#8d5a2b" stroke="#5c3a1a" stroke-width="3"/><path d="M120 ${top}h400" stroke="#5c3a1a" stroke-width="6"/>`;
    }
    function elephant(x, y) { return `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="-40" rx="62" ry="40" fill="#adb5bd" stroke="#495057" stroke-width="2"/><circle cx="58" cy="-62" r="28" fill="#adb5bd" stroke="#495057" stroke-width="2"/><ellipse cx="44" cy="-62" rx="14" ry="22" fill="#ced4da" stroke="#495057" stroke-width="2"/><circle cx="68" cy="-68" r="3.5"/><path d="M82 -54q16 24 4 46" stroke="#495057" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-40 -6v10M-16 -4v8M18 -4v8M40 -6v10" stroke="#495057" stroke-width="14" stroke-linecap="round"/></g>`; }
    function draw() {
      const top = 170 + depth - 40;
      let h = `<rect x="0" y="0" width="640" height="300" fill="#e7f5ff"/>`;
      h += hull(depth);
      if (phase === 0 || (phase === 1 && want > 0)) h += elephant(320, top);
      else { let x = 150, y = top; [...on].forEach((i, k) => { const r = 10 + Math.sqrt(stones[i] / (lvl === 1 ? 1 : 10)) * 2.2; h += `<circle cx="${x + r}" cy="${y - r}" r="${r}" fill="#868e96" stroke="#495057" stroke-width="2"/><text x="${x + r}" y="${y - r + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${U.bn(stones[i])}</text>`; x += 2 * r + 4; if (x > 470) { x = 150; y -= 40; } }); }
      h += `<rect x="0" y="170" width="640" height="130" fill="#4dabf7" opacity=".75"/><path d="M0 170q20-6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`;
      if (mark != null) { const my = 170 + depth - mark; h += `<path d="M150 ${my} h340" stroke="#e03131" stroke-width="3" stroke-dasharray="8 5"/><text x="498" y="${my + 5}" font-weight="800" fill="#e03131" font-size="14">${t('দাগ', 'mark')}</text>`; }
      svg.innerHTML = h;
    }
    function anim() { cancelAnimationFrame(raf); const step = () => { if (!svg.isConnected) return; depth += (want - depth) * .12; draw(); if (Math.abs(want - depth) > .3) raf = requestAnimationFrame(step); else { depth = want; draw(); } }; step(); }
    root.querySelector('#ewB').append(
      U.btn(t('১) হাতি তোলো', '1) Elephant on board'), () => { if (phase) return; want = draftOf(E); Snd.play('water'); anim(); setTimeout(() => { if (!svg.isConnected) return; mark = draftOf(E); phase = 1; Snd.play('magic'); draw(); quest(); }, 900); }, 'pri'),
      U.btn(t('২) হাতি নামাও', '2) Elephant off'), () => { if (phase !== 1) return; phase = 2; want = 0; Snd.play('whoosh'); anim(); list(); quest(); }),
      U.btn(t('নতুন হাতি', 'New elephant'), newQ));
    newQ();
  }
});
