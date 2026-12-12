// হ্যানয়ের টাওয়ার (汉诺塔) — পুনরাবৃত্তি (recursion) বোঝার সবচেয়ে সুন্দর ধাঁধা
Lab.register({
  id: 'hanoi', order: 89, name: 'হ্যানয়ের টাওয়ার', en: 'Tower of Hanoi', zh: '汉诺塔', cat: 'puzzle', grades: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  desc: 'বড় চাকতি কখনো ছোটটার ওপর নয় — কত কম চালে পারো?', descEn: 'Never a big disc on a small one — fewest moves?',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 56h56M14 20v36M32 20v36M50 20v36" stroke="#495057" stroke-width="3" stroke-linecap="round"/><rect x="4" y="48" width="20" height="7" rx="3" fill="#e03131"/><rect x="7" y="41" width="14" height="7" rx="3" fill="#f08c00"/><rect x="45" y="48" width="10" height="7" rx="3" fill="#2f9e44"/></svg>',
  help: '<p><b>কী শিখবে:</b> পরিকল্পনা, আর প্রোগ্রামিংয়ের গুরুত্বপূর্ণ ধারণা <b>রিকার্শন</b> (পুনরাবৃত্তি) — বড় সমস্যাকে একই রকম ছোট সমস্যায় ভাঙা।</p><ul><li>সব চাকতি বাম খুঁটি থেকে ডান খুঁটিতে নাও।</li><li>একবারে একটাই চাকতি, আর বড় চাকতি কখনো ছোটটার ওপরে রাখা যাবে না।</li><li>একটা খুঁটিতে চাপলে ওপরের চাকতি ওঠে, আরেক খুঁটিতে চাপলে সেখানে নামে।</li><li><b>সবচেয়ে কম চাল = ২ⁿ − ১।</b> ৩টা চাকতি → ৭ চাল, ৪টা → ১৫, ৫টা → ৩১।</li><li><b>রহস্য:</b> n-টা সরাতে: ওপরের (n−১)-টা মাঝে সরাও → সবচেয়ে বড়টা ডানে → (n−১)-টা আবার ডানে। “নিজে সমাধান দেখাও” চাপলে কম্পিউটার এভাবে করে দেখাবে।</li></ul>',
  helpEn: '<p>Planning, and <b>recursion</b> — a key programming idea: solve a big problem by solving smaller copies of it.</p><ul><li>Move every disc from the left peg to the right peg.</li><li>One disc at a time; never put a bigger disc on a smaller one.</li><li>Tap a peg to lift its top disc, tap another peg to drop it.</li><li><b>Fewest moves = 2ⁿ − 1</b>: 3 discs → 7, 4 → 15, 5 → 31.</li><li><b>Secret:</b> to move n discs, move the top n−1 to the middle, move the biggest to the right, then move the n−1 on top of it. “Auto-solve” shows exactly this.</li></ul>',
  mount(root, U) {
    const t = U.t, COL = ['#e03131', '#f08c00', '#fab005', '#2f9e44', '#1c7ed6', '#7048e8', '#d6336c']; let n = 3, P, held = null, moves = 0, auto = 0, from = -1;
    root.innerHTML = '<div id="hnN"></div><div class="box" id="hnQ" style="font-size:18px"></div><svg class="fig" viewBox="0 0 660 300" id="hn" style="max-width:760px;touch-action:none"></svg><div class="row" id="hnB" style="justify-content:center"></div>';
    const svg = root.querySelector('#hn');
    root.querySelector('#hnN').append(U.seg([3, 4, 5, 6, 7].map(k => [k, U.bn(k) + t('টা চাকতি', ' discs')]), 3, v => { n = +v; reset(); }));
    function reset() { auto++; P = [Array.from({ length: n }, (_, i) => n - i), [], []]; held = null; moves = 0; from = -1; draw(); }
    function draw() {
      const X = [120, 330, 540], dw = 180 / n;
      let h = `<rect x="10" y="262" width="640" height="16" rx="6" fill="#8d5a2b"/>` + X.map((x, i) => `<rect x="${x - 6}" y="70" width="12" height="194" rx="5" fill="#868e96"/><rect x="${x - 100}" y="60" width="200" height="220" fill="transparent" data-p="${i}"/><text x="${x}" y="296" text-anchor="middle" font-weight="800" fill="var(--mute)">${['A', 'B', 'C'][i]}</text>`).join('');
      P.forEach((s, i) => s.forEach((d, k) => { const w = 30 + d * dw; h += `<rect x="${X[i] - w / 2}" y="${248 - k * 22}" width="${w}" height="20" rx="9" fill="${COL[d - 1]}" stroke="#1d2340" stroke-width="1.5" pointer-events="none"/>`; }));
      if (held) { const w = 30 + held * dw, x = from >= 0 ? X[from] : 330; h += `<rect x="${x - w / 2}" y="22" width="${w}" height="20" rx="9" fill="${COL[held - 1]}" stroke="#1d2340" stroke-width="2" pointer-events="none" style="filter:drop-shadow(0 6px 4px rgba(0,0,0,.25))"/>`; }
      svg.innerHTML = h;
      const best = 2 ** n - 1; root.querySelector('#hnQ').innerHTML = `${t('চাল', 'Moves')}: <b style="font-size:24px">${U.bn(moves)}</b> · ${t('সবচেয়ে কম', 'Minimum')}: <b>${U.bn(best)}</b> = ২<sup>${U.bn(n)}</sup> − ১`.replace('২<sup>', U.lang === 'en' ? '2<sup>' : '২<sup>').replace(' − ১', U.lang === 'en' ? ' − 1' : ' − ১');
    }
    function move(a, b) { if (!P[a].length) return false; const d = P[a][P[a].length - 1]; if (P[b].length && P[b][P[b].length - 1] < d) return false; P[b].push(P[a].pop()); moves++; return true; }
    svg.addEventListener('pointerdown', e => {
      const r = e.target.closest('[data-p]'); if (!r) return; const i = +r.dataset.p; auto++;
      if (held === null) { if (!P[i].length) return; held = P[i].pop(); from = i; Snd.play('whoosh'); }
      else { if (P[i].length && P[i][P[i].length - 1] < held) { U.bad(t('বড় চাকতি ছোটটার ওপরে রাখা যায় না!', 'A bigger disc can’t go on a smaller one!')); return; }
        P[i].push(held); held = null; if (i !== from) moves++; from = -1; Snd.play('drop'); }
      draw(); done();
    });
    function done() { if (P[2].length === n && held === null) { const best = 2 ** n - 1; moves === best ? U.win(t(`নিখুঁত! মাত্র ${U.bn(best)} চালে!`, `Perfect! Only ${best} moves!`)) : U.good(t(`শেষ! ${U.bn(moves)} চাল — ${U.bn(best)} চালেও সম্ভব।`, `Done in ${moves} moves — ${best} is possible.`)); } }
    function solveAuto() {
      reset(); const my = ++auto, seq = []; const rec = (k, a, b, c) => { if (!k) return; rec(k - 1, a, c, b); seq.push([a, c]); rec(k - 1, b, a, c); }; rec(n, 0, 1, 2);
      const sp = Math.max(90, 600 - n * 70); let i = 0;
      const step = () => { if (my !== auto || !svg.isConnected || i >= seq.length) { if (i >= seq.length && my === auto) U.win(t('কম্পিউটার রিকার্শনে সমাধান করল!', 'Solved by recursion!')); return; } move(...seq[i++]); Snd.play('pop', 1 + (i % 7) / 10); draw(); setTimeout(step, sp); };
      setTimeout(step, 400);
    }
    root.querySelector('#hnB').append(U.btn(t('আবার শুরু', 'Restart'), reset), U.btn(t('▶ নিজে সমাধান দেখাও', '▶ Auto-solve'), solveAuto, 'pri'));
    reset();
  }
});
