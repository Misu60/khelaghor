// নতুন রসায়নের টুল (v1.11): ধাতুর সক্রিয়তা সারি, দহন ও আগুন নেভানো, দ্রাব্যতা
// অনুপ্রেরণা: 金属活动性, 燃烧与灭火, 溶液溶解度 — কোড ও ছবি সম্পূর্ণ নিজস্ব

// ---------------- ধাতুর সক্রিয়তা সারি ----------------
Lab.register({
  id: 'reactivity', order: 1011, name: 'ধাতুর সক্রিয়তা সারি', en: 'Metal reactivity series', zh: '金属活动性', cat: 'reaction', grades: [8, 9, 10, 11, 12],
  desc: 'ধাতু দ্রবণে ডোবাও — প্রতিস্থাপন হবে কি না আগে অনুমান করো', descEn: 'Dip a metal in a solution — predict displacement first',
  icon: '<svg viewBox="0 0 64 64"><path d="M14 18v36h36V18" fill="#a5d8ff" stroke="#495057" stroke-width="3"/><rect x="28" y="6" width="8" height="40" fill="#adb5bd"/><rect x="28" y="30" width="8" height="16" fill="#c0703a"/></svg>',
  help: '<p><b>কী শিখবে:</b> বেশি সক্রিয় ধাতু কম সক্রিয় ধাতুকে তার লবণের দ্রবণ থেকে সরিয়ে দেয় (প্রতিস্থাপন বিক্রিয়া)। সারি: K > Na > Ca > Mg > Al > Zn > Fe > Sn > Pb > (H) > Cu > Hg > Ag > Au। হাইড্রোজেনের ওপরের ধাতু লঘু অ্যাসিড থেকে হাইড্রোজেন গ্যাস ছাড়ে।</p><ul><li>একটা ধাতু আর একটা দ্রবণ বাছো, আগে অনুমান করো “বিক্রিয়া হবে / হবে না”।</li><li>তারপর ডুবিয়ে সমীকরণ দেখো।</li><li>মনে রাখার ছড়া: “<b>কে না ক্যান ম্যাগি আলু জিরে ফেলে টিনে পাতে, হাতে কপাল হলো আগুন সোনা</b>” (K Na Ca Mg Al Zn Fe Sn Pb H Cu Hg Ag Au)।</li></ul>',
  helpEn: '<p>A more reactive metal displaces a less reactive one from its salt solution. Series: K > Na > Ca > Mg > Al > Zn > Fe > Sn > Pb > (H) > Cu > Hg > Ag > Au. Metals above hydrogen release H₂ from dilute acid.</p>',
  mount(root, U) {
    const t = U.t, SER = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Sn', 'Pb', 'H', 'Cu', 'Hg', 'Ag', 'Au'];
    const MET = { Mg: [t('ম্যাগনেসিয়াম', 'Magnesium'), '#dee2e6'], Zn: [t('দস্তা', 'Zinc'), '#ced4da'], Fe: [t('লোহা', 'Iron'), '#868e96'], Cu: [t('তামা', 'Copper'), '#c0703a'], Ag: [t('রুপা', 'Silver'), '#e9ecef'] };
    const SOL = [['MgSO4', 'Mg', 'MgSO₄', 'rgba(230,240,255,.5)'], ['ZnSO4', 'Zn', 'ZnSO₄', 'rgba(230,240,255,.5)'], ['FeSO4', 'Fe', 'FeSO₄', 'rgba(140,220,140,.45)'], ['CuSO4', 'Cu', 'CuSO₄', 'rgba(51,154,240,.6)'], ['AgNO3', 'Ag', 'AgNO₃', 'rgba(230,240,255,.5)'], ['HCl', 'H', t('লঘু HCl', 'dilute HCl'), 'rgba(230,240,255,.5)']];
    let m = 'Fe', s = 3, guess = null, dipped = false, score = 0, tries = 0;
    root.innerHTML = '<div class="box" style="font-size:18px" id="rxSer"></div><div class="row"><b>' + t('ধাতু:', 'Metal:') + '</b><span id="rxM"></span></div><div class="row"><b>' + t('দ্রবণ:', 'Solution:') + '</b><span id="rxS"></span></div><div class="col2"><svg class="fig" viewBox="0 0 360 340" id="rxV"></svg><div class="box"><div class="row" id="rxG"></div><div id="rxI" style="font-size:18px"></div></div></div>';
    root.querySelector('#rxSer').innerHTML = t('সক্রিয়তা সারি (বাম দিকে বেশি সক্রিয়): ', 'Reactivity (most reactive on the left): ') + SER.map(x => `<b style="padding:2px 5px;border-radius:6px;${x === 'H' ? 'background:#fff3bf' : ''}">${x}</b>`).join(' › ');
    root.querySelector('#rxM').append(U.seg(Object.keys(MET).map(k => [k, `${k} · ${MET[k][0]}`]), m, v => { m = v; reset(); }));
    root.querySelector('#rxS').append(U.seg(SOL.map((x, i) => [i, x[2]]), s, v => { s = +v; reset(); }));
    const reacts = () => SER.indexOf(m) < SER.indexOf(SOL[s][1]);
    function eq() {
      const [, N] = SOL[s];
      if (N === 'H') return `${m} + 2HCl → ${m}Cl₂ + H₂↑`;
      if (N === 'Ag') return `${m} + 2AgNO₃ → ${m}(NO₃)₂ + 2Ag`;
      return `${m} + ${N}SO₄ → ${m}SO₄ + ${N}`;
    }
    function reset() { guess = null; dipped = false; ui(); }
    function ui() {
      const G = root.querySelector('#rxG'); G.innerHTML = '';
      if (SOL[s][1] === m) { draw(); root.querySelector('#rxI').innerHTML = t('একই ধাতুর লবণে কিছু হয় না — অন্য দ্রবণ বাছো।', 'Nothing happens with a salt of the same metal — pick another.'); return; }
      if (!dipped) G.append(U.btn(t('বিক্রিয়া হবে', 'It will react'), () => dip(true), 'pri'), U.btn(t('হবে না', 'No reaction'), () => dip(false)));
      else G.append(U.btn(t('আবার', 'Again'), reset));
      draw();
    }
    function dip(g) { guess = g; dipped = true; tries++; const ok = g === reacts(); if (ok) { score++; U.good(); } else U.bad(t('উত্তর মেলেনি — সারিতে দুটো ধাতুর জায়গা দেখো', 'Not quite — compare their places in the series')); ui(); }
    function draw() {
      const [, N, , c] = SOL[s], R = dipped && reacts(), [mn, mc] = MET[m];
      const sol = R && N === 'Cu' ? (m === 'Fe' ? 'rgba(140,220,140,.45)' : 'rgba(230,240,255,.5)') : c;
      let g = `<path d="M80 90v220h200V90" fill="none" stroke="#495057" stroke-width="5"/><rect x="83" y="130" width="194" height="177" fill="${sol}"/><rect x="164" y="${dipped ? 60 : 10}" width="32" height="200" rx="4" fill="${mc}" stroke="#495057" stroke-width="2"/>`;
      if (R && N !== 'H') for (let k = 0; k < 14; k++) g += `<circle cx="${166 + (k % 4) * 9}" cy="${130 + 70 + Math.floor(k / 4) * 14 + (k % 2) * 4}" r="${N === 'Ag' ? 4 : 5}" fill="${N === 'Ag' ? '#adb5bd' : N === 'Cu' ? '#c0703a' : '#495057'}"/>`;
      if (R && N === 'H') for (let k = 0; k < 16; k++) g += `<circle cx="${150 + U.rand(0, 60)}" cy="${140 + U.rand(0, 150)}" r="${U.rand(3, 7)}" fill="none" stroke="#1c7ed6" stroke-width="2"/>`;
      g += `<text x="180" y="334" text-anchor="middle" font-size="16" font-weight="700">${m} → ${SOL[s][2]}</text>`;
      root.querySelector('#rxV').innerHTML = g;
      if (SOL[s][1] !== m) root.querySelector('#rxI').innerHTML = !dipped ? t(`<b>${mn}</b> কি ${SOL[s][2]} থেকে ${N === 'H' ? 'হাইড্রোজেন' : N} সরাতে পারবে? আগে অনুমান করো।`, `Can <b>${m}</b> displace ${N} from ${SOL[s][2]}? Guess first.`) :
        (reacts() ? `<div class="formula">${eq()}</div><p class="hint">${t(`${m} সারিতে ${N}-এর আগে, তাই বেশি সক্রিয়। ${N === 'Cu' ? 'নীল রং ফিকে হয়, ধাতুর গায়ে লালচে তামা জমে।' : N === 'Ag' ? 'ধাতুর গায়ে ধূসর রুপার দানা জমে।' : N === 'H' ? 'বুদবুদ = হাইড্রোজেন গ্যাস।' : ''}`, `${m} is above ${N}, so it is more reactive.`)}</p>` : `<p>${t(`কোনো বিক্রিয়া নেই — ${m} সারিতে ${N === 'H' ? 'হাইড্রোজেনের' : N + '-এর'} পরে, তাই কম সক্রিয়।`, `No reaction — ${m} is below ${N} in the series.`)}</p>`) + `<p class="hint">${t('স্কোর', 'Score')}: ${U.bn(score)} / ${U.bn(tries)}</p>`;
    }
    ui();
  }
});

// ---------------- দহন ও আগুন নেভানো ----------------
Lab.register({
  id: 'fire-triangle', order: 1012, name: 'দহন ও আগুন নেভানো', en: 'Fire triangle & safety', zh: '燃烧与灭火', cat: 'reaction', grades: [4, 5, 6, 7, 8, 9, 10],
  desc: 'জ্বালানি + তাপ + অক্সিজেন — যেকোনো একটা সরালেই আগুন নেভে', descEn: 'Fuel + heat + oxygen — remove one and fire dies',
  icon: '<svg viewBox="0 0 64 64"><path d="M32 6L58 54H6z" fill="none" stroke="#e8590c" stroke-width="4"/><path d="M32 22c6 8 10 14 4 22a8 8 0 0 1-10-2c-3-6 3-10 6-20z" fill="#fa5252"/></svg>',
  help: '<p><b>কী শিখবে:</b> আগুন জ্বলতে তিনটা জিনিস লাগে — জ্বালানি, তাপ (জ্বলনাঙ্ক) আর অক্সিজেন। এই “অগ্নি-ত্রিভুজের” যেকোনো এক বাহু সরালে আগুন নেভে।</p><ul><li>তিনটা বোতাম দিয়ে ত্রিভুজের বাহু সরাও-লাগাও, মোমবাতি দেখো।</li><li>“গ্লাস চাপা দাও” — অক্সিজেন ফুরিয়ে গেলে শিখা নিভে যায়।</li><li>নিচের কুইজে কোন আগুনে কী করতে হবে শেখো। <b>রান্নার তেলের আগুনে বা বিদ্যুতের আগুনে কখনো পানি দেবে না।</b></li></ul>',
  helpEn: '<p>Fire needs fuel, heat and oxygen. Remove any side of the fire triangle and the fire goes out. Never use water on an oil or electrical fire.</p>',
  mount(root, U) {
    const t = U.t; let on = { fuel: 1, heat: 1, oxy: 1 }, jar = false, o2 = 1, raf, qi = 0;
    const Q = [
      [t('চুলায় কড়াইয়ের তেলে আগুন ধরেছে।', 'Oil in a frying pan catches fire.'), [t('ঢাকনা চাপা দাও, চুলা বন্ধ করো', 'Cover with a lid, turn off the stove'), t('পানি ঢালো', 'Pour water'), t('ফুঁ দাও', 'Blow on it')], 0, t('ঢাকনা অক্সিজেন বন্ধ করে। পানি দিলে গরম তেল ছিটকে আগুন ছড়িয়ে পড়ে — খুব বিপজ্জনক!', 'A lid cuts oxygen. Water makes burning oil explode outward — very dangerous!')],
      [t('ঘরের বৈদ্যুতিক তারে আগুন।', 'An electrical wire is burning.'), [t('আগে মেইন সুইচ বন্ধ করো, তারপর শুকনো বালি/CO₂ বা পাউডার নির্বাপক', 'Switch off the mains first, then sand / CO₂ or powder extinguisher'), t('পানি ছুড়ে দাও', 'Throw water'), t('হাত দিয়ে তার টেনে খুলো', 'Pull the wire by hand')], 0, t('পানি বিদ্যুৎ পরিবহন করে — বিদ্যুৎস্পৃষ্ট হওয়ার ভয়। আগে বিদ্যুৎ বন্ধ।', 'Water conducts electricity — risk of shock. Cut the power first.')],
      [t('কাগজ বা কাঠের স্তূপে আগুন।', 'A pile of paper or wood is burning.'), [t('পানি দাও', 'Use water'), t('আরও কাগজ দাও', 'Add more paper'), t('জানালা বন্ধ করে চলে যাও', 'Close windows and leave it')], 0, t('পানি তাপ কমিয়ে জ্বলনাঙ্কের নিচে নামায়।', 'Water cools it below its ignition temperature.')],
      [t('গ্যাসের চুলার পাইপ/সিলিন্ডার থেকে গন্ধ আসছে, আগুন এখনো লাগেনি।', 'You smell gas from a stove pipe or cylinder; no fire yet.'), [t('সুইচ বা আগুন জ্বালাবে না, রেগুলেটর বন্ধ করে দরজা-জানালা খুলে দাও, বড়দের ডাকো', 'Don’t touch switches or flames; close the regulator, open doors and windows, call an adult'), t('আলো জ্বালিয়ে খোঁজো কোথায় ফুটো', 'Switch on a light to look for the leak'), t('ম্যাচ জ্বালিয়ে পরীক্ষা করো', 'Test with a match')], 0, t('একটা স্ফুলিঙ্গই বিস্ফোরণ ঘটাতে পারে। জ্বালানি (গ্যাস) বাতাসে ছড়িয়ে দাও।', 'One spark can cause an explosion. Let the gas (fuel) disperse.')],
      [t('জঙ্গলে আগুন ছড়াচ্ছে।', 'A forest fire is spreading.'), [t('সামনের গাছপালা কেটে ফাঁকা পথ (ফায়ারব্রেক) বানানো', 'Cut a clear strip ahead (firebreak)'), t('আরও শুকনো পাতা জড়ো করা', 'Pile dry leaves'), t('কিছুই না', 'Nothing')], 0, t('জ্বালানি সরালে আগুন এগোতে পারে না।', 'Removing fuel stops the fire advancing.')]
    ];
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 560 340" id="ftS"></svg><div class="box"><div class="row" id="ftB"></div><p id="ftI" style="font-size:17px"></p></div></div><div class="box" id="ftQ"></div><p class="hint">' + t('জরুরি নম্বর (বাংলাদেশ): ৯৯৯ — ফায়ার সার্ভিস, পুলিশ, অ্যাম্বুলেন্স।', 'Emergency number (Bangladesh): 999 — fire, police, ambulance.') + '</p>';
    const svg = root.querySelector('#ftS');
    const B = root.querySelector('#ftB');
    const tg = (k, lab) => U.btn(lab, () => { on[k] = 1 - on[k]; if (k === 'oxy') { o2 = on.oxy; jar = false; } btns(); }, on[k] ? 'pri' : '');
    function btns() { B.innerHTML = ''; B.append(tg('fuel', t('🪵 জ্বালানি', '🪵 Fuel')), tg('heat', t('🔥 তাপ', '🔥 Heat')), tg('oxy', t('💨 অক্সিজেন', '💨 Oxygen')), U.btn(jar ? t('গ্লাস তোলো', 'Lift the jar') : t('🫙 গ্লাস চাপা দাও', '🫙 Cover with a jar'), () => { jar = !jar; if (!jar) o2 = 1; btns(); })); }
    function frame() {
      if (!svg.isConnected) return; if (jar) o2 = Math.max(0, o2 - .004); const burning = on.fuel && on.heat && on.oxy && o2 > .15, f = burning ? Math.min(1, o2 * 1.2) : 0, tm = Date.now() / 120;
      const side = (x1, y1, x2, y2, k, lab, lx, ly) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${on[k] ? '#e8590c' : '#dee2e6'}" stroke-width="10" stroke-linecap="round"/><text x="${lx}" y="${ly}" text-anchor="middle" font-weight="800" font-size="16" fill="${on[k] ? '#e8590c' : '#adb5bd'}">${lab}</text>`;
      let g = side(60, 300, 200, 60, 'heat', t('তাপ', 'Heat'), 95, 170) + side(200, 60, 340, 300, 'oxy', t('অক্সিজেন', 'Oxygen'), 325, 170) + side(60, 300, 340, 300, 'fuel', t('জ্বালানি', 'Fuel'), 200, 328);
      g += `<rect x="410" y="200" width="40" height="${on.fuel ? 100 : 30}" transform="translate(0 ${on.fuel ? 0 : 70})" fill="#fff3bf" stroke="#e67700" stroke-width="2"/><path d="M430 ${on.fuel ? 200 : 270}v-12" stroke="#212529" stroke-width="3"/>`;
      if (f) g += `<path d="M430 ${(on.fuel ? 188 : 258)}c${-14 * f} ${-20 * f} ${-4 + Math.sin(tm) * 3} ${-48 * f} 0 ${-62 * f}c${4 + Math.sin(tm) * 3} ${14 * f} ${14 * f} ${42 * f} 0 ${62 * f}z" fill="#ff922b"/><path d="M430 ${(on.fuel ? 188 : 258)}c-6 -9 -2 -22 0 ${-30 * f}c2 8 6 21 0 ${30 * f}z" fill="#ffe066"/>`;
      else g += `<path d="M430 ${(on.fuel ? 186 : 256)}c-8 -14 8 -24 -2 -40" stroke="#adb5bd" stroke-width="3" fill="none" opacity=".7"/>`;
      if (jar) g += `<path d="M380 300V110q0-14 14-14h72q14 0 14 14V300" fill="rgba(165,216,255,.25)" stroke="#74c0fc" stroke-width="3"/><text x="430" y="90" text-anchor="middle" font-size="13">O₂ ${U.bn(Math.round(o2 * 21))}%</text>`;
      svg.innerHTML = g;
      root.querySelector('#ftI').innerHTML = burning ? t('তিনটাই আছে — মোমবাতি জ্বলছে। 🔥', 'All three present — it burns. 🔥') : !on.fuel ? t('জ্বালানি নেই → আগুন নেই (ফায়ারব্রেক, গ্যাসের রেগুলেটর বন্ধ)।', 'No fuel → no fire (firebreak, closing the gas).') : !on.heat ? t('তাপ সরানো হলো → আগুন নিভল (পানি দিয়ে ঠান্ডা করা)।', 'Heat removed → out (cooling with water).') : t('অক্সিজেন নেই → আগুন নিভল (ঢাকনা, বালি, কম্বল, CO₂)।', 'No oxygen → out (lid, sand, blanket, CO₂).');
      raf = requestAnimationFrame(frame);
    }
    function quiz() {
      const [q, opts, a, why] = Q[qi % Q.length], el = root.querySelector('#ftQ'), ord = U.shuffle(opts.map((o, i) => i));
      el.innerHTML = `<b>${t('কী করবে?', 'What will you do?')} (${U.bn(qi % Q.length + 1)}/${U.bn(Q.length)})</b><p style="font-size:18px">${q}</p><div class="row" id="ftO"></div><p class="hint" id="ftW"></p>`;
      ord.forEach(i => el.querySelector('#ftO').append(U.btn(opts[i], () => { if (i === a) { U.good(); el.querySelector('#ftW').innerHTML = why; U.after(() => { qi++; quiz(); }, 2600); } else { U.bad(); el.querySelector('#ftW').innerHTML = why; } })));
    }
    btns(); frame(); quiz();
  }
});

// ---------------- দ্রাব্যতা ----------------
Lab.register({
  id: 'solubility', order: 1013, name: 'দ্রাব্যতা ও কেলাসন', en: 'Solubility & crystals', zh: '溶液溶解度', cat: 'reaction', grades: [7, 8, 9, 10, 11, 12],
  desc: '১০০ গ্রাম পানিতে কত লবণ গলে? গরম পানিতে বেশি গলে কি?', descEn: 'How much dissolves in 100 g of water? Does heat help?',
  icon: '<svg viewBox="0 0 64 64"><path d="M14 14v40h36V14" fill="#e7f5ff" stroke="#495057" stroke-width="3"/><rect x="16" y="28" width="32" height="24" fill="#74c0fc"/><path d="M20 50l4-4 4 4-4 2zM34 50l3-3 3 3-3 2z" fill="#fff"/></svg>',
  help: '<p><b>কী শিখবে:</b> নির্দিষ্ট তাপমাত্রায় ১০০ গ্রাম পানিতে সর্বোচ্চ যতটুকু পদার্থ গলে, তাকে দ্রাব্যতা বলে। এর চেয়ে বেশি দিলে নিচে জমে থাকে (সম্পৃক্ত দ্রবণ)। অনেক কঠিন পদার্থ (পটাশিয়াম নাইট্রেট, চিনি) গরমে অনেক বেশি গলে, কিন্তু খাবার লবণ প্রায় একই থাকে। গ্যাসের ক্ষেত্রে উল্টো — গরম পানিতে কম গলে।</p><ul><li>পদার্থ বাছো, তাপমাত্রা আর কত গ্রাম দেবে ঠিক করো।</li><li>“ঠান্ডা করো” চাপলে গরম সম্পৃক্ত দ্রবণ থেকে কেলাস (দানা) বেরিয়ে আসে — চিনি আর ফিটকিরির দানা এভাবেই বানানো হয়।</li></ul>',
  helpEn: '<p>Solubility is the most that dissolves in 100 g of water at a given temperature. Extra stays undissolved (saturated). KNO₃ and sugar dissolve much more when hot; table salt hardly changes. Gases do the opposite.</p>',
  mount(root, U) {
    const t = U.t; let si = 0, T = 20, gram = 30, anim;
    const S = [[t('পটাশিয়াম নাইট্রেট (KNO₃)', 'Potassium nitrate (KNO₃)'), [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 110, 138, 169, 202, 246], '#e8590c'], [t('খাবার লবণ (NaCl)', 'Table salt (NaCl)'), [35.7, 35.8, 36, 36.3, 36.6, 37, 37.3, 37.8, 38.4, 39, 39.8], '#1c7ed6'], [t('চিনি (সুক্রোজ)', 'Sugar (sucrose)'), [179, 190, 204, 219, 238, 260, 287, 320, 362, 415, 487], '#2f9e44']];
    const sol = (k, T) => { const a = S[k][1], i = Math.min(9, Math.floor(T / 10)), f = T / 10 - i; return a[i] + (a[i + 1] - a[i]) * f; };
    root.innerHTML = '<div class="row" id="slM"></div><div class="col2"><div><svg class="fig" viewBox="0 0 520 320" id="slG"></svg><svg class="fig" viewBox="0 0 520 220" id="slB"></svg></div><div class="box"><div id="slK"></div><div id="slI" style="font-size:17px"></div></div></div>';
    root.querySelector('#slM').append(U.seg(S.map((s, i) => [i, s[0]]), 0, v => { si = +v; gram = Math.min(gram, 500); draw(); }));
    const sT = U.slider(t('তাপমাত্রা (°C)', 'Temperature (°C)'), 0, 100, T, 1, v => { T = v; draw(); }), sG = U.slider(t('কত গ্রাম দেবে', 'Grams added'), 0, 500, gram, 5, v => { gram = v; draw(); });
    root.querySelector('#slK').append(sT, sG, U.btn(t('❄️ ২০°C পর্যন্ত ঠান্ডা করো', '❄️ Cool to 20°C'), () => { clearInterval(anim); anim = setInterval(() => { if (!sT.isConnected || T <= 20) { clearInterval(anim); return; } T = Math.max(20, T - 2); sT.set(T); draw(); }, 60); }, 'pri'));
    function draw() {
      const G = root.querySelector('#slG'); G.innerHTML = ''; const g = U.graph(G, { W: 520, H: 320, x0: 0, x1: 100, y0: 0, y1: si === 2 ? 500 : 250, ystep: si === 2 ? 100 : 50 }); g.axes(20);
      S.forEach((s, k) => g.fn(x => sol(k, Math.max(0, Math.min(100, x))), { stroke: s[2], 'stroke-width': k === si ? 5 : 2, opacity: k === si ? 1 : .35 }));
      g.dot(T, Math.min(gram, si === 2 ? 500 : 250), { fill: '#fab005', r: 8, stroke: '#1d2340', 'stroke-width': 2 });
      const max = sol(si, T), dis = Math.min(gram, max), extra = gram - dis, B = root.querySelector('#slB');
      let h = `<path d="M180 20v180h160V20" fill="none" stroke="#495057" stroke-width="5"/><rect x="183" y="60" width="154" height="137" fill="${S[si][2]}" opacity="${.12 + .5 * dis / 500}"/>`;
      for (let k = 0; k < Math.min(60, Math.round(extra / 4)); k++) h += `<rect x="${190 + (k * 37) % 140}" y="${190 - Math.floor(k / 12) * 6}" width="7" height="6" fill="#f8f9fa" stroke="#868e96" transform="rotate(${k * 17} ${193 + (k * 37) % 140} ${193 - Math.floor(k / 12) * 6})"/>`;
      h += `<text x="260" y="215" text-anchor="middle" font-size="13" fill="var(--mute)">${t('১০০ গ্রাম পানি', '100 g water')} · ${U.bn(T)}°C</text>`;
      B.innerHTML = h;
      root.querySelector('#slI').innerHTML = `<div class="kv"><span>${t('দ্রাব্যতা', 'Solubility')}</span><b>${U.num(max, 1)} g</b><span>${t('গলেছে', 'Dissolved')}</span><b>${U.num(dis, 1)} g</b><span>${t('নিচে জমে আছে', 'Undissolved')}</span><b>${U.num(extra, 1)} g</b></div><p>${extra > 0 ? t('<b>সম্পৃক্ত দ্রবণ</b> — আর গলবে না।', '<b>Saturated</b> — no more will dissolve.') : t('<b>অসম্পৃক্ত দ্রবণ</b> — আরও গলতে পারে।', '<b>Unsaturated</b> — more can dissolve.')}</p><p class="hint">${t('উদাহরণ: ৬০°C-এ ১১০ গ্রাম KNO₃ গলিয়ে ২০°C-এ ঠান্ডা করলে ১১০ − ৩১.৬ = ৭৮.৪ গ্রাম কেলাস বেরিয়ে আসে।', 'Example: dissolve 110 g KNO₃ at 60°C, cool to 20°C → 110 − 31.6 = 78.4 g of crystals.')}</p>`;
    }
    draw();
  }
});
