/*
 * histmap.js — মানচিত্রে ইতিহাস: সাল ধরে ধাপে ধাপে চলা মানচিত্রের ইঞ্জিন (কোনো বাইরের লাইব্রেরি/টাইল লাগে না, অফলাইনে চলে)
 *  • ভিত্তি মানচিত্র: js/worldmap.js (Natural Earth, পাবলিক ডোমেইন) — আধুনিক দেশের আকার;
 *    ঐতিহাসিক এলাকা আধুনিক দেশ মিলিয়ে আনুমানিক রং করা হয় (সব জায়গায় সেটা লেখা থাকে)।
 *  • প্রতিটা ধাপ (step) একটা ঘটনা: সাল/মাস/দিন, শিরোনাম, বর্ণনা, কোন দেশ কোন পক্ষে (set),
 *    পিন (শহর/যুদ্ধ/মানবিক বিপর্যয়/চুক্তি), তীর (সেনা/নৌ/সম্পদ/কূটনীতি), আর যাচাই-অবস্থা।
 *  • যাচাই: 'ok' = নথিপত্রে প্রতিষ্ঠিত, 'check' = সরলীকৃত/বিতর্কিত — যাচাই দরকার (needs_verification),
 *    'add' = মূল বর্ণনায় নেই, প্রেক্ষাপট বোঝাতে যোগ করা। কোনো দাবি চুপচাপ মুছে ফেলা হয় না।
 *  • ডেটার গঠন docs/history-data.md-তে লেখা — নতুন গল্প যোগ করতে শুধু ডেটা লিখলেই হয়।
 */
(function () {
  const NS = 'http://www.w3.org/2000/svg', CF = Math.cos(32 * Math.PI / 180);
  const P = (lon, lat) => [(lon + 180) * CF * 10, (90 - lat) * 10];
  const MB = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
  const ME = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const KIND = { // তীর/রেখার ধরন → রং, স্তর
    mil: { c: '#c92a2a', layer: 'mil' }, sea: { c: '#1864ab', layer: 'mil', dash: '7 5' }, air: { c: '#5f3dc4', layer: 'mil', dash: '2 5' },
    dip: { c: '#9c36b5', layer: 'dip', dash: '9 6', noHead: 1 }, res: { c: '#e67700', layer: 'res' }, hum: { c: '#d9480f', layer: 'hum' }, move: { c: '#495057', layer: 'mil' }
  };
  const PIN = { city: '#212529', battle: '#c92a2a', hum: '#d9480f', treaty: '#9c36b5', idea: '#1971c2' };
  const LAYERS = [['terr', '🗺️', 'এলাকা নিয়ন্ত্রণ', 'Territory'], ['mil', '⚔️', 'সেনা, নৌ ও বিমান পথ', 'Troops, naval & air routes'], ['res', '💰', 'সম্পদ ও ঋণের প্রবাহ', 'Resources & debt flows'], ['dip', '🤝', 'চুক্তি ও জোট', 'Pacts & alliances'], ['hum', '🕯️', 'মানবিক বিপর্যয়', 'Civilian & humanitarian']];
  const VB = { ok: ['✅', 'নথিপত্রে প্রতিষ্ঠিত', 'Established by records', 'hmOk'], check: ['⚠️', 'যাচাই দরকার: সরলীকৃত বা বিতর্কিত', 'Needs verification: simplified or disputed', 'hmChk'], add: ['➕', 'ভিডিওর বর্ণনায় নেই — প্রেক্ষাপটের জন্য যোগ করা', 'Not in the narrative — added for context', 'hmAdd'] };
  let measureCtx = null; const tw = (s, px, bold) => { measureCtx = measureCtx || document.createElement('canvas').getContext('2d'); measureCtx.font = `${bold ? 'bold ' : ''}${px}px system-ui,sans-serif`; return measureCtx.measureText(s).width; };
  const el = (tag, at, par) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (par) par.appendChild(e); return e; };

  // কোনো ধাপ পর্যন্ত কোন দেশ কোন পক্ষে — আগের সব ধাপ জমিয়ে
  function stateAt(story, i) { const c = {}; for (let k = 0; k <= i; k++) { const s = story.steps[k]; if (s.reset) for (const x in c) delete c[x]; if (s.set) for (const f in s.set) s.set[f].forEach(iso => { if (f === '-') delete c[iso]; else c[iso] = f; }); } return c; }

  function viewAt(story, i) { const c = stateAt(story, i), tmp = story.steps[i].tmp; if (tmp) for (const f in tmp) tmp[f].forEach(iso => c[iso] = f); return c; }

  function basePaths(svg) { const g = el('g', { class: 'hmLand' }, svg); const map = {}; for (const iso in window.WORLD_MAP) { map[iso] = el('path', { d: WORLD_MAP[iso], 'data-iso': iso, 'vector-effect': 'non-scaling-stroke' }, g); } return map; }

  function mount(root, U, story) {
    const t = U.t, L = a => Array.isArray(a) ? t(a[0], a[1]) : a, bn = n => Lab.lang === 'en' ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
    const S = story.steps, key = 'hm_' + story.id;
    // অধ্যায়/তুলনা ধাপের ক্রমিক নম্বরে বা ইংরেজি শিরোনামে দেওয়া যায় — নতুন ধাপ ঢোকালেও ঠিক থাকে
    const ix = v => typeof v === 'number' ? v : Math.max(0, S.findIndex(s => s.t[1] === v));
    story.chapters.forEach(c => { if (c.at != null) c.from = ix(c.at); }); (story.compare || []).forEach(c => { c.idx = c.idx.map(ix); }); let i = Math.min(S.length - 1, Math.max(0, U.store.get(key, 0) | 0)), playing = false, ptimer = 0, layers = Object.assign({ terr: 1, mil: 1, res: 1, dip: 1, hum: 1 }, U.store.get('hmLayers', {}));
    const dateTxt = s => { if (s.dt) return L(s.dt); const y = bn(s.y) + (s.y2 ? '–' + bn(s.y2) : ''); if (!s.m) return (s.c ? t('প্রায় ', 'c. ') : '') + y; return Lab.lang === 'en' ? `${s.d ? s.d + ' ' : ''}${ME[s.m - 1]} ${y}` : `${s.d ? bn(s.d) + ' ' : ''}${MB[s.m - 1]} ${y}`; };
    root.innerHTML = `<div class="hm"><div class="hmHead"><div class="hmYear" id="hmY"></div><div class="hmDate" id="hmD"></div></div>
      <div class="hmChaps" id="hmC"></div>
      <div class="cvBox hmBox"><svg class="hmMap" id="hmM" role="img" preserveAspectRatio="xMidYMid meet"></svg></div>
      <div id="hmZ"></div>
      <div class="hmTime"><div class="row hmNav" id="hmN"></div><input type="range" id="hmR" min="0" max="${S.length - 1}" step="1" aria-label="${t('সময়রেখা', 'Timeline')}"><div class="hmTicks" id="hmT"></div></div>
      <div class="hmCard" id="hmK" aria-live="polite"></div>
      <div class="hmLeg" id="hmL"></div>
      <details class="hmMore"><summary>🧭 ${t('স্তর বাছো (কী কী দেখাবে)', 'Choose layers')}</summary><div class="hmLay" id="hmLay"></div></details>
      <details class="hmMore"><summary>⚖️ ${t('আগে বনাম পরে — মানচিত্র তুলনা', 'Before vs after — compare maps')}</summary><div id="hmCmp"></div></details>
      <details class="hmMore" open><summary>📜 ${t('সাল অনুযায়ী সব ঘটনা', 'All events by year')}</summary><ol class="hmList" id="hmLi"></ol></details>
      <details class="hmMore"><summary>🔎 ${t('তথ্য কোথা থেকে, কীভাবে যাচাই', 'Sources & how claims are checked')}</summary><div class="hmSrc">${L(story.method)}</div></details></div>`;
    const q = s => root.querySelector(s), svg = q('#hmM'), W = 600, H = 380;
    const paths = basePaths(svg), ov = el('g', { class: 'hmOv' }, svg);
    let vb = [0, 0, 3053, 1500], target = null, home = null, anim = 0;

    // ---------- ক্যামেরা ----------
    function fit(s) {
      const pts = []; (s.pins || []).forEach(p => pts.push(P(p[0], p[1]))); (s.arr || []).forEach(a => { pts.push(P(a[0], a[1])); pts.push(P(a[2], a[3])); });
      if (s.cam) { const [lo, la, sp] = s.cam, c = P(lo, la), w = sp * CF * 10; return [c[0] - w / 2, c[1] - w * H / W / 2, w, w * H / W]; }
      if (!pts.length) return null;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; pts.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
      let w = Math.max(300, (x1 - x0) * 1.45 + 60), h = Math.max(190, (y1 - y0) * 1.45 + 60); if (w / h > W / H) h = w * H / W; else w = h * W / H; // লেবেলের জন্য চারপাশে জায়গা
      return [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, h];
    }
    function setVB(v) { vb = v; svg.setAttribute('viewBox', v.map(n => n.toFixed(1)).join(' ')); drawOv(); }
    function fly(v, ms) { if (!v) return; cancelAnimationFrame(anim); const a = vb.slice(), t0 = performance.now(), dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : (ms == null ? 900 : ms);
      const step = now => { const k = dur ? Math.min(1, (now - t0) / dur) : 1, e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, zw = Math.exp(Math.log(a[2]) + (Math.log(v[2]) - Math.log(a[2])) * e), cx = a[0] + a[2] / 2 + (v[0] + v[2] / 2 - a[0] - a[2] / 2) * e, cy = a[1] + a[3] / 2 + (v[1] + v[3] / 2 - a[1] - a[3] / 2) * e, zh = zw * H / W;
        setVB([cx - zw / 2, cy - zh / 2, zw, zh]); if (k < 1) anim = requestAnimationFrame(step); }; anim = requestAnimationFrame(step); }

    // ---------- রং (এলাকা নিয়ন্ত্রণ) ----------
    function paint(ctrl, hl) { for (const iso in paths) { const f = ctrl[iso], F = f && story.factions[f]; const p = paths[iso]; p.style.fill = layers.terr && F ? F.c : ''; p.classList.toggle('hmHl', !!(hl && hl.includes(iso))); p.classList.toggle('hmHatch', !!(layers.terr && F && F.hatch)); } }

    // ---------- পিন, তীর, লেবেল (পর্দার মাপে, কখনো লুকাবে না) ----------
    function drawOv() {
      const s = S[i], cw = svg.clientWidth || W, ch = svg.clientHeight || H, sc = Math.max(vb[2] / cw, vb[3] / ch), fx = 13 * sc; // ১৩ পর্দা-পিক্সেল
      const ox = vb[0] + (vb[2] - cw * sc) / 2, oy = vb[1] + (vb[3] - ch * sc) / 2; // preserveAspectRatio=meet এর আসল দৃশ্যমান কিনারা
      ov.innerHTML = ''; const lab = [], boxes = [];
      (s.arr || []).forEach(a => { const K = KIND[a[4]] || KIND.mil; if (!layers[K.layer]) return; const [x1, y1] = P(a[0], a[1]), [x2, y2] = P(a[2], a[3]), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, bend = a[7] == null ? .18 : a[7], cx = mx - dy * bend, cy = my + dx * bend;
        el('path', { d: `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`, class: 'hmArr' + (K.dash ? '' : ' hmFlow'), stroke: K.c, 'stroke-dasharray': K.dash || '', 'vector-effect': 'non-scaling-stroke', fill: 'none' }, ov);
        if (!K.noHead) { const ang = Math.atan2(y2 - cy, x2 - cx), hs = 9 * sc; el('path', { d: `M${x2} ${y2}L${x2 - hs * Math.cos(ang - .45)} ${y2 - hs * Math.sin(ang - .45)}L${x2 - hs * Math.cos(ang + .45)} ${y2 - hs * Math.sin(ang + .45)}Z`, fill: K.c }, ov); }
        if (a[5]) lab.push({ x: .25 * x1 + .5 * cx + .25 * x2, y: .25 * y1 + .5 * cy + .25 * y2, s: t(a[5], a[6] || a[5]), c: K.c, arrow: 1 }); });
      (s.pins || []).forEach(p => { const kind = p[4] || 'city'; if (kind === 'hum' && !layers.hum) return; if (kind === 'treaty' && !layers.dip) return; const [x, y] = P(p[0], p[1]), c = PIN[kind] || PIN.city;
        if (kind !== 'city') el('circle', { cx: x, cy: y, r: 11 * sc, fill: c, opacity: .25, class: 'hmPulse' }, ov);
        el('circle', { cx: x, cy: y, r: (kind === 'city' ? 4 : 5.5) * sc, fill: c, stroke: '#fff', 'stroke-width': 1.5 * sc }, ov);
        if (p[2]) lab.push({ x, y, s: t(p[2], p[3] || p[2]), c: kind === 'city' ? '#212529' : c, pin: 1 }); });
      // লেবেল বসানো: পিনের ডানে → বাঁয়ে → ওপরে → নিচে; অন্য লেবেলে ধাক্কা লাগলে বা পর্দার বাইরে গেলে পরেরটা
      const vis = (x, y) => x >= ox && x <= ox + cw * sc && y >= oy && y <= oy + ch * sc;
      lab.forEach(l => { if (!vis(l.x, l.y)) return; const w = tw(l.s, 13, 1) * sc, h = 17 * sc, gap = 8 * sc;
        const cand = l.arrow ? [[-w / 2, -h / 2], [-w / 2, -h * 1.6], [-w / 2, h * .6]] : [[gap, -h / 2], [-gap - w, -h / 2], [-w / 2, -h - gap], [-w / 2, gap]];
        const tries = []; cand.forEach(c => { for (const dy of [0, 1, -1, 2, -2]) tries.push([c[0], c[1] + dy * h]); });
        let best = null; for (const [dx, dy] of tries) { let bx = l.x + dx, by = l.y + dy; const inside = bx >= ox + 2 * sc && by >= oy + 2 * sc && bx + w <= ox + (cw - 2) * sc && by + h <= oy + (ch - 2) * sc; if (!inside) continue; if (boxes.some(b => bx < b[0] + b[2] && bx + w > b[0] && by < b[1] + b[3] && by + h > b[1])) continue; best = [bx, by]; break; }
        if (!best) { let bx = Math.min(Math.max(l.x + gap, ox + 2 * sc), ox + (cw - 2) * sc - w), by = Math.min(Math.max(l.y - h / 2, oy + 2 * sc), oy + (ch - 2) * sc - h); best = [bx, by]; } // শেষ উপায়: পর্দার ভেতরে টেনে আনা
        boxes.push([best[0], best[1], w, h]);
        const tx = el('text', { x: best[0], y: best[1] + h * .72, 'font-size': fx, class: 'hmLab', fill: l.c, 'stroke-width': 3.2 * sc }, ov); tx.textContent = l.s; });
    }

    // ---------- কার্ড, লেজেন্ড, তালিকা ----------
    function card() {
      const s = S[i], V = VB[s.v || 'ok'], ch = story.chapters.filter(c => c.from <= i).pop();
      q('#hmY').textContent = bn(s.y) + (s.y2 ? '–' + bn(s.y2) : ''); q('#hmD').textContent = `${dateTxt(s)} · ${t('ধাপ', 'step')} ${bn(i + 1)}/${bn(S.length)}`;
      const notes = (s.n || []).map(n => `<li class="${VB[n[0]][3]}"><b>${VB[n[0]][0]} ${U.esc(t(VB[n[0]][1], VB[n[0]][2]))}:</b> ${U.esc(t(n[1], n[2]))}</li>`).join('');
      q('#hmK').innerHTML = `<div class="hmCh">${U.esc(ch ? L(ch.t) : '')}</div><h3>${U.esc(L(s.t))}</h3><span class="hmBadge ${V[3]}">${V[0]} ${U.esc(t(V[1], V[2]))}</span><p>${U.esc(L(s.x))}</p>${notes ? `<ul class="hmNotes">${notes}</ul>` : ''}${s.link ? `<p><a href="#${s.link[0]}">➡️ ${U.esc(L(s.link[1]))}</a></p>` : ''}`;
      const used = {}; const st = viewAt(story, i); for (const iso in st) used[st[iso]] = 1;
      q('#hmL').innerHTML = `<b>${t('রঙের মানে', 'Colours')}:</b> ` + Object.keys(story.factions).filter(f => used[f]).map(f => `<span><i style="background:${story.factions[f].c}"></i>${U.esc(L(story.factions[f].t))}</span>`).join('') + `<small>${t('সীমানা আধুনিক দেশ দিয়ে আনুমানিক', 'Borders approximated with modern countries')}</small>`;
      root.querySelectorAll('.hmChaps button').forEach(b => b.classList.toggle('on', +b.dataset.k === story.chapters.indexOf(ch)));
      root.querySelectorAll('.hmList li').forEach((li, k) => li.classList.toggle('on', k === i));
    }
    function go(k, ms) { i = Math.max(0, Math.min(S.length - 1, k)); U.store.set(key, i); q('#hmR').value = i; paint(viewAt(story, i), S[i].hl); home = fit(S[i]) || home || [0, 0, 3053, 1500]; card(); fly(home, ms); }

    // ---------- নিয়ন্ত্রণ ----------
    const N = q('#hmN'), btn = (txt, lab, fn) => { const b = U.btn(txt, fn); b.title = lab; b.setAttribute('aria-label', lab); N.append(b); return b; };
    btn('⏮', t('প্রথম ধাপ', 'First step'), () => { stop(); go(0); }); btn('◀', t('আগের ঘটনা', 'Previous event'), () => { stop(); go(i - 1); });
    const pb = btn('▶ ' + t('চালাও', 'Play'), t('নিজে নিজে চলুক', 'Auto-play'), () => playing ? stop() : play());
    btn('▶|', t('পরের ঘটনা', 'Next event'), () => { stop(); go(i + 1); }); btn('🔊', t('পড়ে শোনাও', 'Read aloud'), () => speak(true));
    function speak(force) { const s = S[i], was = Lab.voiceOn; if (force) Lab.voiceOn = true; U.say(`${dateTxt(s)}। ${L(s.t)}। ${L(s.x)}`); Lab.voiceOn = was; }
    function play() { playing = true; pb.textContent = '⏸ ' + t('থামাও', 'Pause'); const tick = () => { if (!playing || !svg.isConnected) return; const len = L(S[i].x).length; ptimer = setTimeout(() => { if (!playing || !svg.isConnected) return; if (i >= S.length - 1) return stop(); go(i + 1); tick(); }, Math.min(18000, Math.max(6000, len * 70))); }; tick(); }
    function stop() { playing = false; clearTimeout(ptimer); pb.textContent = '▶ ' + t('চালাও', 'Play'); }
    q('#hmR').addEventListener('input', e => { stop(); go(+e.target.value, 350); });
    q('#hmT').innerHTML = story.chapters.map((c, k) => `<span style="left:${(c.from / Math.max(1, S.length - 1) * 100).toFixed(1)}%">${bn(S[c.from].y)}</span>`).join('');
    q('#hmC').append(...story.chapters.map((c, k) => { const b = U.el('button', { class: 'hmChip', 'data-k': k }, `${bn(k + 1)}. ${U.esc(L(c.t))}`); b.onclick = () => { stop(); go(c.from); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }; return b; }));
    q('#hmLi').innerHTML = S.map((s, k) => `<li data-k="${k}"><b>${U.esc(dateTxt(s))}</b> — ${U.esc(L(s.t))} <span title="${U.esc(t(VB[s.v || 'ok'][1], VB[s.v || 'ok'][2]))}">${VB[s.v || 'ok'][0]}</span></li>`).join('');
    q('#hmLi').addEventListener('click', e => { const li = e.target.closest('li'); if (!li) return; stop(); go(+li.dataset.k); q('.hmHead').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    const LY = q('#hmLay'); LAYERS.forEach(([k, ic, b, e]) => { const lb = U.el('label', { class: 'hmTog' }, `<input type="checkbox" ${layers[k] ? 'checked' : ''}> ${ic} ${U.esc(t(b, e))}`); lb.querySelector('input').onchange = ev => { layers[k] = ev.target.checked ? 1 : 0; U.store.set('hmLayers', layers); paint(viewAt(story, i), S[i].hl); drawOv(); }; LY.append(lb); });

    // ---------- আগে বনাম পরে ----------
    const C = q('#hmCmp'); if (story.compare && story.compare.length) {
      const sel = U.el('div', { class: 'row' }), box = U.el('div', { class: 'hmCmpBox' }); C.append(sel, box);
      const show = pair => { box.innerHTML = ''; pair.idx.forEach((k, j) => { const f = U.el('figure', { class: 'hmFig' }), sv = document.createElementNS(NS, 'svg'); sv.setAttribute('class', 'hmMini'); const c = P(pair.cam[0], pair.cam[1]), w = pair.cam[2] * CF * 10, h = w * .62; sv.setAttribute('viewBox', `${c[0] - w / 2} ${c[1] - h / 2} ${w} ${h}`); sv.setAttribute('role', 'img');
        const pp = basePaths(sv), st = viewAt(story, k); for (const iso in pp) { const F = story.factions[st[iso]]; if (F) pp[iso].style.fill = F.c; } f.append(sv); f.append(U.el('figcaption', {}, `<b>${U.esc(L(pair.lab[j]))}</b>`)); box.append(f); });
        const used = {}; pair.idx.forEach(k => { const st = viewAt(story, k); for (const iso in st) used[st[iso]] = 1; }); box.append(U.el('div', { class: 'hmLeg' }, Object.keys(story.factions).filter(f => used[f]).map(f => `<span><i style="background:${story.factions[f].c}"></i>${U.esc(L(story.factions[f].t))}</span>`).join(''))); };
      story.compare.forEach((pair, k) => { const b = U.btn(L(pair.t), () => { sel.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on'); show(pair); }); if (!k) b.classList.add('on'); sel.append(b); }); show(story.compare[0]);
    }

    // ---------- জুম/সরানো (বোতাম, আঙুল, চাকা) ----------
    const Z = q('#hmZ'); Z.className = 'cvBar'; const zb = (txt, lab, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'cvB'; b.textContent = txt; b.title = lab; b.setAttribute('aria-label', lab); b.onclick = fn; Z.append(b); };
    const zoom = (f, cx, cy) => { cancelAnimationFrame(anim); const w = Math.min(3053, Math.max(40, vb[2] / f)), h = w * H / W; cx = cx == null ? vb[0] + vb[2] / 2 : cx; cy = cy == null ? vb[1] + vb[3] / 2 : cy; const rx = (cx - vb[0]) / vb[2], ry = (cy - vb[1]) / vb[3]; setVB([cx - rx * w, cy - ry * h, w, h]); };
    const pan = (dx, dy) => { cancelAnimationFrame(anim); setVB([vb[0] + dx * vb[2] * .25, vb[1] + dy * vb[3] * .25, vb[2], vb[3]]); };
    zb('➕', t('বড় করো', 'Zoom in'), () => zoom(1.4)); zb('➖', t('ছোট করো', 'Zoom out'), () => zoom(1 / 1.4)); zb('◀', t('বাঁয়ে দেখো', 'Look left'), () => pan(-1, 0)); zb('▲', t('ওপরে দেখো', 'Look up'), () => pan(0, -1)); zb('▼', t('নিচে দেখো', 'Look down'), () => pan(0, 1)); zb('▶', t('ডানে দেখো', 'Look right'), () => pan(1, 0));
    zb('⟲', t('এই ঘটনার জায়গায় ফেরো', 'Back to this event'), () => fly(home, 500)); zb('🌍', t('পুরো পৃথিবী', 'Whole world'), () => fly([0, 0, 3053, 1500 * 0 + 3053 * H / W], 700));
    const box = svg.parentElement; if (box.requestFullscreen) zb('⛶', t('পুরো পর্দায়', 'Full screen'), () => { if (document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen().catch(() => {}); });
    const Pt = new Map(); let pinch = 0; const loc = e => { const r = svg.getBoundingClientRect(), cw = r.width, ch = r.height, sc = Math.max(vb[2] / cw, vb[3] / ch); return [vb[0] + (vb[2] - cw * sc) / 2 + (e.clientX - r.left) * sc, vb[1] + (vb[3] - ch * sc) / 2 + (e.clientY - r.top) * sc, e.clientX, e.clientY, sc]; };
    svg.addEventListener('pointerdown', e => { Pt.set(e.pointerId, [e.clientX, e.clientY]); if (Pt.size === 2) { const [a, b] = [...Pt.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } try { svg.setPointerCapture(e.pointerId); } catch (_) {} });
    svg.addEventListener('pointermove', e => { if (!Pt.has(e.pointerId)) return; const o = Pt.get(e.pointerId); Pt.set(e.pointerId, [e.clientX, e.clientY]); cancelAnimationFrame(anim);
      if (Pt.size === 2) { const [a, b] = [...Pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch > 0) { const m = loc({ clientX: (a[0] + b[0]) / 2, clientY: (a[1] + b[1]) / 2 }); zoom(d / pinch, m[0], m[1]); } pinch = d; }
      else { const sc = loc(e)[4]; setVB([vb[0] - (e.clientX - o[0]) * sc, vb[1] - (e.clientY - o[1]) * sc, vb[2], vb[3]]); } });
    const up = e => { Pt.delete(e.pointerId); if (Pt.size < 2) pinch = 0; }; svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    svg.addEventListener('wheel', e => { e.preventDefault(); const m = loc(e); zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, m[0], m[1]); }, { passive: false });
    const onR = () => drawOv(); window.addEventListener('resize', onR);
    setVB(fit(S[0]) || vb); go(i, 0);
    return () => { stop(); cancelAnimationFrame(anim); window.removeEventListener('resize', onR); };
  }
  window.HistMap = { mount, stateAt, viewAt, P };
})();
