// একক রূপান্তর (单位换算) — দৈর্ঘ্য, ভর, আয়তন, সময়, টাকা
Lab.register({
  id: 'unit-convert', order: 44, name: 'একক রূপান্তর', en: 'Unit conversion', zh: '单位换算', cat: 'measure', grades: [2, 3, 4, 5, 6],
  desc: 'কিমি↔মিটার, কেজি↔গ্রাম, ঘণ্টা↔মিনিট, টাকা↔পয়সা', descEn: 'km↔m, kg↔g, hours↔minutes, taka↔poisha',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="22" width="56" height="18" rx="3" fill="#ffd43b" stroke="#e67700" stroke-width="2"/><path d="M12 22v8M20 22v5M28 22v8M36 22v5M44 22v8M52 22v5" stroke="#1d2340" stroke-width="2"/><path d="M14 52h36M44 46l6 6-6 6M20 46l-6 6 6 6" stroke="#0ca678" stroke-width="3" fill="none" stroke-linecap="round"/><text x="32" y="15" text-anchor="middle" font-size="11" font-weight="800">km m cm</text></svg>',
  help: '<p><b>কী শিখবে:</b> বড় একক থেকে ছোট এককে গেলে <b>গুণ</b>, ছোট থেকে বড়তে গেলে <b>ভাগ</b>।</p><ul><li>১ কিলোমিটার = ১০০০ মিটার, ১ মিটার = ১০০ সেন্টিমিটার, ১ সেমি = ১০ মিলিমিটার।</li><li>১ কেজি = ১০০০ গ্রাম, ১ লিটার = ১০০০ মিলিলিটার।</li><li>১ ঘণ্টা = ৬০ মিনিট, ১ মিনিট = ৬০ সেকেন্ড, ১ দিন = ২৪ ঘণ্টা।</li><li>১ টাকা = ১০০ পয়সা।</li><li>১ হেক্টর = ১০,০০০ বর্গমিটার (১০০ m × ১০০ m), ১ বর্গকিলোমিটার = ১০০ হেক্টর।</li><li>সিঁড়ির ছবিতে দেখো: ধাপ নামলে গুণ, ধাপ উঠলে ভাগ।</li></ul>',
  helpEn: '<p>Going from a big unit to a small one, <b>multiply</b>; from small to big, <b>divide</b>.</p><ul><li>1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm.</li><li>1 kg = 1000 g, 1 L = 1000 mL.</li><li>1 hour = 60 min, 1 min = 60 s, 1 day = 24 h.</li><li>1 taka = 100 poisha.</li><li>1 hectare = 10,000 m² (100 m × 100 m); 1 km² = 100 hectares.</li><li>On the staircase: step down → multiply, step up → divide.</li></ul>',
  mount(root, U) {
    const t = U.t; let cat = 'len', score = 0;
    const C = {
      len: { u: [['km', t('কিলোমিটার', 'kilometre')], ['m', t('মিটার', 'metre')], ['cm', t('সেন্টিমিটার', 'centimetre')], ['mm', t('মিলিমিটার', 'millimetre')]], f: [1000, 100, 10] },
      mass: { u: [['kg', t('কেজি', 'kilogram')], ['g', t('গ্রাম', 'gram')]], f: [1000] },
      vol: { u: [['L', t('লিটার', 'litre')], ['mL', t('মিলিলিটার', 'millilitre')]], f: [1000] },
      time: { u: [['d', t('দিন', 'day')], ['h', t('ঘণ্টা', 'hour')], ['min', t('মিনিট', 'minute')], ['s', t('সেকেন্ড', 'second')]], f: [24, 60, 60] },
      area: { u: [['km²', t('বর্গকিলোমিটার', 'square km')], ['ha', t('হেক্টর', 'hectare')], ['m²', t('বর্গমিটার', 'square metre')]], f: [100, 10000] },
      money: { u: [['৳', t('টাকা', 'taka')], ['p', t('পয়সা', 'poisha')]], f: [100] }
    };
    root.innerHTML = '<div id="ucC"></div><div class="col2"><svg class="fig" viewBox="0 0 420 260" id="uc"></svg><div><div class="box" id="ucQ" style="font-size:22px"></div><div id="ucA"></div><p class="hint" id="ucS"></p></div></div><div class="row" id="ucB"></div>';
    const svg = root.querySelector('#uc');
    root.querySelector('#ucC').append(U.seg([['len', t('দৈর্ঘ্য', 'Length')], ['mass', t('ভর', 'Mass')], ['vol', t('আয়তন', 'Volume')], ['time', t('সময়', 'Time')], ['area', t('ক্ষেত্রফল', 'Area')], ['money', t('টাকা', 'Money')]], 'len', v => { cat = v; newQ(); }));
    let hi = -1, lo = -1;
    function stairs() {
      const c = C[cat], n = c.u.length, sw = 400 / n, sh = 200 / n; let h = '';
      c.u.forEach(([s, nm], i) => { const x = 10 + i * sw, y = 30 + i * sh, on = i === hi || i === lo; h += `<rect x="${x}" y="${y}" width="${sw - 4}" height="${240 - y}" rx="6" fill="${on ? '#0ca678' : '#c3fae8'}"/><text x="${x + sw / 2 - 2}" y="${y + 26}" text-anchor="middle" font-weight="800" font-size="20" fill="${on ? '#fff' : '#087f5b'}">${s}</text><text x="${x + sw / 2 - 2}" y="${y + 46}" text-anchor="middle" font-size="11" fill="${on ? '#fff' : '#087f5b'}">${nm}</text>`; if (i < n - 1) h += `<text x="${x + sw - 2}" y="${y + sh / 2 + 4}" text-anchor="middle" font-size="15" font-weight="800" fill="#e03131">×${U.bn(c.f[i])}</text>`; });
      svg.innerHTML = h;
    }
    function newQ() {
      const c = C[cat], n = c.u.length; let i = U.rand(0, n - 2), j = U.rand(i + 1, n - 1); if (n === 4 && i === 0 && j === 3) j = 2;
      const fac = c.f.slice(i, j).reduce((a, b) => a * b, 1), big = c.u[i], sm = c.u[j], type = U.rand(0, 2);
      let q, ans;
      if (type === 0) { const v = U.rand(2, 9); q = `${U.bn(v)} ${big[0]} = ? ${sm[0]}`; ans = v * fac; }
      else if (type === 1) { const v = U.rand(2, 9) * fac; q = `${U.bn(v)} ${sm[0]} = ? ${big[0]}`; ans = v / fac; }
      else { const v = U.rand(1, 9), r = U.rand(1, fac - 1); q = `${U.bn(v)} ${big[0]} ${U.bn(r)} ${sm[0]} = ? ${sm[0]}`; ans = v * fac + r; }
      hi = i; lo = j; stairs(); Snd.play('whoosh');
      root.querySelector('#ucQ').innerHTML = `<b>${q}</b><div class="hint" style="font-size:15px">${t(`১ ${big[1]} = ${U.bn(fac)} ${sm[1]}`, `1 ${big[1]} = ${fac} ${sm[1]}s`)}</div>`;
      const A = root.querySelector('#ucA'); A.innerHTML = ''; U.ask(A, t('উত্তর:', 'Answer:'), ans, () => { score++; root.querySelector('#ucS').innerHTML = t(`সঠিক: ${U.bn(score)}`, `Correct: ${score}`); setTimeout(() => svg.isConnected && newQ(), 900); });
    }
    root.querySelector('#ucB').append(U.btn(t('নতুন প্রশ্ন', 'New question'), newQ, 'pri'));
    newQ();
  }
});
