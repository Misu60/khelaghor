// সময় বাঁচাও: পরোটা ভাজার অঙ্ক (优化 / 烙饼问题)
Lab.register({
  id: 'optimize', order: 74, name: 'সময় বাঁচাও: পরোটা ভাজা', en: 'Save time: frying parathas', zh: '优化·烙饼问题', cat: 'problem', grades: [4, 5, 6, 7],
  desc: 'তাওয়ায় একসাথে ২টা — ৩টা পরোটা কত কম সময়ে?', descEn: 'The pan holds 2 — how fast can you fry 3?',
  icon: '<svg viewBox="0 0 64 64"><ellipse cx="28" cy="38" rx="24" ry="14" fill="#495057"/><path d="M50 36h12" stroke="#495057" stroke-width="5" stroke-linecap="round"/><ellipse cx="20" cy="35" rx="9" ry="5" fill="#ffd43b" stroke="#e67700" stroke-width="2"/><ellipse cx="36" cy="35" rx="9" ry="5" fill="#ffa94d" stroke="#e67700" stroke-width="2"/><text x="28" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#e03131">⏱ 9</text></svg>',
  help: '<p><b>কী শিখবে:</b> “অপটিমাইজেশন” — একই কাজ সবচেয়ে কম সময়ে বা কম খরচে করার চিন্তা। প্রকৌশলী, কম্পিউটার বিজ্ঞানী আর কারখানার ম্যানেজাররা প্রতিদিন এটা করেন।</p><ul><li>তাওয়ায় একসাথে ২টা পরোটা ধরে। প্রতি পিঠ ভাজতে ৩ মিনিট, প্রতিটার দুই পিঠই ভাজতে হবে।</li><li>পরোটায় চাপলে তাওয়ায় ওঠে (সর্বোচ্চ ২টা), তারপর “৩ মিনিট ভাজো” চাপো।</li><li><b>রহস্য:</b> ৩টা পরোটায় ৬টা পিঠ, তাওয়া প্রতিবার ২টা পিঠ ভাজে → ৩ বারে = ৯ মিনিট! (সোজা পথে ১২ মিনিট লাগে)</li><li>কৌশল: তাওয়া কখনো যেন অর্ধেক খালি না থাকে।</li><li>একই চিন্তা: চা বানাতে পানি ফুটতে ফুটতে কাপ ধুয়ে নাও — দুটো কাজ একসাথে।</li></ul>',
  helpEn: '<p><b>Optimisation</b> — doing a job in the least time or cost. Engineers, computer scientists and factory managers do this every day.</p><ul><li>The pan holds 2 parathas. Each side takes 3 minutes; both sides must be fried.</li><li>Tap parathas to put them on the pan (max 2), then press “Fry 3 minutes”.</li><li><b>Secret:</b> 3 parathas have 6 sides, the pan fries 2 sides each round → 3 rounds = 9 minutes! (The obvious way takes 12.)</li><li>Tip: never leave half the pan empty.</li><li>Same idea: wash the cups while the water boils for tea.</li></ul>',
  mount(root, U) {
    const t = U.t; let n = 3, side, pan, time, log;
    root.innerHTML = '<div id="opN"></div><div class="box" id="opQ" style="font-size:19px"></div><svg class="fig" viewBox="0 0 640 200" id="op" style="max-width:640px"></svg><div class="row" id="opP" style="justify-content:center"></div><div class="row" id="opB" style="justify-content:center"></div><div class="box hint" id="opL"></div>';
    const svg = root.querySelector('#op');
    root.querySelector('#opN').append(U.seg([2, 3, 4, 5].map(k => [k, U.bn(k) + t('টা পরোটা', ' parathas')]), 3, v => { n = +v; reset(); }));
    const best = () => n === 1 ? 6 : Math.ceil(n) * 3;
    function reset() { side = Array(n).fill(0); pan = []; time = 0; log = []; draw(); }
    function draw() {
      let h = `<ellipse cx="320" cy="110" rx="200" ry="70" fill="#343a40"/><path d="M515 105h110" stroke="#343a40" stroke-width="16" stroke-linecap="round"/><ellipse cx="320" cy="105" rx="185" ry="60" fill="#495057"/>`;
      pan.forEach((i, k) => { const x = 250 + k * 140; h += `<ellipse cx="${x}" cy="102" rx="62" ry="34" fill="${side[i] ? '#ffa94d' : '#ffe8a1'}" stroke="#e67700" stroke-width="3"/><text x="${x}" y="110" text-anchor="middle" font-weight="900" font-size="22">${U.bn(i + 1)}</text>`; });
      svg.innerHTML = h + `<text x="20" y="30" font-size="22" font-weight="900" fill="#e03131">⏱ ${U.bn(time)} ${t('মিনিট', 'min')}</text>`;
      root.querySelector('#opP').innerHTML = side.map((s, i) => `<button class="btn ${pan.includes(i) ? 'pri' : ''}" data-i="${i}" style="flex-direction:column;min-width:76px;line-height:1.2"><b style="font-size:20px">🫓 ${U.bn(i + 1)}</b><small>${s === 0 ? t('কাঁচা', 'raw') : s === 1 ? t('এক পিঠ ✓', '1 side ✓') : t('দুই পিঠ ✓✓', 'done ✓✓')}</small></button>`).join('');
      root.querySelector('#opQ').innerHTML = t(`${U.bn(n)}টা পরোটার দুই পিঠ ভাজো। তাওয়ায় একসাথে ২টা, প্রতি পিঠ ৩ মিনিট। সবচেয়ে কম কত সময়ে পারবে?`, `Fry both sides of ${n} parathas. The pan holds 2; each side takes 3 min. What’s the fastest?`);
      root.querySelector('#opL').innerHTML = log.join('<br>') || t('পরোটায় চেপে তাওয়ায় তোলো।', 'Tap parathas to put them on the pan.');
    }
    root.querySelector('#opP').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; if (side[i] === 2) return U.toast(t('এটা তো ভাজা শেষ!', 'That one is done!')); if (pan.includes(i)) pan = pan.filter(x => x !== i); else if (pan.length < 2) pan.push(i); else return U.toast(t('তাওয়ায় ২টার বেশি ধরে না', 'The pan only holds 2')); Snd.play('drop'); draw(); });
    function fry() {
      if (!pan.length) return U.toast(t('আগে তাওয়ায় পরোটা দাও', 'Put a paratha on the pan first'));
      time += 3; pan.forEach(i => side[i]++); log.push(`${U.bn(time - 3)}–${U.bn(time)} ${t('মিনিট', 'min')}: ${pan.map(i => '🫓' + U.bn(i + 1)).join(' + ')}${pan.length < 2 ? t(' (তাওয়ার অর্ধেক খালি!)', ' (half the pan empty!)') : ''}`);
      pan = []; Snd.play('water'); draw();
      if (side.every(s => s === 2)) time <= best() ? U.win(t(`দারুণ! মাত্র ${U.bn(time)} মিনিটে — এর চেয়ে কম সম্ভব নয়।`, `Brilliant! Only ${time} min — the fastest possible.`)) : U.good(t(`শেষ! ${U.bn(time)} মিনিট লাগল। ${U.bn(best())} মিনিটে সম্ভব — আবার চেষ্টা করো!`, `Done in ${time} min. ${best()} min is possible — try again!`));
    }
    root.querySelector('#opB').append(U.btn(t('🔥 ৩ মিনিট ভাজো', '🔥 Fry 3 minutes'), fry, 'pri'), U.btn(t('আবার শুরু', 'Restart'), reset));
    reset();
  }
});
