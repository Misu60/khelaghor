// বছর-মাস-দিন (年月日 / 大小月 / 可拖拽日历) — অধিবর্ষ, মুঠির কৌশল, ক্যালেন্ডার
Lab.register({
  id: 'calendar', order: 45, name: 'বছর, মাস, দিন', en: 'Years, months & days', zh: '年月日', cat: 'measure', grades: [2, 3, 4, 5, 6],
  desc: 'কোন মাসে ৩১ দিন? অধিবর্ষ কী? মুঠির কৌশল', descEn: 'Which months have 31 days? Leap years? The knuckle trick',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="10" width="52" height="46" rx="6" fill="#fff" stroke="#0ca678" stroke-width="3"/><rect x="6" y="10" width="52" height="12" rx="6" fill="#0ca678"/><path d="M18 6v8M46 6v8" stroke="#1d2340" stroke-width="4" stroke-linecap="round"/><text x="32" y="47" text-anchor="middle" font-size="20" font-weight="900" fill="#e03131">29</text></svg>',
  help: '<p><b>কী শিখবে:</b> মাসের দিন, অধিবর্ষ, আর তারিখ থেকে বার বের করা।</p><ul><li><b>মুঠির কৌশল:</b> হাত মুঠো করো। গাঁট (উঁচু) মানে ৩১ দিন, খাঁজ (নিচু) মানে ৩০ দিন (ফেব্রুয়ারি ২৮/২৯)। জানুয়ারি গাঁট, ফেব্রুয়ারি খাঁজ… জুলাইয়ের পরে আবার প্রথম গাঁট থেকে আগস্ট!</li><li><b>অধিবর্ষ:</b> সাল ৪ দিয়ে বিভাজ্য হলে অধিবর্ষ (ফেব্রুয়ারি ২৯ দিন) — তবে ১০০ দিয়ে বিভাজ্য হলে নয়, যদি না ৪০০ দিয়েও বিভাজ্য হয়। তাই ২০০০ অধিবর্ষ, ১৯০০ নয়।</li><li>কেন? পৃথিবী সূর্যকে প্রায় ৩৬৫.২৪২২ দিনে ঘোরে — বাড়তি ভগ্নাংশটা জমে একদিন হয়।</li><li>ক্যালেন্ডারে কোনো দিনে চাপলে সেটা বছরের কততম দিন দেখাবে।</li></ul>',
  helpEn: '<p>Days in each month, leap years, and finding weekdays.</p><ul><li><b>Knuckle trick:</b> make a fist. Knuckles = 31 days, dips = 30 (February 28/29). After July, start again on the first knuckle for August!</li><li><b>Leap year:</b> divisible by 4 → leap (Feb 29) — except century years, unless divisible by 400. So 2000 was leap, 1900 was not.</li><li>Why? Earth takes about 365.2422 days to orbit the Sun; the extra fraction adds up.</li><li>Tap a day in the calendar to see which day of the year it is.</li></ul>',
  mount(root, U) {
    const t = U.t, now = new Date(); let Y = now.getFullYear(), M = now.getMonth(), sel = now.getDate();
    const MN = U.lang === 'en' ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] : ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
    const WD = U.lang === 'en' ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] : ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];
    const leap = y => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0), days = (y, m) => new Date(y, m + 1, 0).getDate();
    root.innerHTML = '<div class="col2"><div><div class="row" id="caN" style="justify-content:space-between"></div><div id="caG" class="calg"></div><div class="box" id="caI" style="font-size:17px"></div></div><div><svg class="fig" viewBox="0 0 360 200" id="caK"></svg><div class="box" id="caQ"></div></div></div>';
    function nav() {
      const N = root.querySelector('#caN'); N.innerHTML = '';
      N.append(U.btn('◀', () => { M--; if (M < 0) { M = 11; Y--; } sel = 1; draw(); }), U.el('b', { style: 'font-size:20px' }, `${MN[M]} ${U.bn(Y)}`), U.btn('▶', () => { M++; if (M > 11) { M = 0; Y++; } sel = 1; draw(); }));
    }
    function draw() {
      nav(); const first = new Date(Y, M, 1).getDay(), n = days(Y, M);
      let h = WD.map((w, i) => `<b style="${i === 5 ? 'color:#e03131' : ''}">${w}</b>`).join('');
      for (let i = 0; i < first; i++) h += '<span></span>';
      for (let d = 1; d <= n; d++) h += `<button data-d="${d}" class="${d === sel ? 'on' : ''} ${(first + d - 1) % 7 === 5 ? 'fri' : ''}">${U.bn(d)}</button>`;
      root.querySelector('#caG').innerHTML = h;
      const doy = Math.round((new Date(Y, M, sel) - new Date(Y, 0, 0)) / 864e5), tot = leap(Y) ? 366 : 365;
      root.querySelector('#caI').innerHTML = `<div class="kv"><span>${U.bn(Y)} ${t('অধিবর্ষ?', 'leap year?')}</span><b style="color:${leap(Y) ? '#2f9e44' : '#868e96'}">${leap(Y) ? t('হ্যাঁ — ৩৬৬ দিন', 'Yes — 366 days') : t('না — ৩৬৫ দিন', 'No — 365 days')}</b><span>${MN[M]} ${t('মাসে দিন', 'has')}</span><b>${U.bn(n)} ${t('দিন', 'days')}</b><span>${U.bn(sel)} ${MN[M]} ${t('হলো বছরের', 'is day')}</span><b>${t(`${U.bn(doy)}তম দিন`, `${doy} of ${tot}`)}</b><span>${t('বছর শেষ হতে বাকি', 'Days left in the year')}</span><b>${U.bn(tot - doy)}</b></div>`;
      knuckles();
    }
    root.querySelector('#caG').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; sel = +b.dataset.d; Snd.play('tick'); draw(); });
    function knuckles() {
      // গাঁট (৩১) আর খাঁজ (৩০/২৮) — ৪টা গাঁট + ৩টা খাঁজ, তারপর আবার
      const seq = [0, 1, 0, 1, 0, 1, 0]; let h = '<path d="M20 120 ', x = 20; const pts = [];
      seq.forEach((k, i) => { const nx = 20 + (i + 1) * 46; h += `Q${x + 23} ${k ? 150 : 60} ${nx} 120 `; pts.push([x + 23, k ? 140 : 76, k]); x = nx; });
      h += `" fill="#ffd8a8" stroke="#e8590c" stroke-width="3"/><path d="M20 120V190H${x}V120" fill="#ffd8a8" stroke="#e8590c" stroke-width="3"/>`;
      pts.forEach(([px, py, k], p) => { const ms = [p, p + 7].filter(m => m < 12); ms.forEach((m, r) => { h += `<text x="${px}" y="${152 + r * 18}" text-anchor="middle" font-size="13" font-weight="800" fill="${m === M ? '#e03131' : k ? '#1c7ed6' : '#a0410d'}">${MN[m].slice(0, U.lang === 'en' ? 3 : 4)}</text>`; }); });
      pts.forEach(([px, py, k]) => h += `<circle cx="${px}" cy="${k ? py - 8 : py + 6}" r="5" fill="${k ? '#1c7ed6' : '#e8590c'}"/>`);
      h += `<text x="180" y="22" text-anchor="middle" font-size="14" font-weight="800" fill="#e8590c">${t('গাঁট = ৩১ দিন', 'Knuckle = 31 days')}</text><text x="180" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#1c7ed6">${t('খাঁজ = ৩০ দিন (ফেব্রুয়ারি ২৮/২৯)', 'Dip = 30 days (Feb 28/29)')}</text>`;
      root.querySelector('#caK').innerHTML = h;
    }
    function quiz() {
      const Q = root.querySelector('#caQ'); Q.innerHTML = '';
      const k = U.rand(0, 2);
      if (k === 0) { const m = U.rand(0, 11), y = 2026; U.ask(Q, t(`${MN[m]} মাসে কত দিন? (${U.bn(y)})`, `How many days in ${MN[m]} ${y}?`), days(y, m), next); }
      else if (k === 1) { const y = [1900, 2000, 2024, 2025, 2028, 2100, 2400, 1996][U.rand(0, 7)]; Q.innerHTML = `<p style="font-size:18px">${t(`${U.bn(y)} কি অধিবর্ষ?`, `Is ${y} a leap year?`)}</p>`; Q.append(U.btn(t('হ্যাঁ', 'Yes'), () => leap(y) ? (U.good(), next()) : U.bad(y % 100 === 0 ? t('শতাব্দী বছর — ৪০০ দিয়ে ভাগ যায়?', 'A century year — divisible by 400?') : null)), U.btn(t('না', 'No'), () => !leap(y) ? (U.good(), next()) : U.bad())); }
      else { const w = U.rand(1, 3); U.ask(Q, t(`${U.bn(w)} সপ্তাহ ${U.bn(w * 2)} দিন = কত দিন?`, `${w} weeks ${w * 2} days = how many days?`), w * 9, next); }
    }
    const next = () => setTimeout(() => root.isConnected && quiz(), 900);
    draw(); quiz();
  }
});
