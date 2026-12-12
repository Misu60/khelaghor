// দৌড়ের ট্র্যাকে শুরুর দাগ (确定起跑线) — বাইরের লেন কেন আগে থেকে শুরু করে?
Lab.register({
  id: 'running-track', order: 34, name: 'দৌড়ের শুরুর দাগ', en: 'Staggered start lines', zh: '确定起跑线', cat: 'geometry', grades: [6, 7, 8, 9],
  desc: 'বাইরের লেনের দৌড়বিদ কতটা আগে থেকে শুরু করবে?', descEn: 'How far ahead should the outer lanes start?',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="14" width="56" height="36" rx="18" fill="#e8590c"/><rect x="12" y="22" width="40" height="20" rx="10" fill="#2f9e44"/><path d="M8 32h4M4 26l8 2M4 38l8-2" stroke="#fff" stroke-width="2"/><rect x="4" y="14" width="56" height="36" rx="18" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="3 2"/></svg>',
  help: '<p><b>কী শিখবে:</b> বৃত্তের পরিধি = ২πr। বাইরের লেনের বাঁক বড়, তাই সবাই একই দাগ থেকে শুরু করলে বাইরের জন বেশি দৌড়াবে।</p><ul><li>সোজা অংশ সব লেনে সমান — পার্থক্য শুধু দুই মাথার অর্ধবৃত্তে।</li><li>দুই অর্ধবৃত্ত মিলে একটা পূর্ণ বৃত্ত। পাশের লেনের ব্যাসার্ধ লেনের চওড়া (w) পরিমাণ বেশি।</li><li>তাই এক চক্করে পার্থক্য = ২π(r + w) − ২πr = <b>২πw</b>। লেনের চওড়া ১.২২ মিটার হলে প্রায় ৭.৬৭ মিটার!</li><li>২০০ মিটার দৌড়ে একটাই বাঁক, তাই পার্থক্য অর্ধেক: πw।</li><li>“দৌড় শুরু” চাপো — সবাই একই গতিতে দৌড়ে একসাথে শেষ করবে।</li></ul><p class="hint">আসল প্রতিযোগিতায় দাগ মাপার নিয়ম আরও একটু সূক্ষ্ম, তবে মূল হিসাব এটাই।</p>',
  helpEn: '<p>Circumference = 2πr. Outer lanes have bigger bends, so they would run further from the same line.</p><ul><li>The straights are equal in every lane — only the two half-circle bends differ.</li><li>Two bends make one full circle; the next lane’s radius is bigger by the lane width w.</li><li>Difference per lap = 2π(r + w) − 2πr = <b>2πw</b>. With w = 1.22 m that’s about 7.67 m!</li><li>A 200 m race has one bend, so the stagger is half: πw.</li><li>Press “Start the race” — equal speeds, equal finish.</li></ul><p class="hint">Official measuring rules are slightly more detailed, but this is the core idea.</p>',
  mount(root, U) {
    const t = U.t; let race = 400, w = 1.22, lanes = 6, run = 0, raf, t0 = 0;
    const r0 = 36.5, S = 84.39; // ভেতরের লেনের ব্যাসার্ধ ও সোজা অংশ (মিটার), এক চক্কর ≈ ৪০০ m
    root.innerHTML = '<div id="rtM"></div><svg class="fig" viewBox="0 0 640 330" id="rt" style="max-width:740px"></svg><div class="row" id="rtS"></div><div class="box" id="rtO" style="font-size:18px"></div><div class="row" id="rtB"></div>';
    const svg = root.querySelector('#rt'), K = 2.7, cx1 = 320 - S / 2 * K, cx2 = 320 + S / 2 * K, cy = 165;
    root.querySelector('#rtM').append(U.seg([[400, t('৪০০ মিটার (এক চক্কর)', '400 m (one lap)')], [200, t('২০০ মিটার (এক বাঁক)', '200 m (one bend)')]], 400, v => { race = +v; run = 0; draw(0); }));
    const stagger = i => (race === 400 ? 2 : 1) * Math.PI * w * i;
    // ট্র্যাকের ওপর দূরত্ব d (ফিনিশ থেকে ঘড়ির কাঁটার বিপরীতে) → বিন্দু; লেন i
    function at(i, d) {
      const R = r0 + w * (i + .5), L = 2 * S + 2 * Math.PI * R; d = ((d % L) + L) % L;
      if (d < S) return [cx2 - d * K, cy + R * K];
      d -= S; if (d < Math.PI * R) { const a = Math.PI / 2 + d / R; return [cx1 + R * K * Math.cos(a), cy + R * K * Math.sin(a)]; }
      d -= Math.PI * R; if (d < S) return [cx1 + d * K, cy - R * K];
      d -= S; const a = -Math.PI / 2 + d / R; return [cx2 + R * K * Math.cos(a), cy + R * K * Math.sin(a)];
    }
    function draw(tm) {
      let h = '';
      const Ro = r0 + w * lanes;
      h += `<rect x="${cx1 - Ro * K}" y="${cy - Ro * K}" width="${(cx2 - cx1) + 2 * Ro * K}" height="${2 * Ro * K}" rx="${Ro * K}" fill="#e8590c"/><rect x="${cx1 - r0 * K}" y="${cy - r0 * K}" width="${cx2 - cx1 + 2 * r0 * K}" height="${2 * r0 * K}" rx="${r0 * K}" fill="#2f9e44"/>`;
      for (let i = 1; i < lanes; i++) { const R = r0 + w * i; h += `<rect x="${cx1 - R * K}" y="${cy - R * K}" width="${cx2 - cx1 + 2 * R * K}" height="${2 * R * K}" rx="${R * K}" fill="none" stroke="#fff" stroke-width="1"/>`; }
      const fin = (race === 400 ? 0 : S + Math.PI * (r0 + w * 3)) ; void fin;
      // ফিনিশ লাইন: সবার জন্য একই (নিচের সোজা অংশের ডান মাথা)
      h += `<path d="M${cx2} ${cy + r0 * K}V${cy + Ro * K}" stroke="#fff" stroke-width="4"/>`;
      const COL = ['#1c7ed6', '#fab005', '#e03131', '#7048e8', '#0ca678', '#f783ac'];
      for (let i = 0; i < lanes; i++) {
        const R = r0 + w * (i + .5), L = 2 * S + 2 * Math.PI * R, startD = L - race - 0 + (race === 400 ? 0 : 0); void startD;
        // ফিনিশ থেকে পেছনের দিকে race মিটার = শুরুর বিন্দু; d চলে পেছনের দিকে
        const st = at(i, race), [sx, sy] = st; h += `<circle cx="${sx}" cy="${sy}" r="3" fill="#fff"/>`;
        const done = Math.min(race, tm * 10), [x, y] = at(i, race - done);
        h += `<circle cx="${x}" cy="${y}" r="5.5" fill="${COL[i]}" stroke="#fff" stroke-width="1.5"/>`;
      }
      svg.innerHTML = h;
      root.querySelector('#rtO').innerHTML = `<div class="kv"><span>${t('লেনের চওড়া', 'Lane width')} w</span><b>${U.num(w, 2)} m</b><span>${t('পাশের লেনের পার্থক্য', 'Stagger per lane')} = ${race === 400 ? '2πw' : 'πw'}</span><b style="color:#e8590c">${U.num(stagger(1), 2)} m</b>${Array.from({ length: lanes - 1 }, (_, i) => `<span>${t('লেন', 'Lane')} ${U.bn(i + 2)} ${t('আগে থেকে শুরু', 'starts ahead by')}</span><b>${U.num(stagger(i + 1), 2)} m</b>`).join('')}</div>`;
    }
    root.querySelector('#rtS').append(U.slider(t('লেনের চওড়া (m)', 'Lane width (m)'), .8, 1.6, w, .02, v => { w = v; draw(0); }, v => U.num(v, 2)));
    root.querySelector('#rtB').append(U.btn(t('🏃 দৌড় শুরু', '🏃 Start the race'), () => { cancelAnimationFrame(raf); t0 = performance.now(); Snd.play('whoosh'); const step = now => { if (!svg.isConnected) return; const tm = (now - t0) / 1000 * (race / 40); draw(tm); if (tm * 10 < race) raf = requestAnimationFrame(step); else { Snd.play('win'); U.good(t('সবাই একসাথে শেষ! কেউ বেশি দৌড়ায়নি।', 'Everyone finished together! Nobody ran further.')); } }; raf = requestAnimationFrame(step); }, 'pri'));
    draw(0);
  }
});
