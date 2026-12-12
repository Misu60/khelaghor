// এরাটোস্থেনিসের ছাঁকনি (筛数表 / 寻找质数) — ১ থেকে ১০০-র মৌলিক সংখ্যা ছেঁকে বের করা
Lab.register({
  id: 'prime-sieve', order: 5, name: 'মৌলিক সংখ্যার ছাঁকনি', en: 'Sieve of primes', zh: '筛数表', cat: 'number', grades: [4, 5, 6, 7, 8],
  desc: 'গুণিতক কেটে কেটে ১০০-র মধ্যের ২৫টা মৌলিক সংখ্যা খোঁজো', descEn: 'Cross out multiples to find the 25 primes below 100',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="6" fill="#fff" stroke="#e8590c" stroke-width="3"/><circle cx="18" cy="18" r="8" fill="none" stroke="#2f9e44" stroke-width="3"/><text x="18" y="22" text-anchor="middle" font-size="11" font-weight="800">2</text><text x="46" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#adb5bd">4</text><path d="M38 12l16 16" stroke="#e03131" stroke-width="3"/><circle cx="18" cy="46" r="8" fill="none" stroke="#2f9e44" stroke-width="3"/><text x="18" y="50" text-anchor="middle" font-size="11" font-weight="800">7</text><path d="M38 40l16 16" stroke="#1c7ed6" stroke-width="3"/><text x="46" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#adb5bd">9</text></svg>',
  help: '<p><b>কী শিখবে:</b> <b>মৌলিক সংখ্যা</b> হলো যাকে শুধু ১ আর সে নিজে দিয়ে ভাগ করা যায় (২, ৩, ৫, ৭…)। প্রায় ২২০০ বছর আগে গ্রিক গণিতবিদ এরাটোস্থেনিস এগুলো খোঁজার সহজ উপায় বের করেন।</p><ul><li>১ মৌলিকও নয়, যৌগিকও নয় — তাই প্রথমে কাটো।</li><li>সবচেয়ে ছোট না-কাটা সংখ্যাটা মৌলিক (গোল দাগ)। তার সব গুণিতক কেটে দাও।</li><li>৭-এর পরে আর কাটতে হয় না, কারণ ১১ × ১১ = ১২১ > ১০০। বাকি সবই মৌলিক!</li><li>“নিজে খোঁজো” মোডে তুমি মৌলিক সংখ্যাগুলোয় চাপবে।</li><li>বাস্তবে: অনলাইনে নিরাপদ লেনদেনের কোড (RSA) বিশাল মৌলিক সংখ্যার ওপর চলে।</li></ul>',
  helpEn: '<p>A <b>prime</b> can only be divided by 1 and itself (2, 3, 5, 7…). About 2200 years ago Eratosthenes found a simple way to sieve them out.</p><ul><li>1 is neither prime nor composite — cross it out first.</li><li>The smallest uncrossed number is prime (circled). Cross out all its multiples.</li><li>After 7 you can stop, since 11 × 11 = 121 > 100. Everything left is prime!</li><li>In “Find them yourself” mode you tap the primes.</li><li>Real life: secure online codes (RSA) rely on huge primes.</li></ul>',
  mount(root, U) {
    const t = U.t, COL = { 2: '#e03131', 3: '#1c7ed6', 5: '#2f9e44', 7: '#ae3ec9' }; let st, mode = 'auto', busy = 0, found = 0;
    const isP = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
    root.innerHTML = '<div id="psM"></div><div class="box" id="psQ" style="font-size:18px"></div><div id="psG" class="sieve"></div><div class="row" id="psB" style="justify-content:center"></div>';
    const G = root.querySelector('#psG');
    root.querySelector('#psM').append(U.seg([['auto', t('ধাপে ধাপে ছাঁকো', 'Sieve step by step')], ['me', t('নিজে খোঁজো', 'Find them yourself')]], 'auto', v => { mode = v; reset(); }));
    function reset() { busy++; st = Array(101).fill(null).map(() => ({ s: 0, c: '' })); found = 0; draw(); msg(mode === 'auto' ? t('“পরের ধাপ” চাপো। প্রথমে ১ কাটা হবে।', 'Press “Next step”. First, 1 is crossed out.') : t('১ থেকে ১০০-র সব মৌলিক সংখ্যায় চাপো। মোট ২৫টা আছে।', 'Tap every prime from 1 to 100. There are 25.')); }
    const msg = h => root.querySelector('#psQ').innerHTML = h;
    function draw() { G.innerHTML = Array.from({ length: 100 }, (_, i) => { const n = i + 1, s = st[n]; return `<button data-n="${n}" class="${s.s === 1 ? 'pr' : s.s === 2 ? 'x' : ''}" style="${s.c ? '--xc:' + s.c : ''}">${U.bn(n)}</button>`; }).join(''); }
    function next() {
      if (mode !== 'auto') return; const my = busy;
      if (st[1].s === 0) { st[1] = { s: 2, c: '#868e96' }; Snd.play('slide'); draw(); return msg(t('১ মৌলিক নয় (এর একটাই উৎপাদক) — কাটা হলো।', '1 is not prime (only one factor) — crossed out.')); }
      let p = 2; while (p <= 100 && st[p].s !== 0) p++;
      if (p > 100) return;
      if (p * p > 100) { for (let n = 2; n <= 100; n++) if (st[n].s === 0) st[n] = { s: 1, c: '' }; draw(); U.win(t('ছাঁকা শেষ! ১০০-র মধ্যে ২৫টা মৌলিক সংখ্যা।', 'Done! 25 primes below 100.')); return msg(t(`${U.bn(p)} × ${U.bn(p)} = ${U.bn(p * p)} > ১০০, তাই আর কাটার দরকার নেই — বাকি সব মৌলিক।`, `${p} × ${p} = ${p * p} > 100, so no more crossing — the rest are prime.`)); }
      st[p] = { s: 1, c: '' }; Snd.play('magic'); draw();
      msg(t(`<b style="color:${COL[p]}">${U.bn(p)}</b> মৌলিক। এবার ${U.bn(p)}-এর গুণিতক কাটছি (${U.bn(p * p)} থেকে শুরু — ছোটগুলো আগেই কাটা!)`, `<b style="color:${COL[p]}">${p}</b> is prime. Crossing its multiples (from ${p * p} — smaller ones are already gone!)`));
      let m = p * p; const step = () => { if (my !== busy || !G.isConnected) return; if (m > 100) return; if (st[m].s === 0) { st[m] = { s: 2, c: COL[p] }; Snd.play('tick', 1 + m / 200); } m += p; draw(); setTimeout(step, 60); }; step();
    }
    G.addEventListener('click', e => {
      const b = e.target.closest('[data-n]'); if (!b || mode !== 'me') return; const n = +b.dataset.n; if (st[n].s) return;
      if (isP(n)) { st[n] = { s: 1, c: '' }; found++; Snd.play('pop', 1 + found / 30); draw(); msg(t(`পেয়েছ ${U.bn(found)} / ২৫`, `Found ${found} / 25`)); if (found === 25) U.win(); }
      else { const d = [2, 3, 5, 7].find(q => n % q === 0) || n; st[n] = { s: 2, c: '#868e96' }; draw(); U.bad(n === 1 ? t('১ মৌলিক নয়', '1 is not prime') : t(`${U.bn(n)} = ${U.bn(d)} × ${U.bn(n / d)} — মৌলিক নয়`, `${n} = ${d} × ${n / d} — not prime`)); }
    });
    root.querySelector('#psB').append(U.btn(t('পরের ধাপ ▶', 'Next step ▶'), next, 'pri'), U.btn(t('আবার শুরু', 'Restart'), reset));
    reset();
  }
});
