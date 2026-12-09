// বিদ্যুৎ বর্তনী — ওহমের সূত্র, শ্রেণি ও সমান্তরাল সংযোগ
Lab.register({
  id: 'ohm-circuit', order: 220, name: 'বিদ্যুৎ বর্তনী ও ওহমের সূত্র', en: "Ohm's law circuit", zh: '欧姆定律 · 串并联', cat: 'electric', grades: [8, 9, 10, 11, 12],
  desc: 'V = IR, বাতির উজ্জ্বলতা, শ্রেণি বনাম সমান্তরাল',
  icon: '<svg viewBox="0 0 64 64"><rect x="8" y="12" width="48" height="40" rx="4" fill="none" stroke="#1d2340" stroke-width="3"/><path d="M4 30h8M8 24v12M12 27v6" stroke="#1d2340" stroke-width="3"/><circle cx="40" cy="12" r="8" fill="#ffd43b" stroke="#1d2340" stroke-width="2"/><circle cx="24" cy="52" r="3" fill="#e03131"/><circle cx="56" cy="40" r="3" fill="#e03131"/></svg>',
  help: '<p><b>ওহমের সূত্র:</b> বিদ্যুৎ প্রবাহ I = বিভব পার্থক্য V ÷ রোধ R। ক্ষমতা P = VI = I²R — বাতি যত বেশি ক্ষমতা পায় তত উজ্জ্বল।</p><ul><li>ব্যাটারির ভোল্ট আর দুই বাতির রোধ বদলাও; লাল বিন্দুগুলো (ইলেকট্রন) কত দ্রুত চলে দেখো।</li><li><b>শ্রেণি সংযোগে</b> মোট রোধ R₁ + R₂, প্রবাহ সবখানে এক। <b>সমান্তরালে</b> 1/R = 1/R₁ + 1/R₂, প্রতিটি বাতি পুরো ভোল্ট পায় — তাই বেশি উজ্জ্বল।</li><li>সুইচে চাপ দিয়ে বর্তনী খোলো/বন্ধ করো।</li></ul>',
  mount(root, U) {
    let V = 6, R1 = 4, R2 = 8, mode = 'series', on = true, ph = 0, raf;
    root.innerHTML = '<div class="row" id="ocM"></div><div class="col2"><svg class="fig" viewBox="0 0 560 420" id="oc"></svg><div class="box"><div id="ocS"></div><div id="ocI" style="font-size:17px"></div></div></div>';
    const svg = root.querySelector('#oc');
    const calc = () => { if (!on) return { R: Infinity, I: 0, I1: 0, I2: 0, V1: 0, V2: 0 }; if (mode === 'series') { const R = R1 + R2, I = V / R; return { R, I, I1: I, I2: I, V1: I * R1, V2: I * R2 }; } const R = 1 / (1 / R1 + 1 / R2); return { R, I: V / R, I1: V / R1, I2: V / R2, V1: V, V2: V }; };
    const pathLen = pts => pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0, 0);
    const along = (pts, d) => { for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (d <= L) return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * d / L, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * d / L]; d -= L; } return pts[pts.length - 1]; };
    function bulb(x, y, P, lab) { const b = Math.min(1, P / 9); U.svg('circle', { cx: x, cy: y, r: 30 + 40 * b, fill: `rgba(255,212,59,${.5 * b})` }, svg); U.svg('circle', { cx: x, cy: y, r: 24, fill: b > .02 ? `rgb(255,${200 + 40 * b},${60 + 100 * (1 - b)})` : '#dee2e6', stroke: '#1d2340', 'stroke-width': 3 }, svg); U.svg('path', { d: `M${x - 10} ${y + 4}q5-14 10 0t10 0`, fill: 'none', stroke: '#1d2340', 'stroke-width': 2 }, svg); const t = U.svg('text', { x, y: y + 48, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: 'var(--ink)' }, svg); t.textContent = lab; }
    function draw() {
      svg.innerHTML = ''; const c = calc();
      const W = (pts) => U.svg('path', { d: pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join(''), fill: 'none', stroke: '#495057', 'stroke-width': 5, 'stroke-linejoin': 'round' }, svg);
      let loops;
      if (mode === 'series') { const L = [[80, 210], [80, 60], [480, 60], [480, 360], [80, 360], [80, 210]]; W(L); loops = [[L, c.I]]; bulb(220, 60, c.I1 * c.I1 * R1, `R₁ = ${U.bn(R1)}Ω`); bulb(340, 60, c.I2 * c.I2 * R2, `R₂ = ${U.bn(R2)}Ω`); }
      else { const A = [[80, 210], [80, 60], [480, 60], [480, 360], [80, 360], [80, 210]], B = [[80, 210], [80, 60], [280, 60], [280, 360], [80, 360], [80, 210]]; W(A); W([[280, 60], [280, 360]]); loops = [[B, c.I1], [A, c.I2]]; bulb(280, 200, c.I1 * c.I1 * R1, `R₁ = ${U.bn(R1)}Ω`); bulb(480, 200, c.I2 * c.I2 * R2, `R₂ = ${U.bn(R2)}Ω`); }
      // ব্যাটারি
      U.svg('rect', { x: 60, y: 185, width: 40, height: 50, fill: 'var(--paper)' }, svg); [[60, 195, 100, 195, 5], [70, 210, 90, 210, 3], [60, 225, 100, 225, 5]].forEach(([x1, y1, x2, y2, w], i) => U.svg('line', { x1, y1, x2, y2, stroke: '#1d2340', 'stroke-width': i === 1 ? 8 : 4 }, svg));
      const bt = U.svg('text', { x: 30, y: 215, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: '#e03131' }, svg); bt.textContent = U.bn(V) + 'V';
      // সুইচ
      const sw = U.svg('g', { style: 'cursor:pointer', 'data-sw': 1 }, svg); U.svg('rect', { x: 150, y: 340, width: 80, height: 40, fill: 'var(--paper)' }, sw); U.svg('circle', { cx: 160, cy: 360, r: 6, fill: '#1d2340' }, sw); U.svg('circle', { cx: 220, cy: 360, r: 6, fill: '#1d2340' }, sw); U.svg('line', { x1: 160, y1: 360, x2: on ? 220 : 210, y2: on ? 360 : 326, stroke: '#1d2340', 'stroke-width': 5, 'stroke-linecap': 'round' }, sw); const st = U.svg('text', { x: 190, y: 400, 'text-anchor': 'middle', 'font-size': 13, fill: 'var(--mute)' }, sw); st.textContent = on ? 'সুইচ চালু' : 'সুইচ বন্ধ'; 0;
      // ইলেকট্রন
      loops.forEach(([pts, I]) => { const L = pathLen(pts); for (let d = 0; d < L; d += 40) { const p = along(pts, (d + ph * I * 8) % L); U.svg('circle', { cx: p[0], cy: p[1], r: 4, fill: '#e03131' }, svg); } });
      root.querySelector('#ocI').innerHTML = `<div class="formula">I = V / R</div><div class="kv"><span>মোট রোধ R =</span><b>${on ? U.num(c.R, 2) + ' Ω' : '∞ (খোলা)'}</b><span>মোট প্রবাহ I =</span><b style="color:#e03131">${U.num(c.I, 2)} A</b><span>বাতি ১: V₁, I₁ =</span><b>${U.num(c.V1, 1)} V, ${U.num(c.I1, 2)} A</b><span>বাতি ২: V₂, I₂ =</span><b>${U.num(c.V2, 1)} V, ${U.num(c.I2, 2)} A</b><span>ক্ষমতা P₁ / P₂ =</span><b>${U.num(c.I1 * c.I1 * R1, 1)} W / ${U.num(c.I2 * c.I2 * R2, 1)} W</b></div><p class="hint">${mode === 'series' ? 'শ্রেণিতে বেশি রোধের বাতি বেশি ভোল্ট পায়, তাই বেশি উজ্জ্বল।' : 'সমান্তরালে কম রোধের বাতি বেশি প্রবাহ পায়, তাই বেশি উজ্জ্বল। বাড়ির সব বাতি সমান্তরালে লাগানো থাকে।'}</p>`;
    }
    svg.addEventListener('pointerdown', e => { if (e.target.closest('[data-sw]')) { e.preventDefault(); on = !on; Snd.play(on ? 'pop' : 'drop'); } });
    const loop = () => { if (!svg.isConnected) return; ph += 1; draw(); raf = requestAnimationFrame(loop); };
    root.querySelector('#ocS').append(U.slider('ব্যাটারি V (ভোল্ট)', 0, 12, V, 1, x => { V = x; }), U.slider('রোধ R₁ (ওহম)', 1, 20, R1, 1, x => { R1 = x; }), U.slider('রোধ R₂ (ওহম)', 1, 20, R2, 1, x => { R2 = x; }));
    root.querySelector('#ocM').append(U.seg([['series', 'শ্রেণি সংযোগ'], ['parallel', 'সমান্তরাল সংযোগ']], mode, x => { mode = x; Snd.play('whoosh'); }));
    loop();
    return () => cancelAnimationFrame(raf);
  }
});
