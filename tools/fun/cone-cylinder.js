// কোণক আর বেলন (圆锥与圆柱) — তিন কোণক পানি = এক বেলন
Lab.register({
  id: 'cone-cylinder', order: 35, name: 'কোণক বনাম বেলন', en: 'Cone vs cylinder', zh: '圆锥与圆柱', cat: 'geometry', grades: [6, 7, 8, 9, 10],
  desc: 'একই ভূমি আর উচ্চতা: কয় কোণক পানিতে বেলন ভরে?', descEn: 'Same base and height: how many cones fill the cylinder?',
  icon: '<svg viewBox="0 0 64 64"><path d="M6 56L18 18l12 38z" fill="#ffd8a8" stroke="#e8590c" stroke-width="2"/><ellipse cx="18" cy="56" rx="12" ry="4" fill="#ffd8a8" stroke="#e8590c" stroke-width="2"/><rect x="34" y="18" width="24" height="38" fill="#d0ebff" stroke="#1c7ed6" stroke-width="2"/><rect x="34" y="44" width="24" height="12" fill="#4dabf7"/><ellipse cx="46" cy="18" rx="12" ry="4" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> ভূমি আর উচ্চতা সমান হলে কোণকের আয়তন বেলনের <b>এক-তৃতীয়াংশ</b>।</p><ul><li>বেলনের আয়তন V = πr²h, কোণকের V = ⅓πr²h।</li><li>“ঢালো” চাপো — প্রতিবার কোণক ভরা পানি বেলনে ঢালা হবে। কয়বারে ভরে, গুনে দেখো।</li><li>একই কথা পিরামিড আর প্রিজমের বেলায়ও সত্য।</li></ul>',
  helpEn: '<p>With the same base and height, a cone holds <b>one third</b> of a cylinder.</p><ul><li>Cylinder V = πr²h, cone V = ⅓πr²h.</li><li>Press “Pour” — each time a cone of water goes into the cylinder. Count the pours.</li><li>The same is true for a pyramid and a prism.</li></ul>',
  mount(root, U) {
    const t = U.t; let r = 4, hgt = 9, pours = 0, lvl = 0, want = 0, raf, tilt = 0;
    root.innerHTML = '<svg class="fig" viewBox="0 0 640 320" id="cc" style="max-width:720px"></svg><div class="row" id="ccS"></div><div class="box" id="ccO" style="font-size:18px"></div><div class="row" id="ccB"></div>';
    const svg = root.querySelector('#cc');
    function draw() {
      const R = r * 12, H = hgt * 22, by = 290, cx = 430, kx = 170;
      let h = `<path d="M${cx - R} ${by - H}V${by}A${R} ${R / 4} 0 0 0 ${cx + R} ${by}V${by - H}" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="3"/>`;
      const wl = by - H * lvl; if (lvl > 0) h += `<path d="M${cx - R} ${wl}V${by}A${R} ${R / 4} 0 0 0 ${cx + R} ${by}V${wl}z" fill="#4dabf7" opacity=".85"/><ellipse cx="${cx}" cy="${wl}" rx="${R}" ry="${R / 4}" fill="#74c0fc"/>`;
      h += `<ellipse cx="${cx}" cy="${by - H}" rx="${R}" ry="${R / 4}" fill="none" stroke="#1c7ed6" stroke-width="3"/>`;
      for (let i = 1; i < 3; i++) h += `<path d="M${cx + R} ${by - H * i / 3}h14" stroke="#e03131" stroke-width="2"/><text x="${cx + R + 18}" y="${by - H * i / 3 + 5}" font-size="13" fill="#e03131" font-weight="800">${U.bn(i)}/${U.bn(3)}</text>`;
      h += `<g transform="rotate(${tilt} ${kx + R} ${by - H})"><path d="M${kx - R} ${by - H}L${kx} ${by}L${kx + R} ${by - H}" fill="${tilt > 5 ? '#ffe8cc' : '#ffa94d'}" stroke="#e8590c" stroke-width="3"/><ellipse cx="${kx}" cy="${by - H}" rx="${R}" ry="${R / 4}" fill="${tilt > 5 ? '#fff4e6' : '#4dabf7'}" stroke="#e8590c" stroke-width="3"/></g>`;
      if (tilt > 60) h += `<path d="M${kx + R + 4} ${by - H}Q${(kx + cx) / 2 + 40} ${by - H - 30} ${cx - R / 2} ${wl - 4}" stroke="#4dabf7" stroke-width="6" fill="none" opacity=".8"/>`;
      svg.innerHTML = h;
      const vc = Math.PI * r * r * hgt;
      root.querySelector('#ccO').innerHTML = `<div class="kv"><span>${t('বেলন', 'Cylinder')} πr²h</span><b>${U.num(vc, 1)} cm³</b><span>${t('কোণক', 'Cone')} ⅓πr²h</span><b>${U.num(vc / 3, 1)} cm³</b><span>${t('ঢালা হয়েছে', 'Pours')}</span><b style="font-size:22px;color:#e8590c">${U.bn(pours)}</b></div>`;
    }
    function anim() { cancelAnimationFrame(raf); let ph = 0; const step = () => { if (!svg.isConnected) return; ph++; tilt = ph < 30 ? ph * 3.4 : ph < 70 ? 100 : Math.max(0, 100 - (ph - 70) * 4); if (ph > 30 && ph < 70) lvl += (want - lvl) * .08; draw(); if (ph < 95) raf = requestAnimationFrame(step); else { lvl = want; tilt = 0; draw(); if (pours === 3) U.win(t('৩ কোণকে ১ বেলন! কোণক = ⅓ বেলন', '3 cones = 1 cylinder! Cone = ⅓ cylinder')); } }; step(); }
    const reset = () => { pours = 0; lvl = want = 0; tilt = 0; draw(); };
    root.querySelector('#ccS').append(U.slider(t('ব্যাসার্ধ r (cm)', 'Radius r (cm)'), 2, 6, r, 1, v => { r = v; reset(); }), U.slider(t('উচ্চতা h (cm)', 'Height h (cm)'), 5, 11, hgt, 1, v => { hgt = v; reset(); }));
    root.querySelector('#ccB').append(U.btn(t('💧 কোণক ভরে ঢালো', '💧 Fill the cone and pour'), () => { if (pours >= 3) return U.toast(t('বেলন ভরে গেছে!', 'The cylinder is full!')); pours++; want = pours / 3; Snd.play('water'); anim(); }, 'pri'), U.btn(t('খালি করো', 'Empty'), reset));
    draw();
  }
});
