/*
 * sticky.js — দেওয়ালে আটকানো কাগজের মতো স্টিকি নোট (দুই অ্যাপেই একই ফাইল)
 *  - 📌 বোতাম → নতুন নোট। ওপরের দাগ ধরে টেনে (drag) যেকোনো জায়গায় রাখো; নোট সবসময় সবকিছুর সামনে থাকে।
 *  - যে নোটে চাপো সেটা সবার সামনে চলে আসে; রং বদলাও, ছোট করে গুটিয়ে রাখো, কোণ টেনে বড়-ছোট করো।
 *  - সব পাতায় দেখা যায়; চাইলে সব একসাথে লুকিয়ে রাখা যায়।
 *  - ✍️ হাতে লেখা: আঙুল বা কলম দিয়ে নোটে লেখো/আঁকো (↶ শেষ দাগ মোছো, 🗑 সব মোছো, রং বদলাও)।
 *  - ফোনে কি-বোর্ড খুললে নোট নতুন করে আঁকা হয় না (তাই কি-বোর্ড নেমে যায় না); নোট কি-বোর্ডের নিচে পড়লে ওপরে সরে আসে।
 *  - নোটে টাইপ করা অক্ষর অ্যাপের শর্টকাটে (স্পেস, ১-৪, তীর) যায় না।
 *  - শুধু এই ডিভাইসে জমা থাকে (localStorage), কোথাও পাঠানো হয় না। লেখা সবসময় সাধারণ লেখা হিসেবে বসে (HTML নয়), তাই নিরাপদ।
 * জমার চাবি: খেলাঘরে glab_sticky, HSK-এ hsk_sticky (অ্যাপ নিজে চিনে নেয়)
 */
(function () {
  'use strict';
  const PFX = window.Lab ? 'glab_' : 'hsk_', KEY = PFX + 'sticky', HKEY = PFX + 'stickyHide';
  const MAX = 30, MAXT = 1000;
  const COLORS = ['#fff3a3', '#ffd6e0', '#c9f2d0', '#cfe6ff', '#ffe0b8'];
  const bnLang = () => { try { const v = localStorage.getItem(PFX + 'lang'); return !(v === '"en"' || v === 'en' || window.HSK_LANG === 'en' || (window.Lab && Lab.lang === 'en')); } catch (e) { return true; } };
  const L = (bn, en) => (bnLang() ? bn : en);
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v.filter(n => n && typeof n.t === 'string').slice(-MAX) : []; } catch (e) { return []; } };
  let notes = load(), hidden = false;
  try { hidden = localStorage.getItem(HKEY) === '1'; } catch (e) {}
  let saveT = 0; const flush = () => { clearTimeout(saveT); saveT = 0; try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch (e) {} };
  const save = now => { clearTimeout(saveT); if (now === true) return flush(); saveT = window.setTimeout(flush, 200); };
  // অ্যাপ বন্ধ বা পেছনে গেলে সাথে সাথে জমা — শেষ মুহূর্তের লেখাও হারায় না
  addEventListener('pagehide', () => { if (saveT) flush(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && saveT) flush(); });
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const topZ = () => notes.reduce((m, n) => Math.max(m, n.z || 0), 0);

  const css = document.createElement('style');
  css.textContent = `
.stLayer{position:fixed;inset:0;pointer-events:none;z-index:900}
.stNote{position:absolute;pointer-events:auto;min-width:150px;min-height:44px;max-width:92vw;display:flex;flex-direction:column;border-radius:4px 4px 14px 4px;box-shadow:0 10px 24px rgba(0,0,0,.22),0 2px 4px rgba(0,0,0,.12);color:#222;font:15px/1.45 inherit;transform:rotate(var(--rot,0deg));transition:box-shadow .15s}
.stNote.drag{box-shadow:0 22px 44px rgba(0,0,0,.3);transform:rotate(0) scale(1.03);transition:none}
.stHead{display:flex;align-items:center;gap:2px;padding:4px 4px 2px 8px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;background:rgba(0,0,0,.06);border-radius:4px 4px 0 0}
.stHead:active{cursor:grabbing}.stGrip{flex:1;font-size:12px;opacity:.6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:28px;display:flex;align-items:center}
.stHead button{border:0;background:none;width:30px;height:30px;border-radius:8px;font-size:15px;cursor:pointer;color:#333;display:grid;place-items:center}
.stHead button:hover,.stHead button:focus-visible{background:rgba(0,0,0,.1)}
.stNote textarea{flex:1;width:100%;border:0;background:transparent;resize:none;padding:6px 10px 10px;font:inherit;color:inherit;outline:none;min-height:60px}
.stNote.min .stBody,.stNote.min .stRs{display:none}.stNote.min{min-height:0;height:auto!important}
.stRs{position:absolute;right:0;bottom:0;width:22px;height:22px;cursor:nwse-resize;touch-action:none;background:linear-gradient(135deg,transparent 50%,rgba(0,0,0,.18) 50%);border-radius:0 0 14px 0}
.stNote .del.sure{background:#e03131;color:#fff}
.stFab{position:fixed;right:12px;bottom:var(--st-bottom,84px);z-index:901;width:48px;height:48px;border-radius:50%;border:0;background:#ffe066;color:#5c4400;font-size:22px;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;display:grid;place-items:center}
.stFab b{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;border-radius:10px;background:#e03131;color:#fff;font-size:11px;display:grid;place-items:center;padding:0 5px}
.stMenu{position:fixed;right:12px;bottom:calc(var(--st-bottom,84px) + 56px);z-index:902;background:#fff;color:#222;border-radius:16px;box-shadow:0 14px 40px rgba(0,0,0,.3);padding:6px;display:grid;gap:2px;min-width:210px}
.stMenu button{border:0;background:none;text-align:left;padding:10px 12px;border-radius:10px;font:inherit;font-size:15px;cursor:pointer;color:#222}.stMenu button:hover{background:#f1f3f5}
.stBody{position:relative;flex:1;display:flex;min-height:60px}
.stBody textarea{position:relative;z-index:1}
.stCv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
.stNote.draw .stCv{pointer-events:auto;touch-action:none;z-index:2;cursor:crosshair}
.stNote.draw textarea{visibility:hidden}
.stPen{display:none;gap:4px;align-items:center;padding:2px 6px 4px;flex-wrap:wrap}.stNote.draw .stPen{display:flex}.stNote.min .stPen{display:none}
.stPen button{border:0;background:rgba(0,0,0,.08);min-width:30px;height:30px;border-radius:8px;cursor:pointer;font-size:14px;color:#222}
.stPen .sw{width:24px;min-width:24px;height:24px;border-radius:50%;border:2px solid rgba(0,0,0,.25)}.stPen .sw.on{outline:3px solid #222;outline-offset:1px}
.stHead button.on{background:rgba(0,0,0,.18)}
@media (prefers-reduced-motion:reduce){.stNote{transform:none}}
@media print{.stLayer,.stFab,.stMenu{display:none}}`;
  document.head.appendChild(css);

  let layer, fab, menu;
  function place(el, n) {
    const W = innerWidth, H = innerHeight, w = el.offsetWidth || n.w || 220, h = el.offsetHeight || 60;
    el.style.left = clamp(n.x * W, 0, Math.max(0, W - Math.min(w, W))) + 'px';
    el.style.top = clamp(n.y * H, 0, Math.max(0, H - 40)) + 'px';
    if (!n.min && n.h) el.style.height = Math.min(n.h, H - 20) + 'px';
  }
  // পর্দার মাপ বদলালে (যেমন ফোনে কি-বোর্ড খুললে) নোট নতুন করে বানানো হয় না — শুধু জায়গা ঠিক করা হয়, তাই লেখার ঘরের ফোকাস থাকে
  function reposition() {
    if (!layer) return;
    [...layer.children].forEach(el => { if (el._n && !el.contains(document.activeElement)) place(el, el._n); });
    keepVisible();
  }
  // কি-বোর্ড খোলা নোটের ওপর পড়লে নোটটা সাময়িক ওপরে তুলে আনা (জমা হয় না)
  function keepVisible() {
    const a = document.activeElement, el = a && a.closest && a.closest('.stNote'); if (!el) return;
    const vv = window.visualViewport, vh = vv ? vv.height + vv.offsetTop : innerHeight, r = el.getBoundingClientRect();
    if (r.bottom > vh - 8) el.style.top = Math.max(vv ? vv.offsetTop + 4 : 4, el.offsetTop - (r.bottom - vh) - 12) + 'px';
  }
  function render() {
    if (!layer) return; layer.innerHTML = ''; layer.hidden = hidden;
    notes.slice().sort((a, b) => (a.z || 0) - (b.z || 0)).forEach(n => layer.appendChild(noteEl(n)));
    fab.innerHTML = '📌' + (notes.length ? `<b>${notes.length}</b>` : '');
    fab.title = L('স্টিকি নোট', 'Sticky notes'); fab.setAttribute('aria-label', fab.title);
  }
  function noteEl(n) {
    const el = document.createElement('div'); el.className = 'stNote' + (n.min ? ' min' : ''); el.style.background = COLORS[n.c % COLORS.length]; el.style.zIndex = n.z || 1;
    el.style.width = Math.min(n.w || 220, innerWidth - 16) + 'px'; el.style.setProperty('--rot', ((n.id % 5) - 2) * 0.6 + 'deg');
    const head = document.createElement('div'); head.className = 'stHead';
    const grip = document.createElement('span'); grip.className = 'stGrip'; grip.textContent = n.min ? (n.t.split('\n')[0].slice(0, 40) || L('নোট', 'Note')) : '⠿ ' + L('টেনে সরাও', 'drag');
    const mk = (txt, lbl, fn, cls) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.title = lbl; b.setAttribute('aria-label', lbl); if (cls) b.className = cls; b.onclick = e => { e.stopPropagation(); fn(b); }; return b; };
    head.append(grip,
      mk('✍️', L('হাতে লেখো / টাইপ করো', 'Handwrite / type'), b => { n.draw = !n.draw; el.classList.toggle('draw', !!n.draw); b.classList.toggle('on', !!n.draw); if (n.min && n.draw) { n.min = false; save(true); return render(); } save(true); paint(); if (!n.draw) ta.focus(); }, n.draw ? 'on' : ''),
      mk('🎨', L('কাগজের রং বদলাও', 'Change paper colour'), () => { n.c = (n.c + 1) % COLORS.length; el.style.background = COLORS[n.c]; save(); }),
      mk(n.min ? '▢' : '—', n.min ? L('খোলো', 'Expand') : L('গুটিয়ে রাখো', 'Minimise'), () => { n.min = !n.min; save(true); render(); }),
      mk('✕', L('মুছো (আবার চাপলে)', 'Delete (tap again)'), b => { if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = L('মুছবো?', 'Sure?'); window.setTimeout(() => { if (b.isConnected) { b.classList.remove('sure'); b.textContent = '✕'; } }, 2500); return; } notes = notes.filter(x => x !== n); save(true); render(); }, 'del'));
    const ta = document.createElement('textarea'); ta.value = n.t; ta.maxLength = MAXT; ta.placeholder = L('জরুরি কথাটা লিখে রাখো… (✍️ চাপলে হাতে লেখা যায়)', 'Write the important thing… (✍️ to handwrite)'); ta.setAttribute('aria-label', L('নোটের লেখা', 'Note text')); ta.spellcheck = false;
    ta.oninput = () => { n.t = ta.value.slice(0, MAXT); n.at = Date.now(); save(); };
    // নোটে টাইপ করা অক্ষর অ্যাপের শর্টকাটে যাবে না
    ['keydown', 'keyup', 'keypress'].forEach(t => ta.addEventListener(t, e => e.stopPropagation()));
    ta.addEventListener('focus', () => window.setTimeout(keepVisible, 350));
    // হাতে লেখার ক্যানভাস — দাগগুলো বিন্দুর তালিকা হিসেবে জমা থাকে (ছবি নয়, তাই জায়গা কম লাগে)
    const body = document.createElement('div'); body.className = 'stBody';
    const cv = document.createElement('canvas'); cv.className = 'stCv'; cv.setAttribute('aria-label', L('হাতে লেখার জায়গা', 'Handwriting area'));
    body.append(cv, ta);
    if (!Array.isArray(n.s)) n.s = [];
    const pen = document.createElement('div'); pen.className = 'stPen';
    const INKS = ['#222222', '#c92a2a', '#1864ab', '#2b8a3e'];
    if (!INKS.includes(n.ink)) n.ink = INKS[0];
    INKS.forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sw' + (c === n.ink ? ' on' : ''); b.style.background = c; b.title = L('কালির রং', 'Ink colour'); b.setAttribute('aria-label', b.title); b.onclick = () => { n.ink = c; pen.querySelectorAll('.sw').forEach(x => x.classList.toggle('on', x === b)); save(); }; pen.appendChild(b); });
    const pb = (txt, lbl, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.title = lbl; b.setAttribute('aria-label', lbl); b.onclick = fn; pen.appendChild(b); };
    pb('↶', L('শেষ দাগটা মোছো', 'Undo last stroke'), () => { n.s.pop(); save(true); paint(); });
    pb('🗑', L('সব আঁকা মোছো', 'Clear drawing'), () => { n.s = []; save(true); paint(); });
    pb('⌨️', L('টাইপে ফেরো', 'Back to typing'), () => { n.draw = false; el.classList.remove('draw'); head.querySelector('button').classList.remove('on'); save(true); paint(); ta.focus(); });
    function paint() {
      const r = body.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      if (!r.width || !r.height) return;
      cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
      const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.lineCap = g.lineJoin = 'round';
      (n.s || []).forEach(st => { if (!Array.isArray(st) || st.length < 4) return; g.strokeStyle = typeof st[0] === 'string' ? st[0] : '#222'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(st[1], st[2]); for (let i = 3; i + 1 < st.length; i += 2) g.lineTo(st[i], st[i + 1]); if (st.length === 3) g.lineTo(st[1] + .1, st[2]); g.stroke(); });
    }
    const totalPts = () => n.s.reduce((a, st) => a + st.length, 0);
    cv.addEventListener('pointerdown', e => {
      if (!n.draw) return; e.preventDefault(); cv.setPointerCapture(e.pointerId);
      const r = cv.getBoundingClientRect(), st = [n.ink, Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)]; n.s.push(st);
      const g = cv.getContext('2d'); let lx = st[1], ly = st[2];
      const mv = ev => { if (totalPts() > 12000) return; const x = Math.round(ev.clientX - r.left), y = Math.round(ev.clientY - r.top); if (Math.abs(x - lx) + Math.abs(y - ly) < 2) return;
        st.push(x, y); g.strokeStyle = n.ink; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(lx, ly); g.lineTo(x, y); g.stroke(); lx = x; ly = y; };
      const up = () => { cv.removeEventListener('pointermove', mv); if (st.length < 5) st.push(st[1] + 1, st[2]); n.at = Date.now(); save(); paint(); };
      cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up, { once: true }); cv.addEventListener('pointercancel', up, { once: true });
    });
    if (window.ResizeObserver) new ResizeObserver(() => paint()).observe(body);
    if (n.draw) el.classList.add('draw');
    const rs = document.createElement('div'); rs.className = 'stRs'; rs.title = L('টেনে বড়-ছোট করো', 'Drag to resize');
    el.append(head, pen, body, rs); el._n = n;
    el.addEventListener('pointerdown', () => { if ((n.z || 0) < topZ()) { n.z = topZ() + 1; el.style.zIndex = n.z; save(); } }, true);
    // টেনে সরানো
    head.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return; e.preventDefault(); head.setPointerCapture(e.pointerId); el.classList.add('drag');
      const sx = e.clientX - el.offsetLeft, sy = e.clientY - el.offsetTop;
      const mv = ev => { el.style.left = clamp(ev.clientX - sx, 0, innerWidth - 60) + 'px'; el.style.top = clamp(ev.clientY - sy, 0, innerHeight - 40) + 'px'; };
      const up = () => { head.removeEventListener('pointermove', mv); el.classList.remove('drag'); n.x = el.offsetLeft / innerWidth; n.y = el.offsetTop / innerHeight; save(); };
      head.addEventListener('pointermove', mv); head.addEventListener('pointerup', up, { once: true }); head.addEventListener('pointercancel', up, { once: true });
    });
    // কোণ টেনে মাপ বদল
    rs.addEventListener('pointerdown', e => {
      e.preventDefault(); rs.setPointerCapture(e.pointerId); const sw = el.offsetWidth, sh = el.offsetHeight, sx = e.clientX, sy = e.clientY;
      const mv = ev => { el.style.width = clamp(sw + ev.clientX - sx, 150, innerWidth - 10) + 'px'; el.style.height = clamp(sh + ev.clientY - sy, 80, innerHeight - 20) + 'px'; };
      const up = () => { rs.removeEventListener('pointermove', mv); n.w = el.offsetWidth; n.h = el.offsetHeight; save(); };
      rs.addEventListener('pointermove', mv); rs.addEventListener('pointerup', up, { once: true }); rs.addEventListener('pointercancel', up, { once: true });
    });
    requestAnimationFrame(() => place(el, n));
    return el;
  }
  function add() {
    if (notes.length >= MAX) { alertBox(L(`সর্বোচ্চ ${MAX}টা নোট রাখা যায় — পুরোনো একটা মুছে দাও।`, `Up to ${MAX} notes — delete an old one first.`)); return; }
    const k = notes.length % 6, id = Date.now() % 100000;
    const n = { id, t: '', c: notes.length % COLORS.length, x: 0.08 + k * 0.03, y: 0.14 + k * 0.04, w: Math.min(240, innerWidth - 40), h: 170, z: topZ() + 1, min: false, at: Date.now() };
    notes.push(n); hidden = false; try { localStorage.setItem(HKEY, '0'); } catch (e) {} save(true); render();
    const ta = layer.lastElementChild && layer.lastElementChild.querySelector('textarea'); if (ta) ta.focus();
  }
  function alertBox(msg) { closeMenu(); const m = document.createElement('div'); m.className = 'stMenu'; m.setAttribute('role', 'status'); m.textContent = msg; document.body.appendChild(m); window.setTimeout(() => m.remove(), 2800); }
  function closeMenu() { if (menu) { menu.remove(); menu = null; } }
  function openMenu() {
    if (menu) return closeMenu();
    menu = document.createElement('div'); menu.className = 'stMenu'; menu.setAttribute('role', 'menu');
    const it = (txt, fn) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'menuitem'); b.textContent = txt; b.onclick = () => { closeMenu(); fn(); }; menu.appendChild(b); };
    it('➕ ' + L('নতুন নোট', 'New note'), add);
    if (notes.length) {
      it((hidden ? '👁 ' + L('সব নোট দেখাও', 'Show all notes') : '🙈 ' + L('সব নোট লুকাও', 'Hide all notes')) + ` (${notes.length})`, () => { hidden = !hidden; try { localStorage.setItem(HKEY, hidden ? '1' : '0'); } catch (e) {} render(); });
      it('🧲 ' + L('সব নোট এক কোণে গুছাও', 'Tidy notes into a corner'), () => { notes.forEach((n, i) => { n.x = 0.04 + (i % 4) * 0.05; n.y = 0.12 + (i % 8) * 0.06; n.min = true; }); hidden = false; save(); render(); });
    }
    document.body.appendChild(menu); menu.querySelector('button').focus();
  }
  function start() {
    if (document.getElementById('stFab')) return;
    layer = document.createElement('div'); layer.className = 'stLayer'; layer.setAttribute('aria-label', L('স্টিকি নোট', 'Sticky notes'));
    fab = document.createElement('button'); fab.id = 'stFab'; fab.className = 'stFab'; fab.type = 'button'; fab.onclick = openMenu;
    document.body.append(layer, fab); render();
    document.addEventListener('pointerdown', e => { if (menu && !menu.contains(e.target) && e.target !== fab && !fab.contains(e.target)) closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    let rt = 0; const onRs = () => { clearTimeout(rt); rt = window.setTimeout(reposition, 150); };
    addEventListener('resize', onRs); if (window.visualViewport) visualViewport.addEventListener('resize', onRs);
    addEventListener('storage', e => { if (e.key === KEY) { notes = load(); render(); } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.STICKY = { add, count: () => notes.length };
})();
