// চাকা গড়িয়ে π মাপো (圆周长测量)
Lab.register({
  id: 'pi-wheel', order: 33, name: 'চাকা গড়িয়ে π', en: 'Roll a wheel to find π', zh: '圆周长测量', cat: 'geometry', grades: [5, 6, 7, 8],
  desc: 'যেকোনো বৃত্তের পরিধি ÷ ব্যাস = ৩.১৪…', descEn: 'For any circle, circumference ÷ diameter = 3.14…',
  icon: '<svg viewBox="0 0 64 64"><circle cx="20" cy="30" r="14" fill="#fff" stroke="#1c7ed6" stroke-width="3"/><path d="M6 30h28" stroke="#e03131" stroke-width="2"/><path d="M4 48h56" stroke="#1d2340" stroke-width="3"/><path d="M20 48h40" stroke="#fab005" stroke-width="5"/><text x="44" y="40" font-size="13" font-weight="900" fill="#e67700">π</text></svg>',
  help: '<p><b>কী শিখবে:</b> বৃত্ত যত বড় বা ছোটই হোক, <b>পরিধি ÷ ব্যাস</b> সবসময় একই — প্রায় <b>৩.১৪১৬</b>। এই সংখ্যার নাম π (পাই)।</p><ul><li>চাকাটা এক পাক গড়ালে মাটিতে যে দাগ পড়ে, সেটাই পরিধি।</li><li>দেখো, লাল ব্যাস দিয়ে দাগটা মাপলে ৩টা পুরো আর একটু (০.১৪) বেশি লাগে।</li><li>তাই পরিধি C = π × d = ২πr।</li><li>প্রাচীন মিশর, ব্যাবিলন, ভারত, চীন — সবাই এই সংখ্যা খুঁজেছে। চীনের জু চোংঝি (祖冲之) প্রায় ১৫০০ বছর আগে ৭ দশমিক ঘর পর্যন্ত বের করেছিলেন।</li></ul>',
  helpEn: '<p>However big or small a circle is, <b>circumference ÷ diameter</b> is always the same — about <b>3.1416</b>. That number is π (pi).</p><ul><li>Roll the wheel one full turn; the line on the ground is the circumference.</li><li>Measure it with the red diameter: 3 whole lengths and a little bit (0.14) more.</li><li>So C = π × d = 2πr.</li><li>Ancient Egypt, Babylon, India and China all searched for it. China’s Zu Chongzhi found 7 decimal places about 1500 years ago.</li></ul>',
  mount(root, U) {
    const t = U.t; let r = 34, p = 0, raf, lay = 0;
    root.innerHTML = '<svg class="fig" viewBox="0 0 660 260" id="pw" style="max-width:760px"></svg><div class="row" id="pwS"></div><div class="box" id="pwO" style="font-size:19px"></div><div class="row" id="pwB"></div>';
    const svg = root.querySelector('#pw'), G = 200, X0 = 30;
    function draw() {
      const C = 2 * Math.PI * r, x = X0 + r + p * C, a = -p * 360;
      let h = `<path d="M10 ${G}H650" stroke="#1d2340" stroke-width="3"/><path d="M${X0 + r} ${G}H${X0 + r + p * C}" stroke="#fab005" stroke-width="8" stroke-linecap="round"/>`;
      for (let i = 0; i < lay; i++) { const s = X0 + r + i * 2 * r, e = Math.min(s + 2 * r, X0 + r + C); if (s >= X0 + r + C) break; h += `<path d="M${s} ${G + 18}H${e}" stroke="#e03131" stroke-width="6"/><text x="${(s + e) / 2}" y="${G + 42}" text-anchor="middle" font-weight="800" fill="#e03131">${i < 3 ? U.bn(i + 1) : '০.১৪'.replace(/[০-৯]/g, d => U.lang === 'en' ? '০১২৩৪৫৬৭৮৯'.indexOf(d) : d)}</text>`; }
      h += `<g transform="translate(${x} ${G - r}) rotate(${-a})"><circle r="${r}" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="4"/><path d="M${-r} 0H${r}" stroke="#e03131" stroke-width="3"/><circle cx="0" cy="${r}" r="5" fill="#fab005"/></g>`;
      svg.innerHTML = h;
      root.querySelector('#pwO').innerHTML = `<div class="kv"><span>${t('ব্যাস', 'Diameter')} d</span><b>${U.num(2 * r / 10, 1)} cm</b><span>${t('গড়ানো দূরত্ব', 'Distance rolled')}</span><b>${U.num(p * C / 10, 2)} cm</b><span>${t('পরিধি ÷ ব্যাস', 'Circumference ÷ diameter')}</span><b style="color:#e67700;font-size:22px">${p >= 1 ? U.num(Math.PI, 4) + ' = π' : '…'}</b></div>`;
    }
    root.querySelector('#pwS').append(U.slider(t('ব্যাসার্ধ', 'Radius'), 16, 46, r, 1, v => { r = v; p = 0; lay = 0; draw(); }));
    root.querySelector('#pwB').append(U.btn(t('🛞 এক পাক গড়াও', '🛞 Roll one turn'), () => { cancelAnimationFrame(raf); p = 0; lay = 0; const t0 = performance.now(); Snd.play('slide'); const step = now => { if (!svg.isConnected) return; p = Math.min(1, (now - t0) / 2200); draw(); if (p < 1) raf = requestAnimationFrame(step); else Snd.play('drop'); }; raf = requestAnimationFrame(step); }, 'pri'), U.btn(t('📏 ব্যাস দিয়ে মাপো', '📏 Measure with diameters'), () => { if (p < 1) return U.toast(t('আগে চাকা গড়াও', 'Roll the wheel first')); lay = 0; const step = () => { if (!svg.isConnected || lay >= 4) { if (lay >= 4) U.good(t('৩ বার আর একটু বেশি — সেটাই π!', '3 times and a bit more — that’s π!')); return; } lay++; Snd.play('pop', 1 + lay / 5); draw(); setTimeout(step, 600); }; step(); }));
    draw();
  }
});
