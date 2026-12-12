// ঘড়ি পড়ার চ্যালেঞ্জ (认识钟表专题练习) — লেভেলভিত্তিক: পুরো ঘণ্টা → সাড়ে → ৫ মিনিট → যেকোনো মিনিট → ২৪ ঘণ্টা → কত সময় গেল
Lab.register({
  id: 'clock-quiz', order: 43, name: 'ঘড়ি পড়ার চ্যালেঞ্জ', en: 'Clock reading challenge', zh: '认识钟表练习', cat: 'measure', grades: [1, 2, 3, 4],
  desc: '৬টা লেভেল: পুরো ঘণ্টা থেকে “কত সময় গেল”', descEn: '6 levels: from o’clock to elapsed time',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="24" fill="#fff" stroke="#f08c00" stroke-width="5"/><path d="M32 34V18M32 34h12" stroke="#1d2340" stroke-width="4" stroke-linecap="round"/><path d="M14 10l8 6M50 10l-8 6" stroke="#f08c00" stroke-width="5" stroke-linecap="round"/><text x="32" y="62" font-size="11" text-anchor="middle" font-weight="800" fill="#e03131">?:??</text></svg>',
  help: '<p><b>কী শিখবে:</b> ঘড়ি দেখে সময় পড়া, ধাপে ধাপে।</p><ul><li><b>পুরো ঘণ্টা:</b> বড় কাঁটা ১২-তে → “…টা বাজে”, মিনিট ০০।</li><li><b>সাড়ে:</b> বড় কাঁটা ৬-এ → ৩০ মিনিট। ছোট কাঁটা তখন দুই সংখ্যার মাঝখানে!</li><li><b>৫ মিনিট:</b> বড় কাঁটা যে সংখ্যায়, সেটাকে ৫ দিয়ে গুণ করো (৪ → ২০ মিনিট)।</li><li><b>২৪ ঘণ্টা:</b> দুপুর ১২টার পরে ১২ যোগ করো (বিকেল ৩টা = ১৫:০০)।</li><li><b>কত সময় গেল:</b> দুটো ঘড়ির পার্থক্য মিনিটে লেখো।</li></ul><p>উত্তর নিচের বোতাম দিয়ে লেখো। ঘণ্টা লেখা শেষ হলে নিজে থেকেই মিনিটে চলে যাবে।</p>',
  helpEn: '<p>Read the clock, step by step.</p><ul><li><b>O’clock:</b> long hand on 12 → minutes 00.</li><li><b>Half past:</b> long hand on 6 → 30 minutes; the short hand sits between two numbers.</li><li><b>5 minutes:</b> multiply the number under the long hand by 5 (4 → 20 min).</li><li><b>24-hour:</b> after noon, add 12 (3 pm = 15:00).</li><li><b>Elapsed time:</b> write the difference between the two clocks in minutes.</li></ul><p>Type the answer with the keypad.</p>',
  mount(root, U) {
    const t = U.t; let lvl = 'h', q = 0, q2 = 0, buf = '', score = 0, streak = 0, tries = 0;
    root.innerHTML = '<div id="cqL"></div><div class="col2"><div id="cqF"></div><div class="box"><div id="cqQ" style="font-size:19px"></div><div class="big" id="cqD" style="text-align:center;letter-spacing:2px;margin:10px 0"></div><div id="cqK" class="keypad"></div><div class="hint" id="cqS"></div></div></div>';
    const F = root.querySelector('#cqF'), K = root.querySelector('#cqK');
    root.querySelector('#cqL').append(U.seg([['h', t('পুরো ঘণ্টা', 'O’clock')], ['hh', t('সাড়ে', 'Half past')], ['5', t('৫ মিনিট', '5 min')], ['1', t('যেকোনো মিনিট', 'Any minute')], ['24', t('২৪ ঘণ্টা', '24-hour')], ['el', t('কত সময় গেল', 'Elapsed')]], 'h', v => { lvl = v; streak = 0; newQ(); }));
    function face(m, size, night) {
      const c = 110, hh = (m / 60) % 12, mm = m % 60; let s = `<svg class="fig" viewBox="0 0 220 220" style="max-width:${size}px;margin:auto"><circle cx="${c}" cy="${c}" r="104" fill="${night ? '#364fc7' : '#f08c00'}"/><circle cx="${c}" cy="${c}" r="94" fill="#fff"/>`;
      for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, r1 = i % 5 ? 88 : 82; s += `<line x1="${c + r1 * Math.sin(a)}" y1="${c - r1 * Math.cos(a)}" x2="${c + 92 * Math.sin(a)}" y2="${c - 92 * Math.cos(a)}" stroke="#1d2340" stroke-width="${i % 5 ? 1 : 3}"/>`; }
      for (let h = 1; h <= 12; h++) { const a = h * Math.PI / 6; s += `<text x="${c + 68 * Math.sin(a)}" y="${c - 68 * Math.cos(a) + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="#1d2340">${U.bn(h)}</text>`; }
      const ha = hh * Math.PI / 6, ma = mm * Math.PI / 30;
      s += `<line x1="${c}" y1="${c}" x2="${c + 48 * Math.sin(ha)}" y2="${c - 48 * Math.cos(ha)}" stroke="#e03131" stroke-width="8" stroke-linecap="round"/><line x1="${c}" y1="${c}" x2="${c + 80 * Math.sin(ma)}" y2="${c - 80 * Math.cos(ma)}" stroke="#1c7ed6" stroke-width="5" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="6" fill="#1d2340"/>`;
      if (night != null) s += `<text x="${c}" y="${c + 44}" text-anchor="middle" font-size="22">${night ? '🌙' : '☀️'}</text>`;
      return s + '</svg>';
    }
    const part = H => H < 4 ? t('রাত', 'night') : H < 6 ? t('ভোর', 'dawn') : H < 12 ? t('সকাল', 'morning') : H < 15 ? t('দুপুর', 'noon') : H < 18 ? t('বিকেল', 'afternoon') : H < 20 ? t('সন্ধ্যা', 'evening') : t('রাত', 'night');
    function newQ() {
      buf = ''; tries = 0;
      const H = U.rand(0, 23), h12 = U.rand(1, 12) * 60;
      if (lvl === 'h') q = h12; else if (lvl === 'hh') q = h12 + 30; else if (lvl === '5') q = h12 + U.rand(0, 11) * 5; else if (lvl === '1') q = h12 + U.rand(0, 59);
      else if (lvl === '24') q = H * 60 + U.rand(0, 11) * 5;
      else { q = U.rand(1, 10) * 60 + U.rand(0, 11) * 5; q2 = q + U.rand(1, 20) * 5 + (Math.random() < .5 ? 60 : 0); }
      const Q = root.querySelector('#cqQ');
      if (lvl === 'el') { F.innerHTML = `<div class="row" style="justify-content:center;gap:4px"><div style="flex:1;text-align:center">${face(q, 190)}<b>${t('শুরু', 'Start')}</b></div><div style="font-size:28px">➜</div><div style="flex:1;text-align:center">${face(q2, 190)}<b>${t('শেষ', 'End')}</b></div></div>`; Q.innerHTML = t('শুরু থেকে শেষ পর্যন্ত কত মিনিট গেল?', 'How many minutes passed from start to end?'); }
      else if (lvl === '24') { const night = H < 6 || H >= 18; F.innerHTML = face(q, 320, night); Q.innerHTML = t(`এখন <b>${part(H)}</b>। ২৪ ঘণ্টার হিসাবে কয়টা?`, `It is <b>${part(H)}</b>. What time is it in 24-hour format?`); }
      else { F.innerHTML = face(q, 320); Q.innerHTML = t('ঘড়িতে কয়টা বাজে?', 'What time does the clock show?'); }
      Snd.play('whoosh'); show();
    }
    const isEl = () => lvl === 'el';
    function show() {
      const D = root.querySelector('#cqD');
      if (isEl()) D.innerHTML = (buf ? U.bn(buf) : '<span style="opacity:.3">?</span>') + ' <small style="font-size:20px">' + t('মিনিট', 'min') + '</small>';
      else { const p = (buf + '____').slice(0, 4); D.innerHTML = [p.slice(0, 2), p.slice(2)].map((x, i) => `<span style="${buf.length >= i * 2 && buf.length < i * 2 + 2 ? 'border-bottom:4px solid var(--c)' : ''}">${U.bn(x).replace(/_/g, '<span style="opacity:.3">0</span>')}</span>`).join(':'); }
      root.querySelector('#cqS').innerHTML = `${t('সঠিক', 'Correct')}: <b>${U.bn(score)}</b> · ${t('টানা', 'Streak')}: <b>${U.bn(streak)}</b> 🔥`;
    }
    K.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, 'OK'].map(k => `<button class="btn ${k === 'OK' ? 'pri' : ''}" data-k="${k}">${k === 'C' ? '⌫' : k === 'OK' ? '✓' : U.bn(k)}</button>`).join('');
    K.addEventListener('click', e => {
      const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k;
      if (k === 'C') { buf = buf.slice(0, -1); Snd.play('tick'); }
      else if (k === 'OK') return check();
      else if (buf.length < (isEl() ? 3 : 4)) { buf += (!isEl() && buf === '' && +k > (lvl === '24' ? 2 : 1) ? '0' : '') + k; Snd.play('tick', 1.2); }
      show();
    });
    function check() {
      let ok, ans;
      if (isEl()) { ans = q2 - q; ok = +buf === ans; }
      else {
        if (buf.length < 3) return U.bad(t('ঘণ্টা আর মিনিট দুটোই লেখো', 'Type both hours and minutes'));
        const p = buf.padEnd(4, '0'), h = +p.slice(0, 2), m = +p.slice(2);
        const H = Math.floor(q / 60) % 24, M = q % 60;
        ok = m === M && (lvl === '24' ? h === H : (h % 12 || 12) === (H % 12 || 12));
        ans = (lvl === '24' ? String(H).padStart(2, '0') : String(H % 12 || 12).padStart(2, '0')) + ':' + String(M).padStart(2, '0');
      }
      if (ok) { score++; streak++; U.good(streak % 5 === 0 ? t(`টানা ${U.bn(streak)}টা ঠিক! 🔥`, `${streak} in a row! 🔥`) : null); if (streak === 10) U.win(); setTimeout(() => svgOk() && newQ(), 900); }
      else { streak = 0; tries++; U.bad(tries >= 2 ? t('সঠিক উত্তর: ', 'Answer: ') + U.bn(String(ans)) + (isEl() ? t(' মিনিট', ' min') : '') : tipFor()); if (tries >= 2) setTimeout(() => svgOk() && newQ(), 2200); else { buf = ''; show(); } }
    }
    const svgOk = () => K.isConnected;
    function tipFor() {
      if (lvl === 'hh') return t('বড় কাঁটা ৬-এ মানে ৩০ মিনিট', 'Long hand on 6 means 30 min');
      if (lvl === '5' || lvl === '1') return t('বড় কাঁটার সংখ্যা × ৫ = মিনিট', 'Number under long hand × 5 = minutes');
      if (lvl === '24') return t('দুপুরের পরে ১২ যোগ করো', 'After noon, add 12');
      if (isEl()) return t('আগে পুরো ঘণ্টা গুনো (৬০ মিনিট), তারপর বাকি মিনিট', 'Count whole hours (60 min) first, then the rest');
      return t('ছোট লাল কাঁটা ঘণ্টা দেখায়', 'The short red hand shows the hour');
    }
    newQ();
  }
});
