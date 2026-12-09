// ছোট আঁকার বোর্ড (小画板) — অঙ্ক কষার খাতা / আঁকাআঁকি
Lab.register({
  id: 'sketch', order: 90, name: 'আঁকার বোর্ড', en: 'Sketch board', zh: '小画板', cat: 'puzzle', grades: [1, 2, 3, 4, 5, 6],
  desc: 'অঙ্ক কষো, ছবি আঁকো',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="8" width="44" height="40" rx="4" fill="#fff" stroke="#1d2340" stroke-width="3"/><path d="M14 36c6-12 10 4 16-8s8 6 12-2" stroke="#e03131" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M44 52l14-24 4 2-14 24-5 2z" fill="#fab005" stroke="#1d2340" stroke-width="1.5"/></svg>',
  help: '<p><b>কী শিখবে:</b> হাতে কষে দেখা — যেকোনো টুল চালানোর সময় পাশে এটা খুলে হিসাব করো।</p><ul><li>রং আর কলমের মোটা-চিকন বাছো। ছক (গ্রিড) চালু করলে জ্যামিতি আঁকা সহজ।</li><li>“ফিরে যাও” দিয়ে শেষ দাগ মুছে দাও।</li></ul>',
  mount(root, U) {
    const cols = ['#1d2340', '#e03131', '#1c7ed6', '#0ca678', '#fab005', '#ae3ec9', '#ffffff']; let col = cols[1], w = 6, strokes = [], grid = true;
    root.innerHTML = '<div class="row" id="skC"></div><canvas id="sk" style="width:100%;height:min(70vh,560px);background:#fff;border-radius:16px;touch-action:none;display:block;cursor:crosshair"></canvas>';
    const cv = root.querySelector('#sk'), g = cv.getContext('2d');
    const fit = () => { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; cv.width = r.width * d; cv.height = r.height * d; g.setTransform(d, 0, 0, d, 0, 0); redraw(); };
    function redraw() { const r = cv.getBoundingClientRect(); g.clearRect(0, 0, r.width, r.height); if (grid) { g.strokeStyle = '#e3e6f0'; g.lineWidth = 1; for (let x = 0; x < r.width; x += 30) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, r.height); g.stroke(); } for (let y = 0; y < r.height; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(r.width, y); g.stroke(); } }
      strokes.forEach(s => { g.strokeStyle = s.c; g.lineWidth = s.w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); s.p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (s.p.length === 1) g.lineTo(s.p[0][0] + .1, s.p[0][1]); g.stroke(); }); }
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    let cur, n = 0;
    U.drag(cv, { start(e) { cur = { c: col, w: col === '#ffffff' ? w * 4 : w, p: [pos(e)] }; strokes.push(cur); redraw(); }, move(e) { cur.p.push(pos(e)); if (++n % 6 === 0) Snd.play('tick', 1.5 + Math.random() * .3); redraw(); } });
    const C = root.querySelector('#skC');
    cols.forEach(c => { const b = U.el('button', { class: 'iconBtn', 'aria-label': c === '#ffffff' ? 'রাবার' : 'রং', style: `background:${c};border:3px solid ${c === col ? '#fab005' : 'var(--line)'}` }, c === '#ffffff' ? '⌫' : ''); b.onclick = () => { col = c; C.querySelectorAll('.iconBtn').forEach(x => x.style.borderColor = x === b ? '#fab005' : 'var(--line)'); Snd.play('click'); }; C.appendChild(b); });
    C.append(U.seg([['3', 'চিকন'], ['6', 'মাঝারি'], ['12', 'মোটা']], '6', v => w = +v), U.btn('ছক', () => { grid = !grid; redraw(); }), U.btn('↶ ফিরে যাও', () => { strokes.pop(); redraw(); }), U.btn('সব মুছো', () => { strokes = []; Snd.play('whoosh'); redraw(); }));
    const ro = new ResizeObserver(fit); ro.observe(cv);
    return () => ro.disconnect();
  }
});
