// সম্ভাবনার পরীক্ষা (概率实验) — কয়েন, ছক্কা, স্পিনার: বেশি বার করলে কী হয়?
Lab.register({
  id: 'probability', order: 52, name: 'সম্ভাবনার পরীক্ষা', en: 'Probability lab', zh: '概率实验', cat: 'data', grades: [5, 6, 7, 8, 9, 10],
  desc: 'হাজার বার কয়েন ছুড়ে দেখো — ফল তত্ত্বের কাছে যায়', descEn: 'Toss a coin 1000 times — results approach the theory',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="20" width="26" height="26" rx="5" fill="#fff" stroke="#f08c00" stroke-width="3"/><circle cx="13" cy="27" r="2.5"/><circle cx="25" cy="39" r="2.5"/><circle cx="19" cy="33" r="2.5"/><circle cx="46" cy="30" r="13" fill="#fab005" stroke="#e67700" stroke-width="3"/><text x="46" y="35" text-anchor="middle" font-size="13" font-weight="900" fill="#e67700">৳</text><path d="M8 58h48" stroke="#1d2340" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> সম্ভাবনা = অনুকূল ফল ÷ মোট সম্ভাব্য ফল। আর <b>বড় সংখ্যার নিয়ম</b>: যত বেশি বার পরীক্ষা করবে, আসল ফল তত্ত্বের তত কাছে যাবে।</p><ul><li>কয়েন: মাথা আর লেজ দুটোরই সম্ভাবনা ১/২।</li><li>ছক্কা: প্রতিটা সংখ্যার ১/৬।</li><li>স্পিনার: লাল অর্ধেক, নীল আর সবুজ চার ভাগের এক ভাগ করে — তাই সমান নয়!</li><li>দুই ছক্কার যোগফল: ৭ সবচেয়ে বেশি আসে (৬টা উপায়ে), ২ আর ১২ সবচেয়ে কম (একটা করে উপায়)।</li><li>×১ চাপলে একবার, ×১০০০ চাপলে হাজার বার। কালো দাগ হলো তত্ত্বের মান।</li></ul>',
  helpEn: '<p>Probability = favourable outcomes ÷ all possible outcomes. And the <b>law of large numbers</b>: the more trials, the closer the results get to the theory.</p><ul><li>Coin: heads and tails are 1/2 each.</li><li>Die: each number is 1/6.</li><li>Spinner: red is half, blue and green a quarter each — not equal!</li><li>Sum of two dice: 7 is most common (6 ways); 2 and 12 are rarest (1 way each).</li><li>Black marks show the theoretical value.</li></ul>',
  mount(root, U) {
    const t = U.t; let ex = 'coin', cnt = [], total = 0, last = '', spin = 0;
    const EX = {
      coin: { lab: [t('মাথা', 'Heads'), t('লেজ', 'Tails')], p: [1 / 2, 1 / 2], roll: () => Math.random() < .5 ? 0 : 1, col: ['#fab005', '#868e96'] },
      die: { lab: [1, 2, 3, 4, 5, 6].map(U.bn), p: Array(6).fill(1 / 6), roll: () => U.rand(0, 5), col: Array(6).fill('#1c7ed6') },
      spin: { lab: [t('লাল', 'Red'), t('নীল', 'Blue'), t('সবুজ', 'Green')], p: [.5, .25, .25], roll: () => { const r = Math.random(); return r < .5 ? 0 : r < .75 ? 1 : 2; }, col: ['#e03131', '#1c7ed6', '#2f9e44'] },
      two: { lab: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(U.bn), p: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map(x => x / 36), roll: () => U.rand(1, 6) + U.rand(1, 6) - 2, col: Array(11).fill('#7048e8') }
    };
    root.innerHTML = '<div id="pbE"></div><div class="col2"><svg class="fig" viewBox="0 0 520 300" id="pb"></svg><div class="box"><div id="pbV" style="text-align:center;font-size:64px;min-height:84px"></div><div id="pbI" class="kv"></div></div></div><div class="row" id="pbB" style="justify-content:center"></div><p class="hint" id="pbN"></p>';
    const svg = root.querySelector('#pb');
    root.querySelector('#pbE').append(U.seg([['coin', t('🪙 কয়েন', '🪙 Coin')], ['die', t('🎲 ছক্কা', '🎲 Die')], ['spin', t('🎡 স্পিনার', '🎡 Spinner')], ['two', t('🎲🎲 দুই ছক্কার যোগফল', '🎲🎲 Sum of two dice')]], 'coin', v => { ex = v; reset(); }));
    function reset() { cnt = EX[ex].p.map(() => 0); total = 0; last = ''; draw(); }
    const face = i => ex === 'coin' ? (i ? '🔘' : '🪙') : ex === 'die' ? ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][i] : ex === 'spin' ? ['🔴', '🔵', '🟢'][i] : '🎲 ' + U.bn(i + 2);
    function draw() {
      const E = EX[ex], k = E.p.length, bw = 440 / k, mx = Math.max(.6, ...E.p.map(p => p * 1.6));
      let h = `<path d="M50 260H500M50 20V260" stroke="var(--ink)" stroke-width="2"/>`;
      [0, .25, .5].filter(v => v <= mx).forEach(v => { const y = 260 - v / mx * 230; h += `<text x="44" y="${y + 5}" text-anchor="end" font-size="16" fill="var(--mute)">${U.bn(Math.round(v * 100))}%</text><path d="M50 ${y}H500" stroke="var(--line)" stroke-dasharray="3 4"/>`; });
      E.p.forEach((p, i) => { const f = total ? cnt[i] / total : 0, x = 56 + i * bw, y = 260 - f / mx * 230, ty = 260 - p / mx * 230; h += `<rect x="${x}" y="${y}" width="${bw - 10}" height="${260 - y}" rx="4" fill="${E.col[i]}" opacity=".85" style="transition:all .3s"/><path d="M${x - 3} ${ty}h${bw - 4}" stroke="#1d2340" stroke-width="3"/><text x="${x + (bw - 10) / 2}" y="280" text-anchor="middle" font-size="${k > 6 ? 15 : 20}" font-weight="700" fill="var(--ink)">${E.lab[i]}</text>${total ? `<text x="${x + (bw - 10) / 2}" y="${y - 5}" text-anchor="middle" font-size="14" fill="var(--ink)">${U.bn(Math.round(f * 100))}%</text>` : ''}`; });
      svg.innerHTML = h;
      root.querySelector('#pbV').innerHTML = ex === 'spin' ? spinner() : last;
      const err = total ? Math.max(...E.p.map((p, i) => Math.abs(cnt[i] / total - p))) * 100 : 0;
      root.querySelector('#pbI').innerHTML = `<span>${t('মোট পরীক্ষা', 'Trials')}</span><b>${U.bn(total.toLocaleString('en-IN'))}</b><span>${t('তত্ত্ব থেকে সবচেয়ে বেশি দূরত্ব', 'Biggest gap from theory')}</span><b style="color:${err < 3 ? 'var(--ok)' : '#e03131'}">${total ? U.num(err, 1) + '%' : '—'}</b>` + E.p.map((p, i) => `<span>${E.lab[i]}</span><b>${U.bn(cnt[i])} <small class="hint">(${t('তত্ত্বে', 'theory')} ${U.num(p * 100, 1)}%)</small></b>`).join('');
      root.querySelector('#pbN').innerHTML = total >= 1000 ? t('👀 দেখো: হাজার বার পরে বারগুলো কালো দাগের খুব কাছে — এটাই বড় সংখ্যার নিয়ম!', '👀 After 1000 trials the bars sit close to the black marks — that is the law of large numbers!') : total && total <= 20 ? t('অল্প পরীক্ষায় ফল অনেক এদিক-ওদিক হয়। আরও বেশি বার করো!', 'With few trials results jump around. Do more!') : '';
    }
    function spinner() { const a = spin; return `<svg viewBox="0 0 100 100" style="width:90px"><g transform="rotate(${a} 50 50)"><path d="M50 50L50 4A46 46 0 0 1 50 96z" fill="#e03131"/><path d="M50 50L50 96A46 46 0 0 1 4 50z" fill="#1c7ed6"/><path d="M50 50L4 50A46 46 0 0 1 50 4z" fill="#2f9e44"/></g><path d="M50 0l-6 12h12z" fill="#1d2340"/><circle cx="50" cy="50" r="5" fill="#fff" stroke="#1d2340"/></svg>`; }
    function run(k) {
      const E = EX[ex]; let r;
      for (let i = 0; i < k; i++) { r = E.roll(); cnt[r]++; total++; }
      if (ex === 'spin') { const mid = [90, 225, 315][r] + U.rand(-30, 30) * (r ? .5 : 1); spin = ((360 - mid) % 360) + 720; }
      last = k === 1 ? face(r) : (ex === 'two' ? '🎲🎲' : face(r));
      Snd.play(k === 1 ? (ex === 'coin' ? 'tick' : 'drop') : 'whoosh'); draw();
    }
    root.querySelector('#pbB').append(...[1, 10, 100, 1000].map(k => U.btn('×' + U.bn(k), () => run(k), k === 1 ? 'pri' : '')), U.btn(t('মুছে নতুন', 'Reset'), reset));
    reset();
  }
});
