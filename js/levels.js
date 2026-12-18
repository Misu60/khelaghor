/*
 * levels.js — স্তর অনুযায়ী খেলাঘরের চেহারা
 *  ছোটদের (প্রাথমিক ১–৫), মাধ্যমিক (৬–১০), উচ্চ মাধ্যমিক (১১–১২), বিশ্ববিদ্যালয় ও সবার জন্য।
 *  প্রতিটা স্তরের নিজের রং, ছবি, শিরোনাম, ঘুরে ঘুরে আসা ছোট বার্তা আর টাইলের ধরন (css: body[data-lv=…])।
 *  স্তর বাছলে হোমে শুধু সেই শ্রেণির টুল দেখায়; "সব স্তর" বাছলে আগের মতো সব।
 *  সব ছবি এই প্রকল্পের নিজের আঁকা SVG।
 */
window.LEVELS = [
  { id: 'kid', g: [1, 5], ic: '🧸', bn: 'ছোটদের খেলাঘর', en: 'Little ones', sub: 'প্রাথমিক · শ্রেণি ১–৫', subEn: 'Primary · class 1–5',
    h1: ['চলো খেলি, চলো শিখি!', 'Let’s play, let’s learn!'],
    tags: [['গুনে দেখো, ছুঁয়ে দেখো, টেনে দেখো', 'Count it, touch it, drag it'], ['ভুল হলে ভয় নেই — আবার খেলো!', 'Mistakes are fine — play again!'], ['প্রতিদিন একটা খেলা, একটা নতুন জিনিস', 'One game a day, one new thing'], ['ঘড়ি, টাকা, ভাগ, আকার — সব খেলনা', 'Clocks, money, sharing, shapes — all toys']],
    lead: ['সংখ্যা, যোগ-বিয়োগ, ঘড়ি, টাকা, আকার আর ভালো অভ্যাস — বড় বোতাম, রঙিন ছবি আর মজার শব্দে।', 'Numbers, adding, clocks, money, shapes and good habits — with big buttons, bright pictures and fun sounds.'],
    art: '<svg viewBox="0 0 320 220"><circle cx="262" cy="52" r="30" fill="#ffd43b"/><g stroke="#ffd43b" stroke-width="5" stroke-linecap="round"><path d="M262 8v10M262 86v10M218 52h10M296 52h10M231 21l7 7M286 76l7 7M231 83l7-7M286 28l7-7"/></g><circle cx="252" cy="47" r="3.5" fill="#5c3d00"/><circle cx="272" cy="47" r="3.5" fill="#5c3d00"/><path d="M251 60q11 9 22 0" stroke="#5c3d00" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 70c0-30 50-30 50 0 0 26-50 26-50 0z" fill="#ff8787"/><path d="M65 96l-3 30" stroke="#868e96" stroke-width="2"/><text x="65" y="80" font-size="30" font-weight="800" text-anchor="middle" fill="#fff">১</text><path d="M110 56c0-28 46-28 46 0 0 24-46 24-46 0z" fill="#74c0fc"/><path d="M133 80l2 40" stroke="#868e96" stroke-width="2"/><text x="133" y="66" font-size="28" font-weight="800" text-anchor="middle" fill="#fff">২</text><path d="M168 88c0-26 42-26 42 0 0 22-42 22-42 0z" fill="#69db7c"/><path d="M189 110l-2 20" stroke="#868e96" stroke-width="2"/><text x="189" y="97" font-size="26" font-weight="800" text-anchor="middle" fill="#fff">৩</text><rect x="22" y="150" width="56" height="56" rx="12" fill="#ff922b"/><rect x="84" y="166" width="40" height="40" rx="10" fill="#cc5de8"/><rect x="40" y="110" width="40" height="40" rx="10" fill="#4dabf7"/><g transform="translate(232 150)"><path d="M30 0l9 19 21 3-15 15 4 21-19-10-19 10 4-21L0 22l21-3z" fill="#fab005"/><circle cx="24" cy="28" r="2.6" fill="#5c3d00"/><circle cx="36" cy="28" r="2.6" fill="#5c3d00"/><path d="M25 36q5 5 10 0" stroke="#5c3d00" stroke-width="2.4" fill="none" stroke-linecap="round"/></g><path d="M140 206q30-34 60 0" fill="#b2f2bb"/></svg>' },
  { id: 'mid', g: [6, 10], ic: '🚀', bn: 'আবিষ্কারের ঘর', en: 'Explorers', sub: 'মাধ্যমিক · শ্রেণি ৬–১০', subEn: 'Secondary · class 6–10',
    h1: ['প্রশ্ন করো, পরীক্ষা করো, আবিষ্কার করো', 'Ask, test, discover'],
    tags: [['বইয়ের সূত্র এখানে নড়েচড়ে', 'Textbook formulas come alive here'], ['পরীক্ষাগার তোমার হাতের মুঠোয়', 'A lab in your pocket'], ['জ্যামিতি থেকে কোডিং — খেলতে খেলতে', 'Geometry to coding — through play'], ['ভুল করো, কারণ খোঁজো, আবার চেষ্টা করো', 'Get it wrong, find out why, try again']],
    lead: ['জ্যামিতি, বীজগণিত, পদার্থ, রসায়ন, জীববিজ্ঞান, প্রোগ্রামিং আর ইতিহাস — স্লাইডার নাড়াও, ফল সাথে সাথে দেখো।', 'Geometry, algebra, physics, chemistry, biology, coding and history — move a slider and see the result at once.'],
    art: '<svg viewBox="0 0 320 220"><circle cx="230" cy="70" r="40" fill="#ffd8a8"/><ellipse cx="230" cy="70" rx="66" ry="14" fill="none" stroke="#f08c00" stroke-width="5" transform="rotate(-18 230 70)"/><g transform="translate(70 30) rotate(35)"><path d="M30 0c18 20 18 60 10 90H20C12 60 12 20 30 0z" fill="#e9ecef" stroke="#495057" stroke-width="3"/><circle cx="30" cy="40" r="10" fill="#74c0fc" stroke="#495057" stroke-width="3"/><path d="M20 70L4 96l18-6zM40 70l16 26-18-6z" fill="#fa5252"/><path d="M22 92q8 26 16 0" fill="#ffa94d"/></g><g transform="translate(160 120)"><path d="M18 0h24v34l22 46c3 8-2 14-10 14H6c-8 0-13-6-10-14l22-46z" fill="#e3fafc" stroke="#0b7285" stroke-width="3"/><path d="M2 76l14-28h28l14 28c2 6-1 10-7 10H9c-6 0-9-4-7-10z" fill="#38d9a9"/><circle cx="22" cy="66" r="4" fill="#fff"/><circle cx="36" cy="58" r="3" fill="#fff"/></g><g transform="translate(250 150)"><circle cx="22" cy="22" r="20" fill="none" stroke="#1c7ed6" stroke-width="6"/><path d="M37 37l20 20" stroke="#1c7ed6" stroke-width="8" stroke-linecap="round"/></g><g fill="#fff" opacity=".9"><circle cx="40" cy="190" r="2"/><circle cx="300" cy="20" r="2"/><circle cx="140" cy="20" r="2.5"/><circle cx="20" cy="40" r="2"/></g></svg>' },
  { id: 'hsc', g: [11, 12], ic: '🎯', bn: 'গভীরে যাও', en: 'Go deeper', sub: 'উচ্চ মাধ্যমিক · শ্রেণি ১১–১২', subEn: 'Higher secondary · class 11–12',
    h1: ['সূত্রের পেছনের কারণ বোঝো', 'Understand the why behind the formula'],
    tags: [['ক্যালকুলাস চোখে দেখো', 'See calculus with your own eyes'], ['ভর্তি পরীক্ষার ধারণাগুলো হাতে-কলমে', 'Admission-test ideas, hands-on'], ['সূত্র মুখস্থ নয় — প্রমাণ বোঝো', 'Don’t memorise — understand the proof'], ['ইঞ্জিনিয়ারিং ও চিকিৎসার ভিত এখানেই', 'The foundation of engineering and medicine']],
    lead: ['অন্তরজ-যোগজ, ভেক্টর, তরঙ্গ, ইলেকট্রনিক্স, জৈব রসায়ন, সাইবার নিরাপত্তা আর ইঞ্জিনিয়ারিং সূত্র — গভীর ব্যাখ্যা আর অ্যানিমেশনে।', 'Derivatives and integrals, vectors, waves, electronics, organic chemistry, cyber security and engineering formulas — explained in depth with animation.'],
    art: '<svg viewBox="0 0 320 220"><g stroke="rgba(255,255,255,.18)" stroke-width="1"><path d="M0 40h320M0 80h320M0 120h320M0 160h320M0 200h320M40 0v220M80 0v220M120 0v220M160 0v220M200 0v220M240 0v220M280 0v220"/></g><path d="M20 180C70 180 90 40 150 60s70 120 150 20" stroke="#ffd43b" stroke-width="5" fill="none"/><path d="M20 180C70 180 90 40 150 60V200H20z" fill="rgba(255,212,59,.25)"/><text x="40" y="44" font-size="34" font-weight="800" fill="#fff">∫ f(x) dx</text><g transform="translate(245 150)"><circle r="8" fill="#ff8787"/><ellipse rx="44" ry="15" fill="none" stroke="#a5d8ff" stroke-width="3"/><ellipse rx="44" ry="15" fill="none" stroke="#a5d8ff" stroke-width="3" transform="rotate(60)"/><ellipse rx="44" ry="15" fill="none" stroke="#a5d8ff" stroke-width="3" transform="rotate(-60)"/></g><text x="190" y="40" font-size="22" font-weight="700" fill="#b197fc">d/dx</text></svg>' },
  { id: 'uni', g: [13, 20], ic: '🎓', bn: 'গবেষণাগার', en: 'The lab', sub: 'বিশ্ববিদ্যালয় ও সবার জন্য', subEn: 'University & lifelong learners',
    h1: ['মডেল বানাও, যাচাই করো, প্রয়োগ করো', 'Model it, test it, apply it'],
    tags: [['এআই, ক্রিপ্টোগ্রাফি, নেটওয়ার্ক — ভেতর থেকে', 'AI, cryptography, networks — from the inside'], ['ইঞ্জিনিয়ারিংয়ের ৬৬টা সূত্র চলমান ছবিতে', '66 engineering & science formulas, animated'], ['ইতিহাস মানচিত্রে, দাবি যাচাইসহ', 'History on a map, with claims checked'], ['শেখার বিজ্ঞান: স্মৃতি, মনোযোগ, অভ্যাস', 'The science of learning: memory, focus, habits']],
    lead: ['মেশিন লার্নিংয়ের গণিত, সার্কিটে বাইনারি, এনক্রিপশন, ইঞ্জিনিয়ারিং সূত্র, ইতিহাসের মানচিত্র আর শেখার কৌশল — গভীরে যাওয়ার জন্য।', 'The maths of machine learning, binary in circuits, encryption, engineering formulas, history maps and learning science — for going deep.'],
    art: '<svg viewBox="0 0 320 220"><g stroke="#3bc9db" stroke-width="2" opacity=".8"><path d="M40 60L120 40M40 60L110 110M120 40L200 70M110 110L200 70M110 110L190 160M200 70L270 50M200 70L270 120M190 160L270 120M190 160L270 190"/></g><g fill="#0b7285" stroke="#99e9f2" stroke-width="3"><circle cx="40" cy="60" r="11"/><circle cx="120" cy="40" r="11"/><circle cx="110" cy="110" r="11"/><circle cx="200" cy="70" r="13"/><circle cx="190" cy="160" r="11"/><circle cx="270" cy="50" r="10"/><circle cx="270" cy="120" r="10"/><circle cx="270" cy="190" r="10"/></g><text x="20" y="196" font-family="monospace" font-size="18" fill="#69db7c">$ learn --deep_</text><text x="18" y="150" font-family="monospace" font-size="22" fill="#e599f7">[W]·x+b</text></svg>' }
];
window.LEVEL_ALL = { id: 'all', ic: '🌈', bn: 'সব স্তর', en: 'All levels', sub: 'সব শ্রেণির সব টুল', subEn: 'Every tool for every class' };

/* ---------- কোন টুল কোন স্তরে ----------
 * নিয়ম: (১) স্তরের জন্য মানানসই বিষয় হতে হবে — যেমন ছোটদের ভাগে পদার্থ-রসায়ন-বিশ্বযুদ্ধ নেই;
 *        (২) টুলের শ্রেণিগুলোর অন্তত কয়েকটা ওই স্তরে পড়তে হবে;
 *        (৩) টুল যে শ্রেণি থেকে শুরু, তা ওই স্তরের জন্য খুব নিচু বা খুব উঁচু হবে না
 *            (ফলে ১ম শ্রেণির খেলা উচ্চ মাধ্যমিকে, বা ৯ম শ্রেণির টুল ছোটদের ভাগে আসে না)।
 *  এরপর হাতে দেখা কিছু ব্যতিক্রম যোগ/বাদ (LEVEL_ADD / LEVEL_DEL)। “সব স্তর” বাছলে সব টুল একসাথে।
 */
window.LEVEL_SUBJ = { kid: ['math', 'learn', 'bio', 'life', 'lang', 'bd', 'tech', 'energy'], mid: ['math', 'hmath', 'physics', 'chem', 'tech', 'learn', 'bio', 'life', 'energy', 'lang', 'bd', 'world', 'heritage'], hsc: ['hmath', 'physics', 'chem', 'tech', 'learn', 'bio', 'energy', 'lang', 'world', 'heritage'], uni: ['hmath', 'physics', 'chem', 'tech', 'learn', 'energy', 'world', 'heritage'] };
window.LEVEL_RULE = { kid: [2, 1, 5], mid: [2, 3, 9], hsc: [1, 6, 12], uni: [1, 6, 20] }; // [স্তরে কমপক্ষে কয়টা শ্রেণি, শুরুর শ্রেণি সর্বনিম্ন, সর্বোচ্চ]
window.LEVEL_ADD = {
  kid: ['circle-area', 'pie-chart', 'phishing-spot'],
  mid: ['good-choices', 'safety', 'body-organs', 'arabic', 'daily-english', 'my-bangladesh', 'house-of-wisdom', 'memory-doctor', 'mind-map', 'scan-read', 'schulte'],
  hsc: ['feynman', 'mind-map', 'forgetting-curve', 'memory-palace', 'study-timer', 'techniques', 'chunking', 'memory-doctor', 'schulte', 'house-of-wisdom', 'arabic', 'daily-english', 'electricity-bill', 'scan-read'],
  uni: ['feynman', 'mind-map', 'forgetting-curve', 'memory-palace', 'study-timer', 'techniques', 'memory-doctor', 'derivative', 'integral', 'formula-world', 'ai-a-to-z', 'binary-adder', 'cipher-lab', 'house-of-wisdom', 'arabic']
};
window.LEVEL_DEL = { hsc: ['check-digit'] };
window.levelHas = function (L, t, catOf) {
  if (!L || !t) return true;
  if ((window.LEVEL_DEL[L.id] || []).includes(t.id)) return false;
  if ((window.LEVEL_ADD[L.id] || []).includes(t.id)) return true;
  const g = t.grades || []; if (!g.length) return false;
  const c = catOf ? catOf(t) : null, s = c && c.s, R = window.LEVEL_RULE[L.id], mn = Math.min.apply(null, g), n = g.filter(x => x >= L.g[0] && x <= L.g[1]).length;
  return (!s || window.LEVEL_SUBJ[L.id].includes(s)) && n >= R[0] && mn >= R[1] && mn <= R[2];
};
