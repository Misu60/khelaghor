// চাঁদা দিয়ে কোণ মাপা (量角器) — ভেতরের না বাইরের স্কেল?
Lab.register({
  id: 'protractor', order: 37, name: 'চাঁদা দিয়ে কোণ মাপো', en: 'Measure with a protractor', zh: '量角大全', cat: 'geometry', grades: [3, 4, 5, 6, 7],
  desc: 'কোন স্কেলে পড়বে? সূক্ষ্ম, সমকোণ, স্থূলকোণ চেনো', descEn: 'Which scale? Spot acute, right and obtuse angles',
  icon: '<svg viewBox="0 0 64 64"><path d="M4 50a28 28 0 0 1 56 0z" fill="#d0ebff" stroke="#1c7ed6" stroke-width="3"/><path d="M32 50L50 24" stroke="#e03131" stroke-width="3"/><path d="M32 50H58" stroke="#1d2340" stroke-width="3"/><path d="M40 50a8 8 0 0 0 -3 -6" fill="none" stroke="#e03131" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> চাঁদায় দুটো স্কেল থাকে — <b>ভেতরের</b> (ডান থেকে ০) আর <b>বাইরের</b> (বাম থেকে ০)।</p><ul><li>চাঁদার কেন্দ্র কোণের শীর্ষে রাখো, ০° দাগ একটা বাহুর ওপর রাখো।</li><li>যে বাহু ০°-এ আছে, সেদিক থেকে যে স্কেল ০ শুরু করে, সেই স্কেলটা পড়ো।</li><li>আগে চোখে আন্দাজ করো: ৯০°-এর কম (সূক্ষ্মকোণ) নাকি বেশি (স্থূলকোণ)? এতে ভুল স্কেল পড়ার ভুল ধরা পড়ে।</li><li>“আন্দাজ” মোডে চাঁদা নেই — ১০°-এর মধ্যে বললেই ঠিক।</li></ul>',
  helpEn: '<p>A protractor has two scales — <b>inner</b> (0 on the right) and <b>outer</b> (0 on the left).</p><ul><li>Put the centre on the vertex and the 0° line on one arm.</li><li>Read the scale that starts at 0 on that arm’s side.</li><li>Estimate first: less than 90° (acute) or more (obtuse)? That catches wrong-scale mistakes.</li><li>In “Estimate” mode there is no protractor — within 10° counts as right.</li></ul>',
  mount(root, U) {
    const t = U.t; let mode = 'm', ang = 50, left = false;
    root.innerHTML = '<div id="prM"></div><svg class="fig" viewBox="0 0 640 360" id="pr" style="max-width:720px"></svg><div class="box" id="prQ" style="font-size:19px"></div><div id="prA"></div><div class="row" id="prT"></div><div class="row" id="prB"></div>';
    const svg = root.querySelector('#pr'), O = { x: 320, y: 300 }, R = Math.PI / 180;
    root.querySelector('#prM').append(U.seg([['m', t('চাঁদায় মাপো', 'Measure')], ['e', t('আন্দাজ করো', 'Estimate')], ['k', t('কোণ চেনো', 'Name the angle')]], 'm', v => { mode = v; newQ(); }));
    const P = (a, r) => [O.x + r * Math.cos(a * R), O.y - r * Math.sin(a * R)];
    function draw(reveal) {
      let h = '';
      if (mode === 'm') {
        h += `<path d="M${O.x - 250} ${O.y}A250 250 0 0 1 ${O.x + 250} ${O.y}z" fill="#d0ebff" fill-opacity=".75" stroke="#1c7ed6" stroke-width="2"/>`;
        for (let d = 0; d <= 180; d++) { const L = d % 10 ? (d % 5 ? 8 : 14) : 22, [x1, y1] = P(d, 250), [x2, y2] = P(d, 250 - L); h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1d2340" stroke-width="${d % 10 ? 1 : 2}"/>`; if (d % 10 === 0) { const [ox, oy] = P(d, 212), [ix, iy] = P(d, 180); h += `<text x="${ox}" y="${oy + 5}" font-size="18" text-anchor="middle" fill="#1d2340" font-weight="800">${U.bn(180 - d)}</text><text x="${ix}" y="${iy + 4}" font-size="14" text-anchor="middle" fill="#e03131" font-weight="700">${U.bn(d)}</text>`; } }
        h += `<path d="M${O.x - 250} ${O.y}H${O.x + 250}" stroke="#1d2340" stroke-width="2"/><circle cx="${O.x}" cy="${O.y}" r="4" fill="#1d2340"/>`;
      }
      const base = left ? 180 : 0, other = left ? 180 - ang : ang;
      h += `<path d="M${O.x} ${O.y}L${P(base, 290).join(' ')}" stroke="#2f9e44" stroke-width="5" stroke-linecap="round"/><path d="M${O.x} ${O.y}L${P(other, 290).join(' ')}" stroke="#2f9e44" stroke-width="5" stroke-linecap="round"/>`;
      const a1 = Math.min(base, other), a2 = Math.max(base, other), [x1, y1] = P(a1, 46), [x2, y2] = P(a2, 46);
      h += `<path d="M${x1} ${y1}A46 46 0 0 0 ${x2} ${y2}" fill="none" stroke="#f08c00" stroke-width="4"/>`;
      if (reveal) { const [lx, ly] = P((a1 + a2) / 2, 78); h += `<text x="${lx}" y="${ly + 6}" text-anchor="middle" font-size="22" font-weight="800" fill="#f08c00">${U.bn(ang)}°</text>`; }
      svg.innerHTML = h;
    }
    const kind = a => a < 90 ? 'acute' : a === 90 ? 'right' : a < 180 ? 'obtuse' : 'straight';
    const KN = { acute: t('সূক্ষ্মকোণ (<৯০°)', 'Acute (<90°)'), right: t('সমকোণ (=৯০°)', 'Right (=90°)'), obtuse: t('স্থূলকোণ (৯০°–১৮০°)', 'Obtuse (90°–180°)'), straight: t('সরলকোণ (১৮০°)', 'Straight (180°)') };
    function newQ() {
      ang = mode === 'k' ? [U.rand(10, 80), 90, U.rand(100, 170), 180, U.rand(15, 165)][U.rand(0, 4)] : mode === 'e' ? U.rand(2, 17) * 10 : U.rand(10, 170);
      left = Math.random() < .5; draw(false); Snd.play('whoosh');
      const Q = root.querySelector('#prQ'), A = root.querySelector('#prA'), Tt = root.querySelector('#prT'); A.innerHTML = ''; Tt.innerHTML = '';
      if (mode === 'm') { Q.innerHTML = t(`কমলা দাগের কোণটা কত ডিগ্রি? <span class="hint">(একটা বাহু ${left ? 'বাম' : 'ডান'} দিকে ০°-তে — কোন স্কেল পড়বে: ${left ? 'কালো বাইরের' : 'লাল ভেতরের'}?)</span>`, `How many degrees is the orange angle? <span class="hint">(one arm is on 0° at the ${left ? 'left' : 'right'} — read the ${left ? 'black outer' : 'red inner'} scale)</span>`); U.ask(A, '°', ang, () => { draw(true); setTimeout(() => svg.isConnected && newQ(), 1500); }); }
      else if (mode === 'e') { Q.innerHTML = t('চাঁদা ছাড়া চোখে আন্দাজ করো — কত ডিগ্রি? (১০°-এর মধ্যে হলেই ঠিক)', 'Estimate by eye — how many degrees? (within 10° is right)'); const f = U.ask(A, '°', -999); f.onsubmit = e => { e.preventDefault(); const v = parseFloat(f.querySelector('input').value.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d))); if (isNaN(v)) return; draw(true); if (Math.abs(v - ang) <= 10) { U.good(t(`আসল ${U.bn(ang)}° — তুমি ${U.bn(Math.abs(v - ang))}° দূরে!`, `It was ${ang}° — you were ${Math.abs(v - ang)}° off!`)); setTimeout(() => svg.isConnected && newQ(), 1600); } else U.bad(t(`আসল ${U.bn(ang)}° — আরেকটা চেষ্টা করো`, `It was ${ang}° — try another`)); }; }
      else { Q.innerHTML = t('এটা কোন ধরনের কোণ?', 'What kind of angle is this?'); Object.keys(KN).forEach(k => Tt.append(U.btn(KN[k], () => { if (k === kind(ang)) { draw(true); U.good(); setTimeout(() => svg.isConnected && newQ(), 1100); } else U.bad(); }))); }
    }
    root.querySelector('#prB').append(U.btn(t('নতুন কোণ', 'New angle'), newQ, 'pri'));
    newQ();
  }
});
