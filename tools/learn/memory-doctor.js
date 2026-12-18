// মনে রাখার ডাক্তার — সমস্যা বলো, কৌশল নাও: প্ল্যান A কাজ না করলে B, তারপর C
Lab.register({
  id: 'memory-doctor', order: 585, name: 'মনে রাখার ডাক্তার', en: 'Memory doctor', zh: '记忆医生', cat: 'memory', grades: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  desc: 'সমস্যা বলো — কৌশল পাও; না হলে পরেরটা', descEn: 'Tell your problem, get a technique — if it fails, try the next',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="24" fill="#fff0f6" stroke="#d6336c" stroke-width="3"/><path d="M24 18v14a8 8 0 0 0 16 0V18" fill="none" stroke="#1d2340" stroke-width="3"/><circle cx="46" cy="44" r="6" fill="#d6336c"/><path d="M32 40v6q0 6 8 4" fill="none" stroke="#1d2340" stroke-width="3"/></svg>',
  help: '<p><b>কীভাবে ব্যবহার করবে:</b> তোমার সমস্যাটা বাছো (যেমন “পড়ে ভুলে যাই”)। ডাক্তার তিনটা পরিকল্পনা দেবে — <b>প্ল্যান A</b> আগে এক সপ্তাহ চেষ্টা করো। কাজ না হলে <b>B</b>, তারপর <b>C</b>। প্রতিটির পাশে লেখা আছে কতটা বিজ্ঞানে প্রমাণিত।</p><ul><li>🔬 <b>শক্ত প্রমাণ</b> — অনেক গবেষণায় কাজ করেছে।</li><li>📗 <b>ভালো প্রমাণ</b> — গবেষণা আছে, তবে কম।</li><li>💡 <b>অভিজ্ঞদের টিপ</b> — শিক্ষক-শিক্ষার্থীরা কাজে লাগিয়েছেন; তোমার কাজে লাগে কিনা যাচাই করো।</li></ul><p>প্রতিটি মানুষ আলাদা — যেটা তোমার কাজে লাগে সেটা রেখে দাও (⭐ চাপো)।</p>',
  helpEn: '<p>Pick your problem (e.g. “I forget what I read”). The doctor gives three plans — try <b>Plan A</b> for a week; if it does not help, try <b>B</b>, then <b>C</b>. Each plan shows how strong the scientific evidence is: 🔬 strong, 📗 good, 💡 tip from experienced learners. Star (⭐) the ones that work for you.</p>',
  mount(root, U) {
    const t = U.t, EV = { s: ['🔬 শক্ত প্রমাণ', '🔬 Strong evidence', '#2b8a3e'], g: ['📗 ভালো প্রমাণ', '📗 Good evidence', '#1c7ed6'], p: ['💡 অভিজ্ঞদের টিপ', '💡 Learners’ tip', '#e8590c'] };
    // [ইমোজি, সমস্যা বাংলা, ইংরেজি, [প্ল্যান: [নাম bn, en, ধাপ bn, ধাপ en, প্রমাণ, টুল]]]
    const P = [
      ['😵', 'পড়ি, কিন্তু কয়েক দিনে ভুলে যাই', 'I read but forget in a few days', [
        ['ব্যবধানে রিভিশন', 'Spaced revision', '১ দিন, ৩ দিন, ৭ দিন, ১৪ দিন পরে ৫ মিনিট করে আবার দেখো। খাতার কোণে তারিখ লিখে রাখো।', 'Revise for 5 minutes after 1, 3, 7 and 14 days. Write the dates in the corner of your notebook.', 's', 'forgetting-curve'],
        ['বই বন্ধ করে বলো (অ্যাকটিভ রিকল)', 'Close the book and recall', 'পড়া শেষে বই বন্ধ করে যা মনে আছে খাতায় লেখো (ব্লার্টিং)। তারপর বই খুলে লাল কালিতে যা বাদ পড়েছে যোগ করো।', 'After reading, close the book and write everything you remember (blurting). Then open it and add what you missed in red.', 's', 'study-timer'],
        ['অন্যকে শেখাও', 'Teach someone', 'ছোট ভাই-বোন, বন্ধু বা পুতুলকে ৫ মিনিটে পড়াটা বোঝাও। যেখানে আটকে যাও সেটাই আবার পড়ো।', 'Explain it in 5 minutes to a sibling, friend or toy. Re-read where you get stuck.', 'g', 'feynman']]],
      ['📜', 'লম্বা তালিকা/ক্রম মনে থাকে না', 'I can’t remember long lists or orders', [
        ['স্মৃতির প্রাসাদ', 'Memory palace', 'বাড়ির দরজা থেকে শোবার ঘর — একটা পথ ঠিক করো, প্রতিটি জায়গায় একটা জিনিসের মজার ছবি বসাও।', 'Choose a route through your home and place a funny picture of each item at each spot.', 's', 'memory-palace'],
        ['আদ্যক্ষরের বাক্য', 'First-letter sentence', 'প্রথম অক্ষর দিয়ে শব্দ বা বাক্য বানাও: রংধনুর রং = “বেনীআসহকলা”।', 'Make a word or sentence from first letters: rainbow = “ROY G BIV”.', 'g', ''],
        ['গল্প জুড়ে দাও', 'Link into a story', 'প্রথম জিনিসটা দ্বিতীয়টার সাথে একটা হাস্যকর গল্পে জুড়ে দাও, তারপর দ্বিতীয়টা তৃতীয়টার সাথে…', 'Join item 1 to item 2 in a silly story, then 2 to 3, and so on.', 'g', 'peg-system']]],
      ['🔢', 'সূত্র, সাল, ফোন নম্বর ভুলে যাই', 'I forget formulas, dates, numbers', [
        ['দলে ভাগ করো (চাঙ্কিং)', 'Chunking', 'লম্বা সংখ্যা ২–৪ অঙ্কের দলে ভাগ করো: ১৯৫২২১ → ১৯৫২ | ২১ (একুশে ফেব্রুয়ারি, ১৯৫২)।', 'Split long numbers into groups of 2–4 digits and give each group a meaning.', 's', 'chunking'],
        ['সূত্রটা নিজে বের করো', 'Derive the formula', 'মুখস্থ না করে একবার নিজে প্রমাণ/আঁকো (যেমন পিথাগোরাস)। বুঝে নিলে ভুললেও আবার বের করতে পারবে।', 'Derive or draw it yourself once (e.g. Pythagoras). If you understand it, you can rebuild it.', 'g', 'pythagoras'],
        ['সংখ্যাকে শব্দ বানাও', 'Turn numbers into words', 'মেজর সিস্টেমে প্রতিটি অঙ্ক একটা ব্যঞ্জন: ৩২ = “মন”। শব্দ দিয়ে ছবি বানাও।', 'With the major system each digit is a consonant sound — turn numbers into picture words.', 'p', 'chunking']]],
      ['🔤', 'ইংরেজি/বিদেশি শব্দ মনে থাকে না', 'I can’t remember new words', [
        ['কি-ওয়ার্ড ছবি', 'Keyword image', 'বিদেশি শব্দের মতো শোনায় এমন বাংলা শব্দ খোঁজো আর দুটো মিলিয়ে ছবি বানাও।', 'Find a word in your language that sounds similar and make a picture linking both.', 's', ''],
        ['ফ্ল্যাশকার্ড + বাক্স', 'Flashcards in boxes', 'এক পাশে শব্দ, অন্য পাশে ছবি/অর্থ। লাইটনার বাক্সে রাখো, রোজ ১০ মিনিট।', 'Word on one side, picture/meaning on the other. Use a Leitner box, 10 minutes daily.', 's', 'study-timer'],
        ['বাক্যে ব্যবহার করো', 'Use it in sentences', 'প্রতিটি নতুন শব্দ দিয়ে নিজের জীবনের একটা বাক্য বানাও আর জোরে বলো।', 'Make a sentence about your own life with each word and say it aloud.', 'g', 'memory-match']]],
      ['🥱', 'পড়তে বসলে মন বসে না', 'I can’t focus when I study', [
        ['পোমোডোরো', 'Pomodoro', 'মাত্র ২৫ মিনিট (ছোটদের ১৫ মিনিট) — তারপর ৫ মিনিট বিরতি। ফোন অন্য ঘরে।', 'Only 25 minutes (15 for young kids), then a 5-minute break. Phone in another room.', 'p', 'study-timer'],
        ['ছোট লক্ষ্য লেখো', 'Write a tiny goal', '“পড়ব” না লিখে লেখো “৫টা শব্দ শিখব” বা “২টা অঙ্ক করব”। শেষ হলে টিক দাও।', 'Not “study” but “learn 5 words” or “solve 2 sums”. Tick it when done.', 'g', ''],
        ['শরীর নাড়াও', 'Move your body', 'পড়ার আগে ৫–১০ মিনিট হাঁটো বা লাফাও; পানি খাও; আলোয় বসো।', 'Walk or jump for 5–10 minutes before studying; drink water; sit in good light.', 'g', '']]],
      ['😰', 'পরীক্ষায় গিয়ে মাথা ফাঁকা হয়ে যায়', 'My mind goes blank in exams', [
        ['আগে নিজে পরীক্ষা দাও', 'Practice tests', 'বাড়িতে ঘড়ি ধরে পুরোনো প্রশ্ন সমাধান করো। পরীক্ষার মতো অভ্যাস করলে ভয় কমে।', 'Solve past papers at home with a timer. Practising like the real thing reduces fear.', 's', ''],
        ['ধীরে শ্বাস', 'Slow breathing', '৪ গুনে শ্বাস নাও, ৪ গুনে ধরো, ৬ গুনে ছাড়ো — ৩ বার। তারপর সহজ প্রশ্ন দিয়ে শুরু করো।', 'Breathe in for 4, hold for 4, out for 6 — three times. Start with an easy question.', 'g', ''],
        ['শুরুতেই মাথা খালি করো', 'Brain dump first', 'প্রশ্ন পেয়েই খাতার কোণে মনে থাকা সূত্র/শব্দ লিখে ফেলো, তারপর উত্তর শুরু করো।', 'As soon as the exam starts, jot formulas/keywords in a corner, then begin.', 'p', '']]],
      ['📖', 'বুঝি না, শুধু মুখস্থ করি', 'I memorise but don’t understand', [
        ['ফাইনম্যান কৌশল', 'Feynman technique', 'সহজ ভাষায় লেখো যেন ছোট শিশু বোঝে; যেখানে কঠিন শব্দ লাগছে সেখানে বোঝার ফাঁক।', 'Write it simply for a child; where you need hard words, you have a gap.', 'g', 'feynman'],
        ['“কেন?” জিজ্ঞেস করো', 'Ask “why?”', 'প্রতিটি তথ্যের পর জিজ্ঞেস করো “কেন সত্যি? কীভাবে?” — উত্তর খোঁজো।', 'After each fact ask “why is it true? how?” and find the answer.', 's', 'techniques'],
        ['হাতে-কলমে দেখো', 'See it hands-on', 'এই অ্যাপের সিমুলেশনে নিজে নেড়েচেড়ে দেখো — তারপর বইয়ের সংজ্ঞা আবার পড়ো।', 'Play with a simulation in this app first, then re-read the textbook definition.', 'g', '']]],
      ['🗺️', 'অনেক অধ্যায় একসাথে গুলিয়ে যায়', 'Many chapters get mixed up', [
        ['মাইন্ড ম্যাপ', 'Mind map', 'মাঝখানে অধ্যায়ের নাম, শাখায় শাখায় উপবিষয় — রং আর ছোট ছবি দিয়ে।', 'Chapter in the middle, branches for subtopics, with colours and little pictures.', 'g', 'mind-map'],
        ['মিশিয়ে অনুশীলন', 'Mix your practice', 'এক অধ্যায়ের সব অঙ্ক একটানা না করে বিভিন্ন অধ্যায় মিশিয়ে করো।', 'Mix questions from different chapters instead of one chapter at a time.', 's', ''],
        ['কর্নেল নোট', 'Cornell notes', 'পাতার বাঁ পাশে প্রশ্ন, ডান পাশে নোট, নিচে ২ লাইনের সারাংশ।', 'Questions on the left, notes on the right, a 2-line summary at the bottom.', 'p', '']]],
      ['🌙', 'রাত জেগে পড়ি, সকালে কিছু মনে নেই', 'I study late at night and forget by morning', [
        ['ঘুমাও!', 'Sleep!', 'ঘুমের সময় মস্তিষ্ক দিনের পড়া পাকা করে। ৬–১২ বছর বয়সে ৯–১২ ঘণ্টা, কিশোরদের ৮–১০ ঘণ্টা।', 'Sleep locks in what you learned. Ages 6–12 need 9–12 hours, teenagers 8–10.', 's', ''],
        ['ঘুমের আগে হালকা রিভিশন', 'Light review before bed', 'ঘুমানোর আগে ১০ মিনিট ফ্ল্যাশকার্ড, সকালে উঠে আবার ৫ মিনিট।', '10 minutes of flashcards before bed, 5 minutes again in the morning.', 'p', 'study-timer'],
        ['আগের দিন থেকে শুরু', 'Start earlier', 'পরীক্ষার আগের রাতে নয় — এক সপ্তাহ আগে থেকে রোজ অল্প অল্প।', 'Not the night before — a little every day from a week earlier.', 's', 'forgetting-curve']]],
      ['🎨', 'বিজ্ঞানের চিত্র/প্রক্রিয়া মনে থাকে না', 'I can’t remember diagrams or processes', [
        ['নিজে এঁকে লেবেল দাও', 'Draw and label', 'বই দেখে একবার আঁকো, তারপর না দেখে আঁকো আর লেবেল দাও। মিলিয়ে দেখো।', 'Draw it once from the book, then from memory with labels; compare.', 's', 'sketch'],
        ['ধাপে ধাপে গল্প', 'Step-by-step story', 'প্রক্রিয়াটাকে চরিত্রসহ গল্প বানাও: “পানির ফোঁটা সূর্যের তাপে আকাশে উড়ল…”।', 'Turn the process into a story with characters.', 'p', ''],
        ['ছবি + শব্দ', 'Pictures + words', 'প্রতিটি ধাপের পাশে ছোট ছবি — মস্তিষ্ক দুই পথে মনে রাখে।', 'A small picture next to each step — the brain stores it two ways.', 'g', 'body-organs']]],
      ['🔁', 'একই ভুল বারবার করি', 'I keep making the same mistakes', [
        ['ভুলের খাতা', 'Mistake notebook', 'প্রতিটি ভুল, কেন হলো, আর ঠিকটা কী — আলাদা খাতায় লেখো। সপ্তাহে একবার দেখো।', 'Write each mistake, why it happened and the right way in a notebook; review weekly.', 'p', ''],
        ['ইচ্ছাকৃত অনুশীলন', 'Deliberate practice', 'দুর্বল জায়গাটাই বেছে ছোট ছোট প্রশ্নে বারবার অনুশীলন, সাথে সাথে উত্তর মিলাও।', 'Practise exactly your weak spot with short questions and instant checking.', 's', ''],
        ['আগে আন্দাজ, পরে দেখো', 'Guess first, then check', 'উত্তর দেখার আগে নিজে আন্দাজ করো — ভুল হলেও পরে বেশি মনে থাকে।', 'Guess before looking at the answer — even wrong guesses help you remember.', 'g', 'binary-search']]],
      ['😞', '“আমি পারব না” মনে হয়', 'I feel “I can’t do it”', [
        ['“এখনও” শব্দটা যোগ করো', 'Add the word “yet”', '“আমি পারি না” না বলে বলো “আমি এখনও পারি না”। মস্তিষ্ক অনুশীলনে বাড়ে।', 'Say “I can’t do it yet”. Your brain grows with practice.', 'g', ''],
        ['ছোট জয় গোনো', 'Count small wins', 'রোজ যা শিখলে তার একটা তারকা দাও। ৭ দিনের তারকা দেখলেই বুঝবে কত এগিয়েছ।', 'Give yourself a star for each thing learned; see 7 days of stars.', 'p', 'good-choices'],
        ['সাহায্য চাও', 'Ask for help', 'শিক্ষক, বাবা-মা বা বন্ধুকে বলো কোথায় আটকে আছ। সাহায্য চাওয়া সাহসের কাজ।', 'Tell a teacher, parent or friend where you are stuck. Asking is brave.', 'p', '']]]
    ];
    let saved = U.store.get('mdStar', []), cur = null;
    root.innerHTML = `<p style="font-size:20px">${t('🩺 কী সমস্যা হচ্ছে? একটা বাছো:', '🩺 What is the problem? Pick one:')}</p><div id="mdP" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr));gap:8px"></div><div id="mdR"></div><div id="mdS"></div>`;
    root.querySelector('#mdP').innerHTML = P.map((p, i) => `<button class="box" data-i="${i}" style="text-align:left;cursor:pointer;display:flex;gap:10px;align-items:center;font:inherit;font-size:16px;border:2px solid var(--line)"><span style="font-size:30px">${p[0]}</span><span>${U.esc(t(p[1], p[2]))}</span></button>`).join('');
    root.querySelector('#mdP').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; cur = +b.dataset.i; root.querySelectorAll('#mdP [data-i]').forEach(x => x.style.borderColor = +x.dataset.i === cur ? '#d6336c' : 'var(--line)'); Snd.play('magic'); show(0); };
    function show(k) { const p = P[cur], R = root.querySelector('#mdR');
      R.innerHTML = `<div class="box" style="margin-top:12px;border-left:6px solid #d6336c"><b style="font-size:20px">${p[0]} ${U.esc(t(p[1], p[2]))}</b><div class="row" style="margin:8px 0">${p[3].map((pl, j) => `<button class="btn ${j === k ? 'pri' : ''}" data-k="${j}">${t('প্ল্যান ', 'Plan ')}${'ABC'[j]}</button>`).join('')}</div><div id="mdC"></div></div>`;
      const pl = p[3][k], ev = EV[pl[4]], id = cur + '-' + k, on = saved.includes(id);
      R.querySelector('#mdC').innerHTML = `<div style="animation:pop .35s"><div style="font-size:22px;font-weight:800">${'ABC'[k]}. ${U.esc(t(pl[0], pl[1]))}</div><span style="display:inline-block;background:${ev[2]};color:#fff;border-radius:99px;padding:2px 10px;font-size:13px;margin:6px 0">${t(ev[0], ev[1])}</span><p style="font-size:18px">${U.esc(t(pl[2], pl[3]))}</p><div class="row" id="mdB"></div>${k < 2 ? `<p class="hint">${t('এক সপ্তাহ চেষ্টা করেও কাজ না হলে → প্ল্যান ', 'Tried for a week and it didn’t help? → Plan ')}${'ABC'[k + 1]}</p>` : `<p class="hint">${t('তিনটাই চেষ্টা করেছো? দুটো একসাথে মিলিয়ে দেখো, আর শিক্ষককে জানাও।', 'Tried all three? Combine two of them, and tell your teacher.')}</p>`}</div>`;
      const B = R.querySelector('#mdB');
      if (pl[5] && Lab.tools.some(x => x.id === pl[5])) B.append(U.btn(t('▶ অ্যাপে অনুশীলন করো', '▶ Practise in the app'), () => location.hash = pl[5], 'pri'));
      B.append(U.btn(on ? t('⭐ আমার কাজে লাগে', '⭐ Works for me') : t('☆ কাজে লাগলে তারকা দাও', '☆ Star if it works'), () => { saved = on ? saved.filter(x => x !== id) : saved.concat(id); U.store.set('mdStar', saved); Snd.play(on ? 'drop' : 'magic'); show(k); stars(); }));
      if (k < 2) B.append(U.btn(t('কাজ হয়নি → পরের প্ল্যান', 'Didn’t work → next plan'), () => { Snd.play('slide'); show(k + 1); }));
      B.append(U.btn('🔊', () => U.say(t(pl[0] + '। ' + pl[2], pl[1] + '. ' + pl[3]), U.lang === 'en' ? 'en-US' : undefined)));
      R.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { Snd.play('click'); show(+b.dataset.k); });
      if (k === 0) R.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    function stars() { const S = root.querySelector('#mdS'); if (!saved.length) { S.innerHTML = ''; return; }
      S.innerHTML = `<div class="box" style="margin-top:12px"><b>⭐ ${t('আমার কাজে লাগা কৌশল', 'Techniques that work for me')}</b><ul>${saved.map(id => { const [a, b] = id.split('-').map(Number), pl = P[a] && P[a][3][b]; return pl ? `<li>${U.esc(t(pl[0], pl[1]))} <span class="hint">— ${U.esc(t(P[a][1], P[a][2]))}</span></li>` : ''; }).join('')}</ul></div>`; }
    stars();
  }
});
