// নকল মুদ্রা খোঁজো (找次品) — দাঁড়িপাল্লায় সবচেয়ে কম ওজনে হালকা মুদ্রা বের করা
Lab.register({
  id: 'fake-coin', order: 86, name: 'নকল মুদ্রা খোঁজো', en: 'Find the fake coin', zh: '找次品', cat: 'puzzle', grades: [5, 6, 7, 8, 9, 10],
  desc: 'একটা মুদ্রা হালকা — সবচেয়ে কম মাপে খুঁজে বের করো', descEn: 'One coin is lighter — find it in the fewest weighings',
  icon: '<svg viewBox="0 0 64 64"><path d="M32 8v46M16 56h32" stroke="#1d2340" stroke-width="4" stroke-linecap="round"/><path d="M6 22l52-8" stroke="#d6336c" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="30" r="7" fill="#fab005" stroke="#e67700" stroke-width="2"/><circle cx="52" cy="22" r="7" fill="#ced4da" stroke="#868e96" stroke-width="2"/><text x="52" y="26" font-size="10" text-anchor="middle" font-weight="900">?</text></svg>',
  help: '<p><b>কী শিখবে:</b> যুক্তি, আর “তিন ভাগে ভাগ করো” কৌশল (এটা কম্পিউটারের খোঁজার অ্যালগরিদমের মতো)।</p><ul><li>সব মুদ্রা দেখতে এক, কিন্তু একটা একটু <b>হালকা</b>।</li><li>মুদ্রায় চাপলে বাম পাল্লায় যায়, আবার চাপলে ডানে, আবার চাপলে ফেরত আসে। দুই পাশে <b>সমান সংখ্যক</b> মুদ্রা রেখে “মাপো” চাপো।</li><li>যে মুদ্রাগুলো আর নকল হতে পারে না, সেগুলো ধূসর হয়ে যায়।</li><li>নিশ্চিত হলে “এটাই নকল” চেপে মুদ্রাটা দেখাও।</li><li><b>কৌশল:</b> প্রতিবার মুদ্রাগুলো <b>তিন ভাগ</b> করো — দুই ভাগ দুই পাল্লায়, এক ভাগ বাইরে। পাল্লা সমান থাকলে নকলটা বাইরের ভাগে! তাই ৯টা মুদ্রায় ২ বার, ২৭টায় মাত্র ৩ বার মাপলেই হয়।</li></ul>',
  helpEn: '<p>Logic and the “split into three” strategy (like a search algorithm).</p><ul><li>All coins look the same, but one is slightly <b>lighter</b>.</li><li>Tap a coin to put it on the left pan, tap again for the right pan, once more to take it off. Put the <b>same number</b> on each side and press “Weigh”.</li><li>Coins that can no longer be the fake turn grey.</li><li>When you are sure, press “This is the fake” and tap the coin.</li><li><b>Strategy:</b> split into <b>three groups</b> — two on the pans, one aside. If the pans balance, the fake is in the group aside. So 9 coins need only 2 weighings, and 27 coins only 3.</li></ul>',
  mount(root, U) {
    const t = U.t; let n = 9, fake = 0, pos = [], cand = new Set(), w = 0, tilt = 0, want = 0, pick = false, raf, log = [];
    root.innerHTML = '<div id="fcN"></div><div class="box" id="fcQ" style="font-size:18px"></div><svg class="fig" viewBox="0 0 640 260" id="fc" style="max-width:700px"></svg><div class="row" id="fcB" style="justify-content:center"></div><div id="fcT" class="coinTray"></div><div class="box hint" id="fcL"></div>';
    const svg = root.querySelector('#fc'), T = root.querySelector('#fcT');
    const minW = k => Math.ceil(Math.log(k) / Math.log(3) - 1e-9);
    root.querySelector('#fcN').append(U.seg([3, 8, 9, 12, 27].map(k => [k, U.bn(k) + t('টা মুদ্রা', ' coins')]), 9, v => { n = +v; newQ(); }));
    function newQ() { fake = U.rand(0, n - 1); pos = Array(n).fill(0); cand = new Set(Array.from({ length: n }, (_, i) => i)); w = 0; tilt = want = 0; pick = false; log = []; Snd.play('whoosh'); draw(); }
    function draw() {
      const L = pos.map((p, i) => p === 1 ? i : -1).filter(i => i >= 0), R = pos.map((p, i) => p === 2 ? i : -1).filter(i => i >= 0);
      const a = tilt * 12 * Math.PI / 180, cx = 320, cy = 70, arm = 200, lx = cx - arm * Math.cos(a), ly = cy - arm * Math.sin(a), rx = cx + arm * Math.cos(a), ry = cy + arm * Math.sin(a);
      const pan = (x, y, list) => `<path d="M${x} ${y}l-60 70h120z" fill="none" stroke="#868e96" stroke-width="2"/><path d="M${x - 70} ${y + 70}h140q0 18 -70 18t-70 -18z" fill="#d6336c" opacity=".85"/>` + list.map((i, k) => { const col = Math.min(list.length, 7), xx = x - (col - 1) * 9 + (k % 7) * 18, yy = y + 62 - Math.floor(k / 7) * 14; return `<circle cx="${xx}" cy="${yy}" r="8" fill="#fab005" stroke="#e67700" stroke-width="2"/><text x="${xx}" y="${yy + 4}" font-size="9" text-anchor="middle" font-weight="800">${U.bn(i + 1)}</text>`; }).join('');
      svg.innerHTML = `<path d="M${cx} ${cy}V240M260 244h120" stroke="#1d2340" stroke-width="8" stroke-linecap="round"/><path d="M${lx} ${ly}L${rx} ${ry}" stroke="#495057" stroke-width="8" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="#e03131"/>` + pan(lx, ly, L) + pan(rx, ry, R) + `<path d="M${cx} ${cy - 4}l-8 -22h16z" fill="#1d2340" transform="rotate(${tilt * 12} ${cx} ${cy})"/>`;
      T.innerHTML = pos.map((p, i) => `<button class="coin ${p === 1 ? 'L' : p === 2 ? 'R' : ''} ${cand.has(i) ? '' : 'out'}" data-i="${i}">${U.bn(i + 1)}<small>${p === 1 ? t('বাম', 'L') : p === 2 ? t('ডান', 'R') : ''}</small></button>`).join('');
      root.querySelector('#fcQ').innerHTML = `${t(`${U.bn(n)}টা মুদ্রার একটা হালকা।`, `One of ${n} coins is lighter.`)} ${t('মাপা হয়েছে', 'Weighings')}: <b>${U.bn(w)}</b> · ${t('সবচেয়ে কম লাগে', 'Minimum needed')}: <b>${U.bn(minW(n))}</b> · ${t('এখনো সন্দেহ', 'Still suspect')}: <b>${U.bn(cand.size)}</b>${pick ? `<div style="color:#e03131;font-weight:800">${t('👉 যেটা নকল ভাবছ সেটায় চাপো', '👉 Tap the coin you think is fake')}</div>` : ''}`;
      root.querySelector('#fcL').innerHTML = log.length ? log.join('<br>') : t('প্রতিবার তিন ভাগে ভাগ করে দেখো!', 'Try splitting into three groups each time!');
    }
    T.addEventListener('click', e => {
      const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i;
      if (pick) {
        pick = false;
        if (i === fake) { if (cand.size === 1) { w <= minW(n) ? U.win(t(`নিখুঁত! মাত্র ${U.bn(w)} বার মেপে।`, `Perfect! Only ${w} weighing(s).`)) : U.good(t(`ঠিক! ${U.bn(w)} বার লাগল — ${U.bn(minW(n))} বারেও সম্ভব।`, `Right! It took ${w} — it can be done in ${minW(n)}.`)); }
          else U.good(t('ঠিক ধরেছ — কিন্তু এটা ভাগ্য, প্রমাণ হয়নি। আরও মেপে নিশ্চিত হও।', 'Correct — but that was luck, not proof. Weigh more to be sure.')); }
        else U.bad(t('এটা আসল মুদ্রা! আবার ভাবো।', 'That one is real! Think again.'));
        return draw();
      }
      pos[i] = (pos[i] + 1) % 3; tilt = want = 0; Snd.play('drop'); draw();
    });
    function weigh() {
      const L = pos.filter(p => p === 1).length, R = pos.filter(p => p === 2).length;
      if (!L || !R) return U.toast(t('দুই পাল্লাতেই মুদ্রা রাখো', 'Put coins on both pans'));
      if (L !== R) return U.bad(t('দুই পাশে সমান সংখ্যক মুদ্রা রাখো, নইলে মাপ কাজে আসে না!', 'Use the same number on each side, or the result tells you nothing!'));
      w++; const side = pos[fake]; want = side === 1 ? -1 : side === 2 ? 1 : 0;
      const keep = i => side === 0 ? pos[i] === 0 : pos[i] === side;
      cand = new Set([...cand].filter(keep));
      log.push(`${U.bn(w)}) ${t('বামে', 'L')} {${pos.map((p, i) => p === 1 ? U.bn(i + 1) : '').filter(Boolean).join(',')}} ${t('ডানে', 'R')} {${pos.map((p, i) => p === 2 ? U.bn(i + 1) : '').filter(Boolean).join(',')}} → ${want === 0 ? t('সমান ⚖️ — নকলটা বাইরে', 'balanced ⚖️ — fake is off the scale') : want < 0 ? t('বাম ওপরে ⬆️ — বাম পাশ হালকা', 'left up ⬆️ — left is lighter') : t('ডান ওপরে ⬆️ — ডান পাশ হালকা', 'right up ⬆️ — right is lighter')}`);
      Snd.play('slide'); cancelAnimationFrame(raf); const step = () => { if (!svg.isConnected) return; tilt += (want - tilt) * .15; draw(); if (Math.abs(want - tilt) > .01) raf = requestAnimationFrame(step); else Snd.play(want ? 'drop' : 'tick'); }; step();
      if (cand.size === 1) setTimeout(() => svg.isConnected && U.toast(t('এখন একটাই সন্দেহভাজন বাকি — “এটাই নকল” চাপো!', 'Only one suspect left — press “This is the fake”!'), 'good'), 1000);
    }
    root.querySelector('#fcB').append(U.btn(t('⚖️ মাপো', '⚖️ Weigh'), weigh, 'pri'), U.btn(t('সব নামাও', 'Clear pans'), () => { pos.fill(0); tilt = want = 0; draw(); }), U.btn(t('🔍 এটাই নকল', '🔍 This is the fake'), () => { pick = true; Snd.play('magic'); draw(); }), U.btn(t('নতুন খেলা', 'New game'), newQ));
    newQ();
  }
});
