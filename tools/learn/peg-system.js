// পেগ সিস্টেম — ১–১০ সংখ্যার আকৃতি-ছবি দিয়ে ক্রমানুসারে তালিকা মনে রাখো
Lab.register({
  id: 'peg-system', order: 630, name: 'সংখ্যা-ছবি পেগ', en: 'Peg system', zh: '挂钩记忆法', cat: 'memory', grades: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  desc: '১ = মোমবাতি, ২ = হাঁস… ক্রম মনে রাখার কৌশল',
  icon: '<svg viewBox="0 0 64 64"><text x="6" y="44" font-size="34" font-weight="800" fill="#d6336c">2</text><text x="30" y="46" font-size="30">🦆</text></svg>',
  help: '<p><b>কী শিখবে:</b> প্রতিটি সংখ্যার জন্য একটা স্থায়ী ছবি (পেগ/হুক) — সংখ্যার আকৃতির মতো দেখতে। নতুন কিছু মনে রাখতে সেটাকে পেগের সাথে মজার ছবিতে জুড়ে দাও।</p><ul><li><b>১ম ধাপ — পেগ শেখো:</b> ১০টা কার্ড উল্টে দেখো কেন ২ = হাঁস (গলা বাঁকা), ৮ = চশমা/ঘড়ির বালি…</li><li><b>২য় ধাপ — জুড়ে দাও:</b> নতুন তালিকার প্রতিটি জিনিস পেগের সাথে একটা ছবিতে।</li><li><b>৩য় ধাপ — পরীক্ষা:</b> “৭ নম্বর কী ছিল?” — সরাসরি উত্তর দিতে পারবে, শুরু থেকে গুনতে হবে না!</li></ul><p>ইংরেজিতে ছন্দের পেগও জনপ্রিয়: one-bun, two-shoe, three-tree…</p>',
  mount(root, U) {
    const PEG = [['🕯️', 'মোমবাতি', 'সোজা লম্বা'], ['🦆', 'হাঁস', 'বাঁকা গলা'], ['🦋', 'প্রজাপতি', 'দুই ডানা'], ['⛵', 'পাল তোলা নৌকা', 'ত্রিভুজ পাল'], ['🪝', 'হুক', 'বাঁকা হুক'], ['🐌', 'শামুক', 'প্যাঁচানো খোল'], ['🪃', 'বুমেরাং/কাস্তে', 'বাঁকা কোণ'], ['⏳', 'বালুঘড়ি', 'দুটো গোল'], ['🎈', 'দড়িসহ বেলুন', 'গোল + দড়ি'], ['🏏', 'ব্যাট-বল', '১ আর ০']];
    const ITEMS = ['আম', 'সাইকেল', 'ঘড়ি', 'বই', 'জুতা', 'ছাতা', 'চাবি', 'টমেটো', 'চশমা', 'বালিশ', 'ফুটবল', 'মোবাইল', 'ডিম', 'কলম', 'গাজর', 'মাছ'];
    let mode = 'learn', list = [], flipped = new Set();
    root.innerHTML = '<div class="row" id="pgM"></div><div id="pgB"></div>';
    const B = root.querySelector('#pgB');
    function learn() { B.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;perspective:800px">${PEG.map((p, i) => `<button data-i="${i}" style="height:140px;border:0;border-radius:16px;background:${flipped.has(i) ? '#fff0f6' : '#d6336c'};color:${flipped.has(i) ? 'var(--ink)' : '#fff'};transition:transform .4s,background .4s;transform:rotateY(${flipped.has(i) ? 360 : 0}deg)">${flipped.has(i) ? `<div style="font-size:44px">${p[0]}</div><b>${p[1]}</b><div class="hint" style="font-size:12px">${p[2]}</div>` : `<div style="font-size:64px;font-weight:800">${U.bn(i + 1)}</div>`}</button>`).join('')}</div><p class="hint">কার্ডে চাপো। সব উল্টানো হলে চোখ বন্ধ করে ১ থেকে ১০ পর্যন্ত ছবিগুলো দেখার চেষ্টা করো।</p>`;
      B.firstChild.onclick = e => { const c = e.target.closest('[data-i]'); if (!c) return; const i = +c.dataset.i; flipped.has(i) ? flipped.delete(i) : flipped.add(i); Snd.play('pop', 0.8 + i * .06); if (flipped.has(i)) U.say(U.bn(i + 1) + ', ' + PEG[i][1]); learn(); if (flipped.size === 10) U.good('সব পেগ দেখা হলো!'); }; }
    const TR = w => (window.LAB_TR_FN && window.LAB_TR_FN(w)) || w;
    function link() { list = U.shuffle(ITEMS.slice()).slice(0, 10); B.innerHTML = `<p>এই ১০টা জিনিস ক্রমানুসারে মনে রাখো — প্রতিটা পেগের সাথে মজার ছবি কল্পনা করো:</p><div style="display:grid;gap:6px">${list.map((x, i) => `<div class="box" style="display:flex;gap:10px;align-items:center;animation:pop .35s ${i * 120}ms both;padding:8px"><b style="font-size:24px;color:#d6336c;min-width:30px">${U.bn(i + 1)}</b><span style="font-size:30px">${PEG[i][0]}</span><span>+ <b>${x}</b> → <i>${U.lang === 'en' ? `${TR(PEG[i][1])} and ${TR(x)} — ${TR(x)} ${['in the candle flame', 'in the duck’s beak', 'on the butterfly’s wings', 'on the boat’s sail', 'hanging on the hook', 'on the snail’s back', 'flying like a boomerang', 'inside the hourglass', 'tied to the balloon', 'being hit by the bat'][i]}!` : `${PEG[i][1]} আর ${x} — ${['মোমবাতির আগুনে', 'হাঁসের ঠোঁটে', 'প্রজাপতির ডানায়', 'নৌকার পালে', 'হুকে ঝুলছে', 'শামুকের পিঠে', 'বুমেরাংয়ের মতো উড়ছে', 'বালুঘড়ির ভেতরে', 'বেলুনে বাঁধা', 'ব্যাটে মারা হচ্ছে'][i]} ${x}!`}</i></span></div>`).join('')}</div>`;
      B.append(U.btn('🙈 লুকাও, পরীক্ষা দাও', test, 'pri')); Snd.play('whoosh'); }
    function test() { if (!list.length) return link(); const order = U.shuffle([...Array(10).keys()]); let k = 0, sc = 0;
      const ask = () => { if (k >= 10) { B.innerHTML = `<div class="box" style="text-align:center;font-size:26px">${U.bn(sc)} / ১০ ${sc >= 8 ? '🏆' : ''}</div><p class="hint">লক্ষ্য করো — এলোমেলো ক্রমে জিজ্ঞেস করলেও সরাসরি উত্তর দিতে পেরেছো। এটাই পেগ সিস্টেমের জাদু।</p>`; B.append(U.btn('নতুন তালিকা', link, 'pri')); if (sc >= 8) U.win(); return; }
        const i = order[k], opts = U.shuffle([list[i], ...U.shuffle(ITEMS.filter(x => x !== list[i])).slice(0, 3)]);
        B.innerHTML = `<div class="box" style="text-align:center"><div class="hint">প্রশ্ন ${U.bn(k + 1)}/১০</div><div style="font-size:26px"><b style="color:#d6336c">${U.bn(i + 1)}</b> নম্বরে কী ছিল? <span style="font-size:36px">${PEG[i][0]}</span></div><div class="row" style="justify-content:center" id="pgO"></div></div>`;
        opts.forEach(o => B.querySelector('#pgO').append(U.btn(o, () => { if (o === list[i]) { sc++; U.good(); } else U.bad('ছিল: ' + list[i]); k++; setTimeout(ask, 700); }))); };
      ask(); }
    root.querySelector('#pgM').append(U.seg([['learn', '১. পেগ শেখো'], ['link', '২. জুড়ে দাও'], ['test', '৩. পরীক্ষা']], mode, m => { mode = m; ({ learn, link, test })[m](); }));
    learn();
  }
});
