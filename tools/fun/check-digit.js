// চেক ডিজিট (身份校验 থেকে অনুপ্রাণিত) — বইয়ের ISBN আর বারকোডের শেষ অঙ্ক কীভাবে ভুল ধরে
Lab.register({
  id: 'check-digit', order: 520, name: 'চেক ডিজিট গোয়েন্দা', en: 'Check-digit detective', zh: '校验码', cat: 'coding', grades: [6, 7, 8, 9, 10, 11, 12],
  desc: 'বারকোড/ISBN-এর শেষ অঙ্ক টাইপের ভুল ধরে ফেলে', descEn: 'The last digit of a barcode/ISBN catches typing mistakes',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="10" width="56" height="40" rx="4" fill="#fff" stroke="#5f3dc4" stroke-width="2"/><path d="M10 16v26M14 16v26M17 16v26M22 16v26M26 16v26M30 16v26M35 16v26M38 16v26M43 16v26M47 16v26" stroke="#1d2340" stroke-width="2"/><rect x="50" y="14" width="8" height="30" fill="#ffd43b"/><text x="54" y="58" text-anchor="middle" font-size="11" font-weight="900" fill="#5f3dc4">✓</text></svg>',
  help: '<p><b>কী শিখবে:</b> দোকানের বারকোড (EAN-13) আর বইয়ের ISBN-13-এর শেষ অঙ্কটা আসলে বাকি ১২টা অঙ্ক থেকে হিসাব করা <b>চেক ডিজিট</b>। কেউ একটা অঙ্ক ভুল টাইপ করলে মেশিন সাথে সাথে বুঝে ফেলে।</p><ul><li>বাম থেকে অঙ্কগুলোকে পালাক্রমে ১ আর ৩ দিয়ে গুণ করো, সব যোগ করো।</li><li>চেক ডিজিট = যোগফলকে ১০-এর পরের গুণিতকে পৌঁছাতে যত লাগে (যোগফল ৮৬ হলে চেক ৪)।</li><li>যেকোনো <b>একটা অঙ্ক</b> ভুল হলে এটা সবসময় ধরা পড়ে। পাশাপাশি দুটো অঙ্ক উল্টে গেলে বেশিরভাগ সময় ধরা পড়ে।</li><li>কম্পিউটার বিজ্ঞানে একে বলে “এরর ডিটেকশন” — ইন্টারনেটের ডেটা প্যাকেটেও এমন যাচাই হয়।</li></ul>',
  helpEn: '<p>The last digit of a shop barcode (EAN-13) or a book’s ISBN-13 is a <b>check digit</b> computed from the other 12. A single typo is spotted instantly.</p><ul><li>Multiply digits from the left by 1, 3, 1, 3… and add them up.</li><li>Check digit = what you add to reach the next multiple of 10 (sum 86 → check 4).</li><li>Any <b>single wrong digit</b> is always caught; most swaps of neighbouring digits are too.</li><li>Computer scientists call this error detection — internet data packets are checked in a similar way.</li></ul>',
  mount(root, U) {
    const t = U.t; let d = [], typo = -1, mode = 'make';
    root.innerHTML = '<div id="ckM"></div><div class="box" id="ckQ" style="font-size:18px"></div><div id="ckD" class="row" style="justify-content:center;gap:4px;flex-wrap:nowrap;overflow-x:auto"></div><div class="box" id="ckW" style="font-size:16px;overflow-x:auto"></div><div id="ckA"></div><div class="row" id="ckB"></div>';
    root.querySelector('#ckM').append(U.seg([['make', t('চেক ডিজিট বানাও', 'Compute the check digit')], ['spot', t('ভুল ধরো', 'Spot the typo')]], 'make', v => { mode = v; newQ(); }));
    const calc = a => (10 - a.slice(0, 12).reduce((s, x, i) => s + x * (i % 2 ? 3 : 1), 0) % 10) % 10;
    const valid = a => calc(a) === a[12];
    function newQ() {
      d = [9, 7, 8].concat(Array.from({ length: 9 }, () => U.rand(0, 9))); d.push(calc(d)); typo = -1;
      if (mode === 'spot' && Math.random() < .7) { typo = U.rand(3, 11); d[typo] = (d[typo] + U.rand(1, 9)) % 10; }
      draw(mode === 'make'); quiz(); Snd.play('whoosh');
    }
    function draw(hideLast) {
      root.querySelector('#ckD').innerHTML = d.map((x, i) => `<span class="ckd" style="${i === 12 ? 'background:#ffd43b' : ''}">${hideLast && i === 12 ? '?' : U.bn(x)}<small>×${U.bn(i === 12 ? '' : i % 2 ? 3 : 1)}</small></span>`).join('');
      const s = d.slice(0, 12).reduce((a, x, i) => a + x * (i % 2 ? 3 : 1), 0);
      root.querySelector('#ckW').innerHTML = `${d.slice(0, 12).map((x, i) => `${U.bn(x)}×${U.bn(i % 2 ? 3 : 1)}`).join(' + ')} = <b>${U.bn(s)}</b><br>${t('১০-এর পরের গুণিতক', 'Next multiple of 10')}: ${U.bn(Math.ceil(s / 10) * 10)} → ${t('চেক', 'check')} = <b>${hideLast ? '?' : U.bn(calc(d))}</b>`;
    }
    function quiz() {
      const A = root.querySelector('#ckA'), Q = root.querySelector('#ckQ'), B = root.querySelector('#ckB'); A.innerHTML = '';
      if (mode === 'make') { Q.innerHTML = t('এই বইয়ের ISBN-এর শেষ (হলুদ) অঙ্কটা কত হবে?', 'What is the last (yellow) digit of this ISBN?'); U.ask(A, t('চেক ডিজিট:', 'Check digit:'), d[12], () => { draw(false); setTimeout(() => A.isConnected && newQ(), 1400); }); }
      else { Q.innerHTML = t('এই কোডটা কি ঠিক আছে, নাকি কেউ একটা অঙ্ক ভুল টাইপ করেছে?', 'Is this code valid, or was one digit mistyped?'); A.append(U.btn(t('✅ ঠিক আছে', '✅ Valid'), () => answer(true)), U.btn(t('❌ ভুল আছে', '❌ Has a typo'), () => answer(false))); }
      void B;
    }
    function answer(v) { const ok = valid(d); if (v === ok) { U.good(ok ? t('ঠিক! চেক ডিজিট মিলেছে।', 'Right! The check digit matches.') : t(`ঠিক ধরেছ! হিসাবে চেক ${U.bn(calc(d))} হওয়ার কথা, কিন্তু আছে ${U.bn(d[12])}।`, `Right! The check should be ${calc(d)}, but it is ${d[12]}.`)); if (typo >= 0) root.querySelectorAll('.ckd')[typo].style.background = '#ffc9c9'; setTimeout(() => root.isConnected && newQ(), 2200); } else U.bad(t('নিচের হিসাবটা দেখে আবার ভাবো', 'Check the working below and think again')); }
    root.querySelector('#ckB').append(U.btn(t('নতুন কোড', 'New code'), newQ, 'pri'));
    newQ();
  }
});
