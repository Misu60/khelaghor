// ঋণাত্মক সংখ্যা: লিফট আর সংখ্যারেখা (负数大作战)
Lab.register({
  id: 'negative-numbers', order: 8, name: 'ঋণাত্মক সংখ্যার লিফট', en: 'Negative-number lift', zh: '负数大作战', cat: 'number', grades: [5, 6, 7, 8],
  desc: 'বেসমেন্টে নামো, ছাদে ওঠো — শূন্যের নিচেও সংখ্যা আছে', descEn: 'Go down to the basement, up to the roof — numbers below zero',
  icon: '<svg viewBox="0 0 64 64"><rect x="20" y="4" width="24" height="56" rx="3" fill="#f1f3f5" stroke="#495057" stroke-width="2"/><path d="M20 36h24" stroke="#e03131" stroke-width="3"/><rect x="24" y="40" width="16" height="14" fill="#74c0fc"/><text x="52" y="20" font-size="10" font-weight="800">+3</text><text x="52" y="39" font-size="10" font-weight="800">0</text><text x="52" y="58" font-size="10" font-weight="800" fill="#e03131">−2</text></svg>',
  help: '<p><b>কী শিখবে:</b> শূন্যের নিচের সংখ্যা: −১, −২… বাস্তবে: ভবনের বেসমেন্ট (B1 = −১ তলা), শীতের তাপমাত্রা, ব্যাংকের ঋণ, সমুদ্রপৃষ্ঠের নিচের গভীরতা।</p><ul><li>যোগ (+) মানে ওপরে ওঠা, বিয়োগ (−) মানে নিচে নামা।</li><li>ঋণাত্মক সংখ্যা <b>বিয়োগ</b> করা মানে ওপরে ওঠা: ২ − (−৩) = ২ + ৩ = ৫। (ঋণ মাফ করে দিলে তুমি ধনী হও!)</li><li>সংখ্যারেখায় যে যত বামে, সে তত ছোট: −৫ < −২।</li><li>লিফটের বোতাম চেপে তলা বদলাও, তারপর প্রশ্নের উত্তর দাও।</li></ul>',
  helpEn: '<p>Numbers below zero: −1, −2… In real life: basements (B1 = floor −1), winter temperatures, debts, depth below sea level.</p><ul><li>Adding (+) means going up; subtracting (−) means going down.</li><li><b>Subtracting</b> a negative means going up: 2 − (−3) = 2 + 3 = 5. (Cancel a debt and you’re richer!)</li><li>Further left on the number line is smaller: −5 < −2.</li><li>Press lift buttons to move, then answer the question.</li></ul>',
  mount(root, U) {
    const t = U.t; let fl = 0, pos = 0, raf, qa, qb, qop, ans;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 300 470" id="ng" style="max-width:300px;margin:auto"></svg><div><div class="box" id="ngQ" style="font-size:22px"></div><div id="ngA"></div><div class="row" id="ngB"></div><svg class="fig" viewBox="0 0 400 70" id="ngL"></svg></div></div>';
    const svg = root.querySelector('#ng'), L = root.querySelector('#ngL'), Y = f => 250 - f * 40;
    const sgn = v => (v < 0 ? '−' : '') + U.bn(Math.abs(v));
    function draw() {
      let h = `<rect x="60" y="${Y(5.5)}" width="140" height="${Y(-5.5) - Y(5.5)}" fill="#f1f3f5" stroke="#495057" stroke-width="3"/><rect x="0" y="${Y(0) + 20}" width="300" height="${Y(-5.5) - Y(0) - 20}" fill="#8d5a2b" opacity=".2"/><text x="250" y="${Y(0) + 44}" text-anchor="middle" font-size="13" fill="#8d5a2b" font-weight="800">${t('মাটির নিচে', 'Underground')}</text><text x="250" y="${Y(4)}" text-anchor="middle" font-size="22">☁️</text>`;
      for (let f = -5; f <= 5; f++) h += `<path d="M60 ${Y(f) + 20}H200" stroke="#adb5bd"/><text x="40" y="${Y(f) + 6}" text-anchor="end" font-weight="800" font-size="16" fill="${f < 0 ? '#e03131' : f ? '#1c7ed6' : 'var(--ink)'}">${sgn(f)}</text><text x="216" y="${Y(f) + 6}" font-size="12" fill="var(--mute)">${f < 0 ? 'B' + U.bn(-f) : f === 0 ? t('নিচতলা', 'Ground') : ''}</text>`;
      h += `<path d="M60 ${Y(0) + 20}H200" stroke="var(--ink)" stroke-width="3"/>`;
      h += `<g transform="translate(0 ${Y(pos) - 18})"><rect x="78" y="0" width="104" height="36" rx="4" fill="#74c0fc" stroke="#1c7ed6" stroke-width="3"/><text x="130" y="25" text-anchor="middle" font-size="20">🧑</text></g>`;
      svg.innerHTML = h;
      let l = `<path d="M10 35H390" stroke="var(--ink)" stroke-width="2"/>`;
      for (let i = -10; i <= 10; i++) { const x = 200 + i * 18; l += `<path d="M${x} 29V41" stroke="var(--ink)" stroke-width="${i ? 1 : 3}"/>${i % 2 === 0 ? `<text x="${x}" y="60" text-anchor="middle" font-size="12" fill="${i < 0 ? '#e03131' : 'var(--ink)'}">${sgn(i)}</text>` : ''}`; }
      l += `<circle cx="${200 + pos * 18}" cy="35" r="7" fill="#1c7ed6"/>`; L.innerHTML = l;
    }
    function go(to) { fl = Math.max(-5, Math.min(5, to)); cancelAnimationFrame(raf); Snd.play('slide'); const step = () => { if (!svg.isConnected) return; pos += (fl - pos) * .12; draw(); if (Math.abs(fl - pos) > .01) raf = requestAnimationFrame(step); else { pos = fl; draw(); Snd.play('tick'); } }; step(); }
    function newQ() {
      do { qa = U.rand(-5, 5); qb = U.rand(1, 5) * (Math.random() < .4 ? -1 : 1); qop = Math.random() < .5 ? '+' : '−'; ans = qop === '+' ? qa + qb : qa - qb; } while (ans < -5 || ans > 5);
      go(qa); const B = qb < 0 ? `(${sgn(qb)})` : sgn(qb);
      root.querySelector('#ngQ').innerHTML = `${t('লিফট আছে', 'The lift is at')} <b>${sgn(qa)}</b> ${t('তলায়', '')}. <span class="formula">${sgn(qa)} ${qop} ${B} = ?</span>`;
      const A = root.querySelector('#ngA'); A.innerHTML = '';
      const f = U.el('div', { class: 'row' }); for (let v = -5; v <= 5; v++) f.append(U.btn(sgn(v), () => { if (v === ans) { go(ans); U.good(qop === '−' && qb < 0 ? t('ঋণাত্মক বিয়োগ = ওপরে ওঠা!', 'Subtracting a negative = going up!') : null); setTimeout(() => A.isConnected && newQ(), 1500); } else U.bad(); }));
      A.append(f);
    }
    const B = root.querySelector('#ngB');
    B.append(U.btn('⬆ +১'.replace('১', U.lang === 'en' ? '1' : '১'), () => go(fl + 1)), U.btn('⬇ −১'.replace('১', U.lang === 'en' ? '1' : '১'), () => go(fl - 1)), U.btn(t('নতুন প্রশ্ন', 'New question'), newQ, 'pri'));
    draw(); newQ();
  }
});
