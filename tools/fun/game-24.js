// ২৪-এর খেলা (24点) — চারটা সংখ্যা আর + − × ÷ দিয়ে ২৪ বানাও
Lab.register({
  id: 'game-24', order: 85, name: '২৪-এর খেলা', en: 'Make 24', zh: '24点', cat: 'puzzle', grades: [3, 4, 5, 6, 7, 8, 9, 10],
  desc: 'চারটা সংখ্যা একবার করে ব্যবহার করে ২৪ বানাও', descEn: 'Use all four numbers once to make 24',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="8" width="24" height="32" rx="4" fill="#fff" stroke="#e03131" stroke-width="3"/><rect x="36" y="24" width="24" height="32" rx="4" fill="#fff" stroke="#1c7ed6" stroke-width="3"/><text x="16" y="31" text-anchor="middle" font-weight="800" font-size="16" fill="#e03131">6</text><text x="48" y="47" text-anchor="middle" font-weight="800" font-size="16" fill="#1c7ed6">4</text><text x="32" y="62" text-anchor="middle" font-weight="900" font-size="12" fill="#2b8a3e">=24</text></svg>',
  help: '<p><b>কী শিখবে:</b> মাথায় হিসাব, যোগ-বিয়োগ-গুণ-ভাগের সম্পর্ক, আর বিভিন্ন পথে চিন্তা করা। চীনে খুব জনপ্রিয় তাস-খেলা।</p><ul><li>একটা সংখ্যা চাপো → একটা চিহ্ন চাপো → আরেকটা সংখ্যা চাপো। দুটো মিলে নতুন কার্ড হবে।</li><li>শেষে একটা কার্ড থাকবে — সেটা ২৪ হলে জিতবে।</li><li>কৌশল: ২৪ = ৩ × ৮ = ৪ × ৬ = ২ × ১২ = ২০ + ৪। আগে ভাবো কোন জোড়া বানানো যায়।</li><li>“ছোটদের মোড”-এ লক্ষ্য ১০।</li></ul>',
  helpEn: '<p>A popular card game in China that builds mental arithmetic and flexible thinking.</p><ul><li>Tap a number → an operator → another number. They merge into a new card.</li><li>When one card is left, it must be 24.</li><li>Tip: 24 = 3×8 = 4×6 = 2×12 = 20+4. Look for a pair you can build.</li><li>Kids’ mode uses 10 as the target.</li></ul>',
  mount(root, U) {
    const t = U.t; let goal = 24, cards = [], hist = [], sel = null, op = null, solved = 0, start = [];
    root.innerHTML = '<div id="g4M"></div><div class="box" id="g4Q" style="font-size:19px;text-align:center"></div><div class="row" id="g4C" style="justify-content:center;gap:12px;min-height:130px"></div><div class="row" id="g4O" style="justify-content:center"></div><div class="row" id="g4B" style="justify-content:center"></div><div class="box" id="g4H" hidden></div>';
    const C = root.querySelector('#g4C');
    root.querySelector('#g4M').append(U.seg([[24, t('২৪ বানাও', 'Make 24')], [10, t('ছোটদের: ১০ বানাও', 'Kids: make 10')]], 24, v => { goal = +v; newQ(); }));
    const fr = (n, d = 1) => { const g = (a, b) => b ? g(b, a % b) : Math.abs(a); const k = g(n, d) || 1; return d < 0 ? { n: -n / k, d: -d / k } : { n: n / k, d: d / k }; };
    const calc = (x, o, y) => o === '+' ? fr(x.n * y.d + y.n * x.d, x.d * y.d) : o === '-' ? fr(x.n * y.d - y.n * x.d, x.d * y.d) : o === '*' ? fr(x.n * y.n, x.d * y.d) : y.n === 0 ? null : fr(x.n * y.d, x.d * y.n);
    const show = f => (f.n < 0 ? '−' : '') + U.bn(Math.abs(f.n)) + (f.d !== 1 ? '/' + U.bn(f.d) : '');
    const SY = { '+': '+', '-': '−', '*': '×', '/': '÷' };
    function solve(arr) { // arr: [{v:fr, e:'str'}]
      if (arr.length === 1) return arr[0].v.d === 1 && arr[0].v.n === goal ? arr[0].e : null;
      for (let i = 0; i < arr.length; i++) for (let j = 0; j < arr.length; j++) if (i !== j) for (const o of ['+', '-', '*', '/']) {
        if ((o === '+' || o === '*') && i > j) continue; const v = calc(arr[i].v, o, arr[j].v); if (!v) continue;
        const rest = arr.filter((_, k) => k !== i && k !== j); const r = solve(rest.concat({ v, e: `(${arr[i].e} ${SY[o]} ${arr[j].e})` })); if (r) return r;
      }
      return null;
    }
    function newQ() {
      let n; do { n = Array.from({ length: 4 }, () => U.rand(1, goal === 10 ? 6 : 10)); } while (!solve(n.map(x => ({ v: fr(x), e: U.bn(x) }))));
      start = n; cards = n.map((x, i) => ({ v: fr(x), id: i })); hist = []; sel = op = null; root.querySelector('#g4H').hidden = true; Snd.play('whoosh'); draw();
    }
    function draw() {
      root.querySelector('#g4Q').innerHTML = `${t('লক্ষ্য', 'Target')}: <b style="font-size:30px;color:#2b8a3e">${U.bn(goal)}</b> <span class="hint">· ${t('সমাধান', 'Solved')}: ${U.bn(solved)}</span>`;
      C.innerHTML = cards.map((c, i) => `<button class="card24 ${sel === i ? 'on' : ''}" data-i="${i}" style="animation:pop .35s">${show(c.v)}</button>`).join('');
      root.querySelectorAll('#g4O [data-o]').forEach(b => b.classList.toggle('pri', b.dataset.o === op));
    }
    C.addEventListener('click', e => {
      const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i;
      if (sel === null || op === null) { sel = sel === i ? null : i; Snd.play('pop'); return draw(); }
      if (i === sel) { sel = null; op = null; return draw(); }
      const v = calc(cards[sel].v, op, cards[i].v);
      if (!v) { U.bad(t('শূন্য দিয়ে ভাগ করা যায় না!', 'You can’t divide by zero!')); op = null; return draw(); }
      hist.push(cards.slice()); const nc = cards.filter((_, k) => k !== sel && k !== i); nc.push({ v }); cards = nc; sel = cards.length - 1; op = null; Snd.play('magic'); draw();
      if (cards.length === 1) {
        if (v.d === 1 && v.n === goal) { solved++; U.win(t(`${U.bn(goal)} হয়েছে!`, `You made ${goal}!`)); setTimeout(() => C.isConnected && newQ(), 1600); }
        else { U.bad(t(`${show(v)} হলো, ${U.bn(goal)} নয়। পেছনে যাও বা আবার শুরু করো।`, `That’s ${show(v)}, not ${goal}. Undo or restart.`)); }
      }
    });
    root.querySelector('#g4O').innerHTML = ['+', '-', '*', '/'].map(o => `<button class="btn" data-o="${o}" style="font-size:26px;min-width:64px">${SY[o]}</button>`).join('');
    root.querySelector('#g4O').addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (!b) return; if (sel === null) return U.toast(t('আগে একটা সংখ্যা চাপো', 'Tap a number first')); op = b.dataset.o; Snd.play('click'); draw(); });
    root.querySelector('#g4B').append(
      U.btn(t('↶ পেছনে', '↶ Undo'), () => { if (hist.length) { cards = hist.pop(); sel = op = null; Snd.play('slide'); draw(); } }),
      U.btn(t('আবার শুরু', 'Restart'), () => { cards = start.map((x, i) => ({ v: fr(x), id: i })); hist = []; sel = op = null; draw(); }),
      U.btn(t('সমাধান দেখাও', 'Show a solution'), () => { const H = root.querySelector('#g4H'); H.hidden = false; H.innerHTML = `<p class="formula" style="text-align:center">${solve(start.map(x => ({ v: fr(x), e: U.bn(x) }))).replace(/^\((.*)\)$/, '$1')} = ${U.bn(goal)}</p><p class="hint">${t('আরও অন্য উপায়ও থাকতে পারে — খুঁজে দেখো!', 'There may be other ways too — try to find one!')}</p>`; Snd.play('magic'); }),
      U.btn(t('নতুন সংখ্যা', 'New numbers'), newQ, 'pri'));
    newQ();
  }
});
