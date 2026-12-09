// জোড়া মেলাও — কার্ড উল্টে মনে রাখার খেলা (কাজের স্মৃতি + বিষয় শেখা একসাথে)
Lab.register({
  id: 'memory-match', order: 615, name: 'জোড়া মেলাও', en: 'Memory match', zh: '翻牌配对', cat: 'memory', grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  desc: 'কার্ড উল্টে জোড়া খোঁজো — শব্দ, মৌল, রাজধানী', descEn: 'Flip cards to find pairs — words, elements, capitals',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="10" width="22" height="30" rx="5" fill="#d6336c"/><rect x="36" y="10" width="22" height="30" rx="5" fill="#fff0f6" stroke="#d6336c" stroke-width="3"/><text x="47" y="31" text-anchor="middle" font-size="16">🍎</text><rect x="20" y="30" width="22" height="30" rx="5" fill="#fff0f6" stroke="#d6336c" stroke-width="3"/><text x="31" y="51" text-anchor="middle" font-size="12" font-weight="800">Apple</text></svg>',
  help: '<p><b>কীভাবে খেলবে:</b> দুটো কার্ড উল্টাও। মিললে থেকে যাবে, না মিললে আবার উল্টে যাবে — কোন কার্ড কোথায় ছিল মনে রাখো!</p><ul><li>এতে <b>কাজের স্মৃতি</b> (working memory) আর বিষয়ের জ্ঞান একসাথে বাড়ে।</li><li><b>কৌশল:</b> প্রতিটি কার্ডের জায়গা মনে মনে বলো — “উপরের বাঁয়ে আপেল”। জায়গার সাথে জুড়ে দিলে বেশি মনে থাকে (স্মৃতির প্রাসাদের ছোট রূপ)।</li><li>কম চালে শেষ করলে বেশি তারকা।</li></ul>',
  helpEn: '<p>Flip two cards. If they match they stay; if not, they flip back — remember where each card was! Tip: say the position in your head (“top-left: apple”). Linking things to places is a mini memory palace. Fewer moves = more stars.</p>',
  mount(root, U) {
    const t = U.t;
    const DECKS = {
      words: [t('ইংরেজি শব্দ', 'English–Bangla'), [['🍎 Apple', 'আপেল'], ['🐟 Fish', 'মাছ'], ['📚 Book', 'বই'], ['🌧️ Rain', 'বৃষ্টি'], ['🏠 House', 'বাড়ি'], ['🌙 Moon', 'চাঁদ'], ['🐦 Bird', 'পাখি'], ['💧 Water', 'পানি'], ['🌳 Tree', 'গাছ'], ['☀️ Sun', 'সূর্য']]],
      chem: [t('মৌল ও প্রতীক', 'Elements & symbols'), [['H', t('হাইড্রোজেন', 'Hydrogen')], ['O', t('অক্সিজেন', 'Oxygen')], ['C', t('কার্বন', 'Carbon')], ['N', t('নাইট্রোজেন', 'Nitrogen')], ['Na', t('সোডিয়াম', 'Sodium')], ['Fe', t('লোহা', 'Iron')], ['Au', t('সোনা', 'Gold')], ['Ag', t('রুপা', 'Silver')], ['Cu', t('তামা', 'Copper')], ['Ca', t('ক্যালসিয়াম', 'Calcium')]]],
      capitals: [t('দেশ ও রাজধানী', 'Countries & capitals'), [[t('🇧🇩 বাংলাদেশ', '🇧🇩 Bangladesh'), t('ঢাকা', 'Dhaka')], [t('🇮🇳 ভারত', '🇮🇳 India'), t('নয়াদিল্লি', 'New Delhi')], [t('🇨🇳 চীন', '🇨🇳 China'), t('বেইজিং', 'Beijing')], [t('🇯🇵 জাপান', '🇯🇵 Japan'), t('টোকিও', 'Tokyo')], [t('🇳🇵 নেপাল', '🇳🇵 Nepal'), t('কাঠমান্ডু', 'Kathmandu')], [t('🇸🇦 সৌদি আরব', '🇸🇦 Saudi Arabia'), t('রিয়াদ', 'Riyadh')], [t('🇬🇧 যুক্তরাজ্য', '🇬🇧 UK'), t('লন্ডন', 'London')], [t('🇫🇷 ফ্রান্স', '🇫🇷 France'), t('প্যারিস', 'Paris')], [t('🇪🇬 মিশর', '🇪🇬 Egypt'), t('কায়রো', 'Cairo')], [t('🇧🇹 ভুটান', '🇧🇹 Bhutan'), t('থিম্পু', 'Thimphu')]]],
      times: [t('নামতা', 'Times tables'), [['৩ × ৪', '১২'], ['৬ × ৭', '৪২'], ['৮ × ৮', '৬৪'], ['৯ × ৬', '৫৪'], ['৭ × ৮', '৫৬'], ['৫ × ৯', '৪৫'], ['৪ × ৬', '২৪'], ['৯ × ৯', '৮১'], ['৬ × ৮', '৪৮'], ['৭ × ৭', '৪৯']].map(p => p.map(x => U.lang === 'en' ? x.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)) : x))],
      shapes: [t('ছবি মেলাও (ছোটদের)', 'Picture pairs (little ones)'), ['🐘', '🦁', '🐸', '🦋', '🚗', '⚽', '🌼', '🍌', '🐢', '🎈'].map(e => [e, e])]
    };
    let deck = 'words', N = 6, cards = [], open = [], moves = 0, found = 0, t0 = 0, lock = false, timer;
    root.innerHTML = '<div class="row" id="mmD"></div><div class="row" id="mmN"></div><div class="hint" id="mmI" style="font-size:17px"></div><div id="mmG" style="display:grid;gap:8px;perspective:900px;margin-top:8px"></div>';
    root.querySelector('#mmD').append(U.seg(Object.entries(DECKS).map(([k, v]) => [k, v[0]]), deck, v => { deck = v; start(); }));
    root.querySelector('#mmN').append(U.seg([['4', t('সহজ (৮)', 'Easy (8)')], ['6', t('মাঝারি (১২)', 'Medium (12)')], ['8', t('কঠিন (১৬)', 'Hard (16)')], ['10', t('মাস্টার (২০)', 'Master (20)')]], String(N), v => { N = +v; start(); }));
    function start() { clearInterval(timer); const pairs = U.shuffle(DECKS[deck][1].slice()).slice(0, N); cards = U.shuffle(pairs.flatMap((p, i) => [{ k: i, s: p[0] }, { k: i, s: p[1] }])).map(c => Object.assign(c, { up: false, done: false })); open = []; moves = 0; found = 0; t0 = 0; lock = false; draw(); info(); Snd.play('whoosh'); }
    function info() { if (!root.querySelector('#mmI')) return; const sec = t0 ? Math.round((Date.now() - t0) / 1000) : 0; root.querySelector('#mmI').textContent = t(`চাল: ${U.bn(moves)} · জোড়া: ${U.bn(found)}/${U.bn(N)} · সময়: ${U.bn(sec)} সে.`, `Moves: ${moves} · Pairs: ${found}/${N} · Time: ${sec}s`); }
    function draw() { const G = root.querySelector('#mmG'); if (!G) return; const cols = N <= 4 ? 4 : N <= 6 ? 4 : N <= 8 ? 4 : 5; G.style.gridTemplateColumns = `repeat(${cols},minmax(0,1fr))`;
      G.innerHTML = cards.map((c, i) => `<button data-i="${i}" aria-label="card" style="aspect-ratio:3/4;border:0;border-radius:14px;padding:4px;font:inherit;font-weight:800;font-size:clamp(13px,3.6vw,20px);transition:transform .35s, background .35s;transform:rotateY(${c.up || c.done ? 0 : 180}deg);background:${c.done ? '#d3f9d8' : c.up ? '#fff' : '#d6336c'};color:${c.up || c.done ? '#1d2340' : 'transparent'};box-shadow:0 3px 0 rgba(0,0,0,.12);${c.done ? 'opacity:.75' : ''}"><span style="display:block;transform:rotateY(${c.up || c.done ? 0 : 180}deg);word-break:break-word">${c.up || c.done ? U.esc(c.s) : '?'}</span></button>`).join('');
      G.onclick = e => { const b = e.target.closest('[data-i]'); if (!b || lock) return; const i = +b.dataset.i, c = cards[i]; if (c.up || c.done) return;
        if (!t0) { t0 = Date.now(); timer = setInterval(() => root.isConnected ? info() : clearInterval(timer), 1000); }
        c.up = true; open.push(i); Snd.play('pop', 1 + open.length * .1); draw();
        if (open.length === 2) { moves++; const [a, b2] = open.map(x => cards[x]); lock = true;
          if (a.k === b2.k) { setTimeout(() => { a.done = b2.done = true; open = []; lock = false; found++; Snd.play('good'); draw(); info(); if (found === N) finish(); }, 350); }
          else setTimeout(() => { a.up = b2.up = false; open = []; lock = false; Snd.play('drop'); draw(); info(); }, 900); }
        info(); }; }
    function finish() { clearInterval(timer); const best = N * 1.5, st = moves <= best ? 3 : moves <= N * 2.2 ? 2 : 1; U.win(t(`${'⭐'.repeat(st)} ${U.bn(moves)} চালে শেষ!`, `${'⭐'.repeat(st)} Finished in ${moves} moves!`)); }
    start();
    return () => clearInterval(timer);
  }
});
