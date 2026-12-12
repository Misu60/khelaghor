// ক্ষেত্রফলের সূত্র কেটে-জুড়ে (割补法 / 梯形割补 / 多边形面积)
Lab.register({
  id: 'area-derivation', order: 32, name: 'কেটে-জুড়ে ক্ষেত্রফলের সূত্র', en: 'Cut & move: area formulas', zh: '割补法求面积', cat: 'geometry', grades: [4, 5, 6, 7],
  desc: 'সামান্তরিক→আয়ত, ত্রিভুজ→অর্ধেক, ট্রাপিজিয়াম→(a+b)÷২', descEn: 'Parallelogram→rectangle, triangle→half, trapezium→(a+b)÷2',
  icon: '<svg viewBox="0 0 64 64"><path d="M16 50L26 14h34L50 50z" fill="#a5d8ff" stroke="#1c7ed6" stroke-width="2"/><path d="M16 50L26 14v36z" fill="#ffc078" stroke="#e8590c" stroke-width="2"/><path d="M26 14v36" stroke="#e03131" stroke-width="2" stroke-dasharray="3 2"/></svg>',
  help: '<p><b>কী শিখবে:</b> সূত্র মুখস্থ না করে বোঝা — নতুন আকারকে কেটে বা জোড়া দিয়ে চেনা আকার (আয়ত) বানানো। চীনা গণিতে এর নাম 出入相补 (কেটে বসানো), প্রায় ২০০০ বছর পুরোনো।</p><ul><li><b>সামান্তরিক:</b> এক পাশের ত্রিভুজ কেটে অন্য পাশে বসাও → আয়ত। ক্ষেত্রফল = ভূমি × উচ্চতা।</li><li><b>ত্রিভুজ:</b> হুবহু আরেকটা ত্রিভুজ উল্টে জুড়লে সামান্তরিক → ত্রিভুজ = ½ × ভূমি × উচ্চতা।</li><li><b>ট্রাপিজিয়াম:</b> আরেকটা উল্টে জুড়লে ভূমি (a + b)-এর সামান্তরিক → ক্ষেত্রফল = ½ × (a + b) × h।</li><li>স্লাইডার টেনে অ্যানিমেশন ধীরে দেখো।</li></ul>',
  helpEn: '<p>Understand formulas instead of memorising: cut or join shapes to make a rectangle. Chinese maths called this “out-in complement” about 2000 years ago.</p><ul><li><b>Parallelogram:</b> cut a triangle off one side, move it to the other → rectangle. Area = base × height.</li><li><b>Triangle:</b> join an identical copy upside-down → parallelogram, so triangle = ½ × base × height.</li><li><b>Trapezium:</b> join a flipped copy → parallelogram with base (a + b). Area = ½ (a + b) h.</li></ul>',
  mount(root, U) {
    const t = U.t; let shp = 'para', k = 0, raf;
    root.innerHTML = '<div id="adM"></div><svg class="fig" viewBox="0 0 640 300" id="ad" style="max-width:720px"></svg><div class="row" id="adS"></div><div class="box formula" id="adO" style="text-align:center"></div><div class="row" id="adB"></div>';
    const svg = root.querySelector('#ad'), poly = (p, f, s, extra = '') => `<path d="M${p.map(q => q.join(' ')).join('L')}z" fill="${f}" stroke="${s}" stroke-width="3" ${extra}/>`;
    const lerp = (a, b) => a + (b - a) * k;
    root.querySelector('#adM').append(U.seg([['para', t('সামান্তরিক', 'Parallelogram')], ['tri', t('ত্রিভুজ', 'Triangle')], ['trap', t('ট্রাপিজিয়াম', 'Trapezium')]], 'para', v => { shp = v; k = 0; sl.set(0); draw(); }));
    function draw() {
      let h = '', f = '';
      if (shp === 'para') {
        const x0 = 120, y0 = 240, b = 300, hh = 160, s = 90;
        h += poly([[x0 + s, y0 - hh], [x0 + b, y0 - hh], [x0 + b, y0], [x0 + s, y0]], '#a5d8ff', '#1c7ed6');
        const dx = lerp(0, b); h += poly([[x0 + dx, y0], [x0 + s + dx, y0 - hh], [x0 + s + dx, y0]], '#ffc078', '#e8590c');
        h += `<path d="M${x0 + s} ${y0 - hh}V${y0}" stroke="#e03131" stroke-width="2" stroke-dasharray="6 4"/><text x="${x0 + b / 2 + s / 2}" y="${y0 + 28}" text-anchor="middle" font-weight="800">${t('ভূমি', 'base')} b</text><text x="${x0 + s - 10}" y="${y0 - hh / 2}" text-anchor="end" font-weight="800" fill="#e03131">h</text>`;
        f = k > .98 ? t('আয়ত হয়ে গেল! ক্ষেত্রফল = ভূমি × উচ্চতা = b × h', 'A rectangle! Area = base × height = b × h') : t('কমলা ত্রিভুজটা কেটে ডান পাশে সরাও…', 'Slide the orange triangle to the right…');
      } else if (shp === 'tri') {
        const A = [140, 250], B = [380, 250], C = [220, 80];
        h += poly([A, B, C], '#a5d8ff', '#1c7ed6');
        // কপি: B কেন্দ্রিক... ১৮০° ঘোরানো, BC-এর মধ্যবিন্দু ঘিরে
        const mx = (B[0] + C[0]) / 2, my = (B[1] + C[1]) / 2, rot = p => [2 * mx - p[0], 2 * my - p[1]], ang = lerp(180, 0);
        const cp = [A, B, C].map(rot), off = lerp(160, 0);
        h += `<g transform="translate(${off} 0) rotate(${ang} ${mx} ${my})">${poly([A, B, C].map(p => [p[0], p[1]]).map(rot).map(p => p), '#ffc078', '#e8590c', 'opacity=".9"')}</g>`; void cp;
        h += `<path d="M${C[0]} ${C[1]}V250" stroke="#e03131" stroke-width="2" stroke-dasharray="6 4"/><text x="260" y="278" text-anchor="middle" font-weight="800">b</text><text x="${C[0] - 8}" y="170" text-anchor="end" font-weight="800" fill="#e03131">h</text>`;
        f = k > .98 ? t('দুটো ত্রিভুজে একটা সামান্তরিক (b × h) → একটা ত্রিভুজ = ½ × b × h', 'Two triangles make a parallelogram (b × h) → one triangle = ½ × b × h') : t('একই রকম আরেকটা ত্রিভুজ উল্টে জুড়ে দাও…', 'Join an identical triangle, flipped…');
      } else {
        const A = [100, 250], B = [300, 250], C = [250, 110], D = [150, 110];
        h += poly([A, B, C, D], '#a5d8ff', '#1c7ed6');
        const mx = (B[0] + C[0]) / 2, my = (B[1] + C[1]) / 2, rot = p => [2 * mx - p[0], 2 * my - p[1]];
        h += `<g transform="translate(${lerp(180, 0)} ${lerp(-20, 0)}) rotate(${lerp(-180, 0)} ${mx} ${my})">${poly([A, B, C, D].map(rot), '#ffc078', '#e8590c', 'opacity=".9"')}</g>`;
        h += `<text x="200" y="278" text-anchor="middle" font-weight="800">a</text><text x="200" y="100" text-anchor="middle" font-weight="800">b</text>`;
        if (k > .98) h += `<text x="250" y="296" text-anchor="middle" font-weight="800" fill="#e8590c">a + b</text>`;
        f = k > .98 ? t('ভূমি (a + b), উচ্চতা h-এর সামান্তরিক → ট্রাপিজিয়াম = ½ × (a + b) × h', 'Parallelogram with base (a + b) → trapezium = ½ (a + b) h') : t('আরেকটা ট্রাপিজিয়াম উল্টে জুড়ে দাও…', 'Join a flipped copy…');
      }
      svg.innerHTML = h; root.querySelector('#adO').innerHTML = f;
    }
    const sl = U.slider(t('ধাপ', 'Step'), 0, 100, 0, 1, v => { k = v / 100; draw(); });
    root.querySelector('#adS').append(sl);
    root.querySelector('#adB').append(U.btn(t('▶ দেখাও', '▶ Show me'), () => { cancelAnimationFrame(raf); k = 0; Snd.play('whoosh'); const t0 = performance.now(); const step = now => { if (!svg.isConnected) return; k = Math.min(1, (now - t0) / 1600); sl.set(Math.round(k * 100)); draw(); if (k < 1) raf = requestAnimationFrame(step); else Snd.play('magic'); }; raf = requestAnimationFrame(step); }, 'pri'));
    draw();
  }
});
