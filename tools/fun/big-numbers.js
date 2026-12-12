// বড় সংখ্যা: লক্ষ-কোটি বনাম মিলিয়ন-বিলিয়ন (大数认识)
Lab.register({
  id: 'big-numbers', order: 7, name: 'বড় সংখ্যা: লক্ষ-কোটি', en: 'Big numbers: lakh & crore', zh: '大数认识', cat: 'number', grades: [3, 4, 5, 6, 7, 8],
  desc: 'দেশি (লক্ষ-কোটি) আর আন্তর্জাতিক (মিলিয়ন) পদ্ধতিতে পড়ো', descEn: 'Read numbers in lakh-crore and million-billion systems',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="16" width="56" height="32" rx="6" fill="#fff4e6" stroke="#e8590c" stroke-width="3"/><text x="32" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="#e8590c">1,00,00,000</text><text x="32" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#1c7ed6">10,000,000</text></svg>',
  help: '<p><b>কী শিখবে:</b> বাংলাদেশে বড় সংখ্যা <b>দেশি পদ্ধতিতে</b> পড়ি (হাজার → লক্ষ → কোটি), কিন্তু খবরে বা ইংরেজিতে প্রায়ই <b>আন্তর্জাতিক পদ্ধতি</b> (thousand → million → billion) আসে।</p><ul><li><b>দেশি কমা:</b> ডান থেকে প্রথমে ৩ অঙ্ক, তারপর ২ অঙ্ক করে: ১,২৩,৪৫,৬৭৮।</li><li><b>আন্তর্জাতিক কমা:</b> সব সময় ৩ অঙ্ক করে: 12,345,678।</li><li>১ মিলিয়ন = ১০ লক্ষ, ১০ মিলিয়ন = ১ কোটি, ১ বিলিয়ন = ১০০ কোটি।</li><li>স্থানীয় মানের ছকে প্রতিটা অঙ্কের ঘর দেখো।</li></ul>',
  helpEn: '<p>Bangladesh and South Asia read big numbers in the <b>lakh–crore</b> system, while international news uses <b>million–billion</b>.</p><ul><li><b>South Asian commas:</b> 3 digits from the right, then groups of 2: 1,23,45,678.</li><li><b>International commas:</b> always groups of 3: 12,345,678.</li><li>1 million = 10 lakh, 10 million = 1 crore, 1 billion = 100 crore.</li></ul>',
  mount(root, U) {
    const t = U.t; let n = 12345678;
    root.innerHTML = '<div class="row" id="bnS"></div><div class="box" style="text-align:center"><div class="big" id="bnD" style="color:#e8590c"></div><div id="bnI" style="font-size:26px;font-weight:800;color:#1c7ed6"></div><div id="bnW" style="font-size:18px;margin-top:8px"></div></div><div id="bnT" style="overflow-x:auto"></div><div class="box" id="bnQ"></div><div class="row" id="bnB"></div>';
    const ind = x => { const s = String(x); if (s.length <= 3) return s; const last = s.slice(-3); let rest = s.slice(0, -3); const g = []; while (rest.length > 2) { g.unshift(rest.slice(-2)); rest = rest.slice(0, -2); } if (rest) g.unshift(rest); return g.concat(last).join(','); };
    const intl = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const EN = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TN = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    const e99 = x => x < 20 ? EN[x] : TN[Math.floor(x / 10)] + (x % 10 ? '-' + EN[x % 10] : '');
    const e999 = x => (x >= 100 ? EN[Math.floor(x / 100)] + ' hundred' + (x % 100 ? ' ' : '') : '') + (x % 100 ? e99(x % 100) : '');
    const eng = x => { if (!x) return 'zero'; const p = []; [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand'], [1, '']].forEach(([v, w]) => { const q = Math.floor(x / v) % 1000; if (q) p.push(e999(q) + (w ? ' ' + w : '')); }); return p.join(' '); };
    function draw() {
      root.querySelector('#bnD').textContent = U.bn(ind(n)); root.querySelector('#bnI').textContent = intl(n);
      root.querySelector('#bnW').innerHTML = `🇧🇩 ${U.words(n)}<br>🌐 <i>${eng(n)}</i>`;
      const s = String(n).padStart(10, '0'), BNP = ['শত কোটি', 'দশ কোটি', 'কোটি', 'দশ লক্ষ', 'লক্ষ', 'অযুত', 'হাজার', 'শতক', 'দশক', 'একক'], INP = ['billion', 'hundred million', 'ten million', 'million', 'hundred thousand', 'ten thousand', 'thousand', 'hundred', 'ten', 'one'];
      const first = s.search(/[1-9]/);
      root.querySelector('#bnT').innerHTML = `<table class="pvt"><tr>${BNP.map((p, i) => `<th style="${i >= first ? '' : 'opacity:.35'}">${U.lang === 'en' ? INP[i] : p}</th>`).join('')}</tr><tr>${s.split('').map((d, i) => `<td style="${i >= first ? '' : 'opacity:.25'}">${U.bn(d)}</td>`).join('')}</tr></table>`;
    }
    const sl = U.slider(t('অঙ্কের সংখ্যা', 'Digits'), 4, 10, 8, 1, v => { n = U.rand(10 ** (v - 1), 10 ** v - 1); if (n > 4294967295) n = U.rand(1e9, 4e9); draw(); quiz(); });
    root.querySelector('#bnS').append(sl);
    function quiz() {
      const Q = root.querySelector('#bnQ'), qs = [
        [t('১ মিলিয়ন = কত লক্ষ?', '1 million = how many lakh?'), 10], [t('১ কোটি = কত মিলিয়ন?', '1 crore = how many million?'), 10], [t('১ বিলিয়ন = কত কোটি?', '1 billion = how many crore?'), 100], [t('১ লক্ষ = কত হাজার?', '1 lakh = how many thousand?'), 100], [t(`ওপরের সংখ্যায় কয়টা অঙ্ক?`, 'How many digits in the number above?'), String(n).length], [t('১ কোটিতে কয়টা শূন্য?', 'How many zeros in 1 crore?'), 7]
      ], [q, a] = qs[U.rand(0, qs.length - 1)];
      Q.innerHTML = ''; U.ask(Q, q, a, () => setTimeout(() => Q.isConnected && quiz(), 900));
    }
    root.querySelector('#bnB').append(U.btn(t('নতুন সংখ্যা', 'New number'), () => { const d = U.rand(5, 10); sl.set(d); n = U.rand(10 ** (d - 1), Math.min(4e9, 10 ** d - 1)); Snd.play('magic'); draw(); }, 'pri'), U.btn(t('🔊 পড়ে শোনাও', '🔊 Read aloud'), () => U.say(U.lang === 'en' ? eng(n) : U.words(n), U.lang === 'en' ? 'en' : 'bn')));
    draw(); quiz();
  }
});
