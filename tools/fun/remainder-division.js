// ভাগশেষসহ ভাগ (有余数的除法) — চকলেট ভাগ করে দেওয়া
Lab.register({
  id: 'remainder-division', order: 13, name: 'ভাগশেষসহ ভাগ', en: 'Division with remainder', zh: '有余数的除法', cat: 'operation', grades: [2, 3, 4],
  desc: 'চকলেট সমান ভাগ করো — যা বাঁচে সেটাই ভাগশেষ', descEn: 'Share sweets equally — what’s left is the remainder',
  icon: '<svg viewBox="0 0 64 64"><circle cx="14" cy="44" r="10" fill="#fff" stroke="#d6336c" stroke-width="2"/><circle cx="38" cy="44" r="10" fill="#fff" stroke="#d6336c" stroke-width="2"/><g fill="#e8590c"><circle cx="11" cy="42" r="3"/><circle cx="17" cy="46" r="3"/><circle cx="35" cy="42" r="3"/><circle cx="41" cy="46" r="3"/><circle cx="56" cy="20" r="4"/></g><text x="56" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#e03131">বাকি</text></svg>',
  help: '<p><b>কী শিখবে:</b> সব জিনিস সবসময় সমান ভাগ হয় না — যা বাকি থাকে তা <b>ভাগশেষ</b>।</p><ul><li>“ভাগ করে দাও” চাপলে চকলেট একে একে প্রত্যেকের প্লেটে যায়, ঠিক যেভাবে তাস বাঁটা হয়।</li><li>ভাজ্য = ভাজক × ভাগফল + ভাগশেষ</li><li><b>ভাগশেষ সবসময় ভাজকের চেয়ে ছোট!</b> নইলে আরেক দফা সবাইকে দেওয়া যেত।</li></ul>',
  helpEn: '<p>Things don’t always share equally — what’s left over is the <b>remainder</b>.</p><ul><li>“Share them out” deals the sweets one by one, like dealing cards.</li><li>Dividend = divisor × quotient + remainder</li><li><b>The remainder is always smaller than the divisor!</b> Otherwise everyone could get one more.</li></ul>',
  mount(root, U) {
    const t = U.t; let N = 17, k = 5, dealt = 0, busy = 0, stage = 0;
    root.innerHTML = '<div class="box" id="rdQ" style="font-size:20px"></div><svg class="fig" viewBox="0 0 640 300" id="rd" style="max-width:720px"></svg><div class="row" id="rdB"></div><div id="rdA"></div>';
    const svg = root.querySelector('#rd'), q = () => Math.floor(N / k), r = () => N % k;
    const pos = i => { const kid = i % k, round = Math.floor(i / k); return [60 + kid * (520 / Math.max(k - 1, 1)) + ((round % 3) - 1) * 16, 220 - Math.floor(round / 3) * 16 - (round % 3 === 1 ? 8 : 0)]; };
    function draw() {
      let h = `<rect x="20" y="20" width="600" height="60" rx="14" fill="#fff4e6" stroke="#e8590c" stroke-width="2"/><text x="36" y="56" font-weight="800" fill="#e8590c">${t('বাক্স', 'Box')}</text>`;
      for (let i = dealt; i < N; i++) h += `<circle cx="${110 + (i - dealt) * 26 % 500}" cy="${40 + Math.floor((i - dealt) * 26 / 500) * 24}" r="10" fill="#e8590c" stroke="#a0410d" stroke-width="2"/>`;
      for (let j = 0; j < k; j++) { const x = 60 + j * (520 / Math.max(k - 1, 1)); h += `<ellipse cx="${x}" cy="232" rx="44" ry="14" fill="#fff" stroke="#d6336c" stroke-width="3"/><text x="${x}" y="280" text-anchor="middle" font-size="26">${['👦', '👧', '🧒', '👦🏽', '👧🏽', '🧒🏽', '👦🏻'][j]}</text>`; }
      for (let i = 0; i < Math.min(dealt, q() * k); i++) { const [x, y] = pos(i); h += `<circle cx="${x}" cy="${y}" r="9" fill="#e8590c" stroke="#a0410d" stroke-width="2"/>`; }
      svg.innerHTML = h;
      root.querySelector('#rdQ').innerHTML = t(`<b>${U.bn(N)}</b>টা চকলেট <b>${U.bn(k)}</b> জনকে সমান ভাগে দাও।`, `Share <b>${N}</b> sweets equally among <b>${k}</b> children.`) + (stage ? `<div class="formula" style="margin-top:6px">${U.bn(N)} ÷ ${U.bn(k)} = ${U.bn(q())} ${t('ভাগশেষ', 'remainder')} ${U.bn(r())} &nbsp;→&nbsp; ${U.bn(N)} = ${U.bn(k)} × ${U.bn(q())} + ${U.bn(r())}</div>` : '');
    }
    function deal() { const my = ++busy; dealt = 0; stage = 0; const step = () => { if (my !== busy || !svg.isConnected) return; if (dealt < q() * k) { dealt++; Snd.play('pop', 1 + (dealt % k) / k * .5); draw(); setTimeout(step, Math.max(80, 340 - N * 6)); } else { stage = 1; draw(); Snd.play('magic'); ask(); } }; step(); }
    function ask() { const A = root.querySelector('#rdA'); A.innerHTML = ''; U.ask(A, t('প্রত্যেকে কয়টা পেল?', 'How many does each child get?'), q(), () => { A.innerHTML = ''; U.ask(A, t('কয়টা বাকি রইল (ভাগশেষ)?', 'How many are left (remainder)?'), r(), () => U.win(r() ? t(`ভাগশেষ ${U.bn(r())} — যা ${U.bn(k)}-এর চেয়ে ছোট ✓`, `Remainder ${r()} — smaller than ${k} ✓`) : t('কোনো ভাগশেষ নেই — পুরো সমান ভাগ!', 'No remainder — a perfect share!'))); }); }
    function newQ() { busy++; k = U.rand(2, 6); N = U.rand(k + 1, k * 7); dealt = 0; stage = 0; root.querySelector('#rdA').innerHTML = ''; draw(); }
    root.querySelector('#rdB').append(U.btn(t('🍫 ভাগ করে দাও', '🍫 Share them out'), deal, 'pri'), U.btn(t('নতুন প্রশ্ন', 'New question'), newQ));
    draw();
  }
});
