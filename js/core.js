/*
 * core.js — গণিত খেলাঘরের মূল কাঠামো।
 * প্রতিটি টুল আলাদা ফাইলে থাকে (tools/ ফোল্ডার) এবং Lab.register({...}) দিয়ে নিজেকে যোগ করে।
 * নতুন টুল বানাতে tools/_template.js দেখো এবং CONTRIBUTING.md পড়ো।
 */
(function () {
  const $ = s => document.querySelector(s);
  const LANG = (function () { try { const v = JSON.parse(localStorage.getItem('glab_lang') || 'null'); if (v) return v; } catch (e) {} return 'bn'; })();
  const T = (b, e) => (LANG === 'en' && e != null ? e : b); // T('বাংলা', 'English')
  // বিষয় (subject) → বিভাগ (category) → টুল
  const SUBJECTS = [
    { id: 'math', bn: 'প্রাথমিক গণিত', sub: 'শ্রেণি ১–৬', en: 'Primary maths', subEn: 'Class 1–6', c: '#e8590c', icon: '১২৩' },
    { id: 'hmath', bn: 'মাধ্যমিক ও উচ্চতর গণিত', sub: 'জ্যামিতি, বীজগণিত, ত্রিকোণমিতি, ক্যালকুলাস', en: 'Secondary & higher maths', subEn: 'Geometry, algebra, trigonometry, calculus', c: '#1c7ed6', icon: '∫' },
    { id: 'physics', bn: 'পদার্থবিজ্ঞান', sub: 'গতি, আলো, বিদ্যুৎ, তরঙ্গ', en: 'Physics', subEn: 'Motion, light, electricity, waves', c: '#7048e8', icon: '⚛' },
    { id: 'chem', bn: 'রসায়ন', sub: 'পরমাণু, বিক্রিয়া, অম্ল-ক্ষার, গ্যাস', en: 'Chemistry', subEn: 'Atoms, reactions, acids & bases, gases', c: '#0ca678', icon: '⚗' },
    { id: 'tech', bn: 'প্রযুক্তি ও কম্পিউটার', sub: 'বাইনারি, ইলেকট্রনিক্স, প্রোগ্রামিং, নেটওয়ার্ক, সাইবার নিরাপত্তা', en: 'Technology & computers', subEn: 'Binary, electronics, coding, networks, cyber security', c: '#0b7285', icon: '01' },
    { id: 'learn', bn: 'শেখার কৌশল', sub: 'বিশ্বের মনে রাখার ও পড়ার পদ্ধতি', en: 'Learning skills', subEn: 'Memory and study methods of the world', c: '#d6336c', icon: '🧠' },
    { id: 'bio', bn: 'জীববিজ্ঞান ও প্রকৃতি', sub: 'মানবদেহ, খাদ্যশৃঙ্খল, পরিবেশ', en: 'Biology & nature', subEn: 'Human body, food chains, environment', c: '#2f9e44', icon: '🌱' },
    { id: 'life', bn: 'জীবন ও নৈতিকতা', sub: 'ভালো সিদ্ধান্ত, সততা, টাকার হিসাব', en: 'Life skills & values', subEn: 'Good choices, honesty, money sense', c: '#f08c00', icon: '🤝' },
    { id: 'energy', bn: 'নবায়নযোগ্য শক্তি', sub: 'সৌরবিদ্যুৎ, বায়ুশক্তি, বিদ্যুৎ সাশ্রয়', en: 'Renewable energy', subEn: 'Solar, wind, saving electricity', c: '#f59f00', icon: '☀️' },
    { id: 'lang', bn: 'ভাষা: বাংলা, ইংরেজি ও আরবি', sub: 'সন্ধি, ইংরেজি ফোনিক্স, আরবি শুরু থেকে উচ্চতর', en: 'Languages: Bangla, English & Arabic', subEn: 'Sandhi, English phonics, Arabic beginner to advanced', c: '#7048e8', icon: 'অ' },
    { id: 'bd', bn: 'আমার বাংলাদেশ', sub: 'ইতিহাস, ভূগোল, জাতীয় প্রতীক', en: 'My Bangladesh', subEn: 'History, geography, national symbols', c: '#2b8a3e', icon: '🇧🇩' },
    { id: 'world', bn: 'ইতিহাস: ইসলামি ও বিশ্ব', sub: 'চলমান মানচিত্রে সাল ধরে — খিলাফত, দুই বিশ্বযুদ্ধ, উপমহাদেশ', en: 'History: Islamic & world', subEn: 'Year by year on an animated map — the Caliphate, two world wars, the subcontinent', c: '#9c36b5', icon: '🗺️' },
    { id: 'heritage', bn: 'বিজ্ঞানের ইতিহাস', sub: 'জ্ঞানের ঘর ও মুসলিম সভ্যতার বিজ্ঞানীরা', en: 'History of science', subEn: 'House of Wisdom & Muslim-era scientists', c: '#b8860b', icon: '🏛️' },
  ];
  const CATS = [
    { id: 'number', s: 'math', bn: 'সংখ্যা ও গণনা', en: 'Numbers & counting', c: '#e8590c' },
    { id: 'operation', s: 'math', bn: 'যোগ-বিয়োগ-গুণ-ভাগ', en: '+ − × ÷', c: '#d6336c' },
    { id: 'fraction', s: 'math', bn: 'ভগ্নাংশ ও দশমিক', en: 'Fractions & decimals', c: '#7048e8' },
    { id: 'geometry', s: 'math', bn: 'জ্যামিতি ও আকার', en: 'Geometry & shapes', c: '#1c7ed6' },
    { id: 'measure', s: 'math', bn: 'পরিমাপ ও সময়', en: 'Measurement & time', c: '#0ca678' },
    { id: 'data', s: 'math', bn: 'তথ্য ও লেখচিত্র', en: 'Data & graphs', c: '#f08c00' },
    { id: 'puzzle', s: 'math', bn: 'ধাঁধা ও খেলা', en: 'Puzzles & games', c: '#ae3ec9' },
    { id: 'problem', s: 'math', bn: 'গল্পের অঙ্ক', en: 'Word problems', c: '#2b8a3e' },
    { id: 'theorem', s: 'hmath', bn: 'উপপাদ্য ও সম্পাদ্য', en: 'Theorems & constructions', c: '#1971c2' },
    { id: 'algebra', s: 'hmath', bn: 'বীজগণিত ও লেখচিত্র', en: 'Algebra & graphs', c: '#c2255c' },
    { id: 'trig', s: 'hmath', bn: 'ত্রিকোণমিতি', en: 'Trigonometry', c: '#5f3dc4' },
    { id: 'mensuration', s: 'hmath', bn: 'পরিমিতি', en: 'Mensuration', c: '#087f5b' },
    { id: 'calculus', s: 'hmath', bn: 'ক্যালকুলাস', en: 'Calculus', c: '#e67700' },
    { id: 'motion', s: 'physics', bn: 'গতি ও বল', en: 'Motion & force', c: '#7048e8' },
    { id: 'light', s: 'physics', bn: 'আলো', en: 'Light', c: '#f59f00' },
    { id: 'electric', s: 'physics', bn: 'বিদ্যুৎ', en: 'Electricity', c: '#e03131' },
    { id: 'wave', s: 'physics', bn: 'তরঙ্গ ও শব্দ', en: 'Waves & sound', c: '#1098ad' },
    { id: 'matter', s: 'physics', bn: 'পদার্থ ও চাপ', en: 'Matter & pressure', c: '#5c940d' },
    { id: 'atom', s: 'chem', bn: 'পরমাণু ও পর্যায় সারণি', en: 'Atoms & periodic table', c: '#0ca678' },
    { id: 'reaction', s: 'chem', bn: 'রাসায়নিক বিক্রিয়া', en: 'Chemical reactions', c: '#d9480f' },
    { id: 'acid', s: 'chem', bn: 'অম্ল ও ক্ষার', en: 'Acids & bases', c: '#ae3ec9' },
    { id: 'gas', s: 'chem', bn: 'গ্যাস ও পদার্থের অবস্থা', en: 'Gases & states of matter', c: '#1c7ed6' },
    { id: 'binary', s: 'tech', bn: 'বাইনারি ও সংখ্যা পদ্ধতি', en: 'Binary & number systems', c: '#0b7285' },
    { id: 'electronics', s: 'tech', bn: 'লজিক গেট ও ইলেকট্রনিক্স', en: 'Logic gates & electronics', c: '#e8590c' },
    { id: 'coding', s: 'tech', bn: 'প্রোগ্রামিং ও অ্যালগরিদম', en: 'Coding & algorithms', c: '#5f3dc4' },
    { id: 'network', s: 'tech', bn: 'নেটওয়ার্ক ও ইন্টারনেট', en: 'Networks & internet', c: '#1971c2' },
    { id: 'security', s: 'tech', bn: 'সাইবার নিরাপত্তা', en: 'Cyber security', c: '#c92a2a' },
    { id: 'memory', s: 'learn', bn: 'মনে রাখার কৌশল', en: 'Memory techniques', c: '#d6336c' },
    { id: 'study', s: 'learn', bn: 'পড়ার পদ্ধতি ও অভ্যাস', en: 'Study methods & habits', c: '#9c36b5' },
    { id: 'body', s: 'bio', bn: 'মানবদেহ', en: 'Human body', c: '#e03131' },
    { id: 'nature', s: 'bio', bn: 'প্রকৃতি ও পরিবেশ', en: 'Nature & environment', c: '#2f9e44' },
    { id: 'values', s: 'life', bn: 'নীতি ও নৈতিকতা', en: 'Values & ethics', c: '#f08c00' },
    { id: 'money', s: 'life', bn: 'টাকা-পয়সা ও জীবনদক্ষতা', en: 'Money & life skills', c: '#2b8a3e' },
    { id: 'safety', s: 'life', bn: 'নিরাপত্তা ও প্রাথমিক চিকিৎসা', en: 'Safety & first aid', c: '#e03131' },
    { id: 'solar', s: 'energy', bn: 'সৌর ও বায়ুশক্তি', en: 'Solar & wind', c: '#f59f00' },
    { id: 'saving', s: 'energy', bn: 'বিদ্যুৎ ও সাশ্রয়', en: 'Electricity & saving', c: '#e8590c' },
    { id: 'bangla', s: 'lang', bn: 'বাংলা ব্যাকরণ', en: 'Bangla grammar', c: '#7048e8' },
    { id: 'english', s: 'lang', bn: 'ইংরেজি', en: 'English', c: '#1c7ed6' },
    { id: 'arabic', s: 'lang', bn: 'আরবি', en: 'Arabic', c: '#0ca678' },
    { id: 'history', s: 'bd', bn: 'ইতিহাস', en: 'History', c: '#2b8a3e' },
    { id: 'geo', s: 'bd', bn: 'ভূগোল ও প্রতীক', en: 'Geography & symbols', c: '#0ca678' },
    { id: 'worldhist', s: 'world', bn: 'মানচিত্রে ইতিহাস', en: 'History on the map', c: '#9c36b5' },
    { id: 'heritage', s: 'heritage', bn: 'জ্ঞানের ঘর', en: 'House of Wisdom', c: '#b8860b' }
  ];
  const BANDS = [[T('সব শ্রেণি', 'All classes'), 0, 99], [T('১–৫', '1–5'), 1, 5], [T('৬–৮', '6–8'), 6, 8], [T('৯–১০', '9–10'), 9, 10], [T('১১–১২', '11–12'), 11, 12], [T('বিশ্ববিদ্যালয়+', 'University+'), 13, 20]];
  const tools = [];
  const bnD = n => LANG === 'en' ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem('glab_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('glab_' + k, JSON.stringify(v)); } catch (e) {} } };

  // ---------------- সাহায্যকারী ফাংশন (টুলগুলো U নামে পায়) ----------------
  const SVGNS = 'http://www.w3.org/2000/svg';
  const W99 = 'শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ বিশ একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আটাশ ঊনত্রিশ ত্রিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ চল্লিশ একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ ঊনপঞ্চাশ পঞ্চাশ একান্ন বাহান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট ষাট একষট্টি বাষট্টি তেষট্টি চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর আটাত্তর ঊনআশি আশি একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি অষ্টাশি ঊননব্বই নব্বই একানব্বই বিরানব্বই তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই'.split(' ');
  // সংখ্যাকে বাংলা কথায় (০–৯৯,৯৯,৯৯৯)
  function words(n) {
    n = Math.floor(Math.abs(n)); if (n < 100) return W99[n];
    const parts = []; const cr = Math.floor(n / 1e7); n %= 1e7; const lk = Math.floor(n / 1e5); n %= 1e5; const th = Math.floor(n / 1000); n %= 1000; const hu = Math.floor(n / 100); n %= 100;
    if (cr) parts.push(words(cr) + ' কোটি'); if (lk) parts.push(W99[lk] + ' লক্ষ'); if (th) parts.push(W99[th] + ' হাজার'); if (hu) parts.push(W99[hu] + 'শো'.replace(/^/, '')); if (n) parts.push(W99[n]);
    return parts.join(' ').replace('একশো', 'একশো').replace(/দুইশো/, 'দুইশো');
  }
  const U = {
    bn: bnD, esc, store, words, t: T, lang: LANG,
    rand: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    // টুল বদলালে বাতিল হয়ে যায় এমন setTimeout
    after(f, ms) { const id = U._mid; return setTimeout(() => { if (id === U._mid) f(); }, ms); },
    shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; },
    el(tag, attrs, html) { const e = document.createElement(tag); if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; },
    svg(tag, attrs, parent) { const e = document.createElementNS(SVGNS, tag); if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; },
    // পর্দার পয়েন্টকে SVG-এর স্থানাঙ্কে রূপান্তর
    pt(svg, e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const m = svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 }; },
    // টেনে আনা (মাউস ও টাচ দুটোতেই কাজ করে)
    drag(target, h) {
      target.style.touchAction = 'none';
      target.addEventListener('pointerdown', e => {
        if (h.start && h.start(e) === false) return;
        e.preventDefault(); target.setPointerCapture && target.setPointerCapture(e.pointerId);
        const mv = ev => h.move && h.move(ev), up = ev => { target.removeEventListener('pointermove', mv); target.removeEventListener('pointerup', up); target.removeEventListener('pointercancel', up); h.end && h.end(ev); };
        target.addEventListener('pointermove', mv); target.addEventListener('pointerup', up); target.addEventListener('pointercancel', up);
      });
    },
    // স্লাইডার: U.slider('ব্যাসার্ধ', 1, 10, 5, 1, v => ...)
    slider(label, min, max, val, step, on, fmt) {
      const w = U.el('label', { class: 'sl' }); fmt = fmt || bnD;
      w.innerHTML = `<span>${esc(label)}</span><input type="range" min="${min}" max="${max}" step="${step || 1}" value="${val}"><b>${fmt(val)}</b>`;
      const i = w.querySelector('input'), b = w.querySelector('b'); let last = val;
      i.addEventListener('input', () => { const v = +i.value; b.textContent = fmt(v); if (v !== last) { Snd.play('tick', 1 + (v - min) / (max - min || 1) * .5); last = v; } on(v); });
      w.set = v => { i.value = v; b.textContent = fmt(v); last = v; }; return w;
    },
    btn(text, on, cls) { const b = U.el('button', { class: 'btn ' + (cls || '') }, text); b.addEventListener('click', e => { Snd.play('click'); on(e); }); return b; },
    seg(items, cur, on) { const w = U.el('div', { class: 'seg' }); items.forEach(([v, t]) => { const b = U.el('button', { 'data-v': v, class: v === cur ? 'on' : '' }, t); b.onclick = () => { Snd.play('click'); w.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); on(v); }; w.appendChild(b); }); return w; },
    toast(text, kind) {
      const t = U.el('div', { class: 'toast ' + (kind || 'good'), role: 'status' }, text); document.body.appendChild(t);
      requestAnimationFrame(() => t.classList.add('on')); setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 400); }, kind === 'bad' ? 1800 : 1400);
    },
    good(text) { Snd.play(U.shuffle(['good', 'good2', 'good3'])[0]); const m = text || U.shuffle(T(['দারুণ!', 'একদম ঠিক!', 'চমৎকার!', 'বাহ, তুমি পারো!', 'অসাধারণ!', 'শাবাশ!', 'খুব ভালো!'], ['Great!', 'Exactly right!', 'Brilliant!', 'You can do it!', 'Amazing!', 'Well done!', 'Super!']))[0]; U.toast(m, 'good'); U.confetti(24); if (!text || m.length < 40) setTimeout(() => U.say(m, null, 'cheer'), 250); },
    bad(text) { Snd.play('bad'); U.toast(text || U.shuffle(T(['আবার চেষ্টা করো!', 'প্রায় হয়েছে!', 'হাল ছেড়ো না!', 'ভুল থেকেই শেখা হয়!'], ['Try again!', 'Almost there!', 'Don’t give up!', 'Mistakes help us learn!']))[0], 'bad'); },
    win(text) { Snd.play('win'); const m = text || T('জিতে গেছ! 🎉', 'You did it! 🎉'); U.toast(m, 'win'); U.confetti(140); setTimeout(() => U.say(m, null, 'cheer'), 900); },
    say(text, lang, mood) { // টেক্সট-টু-স্পিচ — kvoice.js সবচেয়ে স্বাভাবিক ভয়েস বেছে প্রাণবন্তভাবে পড়ে
      try { if (!Lab.voiceOn) return false; if (window.KVOICE) return KVOICE.speak(text, lang || (LANG === 'en' ? 'en-US' : 'bn-BD'), mood);
        if (!window.speechSynthesis) return false; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang || 'bn-BD'; u.rate = .95; u.pitch = 1.1; speechSynthesis.speak(u); return true; } catch (e) { return false; }
    },
    confetti(n) {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let c = $('#confetti'); const W = c.width = innerWidth, H = c.height = innerHeight, g = c.getContext('2d');
      const cols = ['#e8590c', '#d6336c', '#7048e8', '#1c7ed6', '#0ca678', '#f08c00', '#fab005'];
      for (let i = 0; i < n; i++) parts.push({ x: W / 2 + (Math.random() - .5) * W * .4, y: H * .35, vx: (Math.random() - .5) * 13, vy: -Math.random() * 9 - 3, r: Math.random() * 7 + 4, c: cols[i % cols.length], a: Math.random() * 6, l: 100 + Math.random() * 50 });
      if (!raf) { const tick = () => { g.clearRect(0, 0, W, H); parts = parts.filter(p => p.l-- > 0 && p.y < H + 20); parts.forEach(p => { p.vy += .28; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.a += .2; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = Math.min(1, p.l / 30); g.fillStyle = p.c; g.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); g.restore(); }); raf = parts.length ? requestAnimationFrame(tick) : 0; }; tick(); }
    },
    // লেখচিত্র (গ্রাফ) সাহায্যকারী: const G = U.graph(svg, {x0:-5,x1:5,y0:-5,y1:5,W:600,H:400}); G.axes(); G.fn(x=>x*x,{stroke:'red'})
    graph(svg, o) {
      o = Object.assign({ W: 600, H: 400, pad: 30, x0: -5, x1: 5, y0: -5, y1: 5 }, o);
      const X = x => o.pad + (x - o.x0) / (o.x1 - o.x0) * (o.W - 2 * o.pad), Y = y => o.H - o.pad - (y - o.y0) / (o.y1 - o.y0) * (o.H - 2 * o.pad);
      const IX = px => o.x0 + (px - o.pad) / (o.W - 2 * o.pad) * (o.x1 - o.x0), IY = py => o.y0 + (o.H - o.pad - py) / (o.H - 2 * o.pad) * (o.y1 - o.y0);
      const G = { X, Y, IX, IY, o,
        axes(step, lab) { step = step || 1; const g = U.svg('g', {}, svg);
          for (let x = Math.ceil(o.x0 / step) * step; x <= o.x1 + 1e-9; x += step) { U.svg('line', { x1: X(x), x2: X(x), y1: Y(o.y0), y2: Y(o.y1), stroke: 'var(--line)', 'stroke-width': 1 }, g); if (lab !== false && Math.abs(x) > 1e-9) { const t = U.svg('text', { x: X(x), y: Y(0) + 16, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--mute)' }, g); t.textContent = bnD(+x.toFixed(2)).replace('-', '−'); } }
          const ys = o.ystep || step; for (let y = Math.ceil(o.y0 / ys) * ys; y <= o.y1 + 1e-9; y += ys) { U.svg('line', { x1: X(o.x0), x2: X(o.x1), y1: Y(y), y2: Y(y), stroke: 'var(--line)', 'stroke-width': 1 }, g); if (lab !== false && Math.abs(y) > 1e-9) { const t = U.svg('text', { x: X(0) - 6, y: Y(y) + 4, 'text-anchor': 'end', 'font-size': 12, fill: 'var(--mute)' }, g); t.textContent = bnD(+y.toFixed(2)).replace('-', '−'); } }
          if (o.y0 <= 0 && o.y1 >= 0) U.svg('line', { x1: X(o.x0), x2: X(o.x1), y1: Y(0), y2: Y(0), stroke: 'var(--ink)', 'stroke-width': 2 }, g);
          if (o.x0 <= 0 && o.x1 >= 0) U.svg('line', { x1: X(0), x2: X(0), y1: Y(o.y0), y2: Y(o.y1), stroke: 'var(--ink)', 'stroke-width': 2 }, g); return g; },
        fn(f, attrs, a, b, n) { a = a == null ? o.x0 : a; b = b == null ? o.x1 : b; n = n || 300; let d = '', pen = false;
          for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); if (!isFinite(y) || y > o.y1 + (o.y1 - o.y0) * 2 || y < o.y0 - (o.y1 - o.y0) * 2) { pen = false; continue; } d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); pen = true; }
          return U.svg('path', Object.assign({ d, fill: 'none', stroke: '#1c7ed6', 'stroke-width': 3, 'stroke-linejoin': 'round' }, attrs || {}), svg); },
        dot(x, y, attrs) { return U.svg('circle', Object.assign({ cx: X(x), cy: Y(y), r: 7, fill: '#e03131' }, attrs || {}), svg); },
        text(x, y, s, attrs) { const t = U.svg('text', Object.assign({ x: X(x), y: Y(y), 'font-size': 15, 'font-weight': 700, fill: 'var(--ink)' }, attrs || {}), svg); t.textContent = s; return t; }
      };
      return G;
    },
    // পাশে সরানোর (স্লাইড) ব্যবস্থা: চওড়া জিনিস এর ভেতরে রাখো।
    // U.scroller(ভেতরের উপাদান, {minWidth: 760, fit: true}) → ◀ ▶ বোতাম, আঙুল/মাউস দিয়ে টানা, “পুরোটা দেখাও” বোতাম, অবস্থান-দণ্ড
    scroller(inner, o) {
      o = o || {}; const w = U.el('div', { class: 'scr' }), bar = U.el('div', { class: 'scrBar' }), vp = U.el('div', { class: 'scrVp', tabindex: '0', 'aria-label': 'পাশে সরানো যায় এমন অংশ' }), thumb = U.el('div', { class: 'scrTrack' }, '<i></i>');
      if (o.minWidth) inner.style.minWidth = o.minWidth + 'px';
      vp.appendChild(inner);
      const L = U.el('button', { class: 'btn scrBtn', 'aria-label': 'বাঁয়ে সরাও' }, '◀'), R = U.el('button', { class: 'btn scrBtn', 'aria-label': 'ডানে সরাও' }, '▶'), hint = U.el('span', { class: 'hint scrHint' }, '👆 আঙুল দিয়ে ডানে-বাঁয়ে টানো');
      const go = d => { vp.scrollBy({ left: d * vp.clientWidth * .7, behavior: 'smooth' }); Snd.play('slide'); };
      L.onclick = () => go(-1); R.onclick = () => go(1);
      bar.append(L, thumb, R);
      if (o.fit) { const F = U.el('button', { class: 'btn scrBtn' }, T('⤢ পুরোটা দেখাও', '⤢ Fit all')); F.onclick = () => { const on = w.classList.toggle('fit'); inner.style.minWidth = on ? '0' : (o.minWidth || 0) + 'px'; F.textContent = on ? T('🔍 বড় করে দেখো', '🔍 Zoom in') : T('⤢ পুরোটা দেখাও', '⤢ Fit all'); Snd.play('whoosh'); upd(); }; bar.append(F); }
      bar.append(hint); w.append(bar, vp);
      const upd = () => { const max = vp.scrollWidth - vp.clientWidth, i = thumb.firstChild; const need = max > 2; bar.classList.toggle('none', !need); if (!need) return; i.style.width = Math.max(12, vp.clientWidth / vp.scrollWidth * 100) + '%'; i.style.marginLeft = (vp.scrollLeft / vp.scrollWidth * 100) + '%'; L.disabled = vp.scrollLeft < 2; R.disabled = vp.scrollLeft > max - 2; };
      vp.addEventListener('scroll', upd, { passive: true }); new ResizeObserver(upd).observe(vp); setTimeout(upd, 50);
      // মাউস দিয়ে টেনে সরানো (টাচে ব্রাউজার নিজেই সরায়)
      let sx = null, sl = 0, moved = false;
      vp.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; sx = e.clientX; sl = vp.scrollLeft; moved = false; });
      addEventListener('pointermove', e => { if (sx === null) return; const d = e.clientX - sx; if (Math.abs(d) > 5) { moved = true; vp.scrollLeft = sl - d; vp.style.cursor = 'grabbing'; } });
      addEventListener('pointerup', () => { sx = null; vp.style.cursor = ''; });
      vp.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
      vp.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
      w.scrollToEl = el => { const r = el.getBoundingClientRect(), v = vp.getBoundingClientRect(); vp.scrollBy({ left: r.left - v.left - v.width / 2 + r.width / 2, behavior: 'smooth' }); };
      return w;
    },
    num(v, d) { return bnD(+(+v).toFixed(d == null ? 2 : d)).replace('-', '−'); },
    // উত্তর যাচাইয়ের ছোট ফর্ম: U.ask(parent, 'প্রশ্ন', সঠিক উত্তর, onRight)
    ask(parent, q, answer, onRight) {
      const f = U.el('form', { class: 'ask' }); f.innerHTML = `<span>${q}</span><input inputmode="numeric" autocomplete="off" aria-label="উত্তর"><button class="btn pri">${T('যাচাই', 'Check')}</button>`;
      f.onsubmit = e => { e.preventDefault(); const v = f.querySelector('input').value.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).trim(); if (!v) return; if (String(answer) === v || Math.abs(parseFloat(v) - parseFloat(answer)) < 1e-9) { U.good(); onRight && onRight(); } else U.bad(); };
      parent.appendChild(f); return f;
    }
  };
  let parts = [], raf = 0;

  // ---------------- টুলের ঝুলে থাকা টাইমার ----------------
  // কোনো টুল setTimeout দিয়ে পরে কিছু আঁকতে চাইলে আর ততক্ষণে অন্য টুলে চলে গেলে, পুরোনো কাজটা নতুন পাতায় ত্রুটি ঘটাত।
  // তাই টুলের ফাইল (tools/…) থেকে সরাসরি বানানো টাইমার মনে রাখা হয়, আর টুল বদলালে সেগুলো বাতিল হয়।
  const _st = window.setTimeout.bind(window), _ct = window.clearTimeout.bind(window), toolTimers = new Set();
  window.setTimeout = function (f, ms, ...a) {
    let id; const fn = typeof f === 'function' ? (...x) => { toolTimers.delete(id); return f(...x); } : f;
    id = _st(fn, ms, ...a);
    try { const st = (new Error().stack || '').split('\n').filter(l => l.trim() && !/^Error/.test(l)), caller = st[1] || ''; /* [0] = এই ফাংশন, [1] = যে ডেকেছে */ if (/\/tools\//.test(caller)) toolTimers.add(id); } catch (e) {}
    return id;
  };
  const clearToolTimers = () => { toolTimers.forEach(i => _ct(i)); toolTimers.clear(); };

  // ---------------- রেজিস্ট্রি ----------------
  window.Lab = {
    U, CATS, SUBJECTS, tools, voiceOn: store.get('voice', true), lang: LANG, T,
    register(t) { if (!t.id || !/^[a-z0-9-]+$/.test(t.id)) { console.warn('টুলের id শুধু ছোট হাতের ইংরেজি অক্ষর, সংখ্যা ও - হতে পারে:', t.id); return; } if (tools.some(x => x.id === t.id)) { console.warn('একই id দুবার:', t.id); return; } tools.push(t); }
  };

  // ---------------- হোম পেজ ----------------
  let subj = store.get('subj', 'all'), cat = 'all', band = 0, q = '', cleanup = null, lv = store.get('level', null), hero0 = null, tagI = 0;
  const LV = () => (window.LEVELS || []).find(x => x.id === lv);
  // ---------- স্তর (ছোটদের / মাধ্যমিক / উচ্চ মাধ্যমিক / বিশ্ববিদ্যালয়): রং, ছবি, শিরোনাম ----------
  function renderLevel() {
    const L = LV(), bar = $('#lvBar'), ht = $('#heroT'), hl = $('#heroL'), ha = $('#heroArt'), tg = $('#heroTag');
    if (!bar || !ht) return;
    if (!hero0) hero0 = { t: ht.innerHTML, l: hl.innerHTML, a: ha.innerHTML };
    document.body.dataset.lv = L ? L.id : 'all';
    const all = (window.LEVELS || []).concat([window.LEVEL_ALL || { id: 'all', ic: '🌈', bn: 'সব স্তর', en: 'All levels', sub: '', subEn: '' }]);
    const first = lv === null;
    bar.className = 'lvBar' + (first ? ' big' : '');
    bar.innerHTML = (first ? `<h2>${T('তুমি কোন স্তরে পড়ো?', 'Which level are you at?')}</h2><p>${T('বাছলে খেলাঘর তোমার বয়সের মতো সেজে যাবে। পরে যেকোনো সময় বদলাতে পারবে।', 'Khelaghor will dress up for your age. You can change it any time.')}</p>` : '') +
      '<div class="lvRow">' + all.map(x => `<button class="lvB lv-${x.id}${(L ? L.id : first ? '' : 'all') === x.id ? ' on' : ''}" data-lv="${x.id}"><span class="lvIc">${x.ic}</span><span><b>${esc(T(x.bn, x.en))}</b><small>${esc(T(x.sub, x.subEn))}</small></span></button>`).join('') + '</div>';
    if (L) { ht.textContent = T(L.h1[0], L.h1[1]); hl.textContent = T(L.lead[0], L.lead[1]); ha.innerHTML = L.art; tagI = 0; tg.textContent = T(L.tags[0][0], L.tags[0][1]); tg.hidden = false; }
    else { ht.innerHTML = hero0.t; hl.innerHTML = hero0.l; ha.innerHTML = hero0.a; tg.hidden = true; }
  }
  setInterval(() => { const L = LV(), tg = $('#heroTag'); if (!L || !tg || $('#home').hidden || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return; tg.classList.add('out'); setTimeout(() => { tagI = (tagI + 1) % L.tags.length; tg.textContent = T(L.tags[tagI][0], L.tags[tagI][1]); tg.classList.remove('out'); }, 350); }, 4200);
  document.addEventListener('click', e => { const b = e.target.closest('#lvBar [data-lv]'); if (!b) return; lv = b.dataset.lv; store.set('level', lv); band = 0; Snd.play('magic'); home(); window.dispatchEvent(new Event('lab-level')); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  const catOf = t => CATS.find(c => c.id === t.cat) || CATS[0];
  const EN = () => window.LAB_EN || {};
  const nm = x => T(x.bn || x.name, x.en), tName = t => T(t.name, t.en || t.name), tDesc = t => T(t.desc || '', t.descEn || EN()[t.id] || t.desc || ''), N = n => LANG === 'en' ? n + ' tools' : bnD(n) + 'টি টুল';
  function home() {
    renderLevel();
    const L = LV(), fav = store.get('fav', []), recent = store.get('recent', []), [g0, g1] = L ? L.g : BANDS[band].slice(1), useG = L ? 1 : band;
    const inLv = t => L ? window.levelHas(L, t, catOf) : (!useG || (t.grades || []).some(g => g >= g0 && g <= g1)), lvTools = tools.filter(inLv);
    if (subj !== 'all' && !lvTools.some(t => catOf(t).s === subj)) subj = 'all';
    $('#subjects').innerHTML = [{ id: 'all', bn: 'সব বিষয়', en: 'All subjects', sub: N(lvTools.length), c: '#1d2340', icon: '★' }].concat(SUBJECTS.filter(s => lvTools.some(t => catOf(t).s === s.id))).map(s => { const n = s.id === 'all' ? lvTools.length : lvTools.filter(t => catOf(t).s === s.id).length; return `<button data-s="${s.id}" class="subj ${subj === s.id ? 'on' : ''}" style="--c:${s.c}"><span class="sIc">${s.icon}</span><span><b>${esc(nm(s))}</b><small>${s.id === 'all' ? esc(s.sub) : N(n) + ' · ' + esc(T(s.sub, s.subEn))}</small></span></button>`; }).join('');
    { let w = document.getElementById('subjWhy'); if (!w) { w = document.createElement('div'); w.id = 'subjWhy'; $('#subjects').after(w); } const sw = subj !== 'all' && (window.LAB_WHY_SUBJ || {})[subj], sj = SUBJECTS.find(x => x.id === subj);
      w.innerHTML = sw ? `<div class="whyCard sm"><div><h4>🎯 ${esc(nm(sj))} — ${T('কেন শিখব?', 'why learn it?')}</h4><p>${esc(LANG === 'en' ? sw[2] : sw[0])}</p></div><div><h4>🌍 ${T('কোথায় কাজে লাগে?', 'Where is it used?')}</h4><p>${esc(LANG === 'en' ? sw[3] : sw[1])}</p></div></div>` : ''; }
    const cats = CATS.filter(c => subj === 'all' || c.s === subj);
    if (cat !== 'all' && cat !== 'fav' && !cats.some(c => c.id === cat)) cat = 'all';
    $('#chips').innerHTML = [['all', T('সব', 'All')], ['fav', T('★ প্রিয়', '★ Favourites')]].concat(cats.filter(c => lvTools.some(t => t.cat === c.id)).map(c => [c.id, nm(c)])).map(([id, t]) => { const c = CATS.find(c => c.id === id); return `<button data-c="${id}" class="${cat === id ? 'on' : ''}" style="${c ? '--c:' + c.c : ''}">${esc(t)}</button>`; }).join('');
    $('#grades').hidden = !!L;
    $('#grades').innerHTML = BANDS.map(([t], i) => `<button data-g="${i}" class="${band === i ? 'on' : ''}">${i && i < 5 ? T('শ্রেণি ', 'Class ') + t : t}</button>`).join('');
    const list = tools.filter(t => (subj === 'all' || catOf(t).s === subj) && (cat === 'all' || (cat === 'fav' ? fav.includes(t.id) : t.cat === cat)) && inLv(t) && (!q || (t.name + ' ' + (t.en || '') + ' ' + (t.zh || '') + ' ' + (t.desc || '') + ' ' + tDesc(t) + ' ' + catOf(t).bn + ' ' + (catOf(t).en || '')).toLowerCase().includes(q.toLowerCase())));
    if (L) { const mg = t => Math.min(...(t.grades && t.grades.length ? t.grades : [99])), dir = L.id === 'kid' || L.id === 'mid' ? 1 : -1; list.sort((a, b) => dir * (mg(a) - mg(b))); } // স্তরের সবচেয়ে মানানসই টুল আগে
    $('#grid').innerHTML = list.length ? list.map(t => { const c = catOf(t); return `<a class="tile" href="#${t.id}" style="--c:${c.c}"><span class="ic">${t.icon || ''}</span><b>${esc(tName(t))}</b><small>${esc(tDesc(t))}</small>${fav.includes(t.id) ? '<i class="star">★</i>' : ''}</a>`; }).join('') : '<p class="empty">' + T('কিছু পাওয়া যায়নি। অন্য শব্দে খোঁজো বা ফিল্টার বদলাও।', 'Nothing found. Try another word or filter.') + '</p>';
    const rec = recent.map(id => tools.find(t => t.id === id)).filter(Boolean).slice(0, 6);
    $('#recent').innerHTML = rec.length ? '<span>' + T('সম্প্রতি খোলা:', 'Recently opened:') + '</span>' + rec.map(t => `<a href="#${t.id}">${esc(tName(t))}</a>`).join('') : '';
    $('#count').textContent = N(list.length);
  }
  $('#subjects').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { subj = b.dataset.s; store.set('subj', subj); cat = 'all'; Snd.play('whoosh'); home(); } };
  // বিভাগ-চিপের সারি মাউস দিয়েও টেনে সরানো যায়, আর দুই পাশে তীর
  ['#chips', '#grades'].forEach(id => { const el = $(id); let sx = null, sl = 0, mv = false; el.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { sx = e.clientX; sl = el.scrollLeft; mv = false; } }); addEventListener('pointermove', e => { if (sx !== null && Math.abs(e.clientX - sx) > 5) { mv = true; el.scrollLeft = sl - (e.clientX - sx); } }); addEventListener('pointerup', () => sx = null); el.addEventListener('click', e => { if (mv) { e.stopPropagation(); mv = false; } }, true); });
  document.querySelectorAll('.chipNav').forEach(b => b.onclick = () => { $('#chips').scrollBy({ left: +b.dataset.d * 240, behavior: 'smooth' }); Snd.play('slide'); });
  $('#chips').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { cat = b.dataset.c; Snd.play('click'); home(); } };
  $('#grades').onclick = e => { const b = e.target.closest('[data-g]'); if (b) { band = +b.dataset.g; Snd.play('click'); home(); } };
  $('#search').oninput = e => { q = e.target.value.trim(); home(); };

  // ---------------- টুল পেজ ----------------
  function open(t) {
    const recent = store.get('recent', []).filter(x => x !== t.id); recent.unshift(t.id); store.set('recent', recent.slice(0, 12));
    const fav = store.get('fav', []), c = catOf(t), sj = SUBJECTS.find(x => x.id === c.s);
    $('#tool').style.setProperty('--c', c.c);
    $('#tTitle').innerHTML = `<span class="ic sm">${t.icon || ''}</span><span><b>${esc(tName(t))}</b><small>${esc(sj ? nm(sj) + ' › ' : '')}${esc(nm(c))}${t.grades ? T(' · শ্রেণি ', ' · Class ') + (t.grades.length > 4 ? bnD(t.grades[0]) + '–' + bnD(Math.min(12, t.grades[t.grades.length - 1])) + (t.grades.some(g => g > 12) ? '+' : '') : t.grades.map(bnD).join(', ')) : ''}${t.zh ? ' · ' + esc(t.zh) : ''}</small></span>`;
    $('#tFav').textContent = fav.includes(t.id) ? '★' : '☆';
    $('#help').innerHTML = LANG === 'en' ? (t.helpEn || ((window.LAB_HELP_EN || {})[t.id] ? '<p>' + esc(window.LAB_HELP_EN[t.id]) + '</p>' + (t.help ? '<details><summary>Detailed guide (Bangla)</summary>' + t.help + '</details>' : '') : '') || `<p><b>${esc(tName(t))}:</b> ${esc(tDesc(t))}.</p>` + (t.help ? '<details><summary>Detailed guide (Bangla)</summary>' + t.help + '</details>' : '')) : (t.help || '<p>এই টুলের নির্দেশনা এখনো লেখা হয়নি।</p>'); $('#help').hidden = !store.get('helpOpen', true);
    const st = $('#stage'); st.innerHTML = ''; st.className = 'stage';
    U._mid = (U._mid || 0) + 1;
    try { cleanup = t.mount(st, U) || null; } catch (err) { console.error(err); st.innerHTML = '<p class="empty">' + T('দুঃখিত, এই টুলটা চালু করা যায়নি। (', 'Sorry, this tool could not start. (') + esc(err.message) + ')</p>'; }
    whyBox(t, sj);
    Snd.play('whoosh');
  }
  // “কেন শিখব? কোথায় কাজে লাগে?” — প্রতিটা টুলের নিচে
  function whyBox(t, sj) {
    let w = document.getElementById('why'); if (!w) { w = document.createElement('section'); w.id = 'why'; w.className = 'why'; $('#stage').after(w); }
    const a = (window.LAB_WHY || {})[t.id], b = sj && (window.LAB_WHY_SUBJ || {})[sj.id];
    const E = LANG === 'en', W = a || b;
    // কীভাবে খেলবে (অ্যানিমেশন) + আজই করে দেখো
    const tmp = document.createElement('div'); tmp.innerHTML = (E ? (t.helpEn || ((window.LAB_HELP_EN || {})[t.id] ? '<p>' + esc(window.LAB_HELP_EN[t.id]) + '</p>' : '')) : (t.help || '')) || (t.help || '');
    let steps = [...tmp.querySelectorAll('li')].map(li => li.textContent.trim()).filter(Boolean).slice(0, 6);
    if (!steps.length) { const p0 = tmp.querySelector('p'); if (p0) steps = [p0.textContent.trim()]; }
    const dd = (window.LAB_DO || {})[t.id] || (sj && (window.LAB_DO_SUBJ || {})[sj.id]), todo = dd ? (E ? dd[1] : dd[0]).split('|') : [];
    const how = `<div class="howPlay"><div class="row" style="justify-content:space-between"><h4>🕹️ ${T('কীভাবে খেলবে / ব্যবহার করবে', 'How to play / use it')}</h4><button class="btn pri" id="tourBtn">🎬 ${T('অ্যানিমেশনে দেখাও', 'Show me')}</button></div>${steps.length ? `<ol class="howSteps">${steps.map((x, i) => `<li style="animation-delay:${i * .12}s">${esc(x)}</li>`).join('')}</ol>` : ''}</div>` +
      (todo.length ? `<div class="howToday"><h4>✅ ${T('আজই করে দেখো — শেখাটা জীবনে লাগাও', 'Try it today — use what you learned')}</h4><ul>${todo.map(x => `<li><label><input type="checkbox" data-todo="${esc(t.id)}:${esc(x.slice(0, 20))}"> ${esc(x)}</label></li>`).join('')}</ul></div>` : '');
    w.innerHTML = how + (a || b ? `<div class="whyCard"><div><h4>🎯 ${T('কেন শিখব?', 'Why learn this?')}</h4><p>${esc(E ? W[2] : W[0])}</p></div><div><h4>🌍 ${T('বাস্তব জীবনে কোথায় কাজে লাগে?', 'Where is it used in real life?')}</h4><p>${esc(E ? W[3] : W[1])}</p></div>${a && b ? `<details><summary>${esc(T('পুরো বিষয়টা কেন জরুরি', 'Why the whole subject matters'))}: ${esc(nm(sj))}</summary><p>${esc(E ? b[2] : b[0])}</p><p>${esc(E ? b[3] : b[1])}</p></details>` : ''}</div>` : '');
    const tb = w.querySelector('#tourBtn'); if (tb) tb.onclick = () => { Snd.play('magic'); window.LabTour && LabTour.start($('#stage')); };
    const done = store.get('todo', {}); w.querySelectorAll('[data-todo]').forEach(c => { c.checked = !!done[c.dataset.todo]; c.onchange = () => { const d = store.get('todo', {}); if (c.checked) { d[c.dataset.todo] = Date.now(); U.good(T('শাবাশ! শেখাটা কাজে লাগালে 🌟', 'Great — you used it in real life 🌟')); } else delete d[c.dataset.todo]; store.set('todo', d); }; });
  }
  $('#tFav').onclick = () => { const id = location.hash.slice(1); let f = store.get('fav', []); f = f.includes(id) ? f.filter(x => x !== id) : f.concat(id); store.set('fav', f); $('#tFav').textContent = f.includes(id) ? '★' : '☆'; Snd.play(f.includes(id) ? 'magic' : 'click'); };
  $('#tHelp').onclick = () => { const h = $('#help'); h.hidden = !h.hidden; store.set('helpOpen', !h.hidden); Snd.play('click'); };
  $('#tFull').onclick = () => { try { document.fullscreenElement ? document.exitFullscreen() : $('#tool').requestFullscreen(); } catch (e) {} };
  const sBtn = $('#sound'); const sDraw = () => { sBtn.textContent = Snd.isOn() ? '🔊' : '🔇'; sBtn.setAttribute('aria-label', Snd.isOn() ? T('সাউন্ড বন্ধ করো', 'Sound off') : T('সাউন্ড চালু করো', 'Sound on')); };
  Snd.setOn(store.get('sound', true)); sDraw();
  // সাউন্ড চালু হলে “টিং-টিং” আর কণ্ঠে “সাউন্ড চালু”; বন্ধের আগে নরম নেমে যাওয়া শব্দ
  sBtn.onclick = () => {
    if (!Snd.isOn()) { Snd.setOn(true); store.set('sound', true); sDraw(); Snd.play('on'); U.toast(T('🔊 সাউন্ড চালু', '🔊 Sound on'), 'good'); setTimeout(() => U.say(T('সাউন্ড চালু', 'Sound on'), null, 'cheer'), 450); }
    else { Snd.play('off'); U.toast(T('🔇 সাউন্ড বন্ধ', '🔇 Sound off'), 'bad'); store.set('sound', false); setTimeout(() => { Snd.setOn(false); sDraw(); }, 380); try { window.KVOICE && KVOICE.cancel(); } catch (e) {} }
  };
  const vBtn = $('#voice'); const vDraw = () => { vBtn.textContent = Lab.voiceOn ? '🗣️' : '🤐'; vBtn.title = Lab.voiceOn ? T('কণ্ঠে বলা চালু', 'Voice on') : T('কণ্ঠে বলা বন্ধ', 'Voice off'); };
  const vToggle = () => { Lab.voiceOn = !Lab.voiceOn; store.set('voice', Lab.voiceOn); vDraw(); Snd.play(Lab.voiceOn ? 'on' : 'off'); if (Lab.voiceOn) setTimeout(() => U.say(T('কণ্ঠ চালু। চলো শিখি!', 'Voice on. Let’s learn!'), null, 'cheer'), 300); else try { KVOICE.cancel(); } catch (e) {} };
  vDraw(); vBtn.onclick = () => { Snd.play('click'); window.KVOICE ? KVOICE.panel(T, vToggle, () => Lab.voiceOn) : vToggle(); };

  // ভাষা বদল (বাংলা ⇄ English)
  const STATIC = { '#heroT': ['ছুঁয়ে, টেনে, খেলে — শেখো', 'Touch, drag, play — learn'], '#heroL': [null, 'From class 1 to higher secondary and beyond: maths, geometry, algebra, trigonometry, calculus, physics, chemistry, technology, cyber security and memory skills — hands-on interactive tools with sound and animation. Free and open source.'], '#footA': [null, '<b>© 2026 Md Mahfuzur Rahman</b> · source available for noncommercial use only (PolyForm Noncommercial) — no selling or ad-funded copies. Anyone can add a new tool. Each tool is one file in <code>tools/subject/</code>. Guide: <code>CONTRIBUTING.md</code>. Privacy: no ads, no tracking, nothing leaves your device — <a href="privacy.html">privacy policy</a>.'] };
  if (LANG === 'en') { document.documentElement.lang = 'en'; for (const k in STATIC) { const e = $(k); if (e && STATIC[k][1]) e.innerHTML = STATIC[k][1]; } const lg = document.querySelector('.logo span:last-child'); if (lg) lg.textContent = 'Khelaghor'; document.title = 'Khelaghor — learn by playing'; SUBJECTS[0].icon = '123'; const ht = document.querySelector('.heroArt text'); if (ht) ht.textContent = '1+2'; const sr = $('#search'); if (sr) sr.placeholder = 'Search: Pythagoras, lens, periodic table, clock…'; }
  const lBtn = $('#lang'); if (lBtn) { lBtn.textContent = LANG === 'en' ? 'বাং' : 'EN'; lBtn.title = LANG === 'en' ? 'বাংলায় দেখাও' : 'Show in English'; lBtn.onclick = () => { store.set('lang', LANG === 'en' ? 'bn' : 'en'); Snd.play('magic'); setTimeout(() => location.reload(), 120); }; }

  function route() {
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    clearToolTimers();
    try { speechSynthesis.cancel(); } catch (e) {}
    const id = location.hash.slice(1), t = tools.find(x => x.id === id);
    $('#home').hidden = !!t; $('#tool').hidden = !t;
    if (t) open(t); else home();
    scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  addEventListener('load', () => { tools.sort((a, b) => (a.order || 99) - (b.order || 99)); route(); });
})();
