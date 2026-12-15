/*
 * cvkit.js — ক্যানভাসের ছবির লেখা যেন কখনো লুকিয়ে না থাকে, আর ছবি বড় করে সরিয়ে দেখা যায়।
 *  ১) লেবেল: আঁকার সময় লেখা সারিতে জমা হয়, ছবি শেষে সবার ওপরে আঁকা হয় —
 *     চারপাশে আলো/ছায়ার রেখা (পড়া যায়), ছবির কিনারার ভেতরে রাখা হয়, বেশি লম্বা হলে ছোট হয়,
 *     আর একটার ওপর আরেকটা পড়লে সামান্য সরিয়ে দেওয়া হয়।
 *  ২) দেখার জানালা: ➕/➖ বড়-ছোট, ◀ ▲ ▼ ▶ সরানো, ⟲ আগের মতো, ⛶ পুরো পর্দা;
 *     আঙুলে টেনে সরানো, দুই আঙুলে চিমটি দিয়ে বড়-ছোট।
 */
(function () {
  const lum = c => { c = String(c || '').trim().toLowerCase(); if (c === 'white') return 1; let m = /^#([0-9a-f]{3})$/.exec(c); if (m) c = '#' + m[1].split('').map(x => x + x).join('');
    m = /^#([0-9a-f]{6})/.exec(c); let r, g, b; if (m) { const n = parseInt(m[1], 16); r = n >> 16; g = (n >> 8) & 255; b = n & 255; } else { m = /rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(c); if (!m) return 0; r = +m[1]; g = +m[2]; b = +m[3]; }
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };

  function labels() {
    const Q = [];
    return {
      add(s, x, y, o, fs) { if (s === '' || s == null) return; Q.push([String(s), x, y, o || {}, fs || 1]); },
      flush(g, W, H) {
        if (!Q.length) return; const placed = [];
        g.save(); g.globalAlpha = 1; g.setLineDash([]); g.textBaseline = 'middle'; g.lineJoin = 'round';
        for (const [s, x, y, o, fs] of Q) {
          let sz = Math.round((o.s || 15) * fs); const font = n => `${o.b ? 'bold ' : ''}${n}px system-ui,sans-serif`;
          g.font = font(sz); let w = g.measureText(s).width;
          if (w > W - 8) { sz = Math.max(8, Math.floor(sz * (W - 8) / w)); g.font = font(sz); w = g.measureText(s).width; }
          const a = o.a || 'left'; let L = a === 'center' ? x - w / 2 : a === 'right' ? x - w : x;
          L = Math.min(Math.max(L, 4), W - 4 - w);
          const h = sz * 1.15; let Y = Math.min(Math.max(y, h / 2 + 2), H - h / 2 - 2);
          const hit = (yy) => placed.some(r => L < r[0] + r[2] && L + w > r[0] && yy - h / 2 < r[1] + r[3] && yy + h / 2 > r[1]);
          if (hit(Y)) { for (const k of [1, -1, 2, -2, 3, -3]) { const yy = Y + k * h; if (yy - h / 2 < 2 || yy + h / 2 > H - 2) continue; if (!hit(yy)) { Y = yy; break; } } }
          placed.push([L, Y - h / 2, w, h]);
          const c = o.c || '#212529', light = lum(c) > 0.72;
          g.textAlign = 'left'; g.lineWidth = Math.max(3, sz / 4.5); g.strokeStyle = light ? 'rgba(0,0,0,.6)' : 'rgba(255,255,255,.92)';
          g.strokeText(s, L, Y); g.fillStyle = c; g.fillText(s, L, Y);
        }
        g.restore(); Q.length = 0;
      }
    };
  }

  // দেখার জানালা: cv = ক্যানভাস, W×H = ছবির নিজের মাপ, bar = বোতামের জায়গা, t = ভাষা
  function view(cv, W, H, bar, t) {
    const v = { z: 1, x: 0, y: 0 };
    const clamp = () => { v.z = Math.min(4, Math.max(1, v.z)); v.x = Math.min(Math.max(v.x, 0), W - W / v.z); v.y = Math.min(Math.max(v.y, 0), H - H / v.z); cv.style.touchAction = v.z > 1 ? 'none' : 'pan-y'; cv.classList.toggle('cvZoomed', v.z > 1); if (zl) zl.textContent = Math.round(v.z * 100) + '%'; };
    const zoomAt = (f, cx, cy) => { const wx = v.x + cx / v.z, wy = v.y + cy / v.z; v.z *= f; clamp(); v.x = wx - cx / v.z; v.y = wy - cy / v.z; clamp(); };
    const step = (dx, dy) => { if (v.z === 1) zoomAt(1.5, W / 2, H / 2); v.x += dx * W / v.z * .25; v.y += dy * H / v.z * .25; clamp(); };
    let zl = null;
    if (bar) {
      bar.classList.add('cvBar'); bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', t('ছবি বড় করে সরিয়ে দেখো', 'Zoom and move the picture'));
      const B = (txt, lab, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'cvB'; b.textContent = txt; b.title = lab; b.setAttribute('aria-label', lab); b.onclick = fn; bar.append(b); return b; };
      B('➕', t('বড় করো', 'Zoom in'), () => zoomAt(1.4, W / 2, H / 2)); zl = document.createElement('span'); zl.className = 'cvZ'; bar.append(zl);
      B('➖', t('ছোট করো', 'Zoom out'), () => zoomAt(1 / 1.4, W / 2, H / 2));
      B('◀', t('বাঁয়ে দেখো', 'Look left'), () => step(-1, 0)); B('▲', t('ওপরে দেখো', 'Look up'), () => step(0, -1));
      B('▼', t('নিচে দেখো', 'Look down'), () => step(0, 1)); B('▶', t('ডানে দেখো', 'Look right'), () => step(1, 0));
      B('⟲', t('আগের মতো', 'Reset view'), () => { v.z = 1; v.x = v.y = 0; clamp(); });
      const box = cv.parentElement;
      if (box && box.requestFullscreen) B('⛶', t('পুরো পর্দায়', 'Full screen'), () => { if (document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen().then(() => { try { screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {}); } catch (e) {} }).catch(() => {}); });
    }
    // আঙুল/মাউস: টেনে সরানো, চিমটি/চাকা দিয়ে বড়-ছোট
    const P = new Map(); let pinch = 0;
    const loc = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    cv.addEventListener('pointerdown', e => { P.set(e.pointerId, loc(e)); if (P.size === 2) { const [a, b] = [...P.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } if (v.z > 1 || P.size === 2) { try { cv.setPointerCapture(e.pointerId); } catch (_) {} } });
    cv.addEventListener('pointermove', e => { if (!P.has(e.pointerId)) return; const p = loc(e), o = P.get(e.pointerId); P.set(e.pointerId, p);
      if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch > 0) zoomAt(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; }
      else if (v.z > 1) { v.x -= (p[0] - o[0]) / v.z; v.y -= (p[1] - o[1]) / v.z; clamp(); } });
    const up = e => { P.delete(e.pointerId); if (P.size < 2) pinch = 0; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', e => { if (!e.ctrlKey && v.z === 1) return; e.preventDefault(); const p = loc(e); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, p[0], p[1]); }, { passive: false });
    clamp();
    v.apply = (g, dpr) => g.setTransform(dpr * v.z, 0, 0, dpr * v.z, -v.x * dpr * v.z, -v.y * dpr * v.z);
    return v;
  }

  window.CvKit = { labels, view };
})();
