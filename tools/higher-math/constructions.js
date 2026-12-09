// সম্পাদ্য — কম্পাস ও রুলার দিয়ে ধাপে ধাপে অঙ্কন (অ্যানিমেশনসহ)
Lab.register({
  id: 'constructions', order: 103, name: 'সম্পাদ্য (কম্পাস-রুলার)', en: 'Geometric constructions', zh: '尺规作图', cat: 'theorem', grades: [6, 7, 8, 9, 10],
  desc: 'লম্ব সমদ্বিখণ্ডক, কোণ সমদ্বিখণ্ডক, ৬০°…',
  icon: '<svg viewBox="0 0 64 64"><path d="M32 6L18 56M32 6L46 56" stroke="#1d2340" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="8" r="4" fill="#e03131"/><path d="M10 46a26 26 0 0 1 44 0" fill="none" stroke="#1971c2" stroke-width="3" stroke-dasharray="4 3"/></svg>',
  help: '<p><b>সম্পাদ্য</b> মানে শুধু কম্পাস আর দাগহীন রুলার দিয়ে নিখুঁত অঙ্কন। প্রতিটি ধাপ অ্যানিমেশনে আঁকা হবে, পাশে লেখা থাকবে কী করছি আর কেন।</p><ul><li>ওপর থেকে সম্পাদ্য বাছো, তারপর “পরের ধাপ” বা “সব ধাপ চালাও”।</li><li>খাতায় পাশাপাশি নিজে আঁকো — এটাই শেখার সবচেয়ে ভালো উপায়।</li></ul>',
  mount(root, U) {
    const L = (x1, y1, x2, y2, o) => ({ k: 'l', p: [x1, y1, x2, y2], o }), C = (cx, cy, r, a0, a1, o) => ({ k: 'a', p: [cx, cy, r, a0, a1], o }), Pn = (x, y, n) => ({ k: 'p', p: [x, y, n] }), D = Math.PI / 180;
    const h = Math.sqrt(200 * 200 - 150 * 150);
    const S = {
      perp: { t: 'রেখাংশের লম্ব সমদ্বিখণ্ডক', steps: [
        ['যেকোনো রেখাংশ AB আঁকো।', [L(150, 240, 450, 240), Pn(150, 240, 'A'), Pn(450, 240, 'B')]],
        ['কম্পাসের কাঁটা A-তে রেখে AB-র অর্ধেকের চেয়ে বেশি ব্যাসার্ধ নিয়ে AB-র ওপরে ও নিচে দুটো চাপ আঁকো।', [C(150, 240, 200, -60, -25), C(150, 240, 200, 25, 60)]],
        ['কম্পাস না বদলে একই ব্যাসার্ধে B থেকেও দুটো চাপ আঁকো — আগের চাপগুলোকে P আর Q বিন্দুতে ছেদ করবে।', [C(450, 240, 200, 240, 205), C(450, 240, 200, 155, 120), Pn(300, 240 - h, 'P'), Pn(300, 240 + h, 'Q')]],
        ['P আর Q যোগ করো। PQ রেখা AB-কে M বিন্দুতে ঠিক সমান দুই ভাগ করে আর লম্বভাবে (৯০°) ছেদ করে।', [L(300, 240 - h - 20, 300, 240 + h + 20, { c: '#e03131' }), Pn(300, 240, 'M'), { k: 'r', p: [300, 240] }]],
        ['কেন হয়? PA = PB = QA = QB (একই ব্যাসার্ধ) — তাই APBQ রম্বস, আর রম্বসের কর্ণ পরস্পরকে লম্বভাবে সমদ্বিখণ্ডিত করে।', []]] },
      bis: { t: 'কোণের সমদ্বিখণ্ডক', steps: [
        ['যেকোনো কোণ ∠AOB আঁকো।', [L(150, 360, 480, 360), L(150, 360, 150 + 330 * Math.cos(-55 * D), 360 + 330 * Math.sin(-55 * D)), Pn(150, 360, 'O'), Pn(480, 360, 'A'), Pn(150 + 330 * Math.cos(-55 * D), 360 + 330 * Math.sin(-55 * D), 'B')]],
        ['O কেন্দ্র করে যেকোনো ব্যাসার্ধে চাপ আঁকো — দুই বাহুকে P আর Q বিন্দুতে ছেদ করবে।', [C(150, 360, 160, -65, 10), Pn(310, 360, 'P'), Pn(150 + 160 * Math.cos(-55 * D), 360 + 160 * Math.sin(-55 * D), 'Q')]],
        ['P আর Q থেকে একই ব্যাসার্ধে (PQ-এর অর্ধেকের বেশি) দুটো চাপ আঁকো, যারা R বিন্দুতে ছেদ করে।', (() => { const Q = [150 + 160 * Math.cos(-55 * D), 360 + 160 * Math.sin(-55 * D)], ux = Math.cos(-27.5 * D), uy = Math.sin(-27.5 * D), dq = Math.hypot(Q[0] - 310, Q[1] - 360), r = 120, m = [(310 + Q[0]) / 2, (360 + Q[1]) / 2], hh = Math.sqrt(r * r - dq * dq / 4), R = [m[0] + ux * hh, m[1] + uy * hh]; const aP = Math.atan2(R[1] - 360, R[0] - 310) / D, aQ = Math.atan2(R[1] - Q[1], R[0] - Q[0]) / D; return [C(310, 360, r, aP - 18, aP + 18), C(Q[0], Q[1], r, aQ - 18, aQ + 18), Pn(R[0], R[1], 'R')]; })()],
        ['O আর R যোগ করো। OR রেখা ∠AOB-কে দুটো সমান কোণে ভাগ করে।', [L(150, 360, 150 + 340 * Math.cos(-27.5 * D), 360 + 340 * Math.sin(-27.5 * D), { c: '#e03131' })]],
        ['কেন হয়? ΔOPR আর ΔOQR-এ OP = OQ, PR = QR, OR সাধারণ বাহু — তাই ত্রিভুজ দুটো সর্বসম, ফলে ∠POR = ∠QOR।', []]] },
      equi: { t: 'সমবাহু ত্রিভুজ (ও ৬০° কোণ)', steps: [
        ['ভূমি AB আঁকো (দৈর্ঘ্য ধরো a)।', [L(180, 340, 420, 340), Pn(180, 340, 'A'), Pn(420, 340, 'B')]],
        ['A কেন্দ্র করে AB ব্যাসার্ধে ওপরের দিকে একটা চাপ আঁকো।', [C(180, 340, 240, -80, -40)]],
        ['B কেন্দ্র করে একই ব্যাসার্ধে চাপ আঁকো — আগের চাপকে C বিন্দুতে ছেদ করবে।', [C(420, 340, 240, -140, -100), Pn(300, 340 - 240 * Math.sin(60 * D), 'C')]],
        ['AC আর BC যোগ করো। ABC সমবাহু ত্রিভুজ — তিন বাহু সমান, প্রতিটি কোণ ৬০°।', [L(180, 340, 300, 340 - 240 * Math.sin(60 * D), { c: '#e03131' }), L(420, 340, 300, 340 - 240 * Math.sin(60 * D), { c: '#e03131' })]],
        ['কেন হয়? AC = AB (একই চাপের ব্যাসার্ধ), BC = BA — তাই তিনটাই সমান। শুধু ∠CAB নিলেই ৬০° কোণ আঁকা হয়ে গেল!', []]] },
      perpPoint: { t: 'রেখার ওপরের বিন্দু থেকে লম্ব', steps: [
        ['রেখা ℓ আর এর বাইরে একটা বিন্দু P নাও।', [L(80, 320, 520, 320), Pn(300, 140, 'P')]],
        ['P কেন্দ্র করে এমন ব্যাসার্ধে চাপ আঁকো যেন ℓ-কে দুই বিন্দু A ও B-তে ছেদ করে।', [C(300, 140, 230, 40, 140), Pn(300 - Math.sqrt(230 * 230 - 180 * 180), 320, 'A'), Pn(300 + Math.sqrt(230 * 230 - 180 * 180), 320, 'B')]],
        ['A আর B থেকে একই ব্যাসার্ধে ℓ-এর নিচে দুটো চাপ আঁকো — Q বিন্দুতে ছেদ করবে।', [C(300 - 143.2, 320, 200, 30, 60), C(300 + 143.2, 320, 200, 120, 150), Pn(300, 320 + Math.sqrt(200 * 200 - 143.2 * 143.2), 'Q')]],
        ['P আর Q যোগ করো। PQ হলো ℓ-এর ওপর লম্ব — এটাই P থেকে ℓ-এর সবচেয়ে কম দূরত্ব।', [L(300, 140, 300, 320 + 139.6, { c: '#e03131' }), { k: 'r', p: [300, 320] }]]] }
    };
    let cur = 'perp', k = 0, timer;
    root.innerHTML = '<div class="row" id="coS"></div><div class="col2"><svg class="fig" viewBox="0 0 600 500" id="co"></svg><div class="box"><div class="hint" id="coN"></div><p id="coT" style="font-size:18px;min-height:110px"></p><div class="row" id="coC"></div></div></div>';
    const svg = root.querySelector('#co');
    function el(e, anim) {
      let node;
      if (e.k === 'l') { const [x1, y1, x2, y2] = e.p; node = U.svg('line', { x1, y1, x2, y2, stroke: (e.o && e.o.c) || 'var(--ink)', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg); }
      else if (e.k === 'a') { const [cx, cy, r, a0, a1] = e.p, s = a0 * D, t = a1 * D, sw = t > s ? 1 : 0; node = U.svg('path', { d: `M${cx + r * Math.cos(s)} ${cy + r * Math.sin(s)}A${r} ${r} 0 0 ${sw} ${cx + r * Math.cos(t)} ${cy + r * Math.sin(t)}`, fill: 'none', stroke: '#1971c2', 'stroke-width': 2.5, 'stroke-dasharray': anim ? '' : '' }, svg);
        if (anim) { const g = U.svg('g', {}, svg); U.svg('line', { x1: cx, y1: cy, x2: cx + r * Math.cos(t), y2: cy + r * Math.sin(t), stroke: '#868e96', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, g); U.svg('circle', { cx, cy, r: 5, fill: '#868e96' }, g); setTimeout(() => g.remove(), 1300); } }
      else if (e.k === 'p') { const [x, y, n] = e.p; U.svg('circle', { cx: x, cy: y, r: 6, fill: '#e03131' }, svg); node = U.svg('text', { x: x + 10, y: y - 10, 'font-size': 20, 'font-weight': 800, fill: '#e03131' }, svg); node.textContent = n; return; }
      else if (e.k === 'r') { const [x, y] = e.p; node = U.svg('path', { d: `M${x + 16} ${y}v-16h-16`, fill: 'none', stroke: '#e03131', 'stroke-width': 2 }, svg); }
      if (anim && node.getTotalLength) { const L = node.getTotalLength(); node.style.strokeDasharray = L; node.style.strokeDashoffset = L; node.getBoundingClientRect(); node.style.transition = 'stroke-dashoffset 1.1s ease'; node.style.strokeDashoffset = 0; }
    }
    function draw(anim) {
      svg.innerHTML = ''; const st = S[cur].steps;
      st.slice(0, k + 1).forEach((s, i) => s[1].forEach(e => el(e, anim && i === k)));
      root.querySelector('#coN').textContent = `${S[cur].t} · ধাপ ${U.bn(k + 1)}/${U.bn(st.length)}`;
      root.querySelector('#coT').textContent = st[k][0];
      if (anim) Snd.play(st[k][1].some(e => e.k === 'a') ? 'whoosh' : 'pop');
      if (k === st.length - 1 && anim) setTimeout(() => Snd.play('magic'), 900);
    }
    const next = () => { if (k < S[cur].steps.length - 1) { k++; draw(true); return true; } return false; };
    root.querySelector('#coS').append(U.seg(Object.keys(S).map(id => [id, S[id].t]), cur, v => { clearInterval(timer); cur = v; k = 0; draw(true); }));
    root.querySelector('#coC').append(U.btn('◀ আগের', () => { clearInterval(timer); if (k > 0) { k--; draw(false); } }), U.btn('পরের ধাপ ▶', () => { clearInterval(timer); next(); }, 'pri'), U.btn('সব ধাপ চালাও', () => { clearInterval(timer); k = 0; draw(true); timer = setInterval(() => { if (!svg.isConnected || !next()) clearInterval(timer); }, 2400); }));
    draw(true);
    return () => clearInterval(timer);
  }
});
