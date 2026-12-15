/*
 * search.js — পুরো খেলাঘরে খোঁজা (ওপরের 🔍 বোতাম, বা কি-বোর্ডে "/")
 *  যা খোঁজা যায়, আর চাপলে কোথায় যায়:
 *   • টুল (নাম, বিবরণ, ইংরেজি/চীনা নাম, বিভাগ) → সেই টুল
 *   • বিষয় ও স্তর (যেমন "রসায়ন", "ছোটদের") → হোমে সেই বিষয়/স্তর
 *   • সূত্রের জগতের ৬৬টা সূত্র (যেমন "পিথাগোরাস", "ওহম", "বায়ুকল") → সরাসরি সেই সূত্র
 *   • ইতিহাসের মানচিত্রের প্রতিটা ঘটনা (যেমন "পলাশী", "১৯৪৭", "বেলফোর") → মানচিত্রে ঠিক সেই ধাপ
 *   • এআই টুলের অধ্যায় (যেমন "অ্যাটেনশন") → সেই অধ্যায়
 *  সব খোঁজা ফোনের ভেতরেই, কিছু বাইরে যায় না। অন্য টুলের কোড বদলায় না — শুধু তাদের মনে রাখা জায়গা (glab_…) ঠিক করে খোলে।
 */
(function () {
  const T = (b, e) => (window.Lab && Lab.lang === 'en' ? e : b);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bnD = s => String(s).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)); // বাংলা অঙ্ক → ইংরেজি, যেন "১৯৪৭" আর "1947" দুটোই মেলে
  const norm = s => bnD(String(s || '').toLowerCase());
  const setS = (k, v) => { try { localStorage.setItem('glab_' + k, JSON.stringify(v)); } catch (e) {} };
  const openTool = id => { if (location.hash.slice(1) === id) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = id; window.scrollTo(0, 0); };
  const L = x => T(x[0], x[1]);

  function results(qs) {
    const q = norm(qs.trim()); if (!q) return [];
    const has = (...a) => a.some(s => norm(s).includes(q)), R = [];
    const tools = (Lab.tools || []), cats = Lab.CATS || [], subs = Lab.SUBJECTS || [];
    subs.forEach(s => { if (has(s.bn, s.en, s.sub, s.subEn)) R.push({ g: 0, ic: s.icon, t: T(s.bn, s.en), d: T('বিষয় · হোমে দেখাও', 'Subject · show on home'), run: () => { setS('subj', s.id); location.hash = 'home'; setTimeout(() => location.reload(), 30); } }); });
    (window.LEVELS || []).forEach(l => { if (has(l.bn, l.en, l.sub, l.subEn)) R.push({ g: 0, ic: l.ic, t: T(l.bn, l.en), d: T(l.sub, l.subEn), run: () => { setS('level', l.id); location.hash = 'home'; setTimeout(() => location.reload(), 30); } }); });
    const tr = [];
    tools.forEach(t => { const c = cats.find(x => x.id === t.cat) || {}, nm = T(t.name, t.en || t.name); let sc = 0;
      if (norm(t.name) === q || norm(t.en) === q) sc = 100; else if (has(t.name, t.en, t.zh)) sc = 70; else if (has(c.bn, c.en)) sc = 40; else if (has(t.desc, t.descEn)) sc = 30;
      if (sc) tr.push([sc, { g: 1, ic: t.icon || '', raw: 1, t: nm, d: T(c.bn || '', c.en || '') + ' · ' + T(t.desc || '', t.descEn || t.desc || '').slice(0, 90), run: () => openTool(t.id) }]); });
    tr.sort((a, b) => b[0] - a[0]).slice(0, 12).forEach(x => R.push(x[1]));
    (window.FORMULAS || []).forEach(f => { if (has(f.bn, f.en, f.f)) R.push({ g: 2, ic: '∑', t: T(f.bn, f.en), d: T(f.f, f.fEn || f.f), run: () => { setS('fwSubj', f.s); setS('fwLast', f.id); openTool('formula-world'); } }); });
    [['ww1', 'ww1-islam', window.HIST_WW1], ['ww2', 'ww2-subcontinent', window.HIST_WW2]].forEach(([sid, tid, st]) => { if (!st) return;
      st.steps.forEach((s, i) => { const yr = String(s.y) + (s.y2 ? '–' + s.y2 : ''); if (has(s.t[0], s.t[1], yr, s.x[0].slice(0, 400), s.x[1].slice(0, 400))) R.push({ g: 3, ic: '🗺️', t: T(s.t[0], s.t[1]), d: (Lab.lang === 'en' ? yr : yr.replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d])) + ' · ' + T(st.title[0], st.title[1]), run: () => { setS('hm_' + sid, i); openTool(tid); } }); }); });
    (window.AI_CHAPTERS || []).forEach(c => { if (has(c[2], c[3])) R.push({ g: 4, ic: c[1], t: T(c[2], c[3]), d: T('এআই: শুরু থেকে শেষ — অধ্যায়', 'AI from A to Z — chapter'), run: () => { setS('aiCh', c[0]); openTool('ai-a-to-z'); } }); });
    return R.slice(0, 50);
  }
  const GN = () => [T('বিষয় ও স্তর', 'Subjects & levels'), T('টুল', 'Tools'), T('সূত্র', 'Formulas'), T('ইতিহাসের ঘটনা', 'History events'), T('এআই অধ্যায়', 'AI chapters')];

  const bar = document.querySelector('.topBtns'); if (!bar) return;
  const btn = document.createElement('button'); btn.className = 'iconBtn gsBtn'; btn.type = 'button'; btn.textContent = '🔍';
  btn.title = T('পুরো খেলাঘরে খোঁজো', 'Search all of Khelaghor'); btn.setAttribute('aria-label', btn.title); bar.insertBefore(btn, bar.firstChild);
  const box = document.createElement('div'); box.className = 'gsBox'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', T('খোঁজো', 'Search'));
  box.innerHTML = `<div class="gsIn"><input type="search" id="srQ" autocomplete="off" placeholder="${T('যেকোনো কিছু: পিথাগোরাস, ঘড়ি, পলাশী, ১৯৪৭, ওহম, রসায়ন…', 'Anything: Pythagoras, clock, Plassey, 1947, Ohm, chemistry…')}"><button class="iconBtn" id="srX" aria-label="${T('বন্ধ', 'Close')}">✕</button></div><div class="gsRes" id="srR"></div>`;
  document.body.appendChild(box);
  let list = [];
  const draw = () => { const q = box.querySelector('#srQ').value, R = box.querySelector('#srR'); list = results(q);
    if (!q.trim()) { R.innerHTML = `<p class="gsHint">${T('টুল, বিষয়, সূত্র, ইতিহাসের ঘটনা বা সাল — যা খুশি লেখো, চাপলে সরাসরি সেখানে নিয়ে যাবে।', 'Type a tool, subject, formula, history event or year — tap a result to go straight there.')}</p>`; return; }
    if (!list.length) { R.innerHTML = `<p class="gsHint">${T('কিছু পাওয়া যায়নি। অন্য শব্দে বা ইংরেজিতে চেষ্টা করো।', 'Nothing found. Try another word or English.')}</p>`; return; }
    let g = -1; R.innerHTML = list.map((r, i) => (r.g !== g ? `<h4>${GN()[(g = r.g)]}</h4>` : '') + `<button class="gsItem" data-i="${i}"><span class="gsIc">${r.raw ? r.ic : esc(r.ic)}</span><span><b>${esc(r.t)}</b><small>${esc(r.d)}</small></span></button>`).join(''); };
  const open = () => { box.hidden = false; document.body.classList.add('gsOpen'); const i = box.querySelector('#srQ'); i.focus(); i.select(); draw(); try { Snd.play('whoosh'); } catch (e) {} };
  const close = () => { box.hidden = true; document.body.classList.remove('gsOpen'); };
  btn.onclick = open; box.querySelector('#srX').onclick = close; box.onclick = e => { if (e.target === box) close(); };
  const inp = box.querySelector('#srQ'); inp.oninput = draw;
  ['keyup', 'keypress'].forEach(t => inp.addEventListener(t, e => e.stopPropagation()));
  inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter' && list[0]) { e.preventDefault(); close(); list[0].run(); } if (e.key === 'Escape') close(); };
  box.querySelector('#srR').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const r = list[+b.dataset.i]; close(); try { Snd.play('click'); } catch (x) {} r.run(); };
  document.addEventListener('keydown', e => { const a = document.activeElement || {}; if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(a.tagName || '') && !a.isContentEditable) { e.preventDefault(); open(); } });
  window.LAB_SEARCH = { open, results };
})();
