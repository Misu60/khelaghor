// মনোযোগের ছক (专注训练/舒尔特方格) আর দৈনন্দিন ইংরেজি বাক্য (1000句口语) — কোড সম্পূর্ণ নিজস্ব
Lab.register({
  id: 'schulte', order: 1061, name: 'মনোযোগের ছক', en: 'Focus grid (Schulte table)', zh: '专注训练', cat: 'study', grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  desc: 'এলোমেলো সংখ্যা ১ থেকে ক্রমে চাপো — চোখ আর মনোযোগের ব্যায়াম', descEn: 'Tap scattered numbers in order — an eye and focus workout',
  icon: '<svg viewBox="0 0 64 64"><g fill="#d6336c" font-size="12" font-weight="800" text-anchor="middle"><rect x="4" y="4" width="56" height="56" rx="8" fill="#fff0f6" stroke="#d6336c" stroke-width="2"/><text x="16" y="22">7</text><text x="32" y="22">2</text><text x="48" y="22">9</text><text x="16" y="38">4</text><text x="32" y="38" fill="#2f9e44">1</text><text x="48" y="38">6</text><text x="16" y="54">3</text><text x="32" y="54">8</text><text x="48" y="54">5</text></g></svg>',
  help: '<p><b>কী শিখবে:</b> “শুল্টে ছক” মনোযোগ আর চোখের দ্রুত খোঁজার ক্ষমতা বাড়ানোর পরিচিত ব্যায়াম।</p><ul><li>ছকের মাঝখানে চোখ রাখো, তারপর ১, ২, ৩… ক্রমে সংখ্যাগুলোয় চাপ দাও।</li><li>ভুল সংখ্যায় চাপ দিলে ঘর কাঁপবে — সময় চলতেই থাকবে।</li><li>প্রতিদিন একবার করো, নিজের সেরা সময় ভাঙার চেষ্টা করো।</li><li>কঠিন মোডে অক্ষর (অ, আ, ই…) বা উল্টো ক্রম।</li></ul>',
  helpEn: '<p>A classic focus exercise.</p><ul><li>Keep your eyes on the centre and tap 1, 2, 3… in order.</li><li>Wrong taps shake — the clock keeps running.</li><li>Do one a day and beat your best time.</li></ul>',
  mount(root, U) {
    const t = U.t; let n = 5, mode = 'num', next, t0, timer, cells;
    const BN = 'অআইঈউঊঋএঐওঔকখগঘঙচছজঝঞটঠডঢণতথদধনপফবভম'.split('');
    root.innerHTML = '<div class="row" id="scK"></div><div class="box" style="text-align:center;font-size:20px" id="scI"></div><div id="scG" style="display:grid;gap:6px;max-width:440px;margin:10px auto"></div>';
    const K = root.querySelector('#scK'), G = root.querySelector('#scG'), I = root.querySelector('#scI');
    K.append(U.seg([[3, '৩×৩'], [4, '৪×৪'], [5, '৫×৫'], [6, '৬×৬']], n, v => { n = +v; start(); }), U.seg([['num', t('সংখ্যা', 'Numbers')], ['rev', t('উল্টো ক্রম', 'Reverse')], ['bn', t('বাংলা বর্ণ', 'Bangla letters')]], mode, v => { mode = v; start(); }), U.btn(t('আবার', 'Restart'), () => start(), 'pri'));
    const lab = k => mode === 'bn' ? BN[k] : U.bn(mode === 'rev' ? n * n - k : k + 1);
    function start() {
      clearInterval(timer); next = 0; t0 = 0; cells = U.shuffle([...Array(n * n)].map((_, i) => i)); G.style.gridTemplateColumns = `repeat(${n},1fr)`;
      G.innerHTML = cells.map(k => `<button class="btn" data-k="${k}" style="aspect-ratio:1;font-size:${n > 5 ? 20 : 26}px;font-weight:800">${lab(k)}</button>`).join(''); info();
    }
    const best = () => U.store.get(`sch_${n}_${mode}`, 0);
    function info() { const s = t0 ? (Date.now() - t0) / 1000 : 0; I.innerHTML = t(`খোঁজো: <b>${next < n * n ? lab(next) : '✓'}</b> · সময় ${U.num(s, 1)} সে · সেরা ${best() ? U.num(best(), 1) + ' সে' : '—'}`, `Find: <b>${next < n * n ? lab(next) : '✓'}</b> · ${s.toFixed(1)} s · best ${best() ? best().toFixed(1) + ' s' : '—'}`); }
    G.onclick = e => { const b = e.target.closest('[data-k]'); if (!b || next >= n * n) return; if (!t0) { t0 = Date.now(); timer = setInterval(() => { if (!G.isConnected) clearInterval(timer); else info(); }, 100); }
      if (+b.dataset.k === next) { b.style.background = '#d3f9d8'; b.style.color = '#2b8a3e'; Snd.play('pop', 1 + next / (n * n)); next++; info(); if (next === n * n) { clearInterval(timer); const s = (Date.now() - t0) / 1000; if (!best() || s < best()) { U.store.set(`sch_${n}_${mode}`, s); U.win(t(`নতুন রেকর্ড: ${U.num(s, 1)} সেকেন্ড!`, `New record: ${s.toFixed(1)} s!`)); } else U.good(t(`${U.num(s, 1)} সেকেন্ড`, `${s.toFixed(1)} s`)); info(); } }
      else { b.classList.add('shake'); Snd.play('bad'); setTimeout(() => b.classList.remove('shake'), 400); } };
    start();
  }
});

Lab.register({
  id: 'daily-english', order: 972, name: 'দৈনন্দিন ইংরেজি বাক্য', en: 'Everyday English sentences', zh: '1000句口语', cat: 'english', grades: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  desc: 'বাসা, স্কুল, দোকান, ডাক্তার — রোজকার কাজে ইংরেজি বলো', descEn: 'Home, school, shop, doctor — speak English in daily life',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 10h40a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H24l-10 10V40H6z" fill="#1c7ed6"/><text x="28" y="31" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">Hi!</text><circle cx="52" cy="48" r="9" fill="#fab005"/></svg>',
  help: '<p><b>কী শিখবে:</b> প্রতিদিনের ছোট ছোট পরিস্থিতিতে ব্যবহারের মতো ইংরেজি বাক্য — শুনে, বলে, মিলিয়ে।</p><ul><li>একটা পরিস্থিতি বাছো, বাক্যে চাপ দিলে ইংরেজি উচ্চারণ শুনবে।</li><li>“বাংলা দেখে বলো” মোডে বাংলা দেখে আগে নিজে ইংরেজিতে বলো, তারপর মিলিয়ে নাও।</li><li>কুইজে ঠিক বাক্যটা বাছো।</li></ul>',
  helpEn: '<p>Short English sentences for everyday situations — listen, say, check.</p>',
  mount(root, U) {
    const t = U.t, say = s => U.say(s, 'en-US');
    const S = [[t('🏠 বাসায়', '🏠 At home'), [['Good morning, Mum!', 'সুপ্রভাত, মা!'], ['I am hungry.', 'আমার ক্ষুধা লেগেছে।'], ['Can I have some water, please?', 'আমাকে একটু পানি দেবে, প্লিজ?'], ['Where is my bag?', 'আমার ব্যাগ কোথায়?'], ['I have finished my homework.', 'আমার বাড়ির কাজ শেষ।'], ['Please turn off the fan.', 'দয়া করে পাখাটা বন্ধ করো।'], ['Good night, sleep well.', 'শুভরাত্রি, ভালো ঘুমাও।']]],
      [t('🏫 স্কুলে', '🏫 At school'), [['May I come in, sir?', 'স্যার, আসতে পারি?'], ['I did not understand. Could you explain again?', 'বুঝিনি। আবার বুঝিয়ে বলবেন?'], ['Can I borrow your pencil?', 'তোমার পেন্সিলটা ধার নিতে পারি?'], ['What is the homework for today?', 'আজকের বাড়ির কাজ কী?'], ['May I go to the washroom?', 'ওয়াশরুমে যেতে পারি?'], ['Thank you, teacher.', 'ধন্যবাদ, শিক্ষক।']]],
      [t('🛒 দোকানে', '🛒 At the shop'), [['How much is this?', 'এটার দাম কত?'], ['Do you have a smaller size?', 'এর চেয়ে ছোট মাপ আছে?'], ['It is too expensive.', 'এটা অনেক দামি।'], ['I will take two of these.', 'আমি এগুলো দুটো নেব।'], ['Can I get the change, please?', 'খুচরাটা দেবেন, প্লিজ?'], ['Can I pay by mobile banking?', 'মোবাইল ব্যাংকিংয়ে দিতে পারি?']]],
      [t('🩺 ডাক্তারের কাছে', '🩺 At the doctor'), [['I have a headache.', 'আমার মাথাব্যথা।'], ['I have had a fever since yesterday.', 'গতকাল থেকে জ্বর।'], ['My stomach hurts.', 'আমার পেট ব্যথা করছে।'], ['How many times a day should I take this?', 'এটা দিনে কয়বার খাব?'], ['Thank you, doctor.', 'ধন্যবাদ, ডাক্তার।']]],
      [t('🚌 পথে ও ভ্রমণে', '🚌 On the way'), [['Excuse me, where is the bus stop?', 'মাফ করবেন, বাস স্টপ কোথায়?'], ['How long does it take to get there?', 'সেখানে যেতে কত সময় লাগে?'], ['Please stop here.', 'দয়া করে এখানে থামুন।'], ['I am lost. Can you help me?', 'আমি পথ হারিয়েছি। সাহায্য করবেন?'], ['Which platform is the train to Chattogram on?', 'চট্টগ্রামের ট্রেন কোন প্ল্যাটফর্মে?']]],
      [t('🤝 পরিচয় ও ভদ্রতা', '🤝 Meeting people'), [['Nice to meet you.', 'আপনার সাথে পরিচিত হয়ে ভালো লাগল।'], ['My name is Rahim. What is your name?', 'আমার নাম রহিম। আপনার নাম কী?'], ['I am from Bangladesh.', 'আমি বাংলাদেশ থেকে।'], ['Sorry, I am late.', 'দুঃখিত, দেরি হয়ে গেল।'], ['Could you speak slowly, please?', 'একটু আস্তে বলবেন, প্লিজ?'], ['See you tomorrow!', 'কাল দেখা হবে!']]]];
    let si = 0, mode = 'learn';
    root.innerHTML = '<div class="row" id="deS"></div><div class="row" id="deM"></div><div id="deB"></div><p class="hint">' + t('উচ্চারণ ডিভাইসের ইংরেজি ভয়েস দিয়ে। প্রতিদিন ৩টা বাক্য সত্যি কাজে বলো — এভাবেই মুখে ইংরেজি আসে।', 'Uses your device’s English voice. Use 3 sentences for real every day.') + '</p>';
    root.querySelector('#deS').append(U.seg(S.map((s, i) => [i, s[0]]), 0, v => { si = +v; draw(); }));
    root.querySelector('#deM').append(U.seg([['learn', t('শোনো ও পড়ো', 'Listen & read')], ['say', t('বাংলা দেখে বলো', 'Say it from Bangla')], ['quiz', t('কুইজ', 'Quiz')]], mode, v => { mode = v; draw(); }));
    function draw() {
      const B = root.querySelector('#deB'), L = S[si][1]; B.innerHTML = '';
      if (mode === 'learn') { B.innerHTML = L.map(([e, b]) => `<div class="box arLine" data-e="${U.esc(e)}" style="cursor:pointer"><div style="font-size:21px;font-weight:700">🔊 ${U.esc(e)}</div><div class="hint">${b}</div></div>`).join(''); B.onclick = e => { const x = e.target.closest('[data-e]'); if (x) say(x.dataset.e); }; }
      if (mode === 'say') { let i = 0; const show = (rev) => { const [e, b] = L[i]; B.innerHTML = `<div class="box arFlash"><div style="font-size:22px;font-weight:800">${b}</div>${rev ? `<div style="font-size:22px;color:#1c7ed6;margin-top:10px">${U.esc(e)}</div>` : `<div class="hint">${t('আগে জোরে ইংরেজিতে বলো, তারপর “দেখাও” চাপো', 'Say it aloud first, then press Show')}</div>`}</div>`; const r = U.el('div', { class: 'row' }); r.append(U.btn(t('দেখাও ও শোনো', 'Show & listen'), () => { show(true); say(e); }, 'pri'), U.btn(t('পরেরটা', 'Next'), () => { i = (i + 1) % L.length; show(false); })); B.append(r); }; show(false); }
      if (mode === 'quiz') { const q = () => { const xs = U.shuffle(L), x = xs[0]; B.innerHTML = `<div class="box"><p style="font-size:20px">${x[1]}</p><div class="arOpts"></div></div>`; U.shuffle(xs.slice(0, 4)).forEach(o => B.querySelector('.arOpts').append(U.btn(o[0], () => { if (o === x) { U.good(); say(o[0]); U.after(q, 1300); } else U.bad(); }))); }; q(); }
    }
    draw();
  }
});
