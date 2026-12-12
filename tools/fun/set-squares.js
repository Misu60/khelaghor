// সেট স্কয়ার দিয়ে কোণ (用三角尺画角) — ৩০°-৬০°-৯০° আর ৪৫°-৪৫°-৯০° জুড়ে নতুন কোণ
Lab.register({
  id: 'set-squares', order: 36, name: 'সেট স্কয়ারের কোণ', en: 'Set-square angles', zh: '三角尺拼角', cat: 'geometry', grades: [3, 4, 5, 6, 7],
  desc: 'দুটো সেট স্কয়ার জুড়ে বা বিয়োগ করে ১৫°, ৭৫°, ১০৫°… বানাও', descEn: 'Add or subtract two set squares to make 15°, 75°, 105°…',
  icon: '<svg viewBox="0 0 64 64"><path d="M8 56V8l28 48z" fill="#74c0fc" stroke="#1971c2" stroke-width="2"/><path d="M30 56h28V28z" fill="#ffd43b" stroke="#e67700" stroke-width="2" opacity=".9"/><path d="M8 50h6v6" fill="none" stroke="#1d2340" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> জ্যামিতি বাক্সে দুটো সেট স্কয়ার থাকে — একটার কোণ <b>৩০°, ৬০°, ৯০°</b>, অন্যটার <b>৪৫°, ৪৫°, ৯০°</b>। দুটো পাশাপাশি রাখলে কোণ <b>যোগ</b> হয়, একটার ওপর আরেকটা রাখলে <b>বিয়োগ</b> হয়।</p><ul><li>নীল সেট স্কয়ার থেকে একটা কোণ, হলুদটা থেকে একটা কোণ বাছো, তারপর + বা − চাপো।</li><li>লাল দাগের কোণটা লক্ষ্যের সমান হলে জিতবে।</li><li>যেমন ১৫° = ৪৫° − ৩০°, ১০৫° = ৬০° + ৪৫°।</li></ul>',
  helpEn: '<p>A geometry box has two set squares: <b>30°-60°-90°</b> and <b>45°-45°-90°</b>. Put them side by side to <b>add</b> angles, or one on top of the other to <b>subtract</b>.</p><ul><li>Pick one angle from the blue square and one from the yellow square, then choose + or −.</li><li>Match the red angle to the target. For example 15° = 45° − 30°, 105° = 60° + 45°.</li></ul>',
  mount(root, U) {
    const t = U.t, TG = [15, 75, 105, 120, 135, 150]; let a = 30, b = 45, op = '+', goal = 75, done = 0;
    root.innerHTML = '<div class="box" id="ssQ" style="font-size:20px"></div><svg class="fig" viewBox="0 0 640 340" id="ss" style="max-width:720px"></svg><div class="row" id="ssA"></div><div class="row" id="ssB"></div><div class="row" id="ssO"></div><div class="row" id="ssC"></div><p class="hint" id="ssL"></p>';
    const svg = root.querySelector('#ss'), O = { x: 230, y: 300 }, R = Math.PI / 180;
    const P = (ang, r) => [O.x + r * Math.cos(ang * R), O.y - r * Math.sin(ang * R)];
    // কোণ α শীর্ষে রেখে সেট স্কয়ারের ত্রিভুজ: এক বাহু from দিকে, অন্য বাহু from+α (বা from−α) দিকে
    function tri(angle, from, dir, col, stroke) {
      let p1, p2;
      if (angle === 90) { p1 = P(from, 230); p2 = P(from + dir * 90, angle === 90 && col === '#74c0fc' ? 133 : 230); }
      else { const hyp = 250, adj = hyp * Math.cos(angle * R); p1 = P(from, adj); p2 = P(from + dir * angle, hyp); }
      return `<path d="M${O.x} ${O.y}L${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}z" fill="${col}" fill-opacity=".75" stroke="${stroke}" stroke-width="3"/>`;
    }
    function arc(f, to, r, col, lab) {
      const [x1, y1] = P(f, r), [x2, y2] = P(to, r), big = Math.abs(to - f) > 180 ? 1 : 0, mid = P((f + to) / 2, r + 22);
      return `<path d="M${x1} ${y1}A${r} ${r} 0 ${big} ${to > f ? 0 : 1} ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="4"/><text x="${mid[0]}" y="${mid[1] + 6}" text-anchor="middle" font-weight="800" font-size="20" fill="${col}">${lab}</text>`;
    }
    const res = () => op === '+' ? a + b : Math.abs(a - b);
    function draw() {
      let h = `<path d="M20 ${O.y}H620" stroke="var(--line)" stroke-width="2"/>`;
      if (op === '+') { h += tri(a, 0, 1, '#74c0fc', '#1971c2') + tri(b, a, 1, '#ffd43b', '#e67700'); }
      else { const big = Math.max(a, b), sm = Math.min(a, b); const bigIsA = a >= b; h += (bigIsA ? tri(a, 0, 1, '#74c0fc', '#1971c2') : tri(b, 0, 1, '#ffd43b', '#e67700')) + (bigIsA ? tri(b, 0, 1, '#ffd43b', '#e67700') : tri(a, 0, 1, '#74c0fc', '#1971c2')); void big; void sm; }
      const r = res(), from = op === '+' ? 0 : Math.min(a, b), to = op === '+' ? r : Math.max(a, b);
      if (r > 0 && r <= 180) h += arc(from, to, 60, '#e03131', U.bn(r) + '°') + `<path d="M${O.x} ${O.y}L${P(from, 290).join(' ')}M${O.x} ${O.y}L${P(to, 290).join(' ')}" stroke="#e03131" stroke-width="3" stroke-dasharray="7 5"/>`;
      h += `<circle cx="${O.x}" cy="${O.y}" r="6" fill="#1d2340"/>`;
      svg.innerHTML = h;
      root.querySelector('#ssQ').innerHTML = `${t('লক্ষ্য', 'Target')}: <b style="font-size:28px;color:var(--c)">${U.bn(goal)}°</b> &nbsp; ${t('তোমার কোণ', 'Your angle')}: <b style="color:#e03131">${U.bn(a)}° ${op === '+' ? '+' : '−'} ${U.bn(b)}° = ${U.bn(r)}°</b><div class="hint">${t('সমাধান হয়েছে', 'Solved')}: ${U.bn(done)} / ${U.bn(TG.length)}</div>`;
    }
    function check() { draw(); if (res() === goal) { done++; draw(); U.good(t(`${U.bn(a)}° ${op === '+' ? '+' : '−'} ${U.bn(b)}° = ${U.bn(goal)}° ✓`, `${a}° ${op === '+' ? '+' : '−'} ${b}° = ${goal}° ✓`)); if (done >= TG.length) U.win(t('সব কোণ বানিয়ে ফেলেছ!', 'You made every angle!')); setTimeout(() => { if (svg.isConnected) { goal = TG[done % TG.length]; draw(); } }, 1200); } }
    root.querySelector('#ssA').append(U.el('b', null, t('নীল (৩০-৬০-৯০):', 'Blue (30-60-90):')), U.seg([[30, '৩০°'], [60, '৬০°'], [90, '৯০°']].map(([v, l]) => [v, U.lang === 'en' ? v + '°' : l]), 30, v => { a = +v; Snd.play('slide'); check(); }));
    root.querySelector('#ssB').append(U.el('b', null, t('হলুদ (৪৫-৪৫-৯০):', 'Yellow (45-45-90):')), U.seg([[45, U.lang === 'en' ? '45°' : '৪৫°'], [90, U.lang === 'en' ? '90°' : '৯০°']], 45, v => { b = +v; Snd.play('slide'); check(); }));
    root.querySelector('#ssO').append(U.el('b', null, t('কীভাবে রাখবে:', 'Placement:')), U.seg([['+', t('পাশাপাশি (+)', 'Side by side (+)')], ['-', t('ওপরে-নিচে (−)', 'Overlap (−)')]], '+', v => { op = v; Snd.play('whoosh'); check(); }));
    root.querySelector('#ssC').append(U.btn(t('পরের লক্ষ্য', 'Next target'), () => { goal = TG[(TG.indexOf(goal) + 1) % TG.length]; draw(); }), U.btn(t('সব সম্ভাব্য কোণ', 'All possible angles'), () => { const L = []; [30, 60, 90].forEach(x => [45, 90].forEach(y => { L.push(`${U.bn(x)}+${U.bn(y)}=${U.bn(x + y)}°`); if (x !== y) L.push(`${U.bn(Math.max(x, y))}−${U.bn(Math.min(x, y))}=${U.bn(Math.abs(x - y))}°`); })); root.querySelector('#ssL').innerHTML = L.join(' · '); Snd.play('magic'); }));
    goal = TG[0]; draw();
  }
});
