// দণ্ড মডেলে গল্পের অঙ্ক (和差问题 / 和倍问题 / 差倍问题)
Lab.register({
  id: 'bar-model', order: 75, name: 'দণ্ড এঁকে গল্পের অঙ্ক', en: 'Bar-model word problems', zh: '和差·和倍·差倍问题', cat: 'problem', grades: [3, 4, 5, 6, 7],
  desc: 'যোগফল-পার্থক্য, যোগফল-গুণ, পার্থক্য-গুণের অঙ্ক ছবি এঁকে', descEn: 'Sum–difference and multiple problems, solved by drawing bars',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="14" width="36" height="12" fill="#74c0fc" stroke="#1c7ed6" stroke-width="2"/><rect x="6" y="34" width="36" height="12" fill="#ffc078" stroke="#e8590c" stroke-width="2"/><rect x="42" y="34" width="16" height="12" fill="#ffe8cc" stroke="#e8590c" stroke-width="2" stroke-dasharray="3 2"/><path d="M60 14v32" stroke="#e03131" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> গল্পের অঙ্ককে ছবিতে (দণ্ড/বার) আঁকলে সমাধান চোখে দেখা যায়। সিঙ্গাপুর আর চীনের স্কুলে এটা খুব জনপ্রিয়।</p><ul><li><b>যোগফল ও পার্থক্য:</b> বড় = (যোগফল + পার্থক্য) ÷ ২, ছোট = (যোগফল − পার্থক্য) ÷ ২।</li><li><b>যোগফল ও গুণ:</b> বড়টা ছোটর n গুণ হলে মোট (n + ১) ভাগ। এক ভাগ = যোগফল ÷ (n + ১)।</li><li><b>পার্থক্য ও গুণ:</b> পার্থক্য = (n − ১) ভাগ। এক ভাগ = পার্থক্য ÷ (n − ১)।</li><li>“ধাপে ধাপে দেখাও” চাপলে দণ্ড নড়ে নড়ে সমাধান দেখাবে।</li></ul>',
  helpEn: '<p>Draw the story as bars and the solution becomes visible — very popular in Singapore and Chinese schools.</p><ul><li><b>Sum & difference:</b> bigger = (sum + diff) ÷ 2, smaller = (sum − diff) ÷ 2.</li><li><b>Sum & multiple:</b> if the bigger is n times the smaller, the total is (n + 1) units; one unit = sum ÷ (n + 1).</li><li><b>Difference & multiple:</b> the difference is (n − 1) units; one unit = diff ÷ (n − 1).</li><li>“Show step by step” animates the bars.</li></ul>',
  mount(root, U) {
    const t = U.t; let ty = 'sd', S, Dd, n, small, big, stp = 0;
    root.innerHTML = '<div id="bmT"></div><div class="box" id="bmQ" style="font-size:19px"></div><svg class="fig" viewBox="0 0 640 220" id="bm" style="max-width:720px"></svg><div class="box" id="bmE" style="font-size:17px;min-height:30px"></div><div id="bmA"></div><div class="row" id="bmB"></div>';
    const svg = root.querySelector('#bm');
    root.querySelector('#bmT').append(U.seg([['sd', t('যোগফল ও পার্থক্য', 'Sum & difference')], ['sm', t('যোগফল ও গুণ', 'Sum & multiple')], ['dm', t('পার্থক্য ও গুণ', 'Difference & multiple')]], 'sd', v => { ty = v; newQ(); }));
    const who = () => U.lang === 'en' ? ['Rina', 'Tanim'] : ['রিনা', 'তানিম'];
    function newQ() {
      stp = 0; const [a, b] = who();
      if (ty === 'sd') { small = U.rand(5, 40); big = small + U.rand(2, 20); S = small + big; Dd = big - small; root.querySelector('#bmQ').innerHTML = t(`${a} আর ${b}-এর কাছে মোট <b>${U.bn(S)}</b>টা মার্বেল। ${b}-এর কাছে ${a}-এর চেয়ে <b>${U.bn(Dd)}</b>টা বেশি। কার কাছে কতগুলো?`, `${a} and ${b} have <b>${S}</b> marbles together. ${b} has <b>${Dd}</b> more than ${a}. How many each?`); }
      else if (ty === 'sm') { n = U.rand(2, 5); small = U.rand(3, 20); big = small * n; S = small + big; root.querySelector('#bmQ').innerHTML = t(`দুটো ঝুড়িতে মোট <b>${U.bn(S)}</b>টা আম। বড় ঝুড়িতে ছোটটার <b>${U.bn(n)} গুণ</b>। প্রতিটায় কয়টা?`, `Two baskets hold <b>${S}</b> mangoes. The big one has <b>${n} times</b> the small one. How many in each?`); }
      else { n = U.rand(2, 5); small = U.rand(3, 20); big = small * n; Dd = big - small; root.querySelector('#bmQ').innerHTML = t(`বাবার বয়স ছেলের বয়সের <b>${U.bn(n)} গুণ</b>, আর বাবা ছেলের চেয়ে <b>${U.bn(Dd)}</b> বছর বড়। ছেলের বয়স কত?`, `Father is <b>${n} times</b> his son’s age and <b>${Dd}</b> years older. How old is the son?`); }
      draw(); ask(); Snd.play('whoosh');
    }
    function draw() {
      const tot = ty === 'sd' ? S : ty === 'sm' ? S : big, sc = 520 / Math.max(big, tot * (ty === 'dm' ? 1 : .8)), x0 = 90, y1 = 50, y2 = 120, h = 40, [a, b] = who();
      let g = `<text x="10" y="${y1 + 27}" font-weight="800">${ty === 'dm' ? t('ছেলে', 'Son') : ty === 'sm' ? t('ছোট', 'Small') : a}</text><text x="10" y="${y2 + 27}" font-weight="800">${ty === 'dm' ? t('বাবা', 'Father') : ty === 'sm' ? t('বড়', 'Big') : b}</text>`;
      if (ty === 'sd') {
        const ws = small * sc, wd = Dd * sc;
        g += `<rect x="${x0}" y="${y1}" width="${ws}" height="${h}" fill="#74c0fc" stroke="#1c7ed6" stroke-width="2"/><rect x="${x0}" y="${y2}" width="${ws}" height="${h}" fill="#ffc078" stroke="#e8590c" stroke-width="2"/><rect x="${x0 + ws}" y="${y2}" width="${wd}" height="${h}" fill="${stp >= 1 ? '#fff' : '#ffe8cc'}" stroke="#e8590c" stroke-width="2" stroke-dasharray="${stp >= 1 ? '6 4' : '0'}"/><text x="${x0 + ws + wd / 2}" y="${y2 + 26}" text-anchor="middle" font-weight="800" fill="#e8590c">${U.bn(Dd)}</text>`;
        g += `<path d="M${x0 + ws + wd + 14} ${y1}V${y2 + h}" stroke="#e03131" stroke-width="3"/><text x="${x0 + ws + wd + 22}" y="${(y1 + y2 + h) / 2 + 6}" font-weight="800" fill="#e03131">${U.bn(S)}</text>`;
        if (stp >= 2) g += `<text x="${x0 + ws / 2}" y="${y1 + 26}" text-anchor="middle" font-weight="900" font-size="20">${U.bn(small)}</text><text x="${x0 + ws / 2}" y="${y2 + 26}" text-anchor="middle" font-weight="900" font-size="20">${U.bn(small)}</text>`;
      } else {
        const u = small * sc, k = n;
        g += `<rect x="${x0}" y="${y1}" width="${u}" height="${h}" fill="#74c0fc" stroke="#1c7ed6" stroke-width="2"/>`;
        for (let i = 0; i < k; i++) g += `<rect x="${x0 + i * u}" y="${y2}" width="${u}" height="${h}" fill="${ty === 'dm' && i > 0 && stp >= 1 ? '#ffd8a8' : '#ffc078'}" stroke="#e8590c" stroke-width="2"/>`;
        if (stp >= 2) { for (let i = 0; i < k; i++) g += `<text x="${x0 + i * u + u / 2}" y="${y2 + 26}" text-anchor="middle" font-weight="900">${U.bn(small)}</text>`; g += `<text x="${x0 + u / 2}" y="${y1 + 26}" text-anchor="middle" font-weight="900">${U.bn(small)}</text>`; }
        if (ty === 'sm') g += `<path d="M${x0 + k * u + 14} ${y1}V${y2 + h}" stroke="#e03131" stroke-width="3"/><text x="${x0 + k * u + 22}" y="${(y1 + y2 + h) / 2 + 6}" font-weight="800" fill="#e03131">${U.bn(S)}</text>`;
        else g += `<path d="M${x0 + u} ${y2 + h + 12}H${x0 + k * u}" stroke="#e03131" stroke-width="3"/><text x="${x0 + (k + 1) * u / 2}" y="${y2 + h + 32}" text-anchor="middle" font-weight="800" fill="#e03131">${t('পার্থক্য', 'difference')} ${U.bn(Dd)}</text>`;
      }
      svg.innerHTML = `<g font-size="20">${g}</g>`;
      const E = root.querySelector('#bmE');
      E.innerHTML = stp === 0 ? '' : ty === 'sd' ? (stp === 1 ? t(`বাড়তি ${U.bn(Dd)} সরিয়ে দিলে দুটো দণ্ড সমান: ${U.bn(S)} − ${U.bn(Dd)} = ${U.bn(S - Dd)}`, `Remove the extra ${Dd}: both bars equal, ${S} − ${Dd} = ${S - Dd}`) : t(`ছোট = ${U.bn(S - Dd)} ÷ ২ = ${U.bn(small)}, বড় = ${U.bn(small)} + ${U.bn(Dd)} = ${U.bn(big)}`, `Small = ${S - Dd} ÷ 2 = ${small}, big = ${small} + ${Dd} = ${big}`))
        : ty === 'sm' ? (stp === 1 ? t(`মোট ভাগ = ১ + ${U.bn(n)} = ${U.bn(n + 1)}টা সমান ভাগ`, `Total units = 1 + ${n} = ${n + 1}`) : t(`এক ভাগ = ${U.bn(S)} ÷ ${U.bn(n + 1)} = ${U.bn(small)} → ছোট ${U.bn(small)}, বড় ${U.bn(big)}`, `One unit = ${S} ÷ ${n + 1} = ${small} → small ${small}, big ${big}`))
        : (stp === 1 ? t(`পার্থক্য = ${U.bn(n)} − ১ = ${U.bn(n - 1)} ভাগ`, `Difference = ${n} − 1 = ${n - 1} units`) : t(`এক ভাগ = ${U.bn(Dd)} ÷ ${U.bn(n - 1)} = ${U.bn(small)} → ছেলে ${U.bn(small)} বছর, বাবা ${U.bn(big)} বছর`, `One unit = ${Dd} ÷ ${n - 1} = ${small} → son ${small}, father ${big}`));
    }
    function ask() { const A = root.querySelector('#bmA'); A.innerHTML = ''; U.ask(A, ty === 'dm' ? t('ছেলের বয়স:', 'Son’s age:') : ty === 'sm' ? t('ছোট ঝুড়িতে:', 'Small basket:') : who()[0] + ':', small, () => { stp = 2; draw(); U.win(); }); }
    root.querySelector('#bmB').append(U.btn(t('ধাপে ধাপে দেখাও', 'Show step by step'), () => { stp = Math.min(2, stp + 1); Snd.play('magic'); draw(); }), U.btn(t('নতুন অঙ্ক', 'New problem'), newQ, 'pri'));
    newQ();
  }
});
