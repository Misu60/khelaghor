// স্থানাঙ্ক খোঁজো (用数对确定位置 / 第四点)
Lab.register({
  id: 'coordinates', order: 30, name: 'স্থানাঙ্কে গুপ্তধন', en: 'Coordinate treasure hunt', zh: '用数对确定位置', cat: 'geometry', grades: [4, 5, 6, 7, 8],
  desc: '(x, y) দেখে বিন্দু খোঁজো, চতুর্থ শীর্ষ বের করো', descEn: 'Find (x, y), then find the missing fourth corner',
  icon: '<svg viewBox="0 0 64 64"><path d="M8 56V6M8 56h52" stroke="#1d2340" stroke-width="3"/><path d="M8 40h52M8 24h52M24 6v50M40 6v50" stroke="#dee2e6"/><circle cx="40" cy="24" r="6" fill="#fab005" stroke="#e67700" stroke-width="2"/><path d="M40 56V24H8" stroke="#e03131" stroke-width="2" stroke-dasharray="3 2"/></svg>',
  help: '<p><b>কী শিখবে:</b> একটা জায়গা বোঝাতে দুটো সংখ্যা লাগে — <b>(x, y)</b>: আগে ডানে কত (x), তারপর ওপরে কত (y)। ম্যাপ, সিনেমা হলের আসন, দাবার ঘর, কম্পিউটারের পর্দা — সব এভাবেই।</p><ul><li><b>গুপ্তধন:</b> বলা স্থানাঙ্কে চাপো।</li><li><b>চতুর্থ শীর্ষ:</b> তিনটা শীর্ষ দেওয়া — আয়ত বা সামান্তরিক পূর্ণ করতে চতুর্থটা কোথায়? সূত্র: D = A + C − B (x আর y আলাদা করে)।</li><li>মনে রাখার কৌশল: “আগে করিডোর ধরে হাঁটো (x), তারপর সিঁড়ি দিয়ে ওঠো (y)।”</li></ul>',
  helpEn: '<p>Two numbers name a place — <b>(x, y)</b>: first across (x), then up (y). Maps, cinema seats, chess squares and screens all work this way.</p><ul><li><b>Treasure:</b> tap the given coordinates.</li><li><b>Fourth corner:</b> three corners are given — where is the fourth for a rectangle or parallelogram? D = A + C − B (for x and y separately).</li><li>Memory trick: “walk along the corridor (x), then up the stairs (y).”</li></ul>',
  mount(root, U) {
    const t = U.t, N = 10; let mode = 'find', tgt, pts = [], score = 0, tries = 0;
    root.innerHTML = '<div id="coM"></div><div class="box" id="coQ" style="font-size:20px"></div><svg class="fig" viewBox="0 0 400 400" id="co" style="max-width:460px;margin:auto;touch-action:manipulation"></svg>';
    const svg = root.querySelector('#co'), X = x => 40 + x * 34, Y = y => 360 - y * 34;
    root.querySelector('#coM').append(U.seg([['find', t('🏴‍☠️ গুপ্তধন খোঁজো', '🏴‍☠️ Find the treasure')], ['fourth', t('চতুর্থ শীর্ষ', 'Fourth corner')]], 'find', v => { mode = v; newQ(); }));
    function grid(extra) {
      let h = '';
      for (let i = 0; i <= N; i++) h += `<path d="M${X(i)} ${Y(0)}V${Y(N)}M${X(0)} ${Y(i)}H${X(N)}" stroke="${i ? 'var(--line)' : 'var(--ink)'}" stroke-width="${i ? 1 : 3}"/><text x="${X(i)}" y="${Y(0) + 20}" text-anchor="middle" font-size="15" fill="var(--mute)">${U.bn(i)}</text><text x="${X(0) - 10}" y="${Y(i) + 5}" text-anchor="end" font-size="15" fill="var(--mute)">${i ? U.bn(i) : ''}</text>`;
      h += `<text x="${X(N) + 6}" y="${Y(0) + 5}" font-weight="800">x</text><text x="${X(0) - 4}" y="${Y(N) - 10}" font-weight="800">y</text>`;
      for (let x = 0; x <= N; x++) for (let y = 0; y <= N; y++) h += `<circle cx="${X(x)}" cy="${Y(y)}" r="15" fill="transparent" data-x="${x}" data-y="${y}"/>`;
      svg.innerHTML = h + (extra || '');
    }
    const P = (x, y) => `(${U.bn(x)}, ${U.bn(y)})`;
    function newQ() {
      tries = 0;
      if (mode === 'find') { tgt = [U.rand(1, N), U.rand(1, N)]; if (Math.random() < .3) tgt[U.rand(0, 1)] = 0; grid(); root.querySelector('#coQ').innerHTML = t(`গুপ্তধন আছে <b style="color:#e8590c">${P(...tgt)}</b>-এ। সেখানে চাপো!`, `The treasure is at <b style="color:#e8590c">${P(...tgt)}</b>. Tap it!`) + `<span class="hint"> · ${t('পেয়েছ', 'Found')}: ${U.bn(score)}</span>`; }
      else {
        let A, B, C, D; do { B = [U.rand(1, 5), U.rand(1, 4)]; const u = [U.rand(2, 4), U.rand(-1, 2)], v = [U.rand(-1, 2), U.rand(2, 4)]; if (u[0] * v[1] - u[1] * v[0] === 0) continue; A = [B[0] + u[0], B[1] + u[1]]; C = [B[0] + v[0], B[1] + v[1]]; D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]; } while (!D || [A, B, C, D].some(p => p[0] < 0 || p[1] < 0 || p[0] > N || p[1] > N));
        pts = [A, B, C]; tgt = D;
        grid(`<path d="M${X(A[0])} ${Y(A[1])}L${X(B[0])} ${Y(B[1])}L${X(C[0])} ${Y(C[1])}" stroke="#1c7ed6" stroke-width="4" fill="none" pointer-events="none"/>` + [A, B, C].map((p, i) => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="7" fill="#1c7ed6" pointer-events="none"/><text x="${X(p[0]) + 9}" y="${Y(p[1]) - 9}" font-weight="800" fill="#1c7ed6" pointer-events="none">${'ABC'[i]}${P(...p)}</text>`).join(''));
        root.querySelector('#coQ').innerHTML = t('ABCD একটা সামান্তরিক। D কোথায়? চাপো!', 'ABCD is a parallelogram. Where is D? Tap it!') + `<span class="hint"> · ${t('পেয়েছ', 'Found')}: ${U.bn(score)}</span>`;
      }
      Snd.play('whoosh');
    }
    svg.addEventListener('pointerdown', e => {
      const c = e.target.closest('[data-x]'); if (!c) return; const x = +c.dataset.x, y = +c.dataset.y;
      if (x === tgt[0] && y === tgt[1]) {
        score++; svg.insertAdjacentHTML('beforeend', mode === 'find' ? `<text x="${X(x)}" y="${Y(y) + 10}" text-anchor="middle" font-size="30" style="animation:pop .5s">💰</text>` : `<path d="M${X(pts[0][0])} ${Y(pts[0][1])}L${X(x)} ${Y(y)}L${X(pts[2][0])} ${Y(pts[2][1])}" stroke="#2f9e44" stroke-width="4" fill="none" stroke-dasharray="8 5"/><circle cx="${X(x)}" cy="${Y(y)}" r="8" fill="#2f9e44"/><text x="${X(x) + 9}" y="${Y(y) - 9}" font-weight="800" fill="#2f9e44">D${P(x, y)}</text>`);
        U.good(); setTimeout(() => svg.isConnected && newQ(), 1300);
      } else {
        tries++; svg.insertAdjacentHTML('beforeend', `<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="#e03131" opacity=".6" pointer-events="none"/>`);
        U.bad(t(`তুমি চেপেছ ${P(x, y)} — ${x !== tgt[0] ? 'আগে x (ডানে) দেখো' : 'এবার y (ওপরে) দেখো'}`, `You tapped ${P(x, y)} — ${x !== tgt[0] ? 'check x (across) first' : 'now check y (up)'}`));
        if (tries >= 3 && mode === 'fourth') root.querySelector('#coQ').innerHTML += `<div class="hint">💡 D = A + C − B = ${P(tgt[0], tgt[1])}</div>`;
      }
    });
    newQ();
  }
});
