// কে বলবে ২১? — জেতার কৌশলের খেলা (抢数游戏 / 策略对战)
Lab.register({
  id: 'nim', order: 91, name: 'কে আগে ২১ বলবে?', en: 'Race to 21', zh: '抢数游戏', cat: 'puzzle', grades: [3, 4, 5, 6, 7, 8, 9, 10],
  desc: 'পালা করে ১-৩ যোগ করো — গোপন কৌশল খুঁজে কম্পিউটারকে হারাও', descEn: 'Take turns adding 1–3 — find the secret and beat the computer',
  icon: '<svg viewBox="0 0 64 64"><circle cx="18" cy="32" r="14" fill="#a5d8ff" stroke="#1c7ed6" stroke-width="3"/><circle cx="46" cy="32" r="14" fill="#ffc9c9" stroke="#e03131" stroke-width="3"/><text x="18" y="37" text-anchor="middle" font-size="13" font-weight="900">+2</text><text x="46" y="37" text-anchor="middle" font-size="13" font-weight="900">21</text></svg>',
  help: '<p><b>কী শিখবে:</b> পেছন থেকে চিন্তা করা (backward reasoning) আর গেম থিওরি।</p><ul><li>০ থেকে শুরু। পালা করে ১, ২ বা ৩ যোগ করো। যে ঠিক লক্ষ্যের সংখ্যাটা (২১) বলবে, সে জিতবে।</li><li>কম্পিউটারের বিরুদ্ধে বা বন্ধুর সাথে দুজনে খেলো।</li><li><b>গোপন কৌশল (খেলার পরে দেখো!):</b> ২১ বলতে হলে তোমাকে ১৭ বলতে হবে — কারণ তখন বন্ধু যা-ই যোগ করুক (১-৩), তুমি বাকিটা যোগ করে ২১ বলবে। একইভাবে ১৩, ৯, ৫, ১… সংখ্যাগুলোর পার্থক্য ৪ = ৩ + ১।</li><li>নিয়ম বদলে (সর্বোচ্চ যোগ বা লক্ষ্য) দেখো কৌশল কীভাবে বদলায়।</li></ul>',
  helpEn: '<p>Backward reasoning and game theory.</p><ul><li>Start at 0. Take turns adding 1, 2 or 3. Whoever says exactly the target (21) wins.</li><li>Play the computer or a friend.</li><li><b>Secret (look after playing!):</b> to say 21 you must say 17 — whatever your friend adds (1–3), you add the rest. Likewise 13, 9, 5, 1… they differ by 4 = 3 + 1.</li><li>Change the rules (max step or target) and see how the strategy changes.</li></ul>',
  mount(root, U) {
    const t = U.t; let G = 21, K = 3, n = 0, turn = 0, vs = 'cpu', over = false, hist = [];
    root.innerHTML = '<div class="row" id="nmM"></div><div class="row" id="nmS"></div><div class="box" id="nmQ" style="font-size:20px;text-align:center"></div><div id="nmL" class="nimLine"></div><div class="row" id="nmB" style="justify-content:center"></div><div class="row" id="nmC" style="justify-content:center"></div><div class="box" id="nmH" hidden></div>';
    root.querySelector('#nmM').append(U.seg([['cpu', t('🤖 কম্পিউটারের সাথে', '🤖 vs computer')], ['two', t('👫 দুজনে', '👫 Two players')]], 'cpu', v => { vs = v; reset(); }));
    root.querySelector('#nmS').append(U.slider(t('লক্ষ্য', 'Target'), 10, 40, G, 1, v => { G = v; reset(); }), U.slider(t('সর্বোচ্চ যোগ', 'Max step'), 2, 5, K, 1, v => { K = v; reset(); }));
    const name = p => vs === 'cpu' ? (p ? t('কম্পিউটার', 'Computer') : t('তুমি', 'You')) : (p ? t('খেলোয়াড় ২', 'Player 2') : t('খেলোয়াড় ১', 'Player 1'));
    function reset() { n = 0; turn = 0; over = false; hist = []; root.querySelector('#nmH').hidden = true; draw(); }
    function draw() {
      root.querySelector('#nmQ').innerHTML = over ? `🏆 <b>${name(turn)}</b> ${t('জিতেছে!', 'wins!')}` : `${t('এখন', 'Now')}: <b style="font-size:32px">${U.bn(n)}</b> / ${U.bn(G)} · ${t('পালা', 'Turn')}: <b style="color:${turn ? '#e03131' : '#1c7ed6'}">${name(turn)}</b>`;
      root.querySelector('#nmL').innerHTML = Array.from({ length: G + 1 }, (_, i) => { const h = hist.find(x => x[0] === i); return `<span style="${h ? `background:${h[1] ? '#ffc9c9' : '#a5d8ff'}` : ''}${i === n ? ';outline:3px solid var(--ink)' : ''}">${U.bn(i)}</span>`; }).join('');
      const B = root.querySelector('#nmB'); B.innerHTML = '';
      if (!over && !(vs === 'cpu' && turn === 1)) for (let k = 1; k <= K && n + k <= G; k++) B.append(U.btn('+' + U.bn(k), () => move(k), 'pri'));
    }
    function move(k) { n += k; hist.push([n, turn]); Snd.play('pop', 1 + n / G * .6); if (n === G) { over = true; draw(); vs === 'cpu' && turn === 1 ? U.bad(t('কম্পিউটার জিতল! কৌশলটা খুঁজে বের করো…', 'The computer won! Find the secret…')) : U.win(); root.querySelector('#nmH').hidden = false; hint(); return; } turn = 1 - turn; draw(); if (vs === 'cpu' && turn === 1) setTimeout(() => { if (!root.isConnected || over) return; const want = (G - n) % (K + 1); move(want || U.rand(1, Math.min(K, G - n))); }, 700); }
    function hint() { const w = []; for (let x = G; x >= 0; x -= K + 1) w.unshift(x); root.querySelector('#nmH').innerHTML = `🔑 ${t('জেতার সংখ্যা', 'Winning numbers')}: <b>${w.map(U.bn).join(', ')}</b><br>${t(`এগুলো বলতে পারলে জয় নিশ্চিত — পার্থক্য সবসময় ${U.bn(K + 1)} = সর্বোচ্চ যোগ + ১।`, `Say these and you can’t lose — they differ by ${K + 1} = max step + 1.`)}${w[0] === 0 ? t(' এখানে ০ জেতার সংখ্যা, তাই যে দ্বিতীয়তে খেলে সে-ই জিততে পারে!', ' Here 0 is a winning number, so the second player can always win!') : ''}`; }
    root.querySelector('#nmC').append(U.btn(t('নতুন খেলা', 'New game'), reset), U.btn(t('🔑 কৌশল দেখাও', '🔑 Show the secret'), () => { root.querySelector('#nmH').hidden = false; hint(); }));
    reset();
  }
});
