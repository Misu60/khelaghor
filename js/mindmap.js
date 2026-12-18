/*
 * mindmap.js — মাইন্ড ম্যাপ ইঞ্জিন (খেলাঘর ও HSK টাইপিং — দুই অ্যাপে একই ফাইল)
 *
 *  MindMap(host, opts) → { destroy(), open(tree, name), outline(text) }
 *  opts: {
 *    t(bn, en)      — চলতি ভাষায় লেখা বাছাই
 *    lang           — 'bn' | 'en'
 *    num(n)         — সংখ্যা দেখানো (বাংলা অঙ্ক বা ইংরেজি)
 *    store          — {get(k, d), set(k, v)} — ম্যাপ এই ডিভাইসেই সেভ থাকে
 *    templates      — [{ic, bn, en, make() → tree | null, ask?: {bn, en, ph, opts?() → [[মান, লেখা]]}}]  (ask থাকলে আগে লেখা বা তালিকা থেকে বাছাই চাওয়া হয়)
 *    guide          — অতিরিক্ত গাইড HTML (অ্যাপের নিজের ব্যবহার)
 *    say(text)      — শোনানো (ঐচ্ছিক)
 *    win(msg), good(msg), sound(name) — ঐচ্ছিক উৎসাহ/সাউন্ড
 *  }
 *  ম্যাপের গঠন: {t:'লেখা', e:'ইমোজি', c:'#রং', f:ভাঁজ?, dx, dy, k:[উপশাখা…]}
 *  ব্যবহারকারীর লেখা সবসময় textContent দিয়ে বসে — কোনো HTML চলে না। কিছুই ইন্টারনেটে যায় না।
 */
(function () {
  'use strict';
  const PAL = ['#e8590c', '#1c7ed6', '#2b8a3e', '#9c36b5', '#e03131', '#0c8599', '#f08c00', '#5f3dc4', '#c2255c', '#495057'];
  const EMO = ['⭐', '💡', '❓', '⚠️', '✅', '📌', '🔑', '❤️', '🌱', '☀️', '💧', '🔥', '⚡', '🧪', '🔢', '📐', '🌍', '🏛️', '📖', '✍️', '🎯', '⏰', '🧠', '🗣️', '👀', '🎵', '🐾', '🍎', '🚗', '💻', '🏠', '👨‍👩‍👧'];
  const NS = 'http://www.w3.org/2000/svg';
  const MAXN = 600, MAXD = 9, MAXT = 200;
  const FONT = '"Baloo Da 2","Noto Sans Bengali","Noto Sans SC",system-ui,sans-serif';
  const FS = d => (d === 0 ? 22 : d === 1 ? 17 : 15), MAXW = d => (d === 0 ? 230 : d === 1 ? 190 : 175);
  const GAP = 14, HG = d => (d === 0 ? 70 : 46);
  const DAYS = [1, 3, 7, 14, 30];
  let uid = 0, cssDone = false;

  const clean = (n, d = 0, cnt = { n: 0 }) => { // বাইরের JSON নিরাপদ করো
    if (!n || typeof n !== 'object' || cnt.n++ > MAXN) return null;
    const o = { t: String(n.t == null ? '' : n.t).slice(0, MAXT), k: [] };
    if (typeof n.e === 'string' && n.e.length <= 12) o.e = n.e;
    if (typeof n.c === 'string' && /^#[0-9a-f]{3,8}$/i.test(n.c)) o.c = n.c;
    if (n.f) o.f = 1;
    if (Number.isFinite(n.dx)) o.dx = Math.max(-3000, Math.min(3000, n.dx));
    if (Number.isFinite(n.dy)) o.dy = Math.max(-3000, Math.min(3000, n.dy));
    if (d < MAXD && Array.isArray(n.k)) n.k.forEach(c => { const x = clean(c, d + 1, cnt); if (x) o.k.push(x); });
    return o;
  };
  const strip = n => ({ t: n.t, ...(n.e ? { e: n.e } : {}), ...(n.c ? { c: n.c } : {}), ...(n.f ? { f: 1 } : {}), ...(n.dx ? { dx: Math.round(n.dx) } : {}), ...(n.dy ? { dy: Math.round(n.dy) } : {}), k: n.k.map(strip) });
  const ids = n => { n.i = ++uid; n.k.forEach(ids); return n; };
  const walk = (n, f, d = 0, p = null) => { f(n, d, p); n.k.forEach(c => walk(c, f, d + 1, n)); };

  // "লেখা থেকে ম্যাপ": প্রথম লাইন মূল বিষয়, ভেতরে সরানো লাইন উপশাখা। "বাংলা | English" লিখলে ভাষা অনুযায়ী একটা বাছে।
  function parseOutline(txt, lang) {
    const lines = String(txt).replace(/\t/g, '  ').split(/\r?\n/).filter(l => l.trim()).slice(0, MAXN);
    if (!lines.length) return null;
    const pick = s => { const p = s.split(' | '); return (p.length > 1 && lang === 'en' ? p[1] : p[0]).trim(); };
    const cl = l => pick(l.trim().replace(/^([-*•+]|\d+[.)])\s+/, '')).slice(0, MAXT);
    const ind = l => l.match(/^\s*/)[0].length;
    const root = { t: cl(lines[0]), k: [] }, st = [{ n: root, d: -1 }];
    for (const l of lines.slice(1)) {
      const d = ind(l), n = { t: cl(l), k: [] };
      while (st.length > 1 && st[st.length - 1].d >= d) st.pop();
      if (st.length > MAXD) continue;
      st[st.length - 1].n.k.push(n); st.push({ n, d });
    }
    return root;
  }
  const toOutline = n => { const out = []; walk(n, (x, d) => out.push('  '.repeat(d) + (x.e ? x.e + ' ' : '') + x.t)); return out.join('\n'); };

  function css() {
    if (cssDone) return; cssDone = true;
    const s = document.createElement('style');
    s.textContent = `.mm [hidden]{display:none!important}
.mm{--mmL:var(--line,#dee2e6);--mmM:var(--mute,#868e96)}
.mm .mmRow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}
.mm .mmRow select{font-size:16px;padding:6px 8px;border-radius:10px;border:2px solid var(--mmL);background:var(--bg,#fff);color:inherit;max-width:58vw}
.mm .mmB{min-height:42px;min-width:42px;padding:4px 10px;border-radius:12px;border:2px solid var(--mmL);background:var(--bg,#fff);color:inherit;font:inherit;font-size:16px;cursor:pointer}
.mm .mmB:hover{border-color:#1c7ed6}.mm .mmB.on{background:#1c7ed6;border-color:#1c7ed6;color:#fff}.mm .mmB:disabled{opacity:.4;cursor:default}
.mm .mmB.warn{border-color:#e03131;color:#e03131}
.mm .mmSeg{display:inline-flex;border:2px solid var(--mmL);border-radius:12px;overflow:hidden}.mm .mmSeg .mmB{border:0;border-radius:0}
.mm .mmStage{position:relative;height:min(64vh,620px);min-height:340px;border:2px solid var(--mmL);border-radius:16px;overflow:hidden;background:var(--paper,#f8f9fa);touch-action:none;outline:none}
.mm .mmStage:focus-visible{border-color:#1c7ed6}
.mm .mmStage.full{position:fixed;inset:0;z-index:999;height:auto;border-radius:0;border:0}
.mm .mmStage svg{width:100%;height:100%;display:block;cursor:grab;user-select:none;-webkit-user-select:none}
.mm .mmFloat{position:absolute;right:8px;bottom:8px;display:flex;flex-direction:column;gap:6px}
.mm .mmFloat .mmB{min-width:44px;background:var(--bg,#fff);box-shadow:0 2px 6px #0002}
.mm .mmEdit{display:flex;gap:6px;align-items:center;margin:6px 0}.mm .mmEdit input{flex:1;min-width:0;font-size:18px;padding:8px 12px;border-radius:12px;border:2px solid #1c7ed6;background:var(--bg,#fff);color:inherit}
.mm .mmPop{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border:2px solid var(--mmL);border-radius:14px;margin:6px 0;background:var(--bg,#fff)}
.mm .mmSw{width:38px;height:38px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px var(--mmL);cursor:pointer}
.mm .mmEm{font-size:24px;width:44px;height:44px;border-radius:10px;border:1px solid var(--mmL);background:var(--bg,#fff);cursor:pointer}
.mm .mmMsg{min-height:28px;color:var(--mmM);margin:6px 2px}.mm .mmMsg b{color:inherit}
.mm .mmPanel{border:2px solid var(--mmL);border-radius:16px;padding:12px;margin:8px 0;background:var(--bg,#fff)}
.mm .mmGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.mm .mmCard{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;padding:10px 12px;border-radius:14px;border:2px solid var(--mmL);background:var(--paper,#f8f9fa);color:inherit;font:inherit;cursor:pointer;min-height:64px}
.mm .mmCard:hover{border-color:#1c7ed6}.mm .mmCard .ic{font-size:24px}.mm .mmCard small{color:var(--mmM)}
.mm textarea{width:100%;box-sizing:border-box;font-size:16px;line-height:1.5;padding:10px;border-radius:12px;border:2px solid var(--mmL);background:var(--bg,#fff);color:inherit;font-family:inherit}
.mm .mmGuide h3{margin:14px 0 6px}.mm .mmGuide li{margin:4px 0}.mm .mmGuide .ex{background:var(--paper,#f8f9fa);border-radius:12px;padding:10px 12px;white-space:pre-wrap;font-family:inherit}
.mm .mmN{cursor:pointer}.mm .mmN text{pointer-events:none}
@media (prefers-reduced-motion:no-preference){.mm .mmN{transition:opacity .25s}}`;
    document.head.append(s);
  }

  function MindMap(host, o) {
    css();
    const T = o.t || ((b, e) => b), EN = o.lang === 'en', N = o.num || (n => String(n)), ST = o.store;
    const snd = n => { try { o.sound && o.sound(n); } catch (e) { /* সাউন্ড না থাকলে চুপ */ } };
    host.classList.add('mm');
    host.innerHTML = '';
    const el = (tag, at = {}, txt) => { const x = document.createElement(tag); for (const k in at) { if (k === 'on') continue; x.setAttribute(k, at[k]); } if (txt != null) x.textContent = txt; return x; };
    const btn = (txt, f, title, cls) => { const b = el('button', { class: 'mmB' + (cls ? ' ' + cls : ''), type: 'button' }, txt); if (title) { b.title = title; b.setAttribute('aria-label', title); } b.onclick = f; return b; };
    const sv = (tag, at, p) => { const x = document.createElementNS(NS, tag); for (const k in at) x.setAttribute(k, at[k]); if (p) p.append(x); return x; };

    // ---------- ম্যাপের তালিকা ----------
    let list = ST.get('mm_list', null);
    if (!Array.isArray(list)) list = [];
    let curId = ST.get('mm_cur', null), root = null, sel = null, mode = 'edit', undo = [], redo = [], editing = null, editOld = null;
    let view = { s: 1, x: 0, y: 0 }, recall = null, hideHow = 'deep';
    const meta = () => list.find(m => m.id === curId);
    const saveList = () => ST.set('mm_list', list);
    let saveT = 0;
    const save = () => { clearTimeout(saveT); saveT = setTimeout(saveNow, 250); };
    const saveNow = () => { clearTimeout(saveT); if (!root || !curId) return; ST.set('mm_' + curId, strip(root)); const m = meta(); if (m) { m.name = root.t.slice(0, 60); m.upd = Date.now(); saveList(); } fillSel(); };
    function newMap(tree) {
      saveNow();
      const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
      list.unshift({ id, name: tree.t.slice(0, 60), upd: Date.now(), rev: [] }); curId = id; ST.set('mm_cur', id);
      root = ids(clean(tree) || { t: '…', k: [] }); sel = root; undo = []; redo = []; saveNow(); exitRecall(); fit(); render(); setMode('edit');
    }
    function load(id) {
      const t = ST.get('mm_' + id, null), c = t && clean(t);
      if (!c) return false;
      saveNow(); curId = id; ST.set('mm_cur', id); root = ids(c); sel = root; undo = []; redo = []; exitRecall(); fit(); render(); return true;
    }

    // ---------- কাঠামো ----------
    const top = el('div', { class: 'mmRow' });
    const selBox = el('select', { class: 'bnKeep', 'data-keep-bn': '', 'aria-label': T('ম্যাপ বাছো', 'Choose a map') });
    selBox.onchange = () => { if (load(selBox.value)) { snd('click'); setMode(mode === 'guide' ? 'edit' : mode); } };
    let delArm = 0;
    const delMapB = btn('🗑️', () => {
      if (!delArm) { delArm = 1; delMapB.textContent = T('🗑️ আবার চাপো', '🗑️ Tap again'); delMapB.classList.add('warn'); setTimeout(() => { delArm = 0; delMapB.textContent = '🗑️'; delMapB.classList.remove('warn'); }, 2500); return; }
      delArm = 0; delMapB.textContent = '🗑️'; delMapB.classList.remove('warn');
      ST.set('mm_' + curId, null); list = list.filter(m => m.id !== curId); saveList(); root = null; curId = null;
      if (list.length) load(list[0].id); else newMap({ t: T('আমার বিষয়', 'My topic'), k: [] });
      fillSel(); msg(T('ম্যাপটা মুছে ফেলা হলো।', 'Map deleted.'));
    }, T('এই ম্যাপ মুছে ফেলো', 'Delete this map'));
    top.append(selBox, btn('➕ ' + T('নতুন', 'New'), () => panel('new'), T('নতুন ম্যাপ — টেমপ্লেট থেকে বা খালি', 'New map — from a template or blank')),
      btn('📥', () => panel('in'), T('লেখা বা ফাইল থেকে ম্যাপ বানাও', 'Make a map from text or a file')),
      btn('📤', () => panel('out'), T('ছবি/ফাইল হিসেবে রাখো', 'Save as picture or file')), delMapB);
    const modes = el('div', { class: 'mmSeg', role: 'tablist' });
    const MB = {};
    [['edit', '✏️ ' + T('বানাও', 'Build')], ['recall', '🙈 ' + T('মনে করো', 'Recall')], ['guide', '📖 ' + T('কীভাবে কাজে লাগাবে', 'How to use it')]].forEach(([k, s]) => { MB[k] = btn(s, () => setMode(k)); MB[k].setAttribute('role', 'tab'); modes.append(MB[k]); });
    const modeRow = el('div', { class: 'mmRow' }); modeRow.append(modes);
    const tools = el('div', { class: 'mmRow' });
    const editRow = el('div', { class: 'mmEdit', hidden: '' });
    const inp = el('input', { type: 'text', maxlength: String(MAXT), 'aria-label': T('শাখার লেখা', 'Branch text'), enterkeyhint: 'done' });
    editRow.append(inp, btn('✓', () => endEdit(true), T('ঠিক আছে', 'Done')), btn('✕', () => endEdit(false), T('বাতিল', 'Cancel')));
    const pop = el('div', { class: 'mmPop', hidden: '' });
    const stage = el('div', { class: 'mmStage bnKeep', 'data-keep-bn': '', tabindex: '0', 'aria-label': T('মাইন্ড ম্যাপ — শাখা বাছতে চাপো, সরাতে টানো', 'Mind map — tap a branch to select, drag to move') });
    const svg = sv('svg', { role: 'img' }, stage);
    const vp = sv('g', {}, svg), gL = sv('g', {}, vp), gN = sv('g', {}, vp);
    const mt = sv('text', { x: -9999, y: -9999, 'font-family': FONT, visibility: 'hidden' }, svg);
    const flo = el('div', { class: 'mmFloat' });
    flo.append(btn('➕', () => zoom(1.25), T('বড় করো', 'Zoom in')), btn('➖', () => zoom(0.8), T('ছোট করো', 'Zoom out')), btn('🎯', () => { const k = view.s; fit(); if (Math.abs(view.s - k) < 0.01) { layout(); const r = stage.getBoundingClientRect(), b = bbox(); view.s = Math.max(0.2, Math.min((r.width - 30) / b.w, (r.height - 30) / b.h)); view.x = r.width / 2 - (b.x + b.w / 2) * view.s; view.y = r.height / 2 - (b.y + b.h / 2) * view.s; } render(); }, T('মাঝে আনো / পুরোটা দেখাও', 'Centre / fit all')), btn('⛶', () => { stage.classList.toggle('full'); fit(); render(); }, T('পূর্ণ পর্দা', 'Full screen')));
    stage.append(flo);
    const msgBox = el('div', { class: 'mmMsg', 'aria-live': 'polite' });
    const pane = el('div', { class: 'mmPanel', hidden: '' });
    const guide = el('div', { class: 'mmPanel mmGuide', hidden: '' });
    host.append(top, modeRow, tools, editRow, pop, pane, stage, msgBox, guide);
    const msg = (s, html) => { if (html) { msgBox.innerHTML = ''; msgBox.append(...html); } else msgBox.textContent = s || ''; };

    function fillSel() {
      selBox.innerHTML = '';
      list.forEach(m => selBox.append(el('option', { value: m.id }, '🗺️ ' + (m.name || '…'))));
      if (curId) selBox.value = curId;
    }

    // ---------- লেআউট ----------
    const mcache = new Map();
    function tw(s, fs) {
      const k = fs + '|' + s; if (mcache.has(k)) return mcache.get(k);
      mt.setAttribute('font-size', fs); mt.textContent = s; let w = 0;
      try { w = mt.getComputedTextLength(); } catch (e) { w = 0; }
      if (w) mcache.set(k, w); else w = [...s].reduce((a, ch) => a + (ch.charCodeAt(0) > 0x2e80 ? 1 : 0.56), 0) * fs;
      return w;
    }
    function wrap(s, fs, max) {
      const out = []; let line = '';
      const toks = s.split(/(\s+)/).filter(x => x).flatMap(w => (tw(w, fs) > max ? [...w] : [w]));
      for (const tk of toks) { const nx = line + tk; if (line && tw(nx.trim(), fs) > max) { out.push(line.trim()); line = tk.trimStart(); } else line = nx; }
      if (line.trim() || !out.length) out.push(line.trim());
      return out.slice(0, 8);
    }
    function meas(n, d) {
      const fs = FS(d), s = (n.e ? n.e + ' ' : '') + (n.t || '…');
      n._fs = fs; n._ln = wrap(s, fs, MAXW(d));
      n._w = Math.max(d === 0 ? 120 : 56, Math.max(...n._ln.map(l => tw(l, fs))) + (d === 0 ? 36 : 26));
      n._h = n._ln.length * fs * 1.3 + (d === 0 ? 26 : 16);
    }
    const open = n => (n.f ? [] : n.k);
    function sub(n, d) { meas(n, d); const ks = open(n); if (!ks.length) return (n._sh = n._h); const s = ks.reduce((a, c) => a + sub(c, d + 1), 0) + GAP * (ks.length - 1); return (n._sh = Math.max(n._h, s)); }
    function place(n, x, y, side, d, col) {
      n._x = x + (d ? n.dx || 0 : 0); n._y = y + (d ? n.dy || 0 : 0); n._d = d; n._side = side; n._col = n.c || col;
      const ks = open(n), tot = ks.reduce((a, c) => a + c._sh, 0) + GAP * Math.max(0, ks.length - 1);
      let cy = n._y - tot / 2;
      ks.forEach(c => { place(c, n._x + side * (n._w / 2 + HG(d) + c._w / 2), cy + c._sh / 2, side, d + 1, n._col); cy += c._sh + GAP; });
    }
    function layout() {
      root._d = 0; sub(root, 0); root._x = 0; root._y = 0; root._side = 0; root._col = root.c || '#f08c00';
      const ks = open(root), total = ks.reduce((a, c) => a + c._sh, 0);
      const R = [], L = []; let acc = 0;
      ks.forEach((c, i) => { if (acc < total / 2 || i === 0) { R.push(c); acc += c._sh; } else L.push(c); });
      [[R, 1], [L, -1]].forEach(([arr, side]) => {
        const h = arr.reduce((a, c) => a + c._sh, 0) + GAP * 1.6 * Math.max(0, arr.length - 1); let cy = -h / 2;
        arr.forEach(c => { const col = c.c || PAL[ks.indexOf(c) % PAL.length]; place(c, side * (root._w / 2 + HG(0) + c._w / 2), cy + c._sh / 2, side, 1, col); cy += c._sh + GAP * 1.6; });
      });
    }
    function bbox() {
      let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
      vis(n => { a = Math.min(a, n._x - n._w / 2); c = Math.max(c, n._x + n._w / 2); b = Math.min(b, n._y - n._h / 2); d = Math.max(d, n._y + n._h / 2); });
      return { x: a, y: b, w: c - a, h: d - b };
    }
    const vis = (f, n = root, d = 0, p = null) => { f(n, d, p); open(n).forEach(c => vis(f, c, d + 1, n)); };

    // ---------- আঁকা ----------
    let raf = 0;
    const render = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };
    function draw() {
      if (!root) return;
      layout();
      gL.textContent = ''; gN.textContent = '';
      vis((n, d, p) => {
        if (p) {
          const s = n._side, x1 = p._x + s * (p._w / 2 - (d === 1 ? 8 : 2)), y1 = p._y, x2 = n._x - s * n._w / 2, y2 = n._y, mx = (x2 - x1) * 0.5;
          sv('path', { d: `M${x1},${y1} C${x1 + mx},${y1} ${x2 - mx},${y2} ${x2},${y2}`, fill: 'none', stroke: n._col, 'stroke-width': d === 1 ? 7 : d === 2 ? 4 : 2.5, 'stroke-linecap': 'round', opacity: n._hid ? 0.35 : 0.9 }, gL);
        }
        const g = sv('g', { class: 'mmN', 'data-i': n.i, transform: `translate(${n._x - n._w / 2},${n._y - n._h / 2})` }, gN);
        const hid = recall && n._hid, isSel = n === sel && mode !== 'guide';
        const fill = hid ? '#f1f3f5' : d === 0 ? '#fff3bf' : d === 1 ? n._col : '#ffffff', stroke = hid ? '#adb5bd' : d === 0 ? '#f08c00' : n._col;
        if (isSel) sv('rect', { x: -5, y: -5, width: n._w + 10, height: n._h + 10, rx: 16, fill: 'none', stroke: '#fab005', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, g);
        sv('rect', { width: n._w, height: n._h, rx: d === 0 ? 20 : d === 1 ? 14 : 10, fill, stroke, 'stroke-width': d === 0 ? 4 : 2.5, 'stroke-dasharray': hid ? '6 4' : '' }, g);
        const ink = hid ? '#868e96' : d === 1 ? '#ffffff' : '#212529';
        const lines = hid ? ['❓'] : n._ln, fs = n._fs, lh = fs * 1.3, y0 = n._h / 2 - ((lines.length - 1) * lh) / 2;
        const tx = sv('text', { x: n._w / 2, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': fs, 'font-family': FONT, 'font-weight': d < 2 ? 700 : 500, fill: ink }, g);
        lines.forEach((l, i) => { const ts = sv('tspan', { x: n._w / 2, y: y0 + i * lh }, tx); ts.textContent = l; });
        if (hid) sv('title', {}, g).textContent = T('চাপো — উত্তর দেখো', 'Tap to reveal');
        if (!recall && n.k.length && d > 0) { // ভাঁজ বোতাম
          const bx = n._side > 0 ? n._w + 12 : -12, fb = sv('g', { class: 'mmFold', 'data-f': n.i, transform: `translate(${bx},${n._h / 2})` }, g);
          sv('circle', { r: 11, fill: '#fff', stroke: n._col, 'stroke-width': 2 }, fb);
          const ft = sv('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': n.f ? 11 : 15, 'font-weight': 700, fill: n._col, 'font-family': FONT }, fb);
          ft.textContent = n.f ? '+' + N(count(n) - 1) : '−';
          sv('title', {}, fb).textContent = n.f ? T('খোলো', 'Expand') : T('ভাঁজ করো', 'Collapse');
        }
      });
      vp.setAttribute('transform', `translate(${view.x},${view.y}) scale(${view.s})`);
      svg.setAttribute('aria-label', T('মাইন্ড ম্যাপ: ', 'Mind map: ') + root.t);
      syncTools();
    }
    const count = n => 1 + n.k.reduce((a, c) => a + count(c), 0);
    function fit() {
      if (!root) return; layout();
      const r = stage.getBoundingClientRect(), W = r.width || 600, H = r.height || 400, b = bbox();
      const k = Math.min((W - 40) / (b.w || 1), (H - 40) / (b.h || 1));
      if (k >= 0.6) { view.s = Math.min(1.3, k); view.x = W / 2 - (b.x + b.w / 2) * view.s; view.y = H / 2 - (b.y + b.h / 2) * view.s; return; }
      // ফোনের সরু পর্দায় পুরোটা ঢোকাতে গেলে লেখা পড়া যায় না — তাই পড়ার মতো মাপে মূল বিষয় মাঝখানে রাখো, বাকিটা টেনে দেখো
      view.s = Math.max(0.6, Math.min((H - 40) / (b.h || 1), 0.8)); const fx = sel && sel._x != null ? sel : root;
      view.x = W / 2 - fx._x * view.s; view.y = H / 2 - (b.h < (H - 40) / view.s ? b.y + b.h / 2 : fx._y) * view.s;
    }
    function zoom(f, cx, cy) {
      const r = stage.getBoundingClientRect(); if (cx == null) { cx = r.width / 2; cy = r.height / 2; }
      const ns = Math.max(0.2, Math.min(3, view.s * f)); view.x = cx - (cx - view.x) * (ns / view.s); view.y = cy - (cy - view.y) * (ns / view.s); view.s = ns; render();
    }
    function show(n) { // বাছাই করা শাখা পর্দার বাইরে থাকলে সরিয়ে আনো
      if (!n || n._x == null) return; const r = stage.getBoundingClientRect(), sx = n._x * view.s + view.x, sy = n._y * view.s + view.y, m = 60;
      if (sx < m || sx > r.width - m) view.x += r.width / 2 - sx; if (sy < m || sy > r.height - m) view.y += r.height / 2 - sy;
    }

    // ---------- সম্পাদনা ----------
    const find = i => { let f = null; walk(root, n => { if (n.i === +i) f = n; }); return f; };
    const parent = n => { let f = null; walk(root, (x, d, p) => { if (x === n) f = p; }); return f; };
    const depth = n => { let f = 0; walk(root, (x, d) => { if (x === n) f = d; }); return f; };
    function snap() { undo.push(JSON.stringify(strip(root))); if (undo.length > 60) undo.shift(); redo = []; }
    function restore(s) { const keep = sel && pathOf(sel); root = ids(clean(JSON.parse(s))); sel = (keep && byPath(keep)) || root; save(); render(); }
    const pathOf = n => { const p = []; let x = n, q; while ((q = parent(x))) { p.unshift(q.k.indexOf(x)); x = q; } return p; };
    const byPath = p => p.reduce((n, i) => (n && n.k[i]) || null, root);
    function addChild(n) {
      n = n || sel || root; if (count(root) >= MAXN) return msg(T('ম্যাপ অনেক বড় হয়ে গেছে — নতুন ম্যাপ বানাও।', 'The map is too big — start a new one.'));
      if (depth(n) >= MAXD) return msg(T('এর চেয়ে গভীরে শাখা নয় — পাশে শাখা দাও।', 'No deeper branches — add a sibling instead.'));
      snap(); n.f = 0; const c = { i: ++uid, t: '', k: [] }; n.k.push(c); sel = c; snd('pop'); render(); requestAnimationFrame(() => { show(c); startEdit(c, true); });
    }
    function addSib() { const p = sel && parent(sel); if (!p) return addChild(root); snap(); const c = { i: ++uid, t: '', k: [] }; p.k.splice(p.k.indexOf(sel) + 1, 0, c); sel = c; snd('pop'); render(); requestAnimationFrame(() => { show(c); startEdit(c, true); }); }
    function del() {
      if (!sel || sel === root) return msg(T('মাঝখানের মূল বিষয় মোছা যায় না — লেখা বদলাতে ✏️ চাপো।', 'The central topic can’t be deleted — tap ✏️ to change it.'));
      const p = parent(sel); snap(); const i = p.k.indexOf(sel); p.k.splice(i, 1); sel = p.k[i] || p.k[i - 1] || p; snd('slide'); save(); render();
    }
    function startEdit(n, fresh) {
      if (mode !== 'edit') return; n = n || sel; if (!n) return; editing = n; editOld = fresh ? null : n.t;
      if (!fresh) snap();
      editRow.hidden = false; inp.value = n.t; inp.placeholder = T('এক-দুই শব্দের কীওয়ার্ড লেখো…', 'Type a keyword or two…');
      inp.focus({ preventScroll: true }); inp.select(); pop.hidden = true;
    }
    function endEdit(ok) {
      if (!editing) return; const n = editing; editing = null; editRow.hidden = true;
      if (!ok) { if (editOld == null) { const p = parent(n); if (p && !n.k.length) { p.k.splice(p.k.indexOf(n), 1); sel = p; } } else n.t = editOld; undo.pop(); }
      else { n.t = inp.value.trim().slice(0, MAXT); if (!n.t && n !== root) { const p = parent(n); if (p && !n.k.length) { p.k.splice(p.k.indexOf(n), 1); sel = p; } else n.t = '…'; } if (!n.t) n.t = T('মূল বিষয়', 'Main topic'); snd('click'); }
      save(); render(); stage.focus({ preventScroll: true });
    }
    inp.oninput = () => { if (editing) { editing.t = inp.value.slice(0, MAXT); mcache.size > 4000 && mcache.clear(); render(); } };
    inp.onkeydown = e => {
      if (e.key === 'Enter') { e.preventDefault(); const n = editing; endEdit(true); if (e.shiftKey && n) { sel = n; addSib(); } }
      else if (e.key === 'Escape') { e.preventDefault(); endEdit(false); }
      else if (e.key === 'Tab') { e.preventDefault(); const n = editing; endEdit(true); if (n && find(n.i)) addChild(n); }
    };
    function popColors() {
      if (!sel) return; pop.innerHTML = ''; pop.hidden = !pop.hidden || pop.dataset.k !== 'c'; pop.dataset.k = 'c'; if (pop.hidden) return;
      PAL.forEach(c => { const s = el('button', { class: 'mmSw', type: 'button', style: 'background:' + c, 'aria-label': c }); s.onclick = () => { snap(); sel.c = c; save(); render(); snd('click'); }; pop.append(s); });
      pop.append(btn(T('আগের রং', 'Default'), () => { snap(); delete sel.c; save(); render(); }));
    }
    function popEmoji() {
      if (!sel) return; pop.innerHTML = ''; pop.hidden = !pop.hidden || pop.dataset.k !== 'e'; pop.dataset.k = 'e'; if (pop.hidden) return;
      EMO.forEach(x => { const b = el('button', { class: 'mmEm', type: 'button' }, x); b.onclick = () => { snap(); sel.e = sel.e === x ? undefined : x; if (!sel.e) delete sel.e; save(); render(); snd('pop'); }; pop.append(b); });
      pop.append(btn(T('ছবি সরাও', 'Remove'), () => { snap(); delete sel.e; save(); render(); }));
    }
    const foldAll = f => { snap(); walk(root, (n, d) => { if (d > 0 && n.k.length) n.f = f ? 1 : 0; }); save(); fit(); render(); };
    const TB = {};
    function buildTools() {
      tools.innerHTML = '';
      if (mode === 'edit') {
        const add = (k, txt, f, tt) => { TB[k] = btn(txt, f, tt); tools.append(TB[k]); };
        add('child', '➕ ' + T('শাখা', 'Branch'), () => addChild(), T('বাছাই করা শাখার ভেতরে নতুন উপশাখা (Tab)', 'New sub-branch inside the selected one (Tab)'));
        add('sib', '↕ ' + T('পাশে', 'Sibling'), addSib, T('একই স্তরে নতুন শাখা (Enter)', 'New branch at the same level (Enter)'));
        add('edit', '✏️', () => startEdit(), T('লেখা বদলাও (F2)', 'Edit text (F2)'));
        add('col', '🎨', popColors, T('রং', 'Colour'));
        add('emo', '😀', popEmoji, T('ছোট ছবি (ইমোজি)', 'Little picture (emoji)'));
        add('del', '🗑️', del, T('শাখা মোছো (Delete)', 'Delete branch (Delete)'));
        add('undo', '↶', () => { if (!undo.length) return; redo.push(JSON.stringify(strip(root))); restore(undo.pop()); }, T('আগের অবস্থা (Ctrl+Z)', 'Undo (Ctrl+Z)'));
        add('redo', '↷', () => { if (!redo.length) return; undo.push(JSON.stringify(strip(root))); restore(redo.pop()); }, T('আবার করো (Ctrl+Y)', 'Redo (Ctrl+Y)'));
        add('fold', '▸', () => foldAll(true), T('সব শাখা ভাঁজ করো', 'Collapse all'));
        add('unfold', '▾', () => foldAll(false), T('সব খোলো', 'Expand all'));
        add('tidy', '⟲', () => { snap(); walk(root, n => { delete n.dx; delete n.dy; }); save(); fit(); render(); snd('whoosh'); }, T('টেনে সরানো বাদ দিয়ে আবার সাজাও', 'Tidy up the layout'));
        if (o.say) add('say', '🔊', () => { const n = sel || root; o.say(n.t); }, T('শোনো', 'Listen'));
      } else if (mode === 'recall') {
        const sg = el('div', { class: 'mmSeg' });
        [['deep', T('শুধু মূল শাখা দেখাও', 'Show main branches only')], ['all', T('সব লুকাও', 'Hide everything')], ['rand', T('এলোমেলো অর্ধেক', 'Random half')]].forEach(([k, s]) => { const b = btn(s, () => { hideHow = k; startRecall(); }); if (k === hideHow) b.classList.add('on'); sg.append(b); });
        tools.append(sg, btn('👀 ' + T('সব দেখাও', 'Show all'), () => { walk(root, n => { n._hid = false; }); finishRecall(true); render(); }));
        if (o.say) tools.append(btn('🔊', () => { const n = sel || root; if (!n._hid) o.say(n.t); }, T('শোনো', 'Listen')));
      }
    }
    function syncTools() {
      if (mode !== 'edit' || !TB.child) return;
      TB.del.disabled = !sel || sel === root; TB.undo.disabled = !undo.length; TB.redo.disabled = !redo.length;
      ['col', 'emo', 'edit', 'sib'].forEach(k => { TB[k].disabled = !sel; });
    }

    // ---------- মনে করো (সক্রিয় স্মরণ) ----------
    function startRecall() {
      if (!root) return;
      // ভাঁজ করা শাখা ভাঁজই থাকে — বড় ম্যাপ এক অংশ করে মনে করা যায়
      const leaves = []; walk(root, n => { delete n._hid; }); vis((n, d) => { n._hid = hideHow === 'all' ? d >= 1 : hideHow === 'deep' ? d >= 2 : false; if (d >= 1) leaves.push(n); });
      if (hideHow === 'rand') { const pick = leaves.sort(() => Math.random() - 0.5).slice(0, Math.max(1, Math.ceil(leaves.length / 2))); pick.forEach(n => vis(x => { x._hid = true; }, n)); }
      let tot = 0; vis(n => { if (n._hid) tot++; });
      if (!tot) { msg(T('লুকানোর মতো শাখা নেই — আগে “বানাও”-তে কয়েকটা শাখা যোগ করো।', 'Nothing to hide — add some branches in “Build” first.')); recall = null; render(); return; }
      recall = { tot, ok: 0, seen: 0, wait: null }; sel = null; buildTools(); fit(); render();
      msg(T(`${N(tot)}টা শাখা লুকানো। আগে মনে মনে (বা জোরে) বলো ওখানে কী ছিল, তারপর ❓ চাপো।`, `${N(tot)} branches hidden. First say (in your head or aloud) what was there, then tap ❓.`) + (anyFold() ? T(' ভাঁজ করা শাখা বাদ — সেগুলো “বানাও”-তে খুলে নিলে সেগুলোও আসবে।', ' Folded branches are left out — unfold them in “Build” to include them.') : ''));
    }
    const anyFold = () => { let f = 0; walk(root, (n, d) => { if (d && n.f && n.k.length) f = 1; }); return f; };
    function reveal(n) {
      if (!recall) return;
      if (recall.wait) return msg(T('আগে বলো — আগেরটা মনে ছিল কি না।', 'First say whether you remembered the previous one.'));
      const p = parent(n); if (p && p._hid) { snd('bad'); return msg(T('আগে ওপরের শাখাটা খোলো।', 'Open the branch above it first.')); }
      n._hid = false; recall.wait = n; sel = n; snd('magic'); render();
      const y = btn('✅ ' + T('মনে ছিল', 'I remembered'), () => grade(true)), no = btn('❌ ' + T('মনে ছিল না', 'I forgot'), () => grade(false));
      const b = el('b', {}, (n.e ? n.e + ' ' : '') + n.t); msg('', [b, document.createTextNode(' — '), y, document.createTextNode(' '), no]);
    }
    function grade(ok) {
      if (!recall || !recall.wait) return; const n = recall.wait; recall.wait = null; recall.seen++; if (ok) recall.ok++; else n._miss = 1;
      snd(ok ? 'good' : 'bad');
      const left = recall.tot - recall.seen;
      if (!left) return finishRecall(false);
      msg(T(`মনে ছিল ${N(recall.ok)}/${N(recall.seen)} · বাকি ${N(left)}টা`, `Remembered ${N(recall.ok)}/${N(recall.seen)} · ${N(left)} left`));
    }
    function finishRecall(skipped) {
      if (!recall) return; const r = recall; recall = null; buildTools();
      if (skipped || !r.seen) { msg(''); render(); return; }
      const m = meta(); if (m) { m.rev = (m.rev || []).concat([{ d: Date.now(), ok: r.ok, tot: r.seen }]).slice(-20); saveList(); }
      const nrev = m ? m.rev.length : 1, gap = DAYS[Math.min(nrev - 1, DAYS.length - 1)], pct = Math.round((r.ok / r.seen) * 100);
      const nd = new Date(Date.now() + gap * 864e5).toLocaleDateString(EN ? 'en-GB' : 'bn-BD', { day: 'numeric', month: 'long' });
      const missed = []; walk(root, n => { if (n._miss) missed.push(n.t); delete n._miss; delete n._hid; });
      const s = T(`শেষ! মনে ছিল ${N(r.ok)}/${N(r.seen)} (${N(pct)}%)। পরের রিভিশন: ${N(gap)} দিন পর, ${nd}।`, `Done! You remembered ${N(r.ok)}/${N(r.seen)} (${pct}%). Next revision: in ${gap} day${gap > 1 ? 's' : ''}, ${nd}.`)
        + (missed.length ? T(' ভুলে যাওয়া: ', ' Forgot: ') + missed.slice(0, 8).join(', ') + T(' — এগুলোতে রং বা ছবি দিয়ে আবার দেখো।', ' — give these a colour or picture and look again.') : '');
      msg(s); if (pct >= 80) o.win && o.win(T('দারুণ স্মৃতি!', 'Great memory!')); render();
    }
    function exitRecall() { recall = null; root && walk(root, n => { delete n._hid; delete n._miss; }); }

    // ---------- মোড ও প্যানেল ----------
    function setMode(m) {
      if (editing) endEdit(true);
      if (mode === 'recall' && m !== 'recall') { exitRecall(); msg(''); }
      mode = m; Object.keys(MB).forEach(k => { MB[k].classList.toggle('on', k === m); MB[k].setAttribute('aria-selected', k === m); });
      pop.hidden = true; pane.hidden = true;
      guide.hidden = m !== 'guide'; stage.hidden = m === 'guide'; tools.hidden = m === 'guide';
      if (m === 'guide') fillGuide();
      buildTools();
      if (m === 'recall') startRecall();
      else if (m === 'edit') { const rv = meta() && meta().rev && meta().rev.slice(-1)[0]; msg(rv ? T(`শেষ রিভিশন: ${new Date(rv.d).toLocaleDateString('bn-BD')} — মনে ছিল ${N(rv.ok)}/${N(rv.tot)}`, `Last revision: ${new Date(rv.d).toLocaleDateString('en-GB')} — remembered ${rv.ok}/${rv.tot}`) : T('শাখায় চাপো বাছতে, দুবার চাপো লিখতে, টেনে সরাও। ফাঁকা জায়গা টেনে পুরো ম্যাপ সরাও।', 'Tap a branch to select, double-tap to type, drag to move. Drag empty space to move the whole map.')); }
      render();
    }
    function panel(k) {
      if (editing) endEdit(true);
      if (!pane.hidden && pane.dataset.k === k) { pane.hidden = true; return; }
      pane.dataset.k = k; pane.hidden = false; pane.innerHTML = '';
      if (k === 'new') {
        pane.append(el('b', {}, T('কী দিয়ে শুরু করবে?', 'How do you want to start?')));
        const g = el('div', { class: 'mmGrid', style: 'margin-top:8px' });
        const all = [{ ic: '⬜', bn: 'খালি ম্যাপ', en: 'Blank map', make: () => ({ t: T('আমার বিষয়', 'My topic'), k: [] }) }].concat(o.templates || []);
        all.forEach(tp => {
          const c = el('button', { class: 'mmCard', type: 'button' }); c.append(el('span', { class: 'ic' }, tp.ic), el('b', {}, T(tp.bn, tp.en)));
          if (tp.sub) c.append(el('small', {}, T(tp.sub[0], tp.sub[1])));
          c.onclick = () => {
            if (tp.ask) {
              pane.innerHTML = ''; const f = tp.ask.opts ? el('select', { style: 'font-size:18px;padding:8px 10px;border-radius:12px;border:2px solid #1c7ed6;max-width:80vw' }) : el('input', { type: 'text', placeholder: tp.ask.ph || '', style: 'font-size:20px;padding:8px 12px;border-radius:12px;border:2px solid #1c7ed6;width:min(320px,70vw)' });
              if (tp.ask.opts) tp.ask.opts().forEach(([v, l]) => f.append(el('option', { value: v }, l)));
              const go = () => { const tr = tp.make(f.value.trim()); if (!tr) { snd('bad'); return msg(T(tp.ask.no || 'পাওয়া গেল না — অন্য কিছু লেখো।', tp.ask.noEn || 'Nothing found — try something else.')); } pane.hidden = true; newMap(tr); msg(T('নতুন ম্যাপ তৈরি! এবার নিজের মতো শাখা যোগ করো।', 'New map ready! Now add your own branches.')); };
              f.onkeydown = e => { if (e.key === 'Enter') go(); };
              pane.append(el('b', {}, T(tp.ask.bn, tp.ask.en)), el('div', { class: 'mmRow' })); pane.lastChild.append(f, btn('✓ ' + T('বানাও', 'Make'), go)); f.focus(); return;
            }
            const tr = tp.make(); if (!tr) return; pane.hidden = true; newMap(tr); snd('magic');
            msg(T('টেমপ্লেট থেকে ম্যাপ তৈরি — এটা নিজের মতো বদলাও, শাখা যোগ করো। নিজে বানালেই সবচেয়ে বেশি মনে থাকে।', 'Map made from the template — change it, add branches. Building it yourself is what makes it stick.'));
          };
          g.append(c);
        });
        pane.append(g);
      } else if (k === 'in') {
        const ta = el('textarea', { rows: '9', placeholder: T('উদাহরণ:\nসালোকসংশ্লেষণ\n  কী লাগে\n    আলো\n    পানি\n  কী তৈরি হয়\n    গ্লুকোজ', 'Example:\nPhotosynthesis\n  What it needs\n    Light\n    Water\n  What it makes\n    Glucose') });
        const file = el('input', { type: 'file', accept: '.json,.txt,.md,application/json,text/plain', hidden: '' });
        file.onchange = () => { const f = file.files[0]; if (!f || f.size > 400000) return; const r = new FileReader(); r.onload = () => { let tr = null; try { const j = JSON.parse(r.result); tr = clean(j.map || j); } catch (e) { tr = parseOutline(r.result, o.lang); } if (tr && tr.t) { pane.hidden = true; newMap(tr); msg(T('ফাইল থেকে ম্যাপ খোলা হলো।', 'Map opened from the file.')); } else msg(T('এই ফাইল পড়া গেল না।', 'Couldn’t read this file.')); }; r.readAsText(f); };
        pane.append(el('b', {}, T('লেখা থেকে ম্যাপ', 'Map from text')), el('p', { style: 'margin:4px 0' }, T('প্রথম লাইনে মূল বিষয়। তার নিচে প্রতিটা শাখা লেখো — উপশাখা হলে লাইনের শুরুতে ২টা স্পেস বেশি দাও। ক্লাসের নোট বা বইয়ের সূচিপত্র এভাবে লিখলেই ম্যাপ হয়ে যাবে।', 'First line = main topic. Write each branch below it — for a sub-branch add 2 more spaces at the start. Class notes or a table of contents written like this become a map.')), ta);
        const r = el('div', { class: 'mmRow' });
        r.append(btn('🗺️ ' + T('ম্যাপ বানাও', 'Make map'), () => { const tr = parseOutline(ta.value, o.lang); if (!tr || !tr.t) { snd('bad'); return msg(T('আগে কিছু লেখো।', 'Write something first.')); } pane.hidden = true; newMap(tr); snd('magic'); msg(T(`${N(count(root))}টা শাখার ম্যাপ তৈরি!`, `Map with ${count(root)} branches made!`)); }, null, 'on'),
          btn('📂 ' + T('ফাইল খোলো (.json/.txt)', 'Open file (.json/.txt)'), () => file.click()), file);
        pane.append(r);
      } else if (k === 'out') {
        const name = (root.t || 'mindmap').replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 40).trim() || 'mindmap';
        const r = el('div', { class: 'mmRow' });
        r.append(btn('🖼️ ' + T('ছবি (PNG)', 'Picture (PNG)'), () => png(name)),
          btn('💾 ' + T('ফাইল (JSON)', 'File (JSON)'), () => dl(new Blob([JSON.stringify({ app: 'mindmap', v: 1, map: strip(root) }, null, 1)], { type: 'application/json' }), name + '.json')),
          btn('📋 ' + T('লেখা হিসেবে কপি', 'Copy as text'), () => copy(toOutline(root))),
          btn('🖨️ ' + T('প্রিন্ট', 'Print'), () => png(name, true)));
        pane.append(el('b', {}, T('ম্যাপ রাখো বা কাউকে দাও', 'Keep or share the map')), el('p', { style: 'margin:4px 0' }, T('ম্যাপ এই ডিভাইসেই সেভ থাকে। অন্য ফোনে নিতে JSON ফাইল রাখো, তারপর সেখানে 📥 দিয়ে খোলো। “লেখা হিসেবে কপি” করে খাতায় বা নোটে রাখতে পারো।', 'Maps are saved on this device only. To move one to another phone, save the JSON file and open it there with 📥. “Copy as text” lets you paste it into notes.')), r);
      }
    }
    function dl(blob, name) { const a = el('a', { download: name, href: URL.createObjectURL(blob) }); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); msg(T('নামানো হচ্ছে: ', 'Downloading: ') + name); }
    function copy(s) {
      const done = () => msg(T('কপি হয়েছে — যেখানে খুশি পেস্ট করো।', 'Copied — paste it anywhere.'));
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, fb); else fb();
      function fb() { const t = el('textarea'); t.value = s; document.body.append(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) { msg(s); } t.remove(); }
    }
    function png(name, print) {
      layout(); const b = bbox(), pad = 30, W = Math.ceil(b.w + pad * 2), H = Math.ceil(b.h + pad * 2);
      const s = `<svg xmlns="${NS}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="#ffffff"/><g transform="translate(${pad - b.x},${pad - b.y})">${gL.innerHTML}${gN.innerHTML.replace(/<g class="mmFold"[\s\S]*?<\/g>/g, '')}</g></svg>`;
      const img = new Image(), url = URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' }));
      img.onload = () => {
        const k = Math.min(2, 4000 / Math.max(W, H)), c = document.createElement('canvas'); c.width = W * k; c.height = H * k;
        const x = c.getContext('2d'); x.scale(k, k); x.drawImage(img, 0, 0); URL.revokeObjectURL(url);
        if (print) { const w = window.open(''); if (!w) return msg(T('প্রিন্টের জানালা খোলা গেল না — আগে ছবি নামিয়ে প্রিন্ট করো।', 'Couldn’t open a print window — download the picture and print it.')); const im = w.document.createElement('img'); im.src = c.toDataURL('image/png'); im.style.maxWidth = '100%'; w.document.body.append(im); im.onload = () => w.print(); return; }
        c.toBlob(bl => bl && dl(bl, name + '.png'), 'image/png');
      };
      img.onerror = () => { URL.revokeObjectURL(url); msg(T('ছবি বানানো গেল না।', 'Couldn’t make the picture.')); };
      img.src = url;
    }
    function fillGuide() {
      guide.innerHTML = o.guideHTML || '';
      const g = el('div'); g.innerHTML = GUIDE(T); guide.prepend(g);
      guide.querySelectorAll('[data-mm-try]').forEach(b => { b.onclick = () => { const tp = (o.templates || []).find(t => t.id === b.dataset.mmTry); if (tp && tp.make) { newMap(tp.make()); setMode('edit'); } else panel('new'); }; });
      const go = btn('✏️ ' + T('এখনই একটা বানাও', 'Make one now'), () => { setMode('edit'); panel('new'); }, null, 'on'); guide.append(go);
    }

    // ---------- টাচ, মাউস, কিবোর্ড ----------
    const P = new Map(); let st = null, pinch = null, lastTap = { i: 0, t: 0 };
    const xy = e => { const r = svg.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    svg.addEventListener('pointerdown', e => {
      if (e.button > 0) return; svg.setPointerCapture(e.pointerId); P.set(e.pointerId, xy(e));
      if (P.size === 2) { const [a, b] = [...P.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: view.s, x: view.x, y: view.y, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 }; st = null; return; }
      const fe = e.target.closest && e.target.closest('[data-f]'), ne = e.target.closest && e.target.closest('[data-i]'), n = ne && find(ne.dataset.i);
      const p = xy(e); st = { p, n, fold: fe && find(fe.dataset.f), moved: false, vx: view.x, vy: view.y, dx: n ? n.dx || 0 : 0, dy: n ? n.dy || 0 : 0, snapped: false };
      svg.style.cursor = 'grabbing';
    });
    svg.addEventListener('pointermove', e => {
      if (!P.has(e.pointerId)) return; P.set(e.pointerId, xy(e));
      if (pinch && P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a.x - b.x, a.y - b.y), ns = Math.max(0.2, Math.min(3, pinch.s * d / (pinch.d || 1))); view.s = ns; view.x = pinch.cx - (pinch.cx - pinch.x) * (ns / pinch.s); view.y = pinch.cy - (pinch.cy - pinch.y) * (ns / pinch.s); render(); return; }
      if (!st) return; const q = xy(e), ddx = q.x - st.p.x, ddy = q.y - st.p.y;
      if (!st.moved && Math.hypot(ddx, ddy) < 6) return; st.moved = true;
      if (st.n && st.n !== root && mode === 'edit' && !st.fold) { if (!st.snapped) { snap(); st.snapped = true; } st.n.dx = st.dx + ddx / view.s; st.n.dy = st.dy + ddy / view.s; render(); }
      else { view.x = st.vx + ddx; view.y = st.vy + ddy; render(); }
    });
    const up = e => {
      if (!P.has(e.pointerId)) return; P.delete(e.pointerId); svg.style.cursor = '';
      if (pinch) { if (P.size < 2) pinch = null; return; }
      const s = st; st = null; if (!s) return;
      if (s.moved) { if (s.snapped) save(); return; }
      if (s.fold && !recall) { s.fold.f = s.fold.f ? 0 : 1; snd('slide'); save(); render(); return; }
      if (!s.n) { if (mode === 'edit') { sel = null; pop.hidden = true; render(); } return; }
      if (mode === 'recall') { if (s.n._hid) reveal(s.n); else { sel = s.n; render(); } return; }
      const now = Date.now(), dbl = lastTap.i === s.n.i && now - lastTap.t < 380; lastTap = { i: s.n.i, t: now };
      sel = s.n; snd('tick'); render(); if (dbl && mode === 'edit') startEdit(s.n);
    };
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    svg.addEventListener('wheel', e => { e.preventDefault(); const p = xy(e); if (e.ctrlKey || Math.abs(e.deltaY) > Math.abs(e.deltaX)) zoom(e.deltaY < 0 ? 1.12 : 0.89, p.x, p.y); else { view.x -= e.deltaX; render(); } }, { passive: false });
    stage.addEventListener('keydown', e => {
      if (editing || e.target !== stage) return;
      if (e.key === 'Escape' && stage.classList.contains('full')) { stage.classList.remove('full'); fit(); render(); return; }
      if (mode !== 'edit') return;
      const k = e.key, ctrl = e.ctrlKey || e.metaKey;
      if (ctrl && k.toLowerCase() === 'z') { e.preventDefault(); (e.shiftKey ? TB.redo : TB.undo).click(); return; }
      if (ctrl && k.toLowerCase() === 'y') { e.preventDefault(); TB.redo.click(); return; }
      if (!sel) { if (/^Arrow/.test(k)) { sel = root; render(); e.preventDefault(); } return; }
      const p = parent(sel);
      if (k === 'Tab') { e.preventDefault(); addChild(); }
      else if (k === 'Enter') { e.preventDefault(); addSib(); }
      else if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); del(); }
      else if (k === 'F2' || k === ' ') { e.preventDefault(); startEdit(); }
      else if (k === 'ArrowUp' || k === 'ArrowDown') { e.preventDefault(); if (p) { const i = p.k.indexOf(sel) + (k === 'ArrowUp' ? -1 : 1); if (p.k[i]) sel = p.k[i]; } render(); }
      else if (k === 'ArrowLeft' || k === 'ArrowRight') {
        e.preventDefault(); const out = (k === 'ArrowRight') === ((sel._side || 1) > 0);
        if (sel === root) { const ks = open(root).filter(c => c._side === (k === 'ArrowRight' ? 1 : -1)); if (ks[0]) sel = ks[0]; }
        else if (out) { if (open(sel)[0]) sel = open(sel)[0]; } else if (p) sel = p;
        render(); requestAnimationFrame(() => show(sel));
      } else if (k.length === 1 && !ctrl && !e.altKey) { e.preventDefault(); startEdit(); inp.value = k; render(); }
    });
    const onResize = () => render();
    addEventListener('resize', onResize);
    const onFs = e => { if (e.key === 'Escape' && stage.classList.contains('full')) { stage.classList.remove('full'); fit(); render(); } };
    addEventListener('keydown', onFs);

    // ---------- শুরু ----------
    if (!(curId && load(curId)) && !(list[0] && load(list[0].id))) {
      const first = (o.templates || []).find(t => t.first);
      newMap(first ? first.make() : { t: T('আমার বিষয়', 'My topic'), k: [] });
    }
    fillSel(); setMode('edit');
    requestAnimationFrame(() => { fit(); render(); });

    return {
      destroy() { saveNow(); removeEventListener('resize', onResize); removeEventListener('keydown', onFs); cancelAnimationFrame(raf); },
      open(tree) { const c = clean(tree); if (c) { newMap(c); setMode('edit'); } },
      refresh() { fit(); render(); },
      outline: txt => parseOutline(txt, o.lang)
    };
  }

  // ---------- গাইড: পড়াশোনায় মাইন্ড ম্যাপ কীভাবে কাজে লাগাবে ----------
  function GUIDE(T) {
    return T(`<h2 style="margin-top:0">🧠 পড়াশোনায় মাইন্ড ম্যাপ</h2>
<p>মাইন্ড ম্যাপ হলো এক পাতায় একটা বিষয়ের পুরো ছবি — মাঝখানে মূল বিষয়, চারপাশে শাখা, শাখা থেকে উপশাখা। লম্বা নোটের বদলে ছোট কীওয়ার্ড, রং আর ছবি দিয়ে দেখায় কোন তথ্যের সাথে কোনটার সম্পর্ক। ১৯৭০-এর দশকে টনি বুজান এটা জনপ্রিয় করেন; গাছের ডালপালার মতো নোট আঁকার চল অবশ্য আরও পুরোনো।</p>
<h3>✏️ কীভাবে বানাবে — ৭ ধাপ</h3>
<ol><li><b>মাঝখানে মূল বিষয়</b> — অধ্যায়ের নাম, সাথে একটা ছোট ছবি/ইমোজি।</li>
<li><b>প্রধান শাখা = বড় ভাগ</b> — বইয়ের হেডিংগুলো, বা “কী, কেন, কীভাবে, উদাহরণ”। সাধারণত ৩–৭টা।</li>
<li><b>প্রতিটা শাখায় এক-দুই শব্দ</b> — পুরো বাক্য নয়। কীওয়ার্ড লিখতে গিয়েই মাথায় সারাংশ তৈরি হয়।</li>
<li><b>আলাদা শাখা, আলাদা রং</b> — এখানে রং নিজে থেকেই বসে; 🎨 দিয়ে বদলাতে পারো।</li>
<li><b>ছোট ছবি</b> — 😀 দিয়ে ইমোজি। ছবি মনে রাখা শব্দের চেয়ে সহজ।</li>
<li><b>বই বন্ধ করে নিজে বানাও</b> — তারপর বই খুলে মিলিয়ে যা বাদ পড়েছে যোগ করো। অন্যের বানানো ম্যাপ শুধু দেখলে লাভ কম।</li>
<li><b>“🙈 মনে করো” দিয়ে রিভিশন</b> — শাখা লুকিয়ে নিজেকে পরীক্ষা করো: ১ দিন, ৩ দিন, ৭ দিন, ১৪ দিন পর।</li></ol>
<h3>📚 পড়াশোনায় কোথায় কাজে লাগে</h3>
<ul><li><b>নতুন অধ্যায় শুরুর আগে</b> — শুধু হেডিং দিয়ে ছোট ম্যাপ: কী কী শিখব তার মানচিত্র। পড়ার সময় ফাঁকা শাখা ভরাও।</li>
<li><b>ক্লাসে নোট</b> — শিক্ষক যা বলেন তার কীওয়ার্ড শাখায় শাখায়। পরে “📥 লেখা থেকে ম্যাপ” দিয়ে খাতার তালিকা ম্যাপ বানাও।</li>
<li><b>পরীক্ষার আগে রিভিশন</b> — পুরো অধ্যায় এক পাতায়; “মনে করো” মোডে ১০ মিনিটে নিজেকে যাচাই।</li>
<li><b>রচনা/বড় প্রশ্নের উত্তর পরিকল্পনা</b> — ভূমিকা, পয়েন্ট, উদাহরণ, উপসংহার আগে ম্যাপে সাজাও, তারপর লেখো।</li>
<li><b>অধ্যায়ের মধ্যে সংযোগ</b> — যেমন “শক্তি” মাঝখানে রেখে পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞানের শাখা।</li>
<li><b>দলে পড়া</b> — বন্ধুরা মিলে একটা ম্যাপ; প্রত্যেকে একটা শাখা বোঝাবে।</li></ul>
<h3>🙈 সবচেয়ে কাজের অভ্যাস: বানাও → লুকাও → মনে করো</h3>
<p>গবেষণা বলে, শুধু সুন্দর ম্যাপ বানানো বা বারবার পড়ার চেয়ে <b>বই বন্ধ করে মনে করার চেষ্টা</b> (সক্রিয় স্মরণ) বেশি কাজ করে। তাই এখানে “মনে করো” মোড আছে: শাখা লুকানো থাকে, আগে মনে মনে বলো, তারপর ❓ চেপে মিলাও আর সৎভাবে ✅/❌ দাও। শেষে পরের রিভিশনের তারিখ বলে দেয়।</p>
<div class="ex">একটা ১৫ মিনিটের রুটিন:
৫ মিনিট — বই দেখে বা নোট থেকে ম্যাপ
৫ মিনিট — “মনে করো”-তে নিজেকে পরীক্ষা
৫ মিনিট — যা ভুলেছ তাতে রং/ছবি/উদাহরণ যোগ</div>
<h3>⚠️ যেসব ভুল এড়াবে</h3>
<ul><li>শাখায় লম্বা বাক্য লেখা — তখন এটা আর ম্যাপ থাকে না, সাধারণ নোট হয়ে যায়।</li>
<li>সাজসজ্জায় বেশি সময় — রং আর ছবি সাহায্য করে, কিন্তু আসল কাজ মনে করা।</li>
<li>সব বিষয়ে জোর করে ম্যাপ — অঙ্কের ধাপে ধাপে সমাধান বা ভাষার উচ্চারণ অনুশীলনেই শিখতে হয়; সূত্রগুলোর সম্পর্ক বোঝাতে ম্যাপ ভালো।</li>
<li>একবার বানিয়ে ফেলে রাখা — রিভিশন না করলে ভুলে যাবে।</li></ul>
<h3>🔬 গবেষণা কী বলে</h3>
<ul><li>কনসেপ্ট/নলেজ ম্যাপ নিয়ে অনেক গবেষণার সমন্বিত বিশ্লেষণে (Nesbit ও Adesope, ২০০৬) দেখা গেছে, ম্যাপ দিয়ে শেখা সাধারণত শুধু লেখা পড়া বা তালিকার চেয়ে কিছুটা ভালো ফল দেয় — বিশেষ করে যখন শিক্ষার্থী নিজে বানায়।</li>
<li>Karpicke ও Blunt (২০১১)-এর পরীক্ষায় বই দেখে কনসেপ্ট ম্যাপ বানানোর চেয়ে বই বন্ধ করে মনে করার অনুশীলনে বেশি শেখা হয়েছিল। তাই ম্যাপ আর “মনে করো” একসাথে সবচেয়ে ভালো।</li>
<li>অর্থাৎ মাইন্ড ম্যাপ জাদু নয় — একটা ভালো উপায় তথ্য সাজানোর আর রিভিশনের; মূল লাভ আসে নিজে ভাবা আর নিজেকে পরীক্ষা করা থেকে।</li></ul>
<h3>⌨️ ছোট কৌশল</h3>
<ul><li>শাখায় দুবার চাপো = লেখো · টেনে সরাও · ফাঁকা জায়গা টানলে পুরো ম্যাপ সরে · দুই আঙুলে ছোট-বড়।</li>
<li>কিবোর্ডে: Tab = উপশাখা, Enter = পাশে শাখা, F2 = লেখো, Delete = মোছো, তীরচিহ্ন = বাছাই বদলাও, Ctrl+Z = আগের অবস্থা।</li>
<li>শাখার পাশের ⊖/+ চাপলে ভাঁজ হয় — বড় ম্যাপ গুছিয়ে রাখতে।</li>
<li>ম্যাপ এই ডিভাইসেই সেভ থাকে; 📤 দিয়ে ছবি বা ফাইল হিসেবে রাখো।</li></ul>`,
    `<h2 style="margin-top:0">🧠 Mind maps for studying</h2>
<p>A mind map puts a whole topic on one page — the main topic in the middle, branches around it, sub-branches off the branches. Instead of long notes it uses short keywords, colours and pictures to show how ideas connect. Tony Buzan made it popular in the 1970s, though tree-like notes are much older.</p>
<h3>✏️ How to make one — 7 steps</h3>
<ol><li><b>Main topic in the middle</b> — the chapter name, with a small picture/emoji.</li>
<li><b>Main branches = big parts</b> — the book’s headings, or “what, why, how, examples”. Usually 3–7.</li>
<li><b>One or two words per branch</b> — not full sentences. Choosing keywords makes your brain summarise.</li>
<li><b>Different branch, different colour</b> — colours are set for you here; change them with 🎨.</li>
<li><b>Little pictures</b> — add emoji with 😀. Pictures are easier to remember than words.</li>
<li><b>Close the book and build it yourself</b> — then open the book, compare and add what you missed. Just looking at someone else’s map helps far less.</li>
<li><b>Revise with “🙈 Recall”</b> — hide branches and test yourself after 1, 3, 7 and 14 days.</li></ol>
<h3>📚 Where it helps in studying</h3>
<ul><li><b>Before a new chapter</b> — a small map of just the headings: a map of what you’ll learn. Fill the empty branches as you read.</li>
<li><b>Notes in class</b> — the teacher’s keywords, branch by branch. Later turn a list in your notebook into a map with “📥 Map from text”.</li>
<li><b>Revision before exams</b> — a whole chapter on one page; test yourself in 10 minutes with “Recall”.</li>
<li><b>Planning an essay or long answer</b> — arrange introduction, points, examples and conclusion first, then write.</li>
<li><b>Linking chapters</b> — e.g. “Energy” in the middle with physics, chemistry and biology branches.</li>
<li><b>Group study</b> — build one map together; each friend explains one branch.</li></ul>
<h3>🙈 The most useful habit: build → hide → recall</h3>
<p>Research shows that <b>trying to remember with the book closed</b> (active recall) works better than just making pretty maps or re-reading. That’s why there is a “Recall” mode: branches are hidden, you say the answer first, then tap ❓ to check and honestly press ✅/❌. At the end it tells you when to revise next.</p>
<div class="ex">A 15-minute routine:
5 min — make the map from the book or your notes
5 min — test yourself in “Recall”
5 min — add colour/pictures/examples to what you forgot</div>
<h3>⚠️ Mistakes to avoid</h3>
<ul><li>Long sentences on branches — then it’s just ordinary notes, not a map.</li>
<li>Too much time decorating — colour and pictures help, but remembering is the real work.</li>
<li>Forcing a map onto everything — step-by-step maths or pronunciation need practice; maps are good for how formulas and ideas connect.</li>
<li>Making it once and never looking again — without revision you’ll forget.</li></ul>
<h3>🔬 What research says</h3>
<ul><li>A meta-analysis of many studies on concept and knowledge maps (Nesbit and Adesope, 2006) found that learning with maps usually gives somewhat better results than reading text or lists — especially when learners build the maps themselves.</li>
<li>In Karpicke and Blunt’s (2011) experiment, practising recall with the book closed produced more learning than building concept maps with the book open. So maps plus “Recall” together work best.</li>
<li>In short, a mind map isn’t magic — it’s a good way to organise and revise; the real gain comes from thinking for yourself and testing yourself.</li></ul>
<h3>⌨️ Quick tips</h3>
<ul><li>Double-tap a branch to type · drag to move · drag empty space to move the whole map · pinch to zoom.</li>
<li>Keyboard: Tab = sub-branch, Enter = sibling, F2 = type, Delete = delete, arrows = change selection, Ctrl+Z = undo.</li>
<li>Tap the ⊖/+ beside a branch to fold it — keeps big maps tidy.</li>
<li>Maps are saved on this device; use 📤 to keep them as a picture or file.</li></ul>`);
  }

  window.MindMap = MindMap;
  window.MindMap.parse = parseOutline;
})();
