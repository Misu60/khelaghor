// খাদ্যশৃঙ্খল — সুন্দরবন, পুকুর, মাঠ: কে কাকে খায়, শক্তি কোথায় যায়
Lab.register({
  id: 'food-chain', order: 800, name: 'খাদ্যশৃঙ্খল', en: 'Food chains', zh: '食物链', cat: 'nature', grades: [3, 4, 5, 6, 7, 8, 9, 10],
  desc: 'কে কাকে খায়? একটা হারালে কী হয়?', descEn: 'Who eats whom? What if one disappears?',
  icon: '<svg viewBox="0 0 64 64"><text x="2" y="44" font-size="18">🌿</text><path d="M22 38h6" stroke="#2f9e44" stroke-width="3"/><text x="26" y="44" font-size="18">🦌</text><path d="M44 38h4" stroke="#2f9e44" stroke-width="3"/><text x="44" y="44" font-size="18">🐅</text></svg>',
  help: '<p><b>কী শিখবে:</b> সূর্যের শক্তি গাছ ধরে রাখে (উৎপাদক)। তৃণভোজী গাছ খায়, মাংসাশী তাকে খায় — এভাবে শক্তি এক ধাপ থেকে আরেক ধাপে যায়। প্রতি ধাপে প্রায় ৯০% শক্তি হারায় (তাপ, চলাফেরা), মাত্র ~১০% পরের ধাপে যায়।</p><ul><li><b>সাজাও:</b> প্রাণীগুলো ঠিক ক্রমে বসাও — নিচের কার্ডে চাপো।</li><li><b>একটা সরিয়ে দাও:</b> একটা প্রাণী হারিয়ে গেলে বাকিদের কী হয় দেখো — প্রকৃতিতে সবাই সবার ওপর নির্ভরশীল।</li><li>সুন্দরবনের বাঘ বাঁচাতে হরিণ, আর হরিণ বাঁচাতে গাছপালা বাঁচাতে হয়!</li></ul>',
  helpEn: '<p>Plants capture the sun’s energy (producers). Herbivores eat plants, carnivores eat them — energy passes up the chain, but about 90% is lost at each step, so only ~10% moves on. <b>Build:</b> tap the cards in the right order. <b>Remove one:</b> see what happens to the others — everything in nature depends on everything else. To save the Sundarbans tiger we must protect deer, and to save deer we must protect the forest!</p>',
  mount(root, U) {
    const t = U.t;
    const CH = {
      sundarban: [t('সুন্দরবন', 'Sundarbans'), [['☀️', 'সূর্য', 'Sun'], ['🌿', 'কেওড়া পাতা', 'Keora leaves'], ['🦌', 'চিত্রা হরিণ', 'Spotted deer'], ['🐅', 'রয়েল বেঙ্গল বাঘ', 'Royal Bengal tiger']]],
      pond: [t('পুকুর', 'Pond'), [['☀️', 'সূর্য', 'Sun'], ['🦠', 'শৈবাল (ফাইটোপ্ল্যাংকটন)', 'Algae (phytoplankton)'], ['🦐', 'জুপ্ল্যাংকটন', 'Zooplankton'], ['🐟', 'ছোট মাছ', 'Small fish'], ['🐦', 'মাছরাঙা', 'Kingfisher']]],
      field: [t('ধানখেত', 'Rice field'), [['☀️', 'সূর্য', 'Sun'], ['🌾', 'ধানগাছ', 'Rice plant'], ['🦗', 'ঘাসফড়িং', 'Grasshopper'], ['🐸', 'ব্যাঙ', 'Frog'], ['🐍', 'সাপ', 'Snake'], ['🦅', 'ঈগল', 'Eagle']]]
    };
    let eco = 'sundarban', placed = [], removed = -1, raf, ph = 0;
    root.innerHTML = '<div class="row" id="fcM"></div><svg class="fig" viewBox="0 0 640 260" id="fcS"></svg><div class="row" id="fcC" style="justify-content:center"></div><div class="box" id="fcI" style="font-size:18px"></div>';
    const svg = root.querySelector('#fcS');
    function start() { placed = []; removed = -1; cards(); info(); }
    const L = () => CH[eco][1];
    function cards() { const C = root.querySelector('#fcC'); C.innerHTML = ''; if (placed.length === L().length) { C.append(U.el('b', {}, t('একটা প্রাণী সরিয়ে দেখো কী হয় 👉', 'Remove one to see what happens 👉'))); L().slice(2).forEach((x, j) => C.append(U.btn(`${x[0]} ${t('হারাও', 'remove')}`, () => { removed = removed === j + 2 ? -1 : j + 2; Snd.play(removed > 0 ? 'bad' : 'magic'); info(); }, removed === j + 2 ? 'pri' : ''))); return; }
      U.shuffle(L().map((_, i) => i).filter(i => !placed.includes(i))).forEach(i => { const x = L()[i]; C.append(U.btn(`${x[0]} ${t(x[1], x[2])}`, () => { if (i === placed.length) { placed.push(i); Snd.play('pop', 1 + i * .1); if (placed.length === L().length) U.win(t('খাদ্যশৃঙ্খল তৈরি!', 'Food chain complete!')); cards(); info(); } else { U.bad(i === 0 ? t('শুরু হয় সূর্য থেকে', 'It starts with the Sun') : t(`${L()[placed.length][0]} আগে আসবে — কে কাকে খায় ভাবো`, `Think who eats whom — ${L()[placed.length][0]} comes next`)); } })); }); }
    function info() { const I = root.querySelector('#fcI'); if (placed.length < L().length) { I.innerHTML = t(`পরের ধাপ বাছো (${U.bn(placed.length + 1)}/${U.bn(L().length)})। নিয়ম: তীর মানে “শক্তি যায়” — যাকে খাওয়া হয় তার থেকে যে খায় তার দিকে।`, `Pick the next step (${placed.length + 1}/${L().length}). Arrows show where energy goes — from the eaten to the eater.`); return; }
      if (removed < 0) { I.innerHTML = t('প্রতি ধাপে শক্তি প্রায় ১০ ভাগের ১ ভাগ হয়ে যায় — তাই ওপরের শিকারি প্রাণী সংখ্যায় সবচেয়ে কম। (বার = শক্তির পরিমাণ)', 'Energy drops to about 1/10 at each step — that’s why top predators are fewest. (Bars = energy)'); return; }
      const r = L()[removed], below = L()[removed - 1], above = L()[removed + 1];
      I.innerHTML = `<b>${r[0]} ${t(r[1], r[2])} ${t('হারিয়ে গেলে:', 'disappears:')}</b><ul>${above ? `<li>⬆️ ${above[0]} ${t(above[1], above[2])} ${t('খাবার পাবে না — সংখ্যা কমে যাবে, হয়তো বিলুপ্ত হবে।', 'loses its food — its numbers fall, it may die out.')}</li>` : `<li>⬆️ ${t('এটাই সবার ওপরের শিকারি — এটা না থাকলে নিচের প্রাণী অনেক বেড়ে যাবে।', 'It is the top predator — without it the animals below grow out of control.')}</li>`}<li>⬇️ ${below[0]} ${t(below[1], below[2])} ${t('কেউ খাবে না — অনেক বেড়ে যাবে, তারপর তার খাবারও শেষ হয়ে যাবে!', 'has no predator — it multiplies, then eats up its own food!')}</li></ul><p class="hint">${t('প্রকৃতিতে ভারসাম্য খুব গুরুত্বপূর্ণ — তাই বন কাটা, অতিরিক্ত শিকার আর দূষণ বন্ধ করতে হয়।', 'Balance in nature matters — that’s why we must stop deforestation, overhunting and pollution.')}</p>`; }
    function draw() { if (!svg.isConnected) return; ph += .02; svg.innerHTML = ''; const n = L().length, w = 640 / n;
      L().forEach((x, i) => { const cx = w * i + w / 2, on = placed.includes(i), gone = removed === i, e = Math.pow(.1, Math.max(0, i - 1));
        const shake = removed > 0 && (i === removed + 1 || i === removed - 1) ? Math.sin(ph * 20) * 3 : 0;
        U.svg('circle', { cx: cx + shake, cy: 110, r: 38, fill: on ? (gone ? '#ffe3e3' : '#ebfbee') : 'var(--bg)', stroke: on ? '#2f9e44' : 'var(--line)', 'stroke-width': 3, 'stroke-dasharray': on ? '' : '6 5' }, svg);
        if (on) { const tx = U.svg('text', { x: cx + shake, y: 124, 'text-anchor': 'middle', 'font-size': 38, opacity: gone ? .25 : 1 }, svg); tx.textContent = x[0]; if (gone) { const c = U.svg('text', { x: cx, y: 126, 'text-anchor': 'middle', 'font-size': 46, fill: '#e03131' }, svg); c.textContent = '✖'; }
          const lb = U.svg('text', { x: cx, y: 168, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: 'var(--ink)' }, svg); lb.textContent = t(x[1], x[2]).split(' (')[0];
          if (i > 0) { U.svg('rect', { x: cx - 30, y: 245 - 60 * Math.max(.04, e), width: 60, height: 60 * Math.max(.04, e), fill: '#fab005', rx: 4 }, svg); const et = U.svg('text', { x: cx, y: 200, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--mute)' }, svg); et.textContent = i === 1 ? '100%' : (100 * e).toFixed(e < .01 ? 2 : e < .1 ? 1 : 0) + '%'; } }
        if (i > 0 && placed.includes(i)) { const x1 = w * (i - 1) + w / 2 + 40, x2 = cx - 42; U.svg('line', { x1, x2, y1: 110, y2: 110, stroke: removed === i || removed === i - 1 ? '#e03131' : '#2f9e44', 'stroke-width': 4, 'stroke-dasharray': '8 6', 'stroke-dashoffset': -ph * 40 }, svg); U.svg('path', { d: `M${x2} 110l-10-6v12z`, fill: '#2f9e44' }, svg); } });
      raf = requestAnimationFrame(draw); }
    root.querySelector('#fcM').append(U.seg(Object.entries(CH).map(([k, v]) => [k, v[0]]), eco, v => { eco = v; Snd.play('whoosh'); start(); }));
    start(); draw();
    return () => cancelAnimationFrame(raf);
  }
});
