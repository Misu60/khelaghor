// জ্ঞানের ঘর (বায়তুল হিকমাহ) ও মুসলিম সভ্যতার বিজ্ঞানীরা — লেভেল অনুযায়ী গল্প, বিজ্ঞানী, সময়রেখা, করে দেখো, কুইজ
// সব লেখা খেলাঘরের নিজের। কোনো বই থেকে কপি করা হয়নি। বিতর্কিত দাবিগুলো আলাদা করে চিহ্নিত।
Lab.register({
  id: 'house-of-wisdom', order: 1, name: 'জ্ঞানের ঘর: বায়তুল হিকমাহ', en: 'House of Wisdom', zh: '智慧宫', cat: 'heritage', grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  desc: 'মুসলিম সভ্যতার বিজ্ঞানীরা কী বানিয়েছেন, কবে, কীভাবে — লেভেল অনুযায়ী', descEn: 'What Muslim-era scientists made, when and how — by level',
  icon: '<svg viewBox="0 0 64 64"><path d="M8 56V28L32 10l24 18v28z" fill="#fff3bf" stroke="#e67700" stroke-width="3"/><path d="M24 56V38a8 8 0 0 1 16 0v18" fill="#ffd43b" stroke="#e67700" stroke-width="3"/><circle cx="32" cy="24" r="5" fill="#1c7ed6"/><path d="M14 56h36" stroke="#1d2340" stroke-width="3"/><path d="M44 18l6-8M50 22l8-4" stroke="#e67700" stroke-width="2"/></svg>',
  help: '<p><b>কী শিখবে:</b> প্রায় ৭৫০ থেকে ১৬০০ সাল পর্যন্ত বাগদাদ, কায়রো, কর্ডোভা, সমরকন্দ, ইস্তাম্বুলের মতো শহরে বিজ্ঞানীরা গণিত, চিকিৎসা, আলোকবিজ্ঞান, জ্যোতির্বিদ্যা আর প্রকৌশলে কী নতুন করেছিলেন।</p><ul><li>ওপরে নিজের <b>লেভেল</b> বাছো — ছোটদের জন্য সহজ গল্প, বড়দের জন্য পদ্ধতি আর বিতর্ক।</li><li><b>📖 গল্প:</b> জ্ঞানের ঘর কীভাবে গড়ে উঠল।</li><li><b>👳 বিজ্ঞানী:</b> কে, কবে, কোথায়, কী বানালেন, কেন নতুন ছিল, আজ কোথায় দেখি।</li><li><b>🕰️ সময়রেখা:</b> সবাইকে সালের ক্রমে দেখো।</li><li><b>🧪 করে দেখো:</b> আল-খাওয়ারিজমির বর্গ পূর্ণ করা, ইবনুল হাইসামের অন্ধকার ঘর (ক্যামেরা), আল-কিন্দির কোড ভাঙা, আল-বিরুনির পৃথিবী মাপা, আল-জাজারির ক্র্যাঙ্ক।</li><li><b>❓ কুইজ:</b> তোমার লেভেলের প্রশ্ন।</li></ul><p class="hint">ইতিহাসবিদরা সব বিষয়ে একমত নন। যেসব দাবি একটিমাত্র পরের সূত্রে পাওয়া বা নিয়ে বিতর্ক আছে, সেগুলো ⚠️ চিহ্ন দিয়ে আলাদা করা।</p>',
  helpEn: '<p>From about 750 to 1600, scholars in Baghdad, Cairo, Córdoba, Samarkand, Istanbul and elsewhere made major advances in maths, medicine, optics, astronomy and engineering.</p><ul><li>Pick your <b>level</b> at the top — simple stories for young children, methods and debates for older students.</li><li><b>Story · Scientists · Timeline · Try it · Quiz.</b></li><li>Hands-on: al-Khwarizmi completing the square, Ibn al-Haytham’s camera obscura, al-Kindi’s code-breaking, al-Biruni measuring the Earth, al-Jazari’s crank.</li></ul><p class="hint">Historians don’t agree on everything. Claims resting on a single late source or under debate are marked ⚠️.</p>',
  mount(root, U) {
    const t = U.t, EN = U.lang === 'en'; let lvl = +(localStorage.getItem('glab_howLvl') || 2), tab = 'story', field = 'all';
    // ---------- বিজ্ঞানীরা ----------
    // f: ক্ষেত্র · y: সময়কাল · yr: সময়রেখার সাল · p: স্থান · m: কী বানালেন (ছোট) · L: চার লেভেলের লেখা · e: ইংরেজি সারাংশ · now: আজ কোথায় · warn: সতর্কতা
    const S = [
      { n: 'মুহাম্মদ ইবনে মুসা আল-খাওয়ারিজমি', en: 'Muhammad ibn Musa al-Khwarizmi', f: 'math', y: 'আনু. ৭৮০–৮৫০', yr: 820, p: 'বাগদাদ', ic: '🧮',
        m: 'বীজগণিত (আল-জাবর) বই; ভারতীয় সংখ্যা-পদ্ধতি ছড়ানো',
        L: ['তিনি সংখ্যা দিয়ে ধাঁধা সমাধানের নিয়ম লিখেছিলেন। তাঁর নাম থেকেই কম্পিউটারের “অ্যালগরিদম” শব্দ এসেছে!', 'জ্ঞানের ঘরের এই গণিতবিদ “আল-জাবর” নামে বই লেখেন — সেখান থেকে “অ্যালজেব্রা” বা বীজগণিত। তিনি ভারতের ০-১-২…৯ সংখ্যা-পদ্ধতি নিয়েও বই লেখেন, যা পরে ইউরোপে পৌঁছায়।', 'তাঁর নতুনত্ব: অঙ্কটা কোন সংখ্যা দিয়ে, তা না ভেবে <b>সাধারণ নিয়ম</b> লেখা — যেকোনো x² + bx = c ধরনের সমীকরণ কীভাবে সমাধান হবে। তিনি প্রতিটা নিয়ম জ্যামিতির ছবি (বর্গ পূর্ণ করা) দিয়ে প্রমাণ করেছেন। উত্তরাধিকার আর জমি ভাগের বাস্তব সমস্যাতেও এগুলো ব্যবহার করেছেন।', 'তাঁর বীজগণিত ছিল কথায় লেখা (প্রতীক ছাড়া), সংখ্যা ধনাত্মক। তবু সমীকরণকে ছয়টা আদর্শ রূপে ভাগ করে প্রতিটার পদ্ধতি দেওয়াই আধুনিক বীজগণিতের ভিত্তি। তাঁর পাটিগণিতের বইয়ের লাতিন অনুবাদের শুরু “Dixit Algorizmi” থেকে “algorithm” শব্দ এসেছে।'],
        e: 'Wrote the book al-Jabr (source of the word “algebra”), solving equations with general rules proved by geometry; spread Indian numerals. “Algorithm” comes from his name.', now: 'অ্যালগরিদম, বীজগণিত, ০-৯ সংখ্যা' },
      { n: 'ইয়াকুব ইবনে ইসহাক আল-কিন্দি', en: 'Yaqub ibn Ishaq al-Kindi', f: 'math', y: 'আনু. ৮০১–৮৭৩', yr: 850, p: 'বাগদাদ', ic: '🔐',
        m: 'ফ্রিকোয়েন্সি বিশ্লেষণ দিয়ে গোপন কোড ভাঙা',
        L: ['তিনি গোপন চিঠি পড়ার একটা চালাক উপায় বের করেছিলেন — কোন অক্ষর বেশি আসে, গুনে দেখা!', 'আল-কিন্দি দার্শনিক, গণিতবিদ আর সংগীতজ্ঞ। তিনি লিখেছিলেন, প্রতিটা ভাষায় কিছু অক্ষর বেশি ব্যবহার হয়; তাই কোডে যে চিহ্ন বেশি, সেটা সম্ভবত সেই অক্ষর।', 'এটাই জানা ইতিহাসে <b>ফ্রিকোয়েন্সি বিশ্লেষণের</b> প্রথম লিখিত বর্ণনা — পরিসংখ্যান দিয়ে কোড ভাঙা। “করে দেখো” অংশে নিজেই চেষ্টা করো।', 'এর ফলে সাধারণ প্রতিস্থাপন কোড অনিরাপদ হয়ে যায়, আর পরে আরও জটিল কোডের প্রয়োজন হয়। আধুনিক ক্রিপ্টোগ্রাফির ইতিহাসে এটা গুরুত্বপূর্ণ ধাপ। তিনি আলোকবিজ্ঞান ও গ্রিক দর্শন আরবিতে আনার কাজেও ভূমিকা রাখেন।'],
        e: 'First known written description of frequency analysis for breaking codes; philosopher, mathematician and music theorist.', now: 'সাইবার নিরাপত্তা, কোড ভাঙা' },
      { n: 'বনু মুসা তিন ভাই', en: 'The Banu Musa brothers', f: 'eng', y: '৯ম শতক', yr: 850, p: 'বাগদাদ', ic: '⚙️',
        m: '“কৌশলী যন্ত্রের বই” — স্বয়ংক্রিয় যন্ত্র, বাঁশি-বাজানো যন্ত্র',
        L: ['তিন ভাই মিলে মজার যন্ত্র বানাতেন — নিজে নিজে বাজে এমন বাঁশি, নিজে নিজে ভরে এমন পাত্র!', 'মুহাম্মদ, আহমদ আর হাসান — তিন ভাই জ্ঞানের ঘরের বড় পৃষ্ঠপোষক ছিলেন। তাঁদের বইয়ে প্রায় ১০০টা যন্ত্রের বর্ণনা আছে, যেগুলো পানি আর বাতাসের চাপে চলে।', 'তাঁদের একটা যন্ত্র ছিল সুর বদলানো যায় এমন বাঁশি-বাজানো যন্ত্র — একটা ঘোরানো সিলিন্ডারে পিন বসিয়ে সুর “লিখে রাখা” হতো। একে অনেকে প্রোগ্রাম করা যায় এমন যন্ত্রের প্রাচীন উদাহরণ বলেন।', 'তাঁরা গ্রিক লেখক হেরন ও ফিলোর কাজ জানতেন এবং তার ওপর নতুন নিয়ন্ত্রণ-কৌশল (যেমন স্বয়ংক্রিয় ভালভ) যোগ করেন। গণিতেও তাঁরা ক্ষেত্রফল-আয়তনের বই লেখেন।'],
        e: 'Book of Ingenious Devices (~850): about 100 water- and air-driven automata, including a flute player “programmed” by a pinned cylinder.', now: 'অটোমেশন, প্রোগ্রাম করা যন্ত্র' },
      { n: 'হুনাইন ইবনে ইসহাক', en: 'Hunayn ibn Ishaq', f: 'med', y: '৮০৯–৮৭৩', yr: 860, p: 'বাগদাদ', ic: '📜',
        m: 'গ্রিক চিকিৎসা-বিজ্ঞানের বই আরবিতে অনুবাদ; চোখের ওপর বই',
        L: ['তিনি পুরোনো গ্রিক বইগুলো আরবি ভাষায় অনুবাদ করতেন, যাতে সবাই পড়তে পারে।', 'হুনাইন ছিলেন একজন খ্রিস্টান পণ্ডিত — জ্ঞানের ঘরে নানা ধর্মের মানুষ একসাথে কাজ করতেন। তিনি গ্যালেনসহ অনেক গ্রিক চিকিৎসকের বই অনুবাদ করেন।', 'তাঁর নতুনত্ব ছিল অনুবাদের <b>পদ্ধতিতে</b>: একাধিক পাণ্ডুলিপি মিলিয়ে সঠিক পাঠ ঠিক করা, তারপর অর্থ বুঝে অনুবাদ — শব্দে শব্দে নয়। তিনি চোখের গঠন নিয়েও বই লেখেন।', 'অনুবাদ আন্দোলন শুধু “সংরক্ষণ” ছিল না — অনুবাদকেরা বৈজ্ঞানিক শব্দভান্ডার বানিয়েছেন, ভুল ধরেছেন, আর নতুন গবেষণার পথ খুলেছেন।'],
        e: 'A Christian scholar who translated Galen and other Greek works into Arabic, comparing manuscripts and translating by meaning; wrote on the eye.', now: 'অনুবাদ ও বিজ্ঞানের পরিভাষা', multi: 1 },
      { n: 'সাবিত ইবনে কুররা', en: 'Thabit ibn Qurra', f: 'math', y: '৮২৬–৯০১', yr: 870, p: 'বাগদাদ', ic: '📐',
        m: '“বন্ধুসংখ্যা” খোঁজার সূত্র; গ্রিক গণিতের অনুবাদ',
        L: ['তিনি এমন সংখ্যার জোড়া খুঁজতেন, যারা একে অপরের “বন্ধু” — যেমন ২২০ আর ২৮৪!', 'সাবিত ছিলেন সাবিয়ান সম্প্রদায়ের পণ্ডিত। তিনি ইউক্লিড, আর্কিমিডিসের বই অনুবাদ ও সংশোধন করেন।', 'তিনি বন্ধুসংখ্যা (যাদের ভাজকের যোগফল একে অপরের সমান) বের করার একটা সাধারণ সূত্র দেন। দাঁড়িপাল্লা ও ভারসাম্যের বিজ্ঞানেও কাজ করেছেন।', 'তাঁর কাজ দেখায় সংখ্যাতত্ত্ব আর বলবিদ্যা দুটোতেই গ্রিক জ্ঞানকে কীভাবে এগিয়ে নেওয়া হয়েছিল।'],
        e: 'A Sabian scholar who gave a rule for amicable numbers (like 220 and 284) and translated Euclid and Archimedes.', now: 'সংখ্যাতত্ত্ব', multi: 1 },
      { n: 'আল-বাত্তানি', en: 'al-Battani', f: 'astro', y: 'আনু. ৮৫৮–৯২৯', yr: 900, p: 'রাক্কা (সিরিয়া)', ic: '🌞',
        m: 'বছরের দৈর্ঘ্যের খুব নিখুঁত মাপ; ত্রিকোণমিতি',
        L: ['তিনি আকাশ দেখে মেপেছিলেন, এক বছরে ঠিক কত দিন আর ঘণ্টা।', 'আল-বাত্তানি ৪০ বছরের বেশি আকাশ পর্যবেক্ষণ করে সূর্যের বছরের দৈর্ঘ্য প্রায় ৩৬৫ দিন ৫ ঘণ্টা ৪৬ মিনিট মাপেন — আসল মানের খুব কাছে।', 'তিনি গ্রিক জ্যা-পদ্ধতির বদলে ভারতীয় <b>সাইন</b> ব্যবহার করে ত্রিকোণমিতিকে সহজ করেন। তাঁর মাপ পরে কোপার্নিকাসের লেখাতেও উল্লেখ আছে।', 'দীর্ঘ সময় ধরে ধারাবাহিক পর্যবেক্ষণ আর আগের মাপের ভুল সংশোধন — এই পদ্ধতিই আধুনিক জ্যোতির্বিদ্যার ভিত্তি।'],
        e: 'Measured the solar year very precisely after decades of observation; used sines in trigonometry; cited by Copernicus.', now: 'ক্যালেন্ডার, ত্রিকোণমিতি' },
      { n: 'আবু বকর আল-রাজি', en: 'Abu Bakr al-Razi', f: 'med', y: 'আনু. ৮৬৫–৯২৫', yr: 905, p: 'রে (ইরান), বাগদাদ', ic: '🩺',
        m: 'গুটিবসন্ত আর হাম যে আলাদা রোগ, তা প্রথম স্পষ্ট বর্ণনা',
        L: ['তিনি একজন দয়ালু ডাক্তার ছিলেন, যিনি রোগীদের খুব মন দিয়ে দেখতেন আর লিখে রাখতেন।', 'আল-রাজি বাগদাদের হাসপাতালের প্রধান ছিলেন। তিনি গুটিবসন্ত (স্মলপক্স) আর হাম (মিজলস) দুটো আলাদা রোগ — তা লক্ষণ দিয়ে বুঝিয়ে বই লেখেন।', 'তিনি রোগীর লক্ষণ, চিকিৎসা আর ফল খুঁটিয়ে লিখে রাখতেন — আজকের “কেস হিস্ট্রির” মতো। রসায়নে পাতন আর নানা যন্ত্রও ব্যবহার করেছেন। ⚠️ হাসপাতালের জায়গা বাছতে শহরের নানা জায়গায় মাংস ঝুলিয়ে দেখার গল্পটা জনশ্রুতি।', 'তিনি পুরোনো বড় চিকিৎসকদের (গ্যালেন) মতও প্রশ্ন করতেন — “সন্দেহ”-কে বিজ্ঞানের অংশ মনে করতেন। তাঁর বিশাল চিকিৎসা-বিশ্বকোষ লাতিনে অনূদিত হয়।'],
        e: 'Physician who clearly distinguished smallpox from measles, kept careful clinical records and questioned earlier authorities.', now: 'রোগ নির্ণয়, হাসপাতাল' },
      { n: 'মারিয়াম আল-আস্তুরলাবি', en: 'Mariam al-Ijliya al-Asturlabi', f: 'astro', y: '১০ম শতক', yr: 950, p: 'আলেপ্পো (সিরিয়া)', ic: '✨',
        m: 'অ্যাস্ট্রোল্যাব (তারা দেখে সময় ও দিক মাপার যন্ত্র) নির্মাতা',
        L: ['মারিয়াম তারা দেখে সময় বলার সুন্দর যন্ত্র বানাতেন।', 'তিনি অ্যাস্ট্রোল্যাব বানাতেন — পিতলের গোল যন্ত্র, যা দিয়ে সময়, নামাজের দিক আর তারার অবস্থান বের করা যেত। আলেপ্পোর শাসকের দরবারে কাজ করতেন।', 'অ্যাস্ট্রোল্যাব ছিল সে যুগের “স্মার্টফোন” — একই যন্ত্রে ঘড়ি, কম্পাস আর আকাশের মানচিত্র। নিখুঁত খোদাই আর গণিতের জ্ঞান লাগত।', 'তাঁর সম্পর্কে তথ্য খুব কম (ইবনে নাদিমের বইয়ে উল্লেখ)। তবু তিনি দেখান, সে যুগেও নারীরা উচ্চ-প্রযুক্তির কারিগর ছিলেন।'],
        e: 'A 10th-century astrolabe maker at the court of Aleppo — an example of women in high-precision craft.', now: 'নেভিগেশন, জ্যোতির্বিদ্যার যন্ত্র' },
      { n: 'আবুল কাসিম আল-জাহরাবি', en: 'Abu al-Qasim al-Zahrawi', f: 'med', y: '৯৩৬–১০১৩', yr: 1000, p: 'কর্ডোভা (স্পেন)', ic: '🔪',
        m: 'সার্জারির বিশ্বকোষ; ২০০-র বেশি অস্ত্রোপচারের যন্ত্রের ছবি',
        L: ['তিনি অপারেশনের অনেক যন্ত্র বানিয়েছিলেন আর ছবি এঁকে দেখিয়েছিলেন কীভাবে ব্যবহার করতে হয়।', 'আল-জাহরাবির বই “কিতাব আল-তাসরিফ”-এর শেষ খণ্ড সার্জারি নিয়ে। সেখানে ২০০-র বেশি যন্ত্রের ছবি আছে — ছুরি, চিমটা, হুক, দাঁতের যন্ত্র।', 'ছবিসহ ধাপে ধাপে অস্ত্রোপচার শেখানো তখন নতুন ছিল। সেলাইয়ের জন্য প্রাণীর অন্ত্রের সুতা (ক্যাটগাট) ব্যবহারের বর্ণনাও তাঁর লেখায় আছে, যা শরীরে মিশে যায়।', 'বইটি লাতিনে অনূদিত হয়ে কয়েক শতাব্দী ইউরোপের সার্জনদের পাঠ্য ছিল। তিনি রোগী আর ডাক্তারের সম্পর্ক ও নৈতিকতা নিয়েও লিখেছেন।'],
        e: 'His surgical encyclopedia illustrated 200+ instruments and step-by-step operations; used for centuries in Europe.', now: 'সার্জারির যন্ত্র, সেলাই' },
      { n: 'ইবনুল হাইসাম (আলহাজেন)', en: 'Ibn al-Haytham (Alhazen)', f: 'phys', y: 'আনু. ৯৬৫–১০৪০', yr: 1015, p: 'বসরা, কায়রো', ic: '📷',
        m: '“আলোকবিজ্ঞানের বই”; ক্যামেরা অবস্কিউরা; পরীক্ষা করে প্রমাণের পদ্ধতি',
        L: ['তিনি অন্ধকার ঘরে ছোট্ট ছিদ্র দিয়ে আলো ঢুকিয়ে দেখলেন — দেয়ালে উল্টো ছবি! এটাই ক্যামেরার মূল কথা।', 'ইবনুল হাইসাম প্রমাণ করেন, আমরা দেখি কারণ আলো জিনিস থেকে চোখে আসে — চোখ থেকে আলো বের হয় না (আগে অনেকে তাই ভাবত)। তাঁর সাত খণ্ডের “কিতাব আল-মানাজির” ১০১১–১০২১ সালের মধ্যে লেখা।', 'তাঁর বড় নতুনত্ব: শুধু যুক্তি নয়, <b>পরীক্ষা করে</b> দেখা — অন্ধকার ঘর, ছিদ্র, বাতি নিয়ে বারবার পরীক্ষা। আলোর প্রতিফলন ও প্রতিসরণ মেপেছেন।', 'তিনি লিখেছিলেন, সত্যসন্ধানীর কাজ হলো পূর্বসূরিদের লেখাকেও পরীক্ষা করা। তাঁর বই লাতিনে অনূদিত হয়ে রজার বেকন, কেপলারসহ ইউরোপীয় বিজ্ঞানীদের প্রভাবিত করে। অনেকে তাঁকে পরীক্ষানির্ভর বিজ্ঞানের অগ্রদূত বলেন।'],
        e: 'His Book of Optics (1011–1021) showed vision comes from light entering the eye, studied the camera obscura and insisted on experiments.', now: 'ক্যামেরা, চশমা, বৈজ্ঞানিক পদ্ধতি' },
      { n: 'আবু রায়হান আল-বিরুনি', en: 'Abu Rayhan al-Biruni', f: 'astro', y: '৯৭৩–১০৪৮', yr: 1025, p: 'খোয়ারিজম, গজনি', ic: '🌍',
        m: 'পাহাড় থেকে দিগন্ত দেখে পৃথিবীর ব্যাসার্ধ মাপা; ভারত নিয়ে বই',
        L: ['তিনি একটা পাহাড়ে উঠে দূরের দিগন্ত দেখে পুরো পৃথিবী কত বড়, তা হিসাব করেছিলেন!', 'আল-বিরুনি পাহাড়ের উচ্চতা আর পাহাড় থেকে দিগন্ত কতটা নিচে দেখা যায় (ডিপ কোণ) মেপে ত্রিকোণমিতি দিয়ে পৃথিবীর ব্যাসার্ধ বের করেন — আজকের মাপের খুব কাছে।', 'আগে মাপতে অনেক দূর হেঁটে যেতে হতো; তাঁর পদ্ধতিতে এক জায়গা থেকেই হয়। তিনি ভারত সফর করে সংস্কৃত শিখে ভারতের বিজ্ঞান, সংস্কৃতি নিয়ে নিরপেক্ষভাবে বই লেখেন। “করে দেখো” অংশে তাঁর হিসাব চালাও।', 'তিনি পৃথিবী নিজ অক্ষে ঘোরে কি না, তা নিয়েও আলোচনা করেছেন, আর নানা ধাতু-রত্নের আপেক্ষিক ঘনত্ব মেপেছেন। ভিন্ন সংস্কৃতিকে তাদের নিজের উৎস থেকে বোঝার চেষ্টা তাঁকে নৃবিজ্ঞানের অগ্রদূত করেছে।'],
        e: 'Calculated Earth’s radius from a mountain’s height and the horizon dip angle; wrote a careful study of India after learning Sanskrit.', now: 'জরিপ, ভূগোল, নৃবিজ্ঞান' },
      { n: 'ইবনে সিনা (আভিসেনা)', en: 'Ibn Sina (Avicenna)', f: 'med', y: '৯৮০–১০৩৭', yr: 1025, p: 'বুখারা, হামাদান', ic: '📗',
        m: '“চিকিৎসার আইন” (আল-কানুন) — শত শত বছরের চিকিৎসা-পাঠ্য',
        L: ['ইবনে সিনা খুব ছোট বয়সেই অনেক কিছু শিখেছিলেন। তিনি ডাক্তারদের জন্য বিশাল একটা বই লিখেছিলেন।', 'তাঁর “আল-কানুন ফিত-তিব্ব” (১০২৫ সালের দিকে শেষ) পাঁচ খণ্ডের বই। ইউরোপের বিশ্ববিদ্যালয়ে কয়েকশো বছর এটা পড়ানো হতো।', 'তিনি নতুন ওষুধ পরীক্ষার নিয়ম লিখেছিলেন — যেমন একই ওষুধ বারবার পরীক্ষা করা, মানুষের ওপর প্রয়োগের আগে সাবধানতা। ছোঁয়াচে রোগ আর কোয়ারেন্টিন নিয়েও আলোচনা করেন।', 'তিনি দর্শনেও বড় চিন্তাবিদ। তাঁর কাজ চিকিৎসা-জ্ঞানকে সাজানো একটা পদ্ধতিতে এনেছে — রোগ, লক্ষণ, ওষুধ সব শৃঙ্খলায়।'],
        e: 'His five-volume Canon of Medicine (completed c. 1025) was taught in European universities for centuries; set out rules for testing drugs.', now: 'চিকিৎসাবিজ্ঞান, ওষুধ পরীক্ষা' },
      { n: 'ওমর খৈয়াম', en: 'Omar Khayyam', f: 'math', y: '১০৪৮–১১৩১', yr: 1079, p: 'নিশাপুর, ইস্ফাহান', ic: '📅',
        m: 'ঘন (কিউবিক) সমীকরণের জ্যামিতিক সমাধান; জালালি ক্যালেন্ডার',
        L: ['ওমর খৈয়াম কবিতাও লিখতেন, আবার খুব নিখুঁত একটা ক্যালেন্ডারও বানিয়েছিলেন!', 'তিনি একদল জ্যোতির্বিদের সাথে ১০৭৯ সালে “জালালি ক্যালেন্ডার” তৈরি করেন, যা খুব নিখুঁত ছিল। ইরানের আজকের ক্যালেন্ডার এর থেকেই এসেছে।', 'গণিতে তিনি x³ যুক্ত সমীকরণগুলোকে ভাগ করে বৃত্ত আর অধিবৃত্তের ছেদবিন্দু দিয়ে সমাধান করেন — বীজগণিত আর জ্যামিতিকে জুড়ে দেওয়া।', 'তিনি ইউক্লিডের সমান্তরাল স্বতঃসিদ্ধ নিয়েও প্রশ্ন তোলেন — যা বহু শতাব্দী পরে অ-ইউক্লিডীয় জ্যামিতির দিকে যায়।'],
        e: 'Solved cubic equations geometrically with conic sections; helped create the very accurate Jalali calendar (1079). Also a famous poet.', now: 'ক্যালেন্ডার, বীজগণিত' },
      { n: 'আল-ইদরিসি', en: 'al-Idrisi', f: 'geo', y: '১১০০–১১৬৫', yr: 1154, p: 'সিসিলি', ic: '🗺️',
        m: '১১৫৪ সালের বিশ্ব মানচিত্র (তাবুলা রজেরিয়ানা)',
        L: ['তিনি সে যুগের সবচেয়ে বড় আর সুন্দর পৃথিবীর মানচিত্র এঁকেছিলেন।', 'সিসিলির রাজা দ্বিতীয় রজারের জন্য তিনি ১১৫৪ সালে বিশ্ব মানচিত্র আর ভূগোলের বই তৈরি করেন।', 'তিনি শুধু বই থেকে না, ভ্রমণকারী আর নাবিকদের সাক্ষাৎকার নিয়ে তথ্য মিলিয়েছেন — একই তথ্য একাধিক মানুষ বললে তবেই গ্রহণ। মানচিত্রটা দক্ষিণ দিক ওপরে রেখে আঁকা।', 'নানা উৎসের তথ্য যাচাই করে একত্র করা — আজকের তথ্যবিজ্ঞানের মতো পদ্ধতি। মানচিত্রটা কয়েক শতাব্দী অন্যতম নির্ভুল মানচিত্র ছিল।'],
        e: 'Made the Tabula Rogeriana world map (1154) for King Roger II, cross-checking travellers’ reports.', now: 'মানচিত্র, ভূগোল' },
      { n: 'ইসমাইল আল-জাজারি', en: 'Ismail al-Jazari', f: 'eng', y: '১১৩৬–১২০৬', yr: 1206, p: 'দিয়ারবাকির (তুরস্ক)', ic: '🐘',
        m: '১২০৬ সালের যন্ত্রের বই; হাতি-ঘড়ি; ক্র্যাঙ্ক দিয়ে পানি তোলার যন্ত্র',
        L: ['আল-জাজারি একটা হাতি-ঘড়ি বানিয়েছিলেন — হাতির পিঠে বসা মানুষ প্রতি আধা ঘণ্টায় ঢোল বাজাত!', 'রাজপ্রাসাদের প্রধান প্রকৌশলী আল-জাজারি ১২০৬ সালে তাঁর “কৌশলী যন্ত্রের জ্ঞানের বই” লেখেন। সেখানে ঘড়ি, ফোয়ারা, পানি তোলার যন্ত্রসহ ৫০টা যন্ত্র কীভাবে বানাতে হয়, ছবিসহ লেখা।', 'তাঁর পানি তোলার একটা যন্ত্রে চাকার ঘূর্ণনকে ক্র্যাঙ্ক আর সংযোগ-দণ্ড দিয়ে আগে-পিছে নড়াচড়ায় বদলানো হয় — ইঞ্জিনের একটা মূল কৌশল। তিনি লিখেছেন, শুধু সেই যন্ত্রই বর্ণনা করেছেন যেগুলো নিজে বানিয়েছেন।', 'তাঁর বই আজকের “নিজে বানাও” ম্যানুয়ালের মতো — মাপ, উপকরণ, জোড়ার কৌশল সব। তিনি গ্রিক ও ভারতীয় ঐতিহ্য থেকেও শিখেছেন এবং তা স্বীকার করেছেন। অনেকে তাঁকে “রোবোটিক্সের জনক” বলেন, যদিও এটা আধুনিক তকমা।'],
        e: 'Chief engineer whose 1206 book described 50 devices he had built, including the elephant clock and a crank-driven water pump.', now: 'ইঞ্জিন, রোবোটিক্স, পাম্প' },
      { n: 'নাসিরুদ্দিন তুসি', en: 'Nasir al-Din al-Tusi', f: 'astro', y: '১২০১–১২৭৪', yr: 1259, p: 'মারাগা (ইরান)', ic: '🔭',
        m: 'মারাগা মানমন্দির (১২৫৯); “তুসি যুগল”; ত্রিকোণমিতি আলাদা বিষয়',
        L: ['তুসি একটা বিশাল আকাশ-দেখার ঘর (মানমন্দির) বানিয়েছিলেন, যেখানে অনেক বিজ্ঞানী একসাথে কাজ করতেন।', '১২৫৯ সালে মারাগায় তিনি বড় মানমন্দির আর লাইব্রেরি গড়ে তোলেন। তিনি ত্রিকোণমিতিকে জ্যোতির্বিদ্যা থেকে আলাদা করে নিজস্ব বিষয় হিসেবে লেখেন।', 'তাঁর “তুসি যুগল” কৌশলে দুটো বৃত্তের ঘূর্ণন দিয়ে সোজা রেখার নড়াচড়া তৈরি হয় — গ্রহের গতি ব্যাখ্যার নতুন উপায়।', 'কোপার্নিকাসের লেখায় একই রকম কৌশল দেখা যায়; অনেক ইতিহাসবিদ মনে করেন তা মারাগার কাজ থেকে কোনোভাবে পৌঁছেছিল — তবে ঠিক কীভাবে, তা নিয়ে গবেষণা চলছে।'],
        e: 'Founded the Maragha observatory (1259), made trigonometry its own subject, and devised the “Tusi couple”.', now: 'ত্রিকোণমিতি, গ্রহের গতি' },
      { n: 'ইবনুন নাফিস', en: 'Ibn al-Nafis', f: 'med', y: '১২১৩–১২৮৮', yr: 1242, p: 'দামেস্ক, কায়রো', ic: '❤️',
        m: 'হৃৎপিণ্ড থেকে ফুসফুস হয়ে রক্ত চলাচলের (পালমোনারি সঞ্চালন) বর্ণনা',
        L: ['তিনি বুঝেছিলেন, রক্ত হৃৎপিণ্ড থেকে ফুসফুসে গিয়ে আবার ফিরে আসে।', 'ইবনুন নাফিস লিখেছিলেন, হৃৎপিণ্ডের ডান দিক থেকে রক্ত সরাসরি বাম দিকে যায় না, বরং ফুসফুস ঘুরে যায়। এটা ছিল প্রচলিত গ্যালেনের মতের বিরুদ্ধে।', 'তিনি পুরোনো মত ভুল মনে হলে তা যুক্তি দিয়ে খণ্ডন করেছেন। ইউরোপে এই একই ধারণা আসে প্রায় তিনশো বছর পরে।', 'তাঁর লেখা একটা ভাষ্যগ্রন্থে (আনু. ১২৪২ সালে) এই বর্ণনা আছে; বিংশ শতাব্দীতে পাণ্ডুলিপি আবিষ্কারের পর তা সবার সামনে আসে।'],
        e: 'Described pulmonary circulation (blood passing through the lungs) around 1242, correcting Galen.', now: 'হৃদ্‌রোগ চিকিৎসা, শারীরবিদ্যা' },
      { n: 'ইবনে বতুতা', en: 'Ibn Battuta', f: 'geo', y: '১৩০৪–১৩৬৯', yr: 1346, p: 'তানজিয়ার (মরক্কো) থেকে বাংলা পর্যন্ত', ic: '🧭',
        m: '৩০ বছরের ভ্রমণ; ১৩৪৬ সালের দিকে বাংলায় এসেছিলেন',
        L: ['ইবনে বতুতা পৃথিবীর অনেক দেশ ঘুরেছিলেন — আমাদের বাংলাতেও এসেছিলেন!', 'প্রায় ৩০ বছর ধরে তিনি আফ্রিকা, মধ্যপ্রাচ্য, ভারত, চীন ঘুরে বেড়ান। ১৩৪৬ সালের দিকে তিনি বাংলায় আসেন — চট্টগ্রাম, সিলেট, সোনারগাঁ।', 'তাঁর ভ্রমণকাহিনি “রিহলা” থেকে আমরা জানি সে যুগে বাংলায় জিনিসপত্র কত সস্তা ছিল, মানুষ কেমন ছিল। তিনি বাংলাকে প্রাচুর্যের দেশ বলেছেন।', 'রিহলা লেখা হয়েছিল ভ্রমণের পরে মুখে বলা কথা থেকে, তাই কিছু অংশে ভুল বা অতিরঞ্জন থাকতে পারে বলে গবেষকরা মনে করেন। তবু ১৪শ শতকের সমাজ জানতে এটা অমূল্য।'],
        e: 'Travelled for about 30 years and visited Bengal around 1346 (Chittagong, Sylhet, Sonargaon); his Rihla describes 14th-century life.', now: 'ভূগোল, ইতিহাস, বাংলার অতীত' },
      { n: 'ইবনে খালদুন', en: 'Ibn Khaldun', f: 'soc', y: '১৩৩২–১৪০৬', yr: 1377, p: 'তিউনিস, কায়রো', ic: '🏛️',
        m: '“মুকাদ্দিমা” (১৩৭৭) — সমাজ ও অর্থনীতির নিয়ম খোঁজা',
        L: ['ইবনে খালদুন ভাবতেন, শহর আর দেশ কেন গড়ে ওঠে আর কেন ভেঙে যায়।', 'তাঁর বই “মুকাদ্দিমা” ১৩৭৭ সালে লেখা। সেখানে তিনি ইতিহাসকে শুধু গল্প নয়, কারণ-ফল দিয়ে বোঝার চেষ্টা করেন।', 'তিনি বলেন, ইতিহাসের খবর যাচাই করতে হবে — অসম্ভব বা অতিরঞ্জিত দাবি বাদ দিতে হবে। দল-বন্ধন (আসাবিয়া), কর বেশি হলে আয় কমে যাওয়ার মতো ধারণা দেন।', 'অনেকে তাঁকে সমাজবিজ্ঞান আর অর্থনীতির অগ্রদূত মনে করেন। ইতিহাস লেখায় উৎস যাচাইয়ের তাঁর পরামর্শ আজও প্রাসঙ্গিক।'],
        e: 'His Muqaddimah (1377) analysed why societies rise and fall and urged checking historical reports critically.', now: 'সমাজবিজ্ঞান, অর্থনীতি, ইতিহাস লেখা' },
      { n: 'উলুগ বেগ', en: 'Ulugh Beg', f: 'astro', y: '১৩৯৪–১৪৪৯', yr: 1437, p: 'সমরকন্দ', ic: '🌟',
        m: 'বিশাল মানমন্দির; ১,০০০-এর বেশি তারার তালিকা',
        L: ['শাসক উলুগ বেগ নিজেই ছিলেন বিজ্ঞানী — তিনি তারা গুনতেন আর তালিকা বানাতেন।', '১৪২০-এর দশকে তিনি সমরকন্দে বিশাল মানমন্দির বানান, যেখানে ৪০ মিটারের মতো বড় বাঁকা দেয়ালের যন্ত্র ছিল।', 'বড় যন্ত্র মানে বেশি নিখুঁত মাপ। তাঁর তারার তালিকা (জিজ-ই সুলতানি) তখনকার সবচেয়ে নিখুঁতগুলোর একটা।', 'টেলিস্কোপ আবিষ্কারের আগে খালি চোখে পর্যবেক্ষণের প্রায় চূড়ান্ত সীমা ছুঁয়েছিল এই কাজ।'],
        e: 'Ruler-astronomer who built a giant observatory in Samarkand and a star catalogue of over 1,000 stars.', now: 'জ্যোতির্বিদ্যা' },
      { n: 'পিরি রেইস', en: 'Piri Reis', f: 'geo', y: 'আনু. ১৪৭০–১৫৫৩', yr: 1513, p: 'গালিপোলি, ইস্তাম্বুল', ic: '⛵',
        m: '১৫১৩ সালের মানচিত্রে আমেরিকার উপকূল',
        L: ['একজন নৌসেনাপতি সুন্দর একটা সমুদ্রের মানচিত্র এঁকেছিলেন।', 'উসমানীয় নৌ-অধিনায়ক পিরি রেইস ১৫১৩ সালে একটা বিশ্ব মানচিত্র আঁকেন, যাতে আটলান্টিক আর দক্ষিণ আমেরিকার উপকূল আছে।', 'তিনি প্রায় ২০টা পুরোনো মানচিত্র মিলিয়ে এটা বানিয়েছেন বলে লিখেছেন — কলম্বাসের একটা মানচিত্রও ব্যবহার করেছিলেন বলে দাবি করেন।', 'তাঁর নৌচালনার বই “কিতাব-ই বাহরিয়ে” ভূমধ্যসাগরের বন্দর আর উপকূলের বিস্তারিত গাইড।'],
        e: 'Ottoman admiral whose 1513 map, compiled from about 20 sources, shows the Atlantic coasts of South America.', now: 'নৌচালনা, মানচিত্র' },
      { n: 'তকিউদ্দিন', en: 'Taqi al-Din', f: 'eng', y: '১৫২৬–১৫৮৫', yr: 1577, p: 'ইস্তাম্বুল', ic: '♨️',
        m: 'বাষ্পে ঘোরা শিক (১৫৫১-র বর্ণনা); ইস্তাম্বুল মানমন্দির',
        L: ['তকিউদ্দিন বাষ্পের শক্তিতে কাবাবের শিক ঘোরানোর যন্ত্রের কথা লিখেছিলেন!', '১৫৫১ সালের বইয়ে তিনি বাষ্পের ধাক্কায় ঘোরা চাকার বর্ণনা দেন। ১৫৭৭ সালে ইস্তাম্বুলে মানমন্দির গড়েন।', 'তিনি যান্ত্রিক ঘড়িও বানিয়েছেন, যেখানে মিনিট আর সেকেন্ড দেখানোর চেষ্টা ছিল — নিখুঁত সময় মাপা জ্যোতির্বিদ্যার জন্য জরুরি ছিল।', 'বাষ্পশক্তির এই বর্ণনা তখন বড় শিল্পে কাজে লাগেনি; ইউরোপে শিল্পবিপ্লবের বাষ্প-ইঞ্জিন আলাদাভাবে বিকশিত হয়।'],
        e: 'Described a steam-driven spit (1551), built mechanical clocks and the Istanbul observatory (1577).', now: 'বাষ্পশক্তি, ঘড়ি' },
      { n: 'ফাতিমা আল-ফিহরি', en: 'Fatima al-Fihri', f: 'edu', y: '৯ম শতক', yr: 859, p: 'ফেজ (মরক্কো)', ic: '🎓',
        m: 'আল-কারাউইয়িন মসজিদ (৮৫৯), পরে বিশ্ববিদ্যালয়',
        L: ['ফাতিমা তাঁর সম্পদ দিয়ে একটা বড় মসজিদ আর শেখার জায়গা বানিয়েছিলেন।', 'ঐতিহ্য অনুসারে ৮৫৯ সালে ফাতিমা আল-ফিহরি মরক্কোর ফেজ শহরে আল-কারাউইয়িন প্রতিষ্ঠা করেন। পরে এটা শিক্ষাকেন্দ্র হয়, আজও বিশ্ববিদ্যালয় হিসেবে চলে।', 'এটাকে অনেকে বিশ্বের সবচেয়ে পুরোনো চালু শিক্ষাপ্রতিষ্ঠান বলেন। সেখানে ধর্মতত্ত্ব ছাড়াও গণিত, জ্যোতির্বিদ্যা, চিকিৎসা পড়ানো হতো।', '⚠️ তাঁর জীবন সম্পর্কে তথ্য পরের যুগের লেখা থেকে আসে, তাই কিছু বিবরণ নিয়ে ইতিহাসবিদদের প্রশ্ন আছে। “বিশ্ববিদ্যালয়” শব্দটার সংজ্ঞা নিয়েও বিতর্ক আছে।'],
        e: 'By tradition founded al-Qarawiyyin in Fez (859), later a university that still operates; details of her life come from later sources.', now: 'শিক্ষা, বিশ্ববিদ্যালয়' },
      { n: 'আব্বাস ইবনে ফিরনাস', en: 'Abbas ibn Firnas', f: 'eng', y: 'আনু. ৮১০–৮৮৭', yr: 875, p: 'কর্ডোভা (স্পেন)', ic: '🪽',
        m: 'স্বচ্ছ কাচ ও স্ফটিক কাটা; ⚠️ ডানা লাগিয়ে উড়ার চেষ্টার কাহিনি',
        L: ['গল্প আছে, তিনি পাখির মতো ডানা বানিয়ে উড়তে চেষ্টা করেছিলেন!', 'আব্বাস ইবনে ফিরনাস কর্ডোভার বিজ্ঞানী — কাচ তৈরি, পাথরের স্ফটিক কাটা আর পানির ঘড়ি নিয়ে কাজ করেছেন।', '⚠️ তাঁর উড়ার চেষ্টার কাহিনি মূলত প্রায় সাতশো বছর পরের ইতিহাসবিদ আল-মাক্কারির লেখায় পাওয়া যায়। তাই এটা কতটা সত্যি, তা নিশ্চিত নয়।', 'এই উদাহরণ শেখায়, ইতিহাসে কোনো দাবি পড়লে জিজ্ঞেস করতে হয় — সূত্র কী, কবেকার? বিজ্ঞানের মতো ইতিহাসেও প্রমাণ যাচাই জরুরি।'],
        e: 'Córdoban inventor (glass, crystal cutting). The story of his glide attempt comes mainly from al-Maqqari, writing centuries later.', now: 'উড়োজাহাজের স্বপ্ন', warn: 1 }
    ];
    const FIELDS = [['all', t('সব', 'All')], ['math', t('গণিত', 'Maths')], ['med', t('চিকিৎসা', 'Medicine')], ['phys', t('আলো ও পদার্থ', 'Optics & physics')], ['astro', t('জ্যোতির্বিদ্যা', 'Astronomy')], ['eng', t('প্রকৌশল', 'Engineering')], ['geo', t('ভূগোল ও ভ্রমণ', 'Geography')], ['soc', t('সমাজ ও শিক্ষা', 'Society & education')]];
    const LV = [[0, t('🌱 শ্রেণি ১–৩', '🌱 Class 1–3')], [1, t('🌿 শ্রেণি ৪–৬', '🌿 Class 4–6')], [2, t('🌳 শ্রেণি ৭–১০', '🌳 Class 7–10')], [3, t('🎓 শ্রেণি ১১–১২+', '🎓 Class 11–12+')]];
    const STORY = [
      ['অনেক অনেক বছর আগে বাগদাদ নামে একটা শহরে রাজা-বাদশারা বই খুব ভালোবাসতেন। তাঁরা পৃথিবীর নানা দেশ থেকে বই আনিয়ে একটা বিরাট ঘরে রাখলেন — নাম “জ্ঞানের ঘর”। সেখানে নানা দেশের, নানা ধর্মের মানুষ একসাথে বসে পড়তেন, লিখতেন আর নতুন জিনিস আবিষ্কার করতেন। তারা প্রশ্ন করতেন, পরীক্ষা করতেন — ঠিক তোমার মতো! 🌟', 'Long ago, in a city called Baghdad, rulers loved books. They gathered books from many lands into a great building — the “House of Wisdom”. People of many countries and faiths read, wrote and invented together there. They asked questions and did experiments — just like you! 🌟'],
      ['৭৬২ সালে খলিফা আল-মনসুর বাগদাদ শহর প্রতিষ্ঠা করেন। তাঁর পরে হারুন আল-রশিদ আর তাঁর ছেলে আল-মামুনের (শাসনকাল ৮১৩–৮৩৩) সময়ে রাজকীয় লাইব্রেরি বড় হয়ে “বায়তুল হিকমাহ” বা জ্ঞানের ঘর নামে পরিচিত হয়। গ্রিক, ফারসি, সংস্কৃত আর সিরিয়াক ভাষার বই আরবিতে অনুবাদ হতো। কাছেই মানমন্দির ছিল আকাশ দেখার জন্য। চীন থেকে আসা কাগজ তৈরির কৌশলে বাগদাদে কাগজের কল হয়, তাই বই অনেক সস্তা হয়ে যায়।', 'Baghdad was founded in 762. Under Harun al-Rashid and his son al-Ma’mun (ruled 813–833), the royal library grew into the Bayt al-Hikma, the House of Wisdom. Books in Greek, Persian, Sanskrit and Syriac were translated into Arabic; observatories studied the sky; paper-making (learned from China) made books cheaper.'],
      ['জ্ঞানের ঘর ছিল বড় এক “অনুবাদ আন্দোলনের” অংশ। পণ্ডিতরা শুধু অনুবাদ করেননি — ভুল খুঁজেছেন, নতুন মাপ নিয়েছেন, নতুন বিষয় (যেমন বীজগণিত) গড়েছেন। এখানে মুসলিম ছাড়াও খ্রিস্টান (হুনাইন ইবনে ইসহাক), সাবিয়ান (সাবিত ইবনে কুররা) আর ইহুদি পণ্ডিতরা কাজ করেছেন। পরে কায়রো, কর্ডোভা, সমরকন্দ, ইস্তাম্বুলেও এমন জ্ঞানকেন্দ্র গড়ে ওঠে। ১২৫৮ সালে মঙ্গোলরা বাগদাদ ধ্বংস করলে জ্ঞানের ঘরও ধ্বংস হয়। এই জ্ঞান স্পেন আর সিসিলি হয়ে লাতিনে অনূদিত হয়ে ইউরোপের রেনেসাঁসে ভূমিকা রাখে।', 'The House of Wisdom was part of a wider translation movement. Scholars corrected errors, took new measurements and founded new fields such as algebra. Christians, Sabians and Jews worked alongside Muslims. Similar centres arose in Cairo, Córdoba, Samarkand and Istanbul. The Mongols destroyed Baghdad in 1258. Through Spain and Sicily, much of this knowledge was translated into Latin and fed Europe’s Renaissance.'],
      ['ইতিহাসবিদদের বিতর্ক: জ্ঞানের ঘর ঠিক কতটা বড় ছিল, সেটা কি বিশ্ববিদ্যালয়ের মতো ছিল, নাকি মূলত রাজকীয় লাইব্রেরি — এ নিয়ে মতভেদ আছে। ডিমিত্রি গুতাসের মতো গবেষকরা বলেন, অনুবাদের কাজ বাগদাদের নানা পৃষ্ঠপোষকের অর্থে অনেক জায়গায় হতো, শুধু একটা ভবনে নয়। অর্থাৎ আসল সাফল্য ছিল পুরো একটা সমাজের — ধনী পৃষ্ঠপোষক, কাগজ, বাজারে বইয়ের চাহিদা আর কৌতূহলী মানুষ। আরেকটা সতর্কতা: “মুসলিম বিজ্ঞানের স্বর্ণযুগ ১২৫৮-তে শেষ” — এ ধারণাও আংশিক; মারাগা, সমরকন্দ, ইস্তাম্বুলে পরেও বড় কাজ হয়েছে। ভালো ইতিহাস পড়া মানে গর্ব আর প্রমাণ দুটোকেই সম্মান করা।', 'Historians debate how large the House of Wisdom really was — a university-like academy, or mainly a royal library. Scholars such as Dimitri Gutas argue translation was funded by many patrons across Baghdad, not one building. The real achievement was a whole society: patrons, paper, a book market and curious people. Nor did science simply end in 1258 — major work continued at Maragha, Samarkand and Istanbul. Good history respects both pride and evidence.']
    ];
    root.innerHTML = '<div id="hwL"></div><div id="hwT"></div><div id="hwB"></div>';
    const B = root.querySelector('#hwB');
    root.querySelector('#hwL').append(U.seg(LV, lvl, v => { lvl = +v; try { localStorage.setItem('glab_howLvl', lvl); } catch (e) {} draw(); }));
    root.querySelector('#hwT').append(U.seg([['story', t('📖 গল্প', '📖 Story')], ['people', t('👳 বিজ্ঞানী', '👳 Scientists')], ['time', t('🕰️ সময়রেখা', '🕰️ Timeline')], ['lab', t('🧪 করে দেখো', '🧪 Try it')], ['quiz', t('❓ কুইজ', '❓ Quiz')], ['read', t('📚 আরও পড়ো', '📚 Read more')]], tab, v => { tab = v; Snd.play('whoosh'); draw(); }));
    const txt = s => EN ? s.e : s.L[lvl];
    const nm = s => EN ? s.en : s.n;
    function draw() { ({ story, people, time, lab, quiz, read })[tab](); }
    function story() {
      B.innerHTML = `<div class="box how-story"><svg viewBox="0 0 640 170" class="fig" style="max-width:720px"><defs><linearGradient id="hwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c1f4a"/><stop offset="1" stop-color="#f08c00"/></linearGradient></defs><rect width="640" height="170" fill="url(#hwSky)"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 97) % 640}" cy="${(i * 37) % 70}" r="${i % 3 ? 1 : 1.8}" fill="#fff" opacity=".8"><animate attributeName="opacity" values=".2;1;.2" dur="${2 + i % 4}s" repeatCount="indefinite"/></circle>`).join('')}<path d="M0 170V120h60v-30h20v30h40V80a30 30 0 0 1 60 0v40h50V95l15-15 15 15v25h60V70a40 40 0 0 1 80 0v50h40v-40h20v40h70V100a25 25 0 0 1 50 0v20h60v50z" fill="#2b1a0e"/><circle cx="560" cy="40" r="18" fill="#fff3bf"/><text x="320" y="160" text-anchor="middle" fill="#ffd43b" font-size="15" font-weight="800">${t('বাগদাদ, আনুমানিক ৮৩০ সাল', 'Baghdad, around 830')}</text></svg><p style="font-size:${lvl ? 17 : 20}px;line-height:1.8">${STORY[lvl][EN ? 1 : 0]}</p>${lvl >= 1 ? `<div class="howStrip">${[['📚', t('বই সংগ্রহ', 'Collect books')], ['🔤', t('অনুবাদ', 'Translate')], ['🔍', t('ভুল খোঁজা', 'Check errors')], ['🧪', t('পরীক্ষা', 'Experiment')], ['💡', t('নতুন আবিষ্কার', 'Discover')]].map(([i, l], k) => `<span style="animation-delay:${k * .15}s">${i}<small>${l}</small></span>`).join('<b>➜</b>')}</div>` : ''}</div>`;
      U.say(STORY[lvl][EN ? 1 : 0].slice(0, 240));
    }
    function people() {
      const F = U.el('div', { class: 'row' }); F.append(U.seg(FIELDS, field, v => { field = v; people(); }));
      const list = S.filter(s => field === 'all' || s.f === field).sort((a, b) => a.yr - b.yr);
      B.innerHTML = ''; B.append(F);
      const G = U.el('div', { class: 'howGrid' });
      G.innerHTML = list.map(s => `<details class="howCard"><summary><span class="howIc">${s.ic}</span><span><b>${nm(s)}</b><small>${U.bn(s.y)} · ${s.p}</small></span></summary><div><p class="howM">🛠️ <b>${t('কী বানালেন', 'Made')}:</b> ${EN ? s.e : s.m}</p><p>${txt(s)}</p>${!EN && lvl >= 2 ? `<p class="hint">EN: ${s.e}</p>` : ''}<p class="howNow">🌍 <b>${t('আজ কোথায় দেখি', 'Today')}:</b> ${s.now}</p>${s.multi ? `<p class="hint">${t('🤝 জ্ঞানের ঘরে নানা ধর্মের পণ্ডিত একসাথে কাজ করতেন।', '🤝 Scholars of many faiths worked together.')}</p>` : ''}</div></details>`).join('');
      B.append(G);
      G.addEventListener('toggle', e => { if (e.target.open) Snd.play('pop'); }, true);
    }
    function time() {
      const x = y => 40 + (y - 750) / (1600 - 750) * 1120, list = S.slice().sort((a, b) => a.yr - b.yr);
      let h = `<svg viewBox="0 0 1200 ${list.length * 34 + 80}" class="fig" style="min-width:900px"><path d="M40 40H1160" stroke="var(--ink)" stroke-width="3"/>`;
      for (let y = 750; y <= 1600; y += 50) h += `<path d="M${x(y)} 32V48" stroke="var(--ink)" stroke-width="2"/><text x="${x(y)}" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${U.bn(y)}</text>`;
      [[762, t('বাগদাদ প্রতিষ্ঠা', 'Baghdad founded')], [830, t('আল-মামুনের জ্ঞানের ঘর', 'al-Ma’mun’s House of Wisdom')], [1258, t('বাগদাদ ধ্বংস', 'Baghdad destroyed')]].forEach(([y, l]) => h += `<path d="M${x(y)} 40V${list.length * 34 + 60}" stroke="#e03131" stroke-width="2" stroke-dasharray="6 5" opacity=".6"/><text x="${x(y) + 4}" y="${list.length * 34 + 74}" font-size="13" font-weight="800" fill="#e03131">${U.bn(y)} ${l}</text>`);
      const COL = { math: '#1c7ed6', med: '#e03131', phys: '#f08c00', astro: '#7048e8', eng: '#2f9e44', geo: '#0ca678', soc: '#d6336c', edu: '#d6336c' };
      list.forEach((s, i) => { const yy = 70 + i * 34, X = x(s.yr); h += `<g style="animation:pop .4s ${i * .05}s both"><circle cx="${X}" cy="${yy}" r="9" fill="${COL[s.f]}"/><text x="${X + (X > 900 ? -14 : 14)}" y="${yy + 5}" text-anchor="${X > 900 ? 'end' : 'start'}" font-size="15" font-weight="700" fill="var(--ink)">${s.ic} ${nm(s)} — ${EN ? s.e.split(/[;.]/)[0] : s.m.split(/[;—]/)[0]}</text></g>`; });
      B.innerHTML = '';
      const W = U.el('div'); W.innerHTML = h + '</svg>'; B.append(U.scroller(W, { minWidth: 900 }));
      B.insertAdjacentHTML('beforeend', `<p class="hint">${t('রঙ: নীল গণিত · লাল চিকিৎসা · কমলা আলো · বেগুনি জ্যোতির্বিদ্যা · সবুজ প্রকৌশল · সবুজাভ ভূগোল · গোলাপি সমাজ ও শিক্ষা। ডানে-বামে সরিয়ে দেখো।', 'Colours: blue maths · red medicine · orange optics · purple astronomy · green engineering · teal geography · pink society & education. Swipe sideways.')}</p>`);
    }
    // ---------- করে দেখো ----------
    let demo = 'khw', raf;
    function lab() {
      B.innerHTML = '';
      B.append(U.seg([['khw', t('🧮 আল-খাওয়ারিজমি', '🧮 al-Khwarizmi')], ['cam', t('📷 ইবনুল হাইসাম', '📷 Ibn al-Haytham')], ['kindi', t('🔐 আল-কিন্দি', '🔐 al-Kindi')], ['biruni', t('🌍 আল-বিরুনি', '🌍 al-Biruni')], ['jazari', t('⚙️ আল-জাজারি', '⚙️ al-Jazari')]], demo, v => { demo = v; cancelAnimationFrame(raf); lab(); }));
      const D = U.el('div'); B.append(D); ({ khw, cam, kindi, biruni, jazari })[demo](D);
    }
    function khw(D) { // x² + 10x = 39 — আল-খাওয়ারিজমির বিখ্যাত উদাহরণ
      let st = 0;
      D.innerHTML = `<div class="box" style="font-size:18px">${t('আল-খাওয়ারিজমির বিখ্যাত প্রশ্ন: “একটা বর্গ আর তার মূলের দশ গুণ মিলে ৩৯” — অর্থাৎ <b>x² + 10x = 39</b>। তিনি ছবি এঁকে সমাধান করেছিলেন!', 'al-Khwarizmi’s famous problem: “a square and ten of its roots make 39” — <b>x² + 10x = 39</b>. He solved it with a picture!')}</div><svg class="fig" viewBox="0 0 420 300" id="kS" style="max-width:480px"></svg><div class="box formula" id="kT" style="text-align:center"></div>`;
      const sv = D.querySelector('#kS'), T2 = D.querySelector('#kT'), x0 = 120, y0 = 90, X = 90, F = 45; // x বর্গ ৯০px, ৫ একক = ৪৫px
      const steps = [
        () => [`<rect x="${x0}" y="${y0}" width="${X}" height="${X}" fill="#a5d8ff" stroke="#1c7ed6" stroke-width="3"/><text x="${x0 + X / 2}" y="${y0 + X / 2 + 6}" text-anchor="middle" font-weight="900" font-size="22">x²</text><rect x="${x0 + X + 20}" y="${y0}" width="${2 * F}" height="${X}" fill="#ffc078" stroke="#e8590c" stroke-width="3"/><text x="${x0 + X + 20 + F}" y="${y0 + X / 2 + 6}" text-anchor="middle" font-weight="900" font-size="20">10x</text>`, t('একটা বর্গ (x²) আর একটা আয়ত (১০ × x)', 'A square (x²) and a rectangle (10 × x)')],
        () => [`<rect x="${x0}" y="${y0}" width="${X}" height="${X}" fill="#a5d8ff" stroke="#1c7ed6" stroke-width="3"/><text x="${x0 + X / 2}" y="${y0 + X / 2 + 6}" text-anchor="middle" font-weight="900" font-size="22">x²</text><rect x="${x0 + X}" y="${y0}" width="${F}" height="${X}" fill="#ffc078" stroke="#e8590c" stroke-width="3" style="transition:all .6s"/><text x="${x0 + X + F / 2}" y="${y0 + X / 2 + 6}" text-anchor="middle" font-weight="900">5x</text><rect x="${x0}" y="${y0 + X}" width="${X}" height="${F}" fill="#ffc078" stroke="#e8590c" stroke-width="3"/><text x="${x0 + X / 2}" y="${y0 + X + F / 2 + 6}" text-anchor="middle" font-weight="900">5x</text>`, t('আয়তটাকে দুই ভাগ করে (৫x আর ৫x) বর্গের দুই পাশে বসাও। মোট এখনও ৩৯।', 'Split it into two 5x pieces on two sides. The total is still 39.')],
        () => [steps[1]()[0] + `<rect x="${x0 + X}" y="${y0 + X}" width="${F}" height="${F}" fill="#b2f2bb" stroke="#2f9e44" stroke-width="3" style="animation:pop .5s"/><text x="${x0 + X + F / 2}" y="${y0 + X + F / 2 + 6}" text-anchor="middle" font-weight="900">25</text>`, t('কোণের ফাঁকা জায়গায় ৫ × ৫ = ২৫ বসালে পুরো একটা বড় বর্গ! দুই পাশে ২৫ যোগ: ৩৯ + ২৫ = ৬৪', 'Fill the corner with 5 × 5 = 25 to complete a big square! Add 25 to both sides: 39 + 25 = 64')],
        () => [steps[2]()[0] + `<path d="M${x0} ${y0 - 14}H${x0 + X + F}" stroke="#e03131" stroke-width="3"/><text x="${x0 + (X + F) / 2}" y="${y0 - 22}" text-anchor="middle" font-weight="900" fill="#e03131">x + 5</text>`, t('বড় বর্গ = ৬৪, তাই তার বাহু = ৮। অর্থাৎ x + ৫ = ৮ → <b>x = ৩</b> ✓', 'Big square = 64, so its side = 8. So x + 5 = 8 → <b>x = 3</b> ✓')]
      ];
      const show = () => { const [s, m] = steps[st](); sv.innerHTML = s; T2.innerHTML = m; };
      D.append(U.btn(t('পরের ধাপ ▶', 'Next step ▶'), () => { if (st < 3) { st++; Snd.play(st === 3 ? 'win' : 'magic'); show(); if (st === 3) U.good(t('এটাই “বর্গ পূর্ণ করা” — আজও স্কুলে শেখানো হয়!', 'This is “completing the square” — still taught today!')); } }, 'pri'), U.btn(t('আবার', 'Again'), () => { st = 0; show(); }));
      show();
    }
    function cam(D) { // অন্ধকার ঘর (ক্যামেরা অবস্কিউরা)
      let hole = 6, cy = 0, sz = 1;
      D.innerHTML = `<div class="box" style="font-size:17px">${t('অন্ধকার ঘরের দেয়ালে ছোট্ট ছিদ্র দিয়ে আলো ঢুকলে উল্টো দেয়ালে বাইরের জিনিসের <b>উল্টো ছবি</b> পড়ে। ইবনুল হাইসাম দেখালেন: আলো সোজা পথে চলে। ছিদ্র বড় করলে কী হয় দেখো!', 'Light through a tiny hole in a dark room makes an <b>upside-down image</b>. Ibn al-Haytham showed light travels in straight lines. Try a bigger hole!')}</div><svg class="fig" viewBox="0 0 640 280" id="cS" style="max-width:720px"></svg><div class="row" id="cC"></div>`;
      const sv = D.querySelector('#cS');
      function d() {
        const ox = 90, oy = 140 + cy, H = 90 * sz, wx = 330, sx = 600, blur = hole * 1.6;
        let h = `<rect x="${wx}" y="20" width="290" height="240" fill="#212529"/><rect x="${wx - 8}" y="20" width="8" height="240" fill="#495057"/><rect x="${wx - 8}" y="${140 - hole}" width="8" height="${2 * hole}" fill="#ffd43b"/>`;
        // মোমবাতি
        h += `<rect x="${ox - 10}" y="${oy - H / 2 + 20}" width="20" height="${H - 20}" fill="#fff3bf" stroke="#e67700"/><path d="M${ox} ${oy - H / 2 + 20}q-12 -16 0 -34q12 18 0 34z" fill="#ff922b"><animate attributeName="d" values="M${ox} ${oy - H / 2 + 20}q-12 -16 0 -34q12 18 0 34z;M${ox} ${oy - H / 2 + 20}q-9 -18 2 -36q10 20 -2 36z;M${ox} ${oy - H / 2 + 20}q-12 -16 0 -34q12 18 0 34z" dur=".8s" repeatCount="indefinite"/></path>`;
        const top = oy - H / 2 - 14, bot = oy + H / 2, k = (sx - wx) / (wx - ox), it = 140 + (140 - top) * k, ib = 140 + (140 - bot) * k;
        h += `<path d="M${ox} ${top}L${sx} ${it}M${ox} ${bot}L${sx} ${ib}" stroke="#ffd43b" stroke-width="1.5" opacity=".7"/>`;
        // উল্টো ছবি: শিখা নিচে, মোমবাতি ওপরে
        const ih = ib - it, bodyTop = it + (34 / (H + 14)) * ih * -1;
        h += `<g opacity="${Math.max(.3, 1 - hole / 34)}" style="filter:blur(${(hole / 6).toFixed(1)}px)"><rect x="${sx - 16}" y="${ib}" width="12" height="${Math.max(2, it - ib - Math.abs(ih) * 34 / (H + 14))}" fill="#fff3bf"/><ellipse cx="${sx - 10}" cy="${it - Math.abs(ih) * 17 / (H + 14)}" rx="6" ry="${Math.abs(ih) * 17 / (H + 14)}" fill="#ff922b"/></g>`; void bodyTop;
        h += `<text x="${(wx + sx) / 2}" y="250" text-anchor="middle" fill="#ced4da" font-size="13">${t('অন্ধকার ঘর', 'Dark room')}</text>`;
        sv.innerHTML = h;
      }
      const C = D.querySelector('#cC');
      C.append(U.slider(t('ছিদ্রের মাপ', 'Hole size'), 2, 30, hole, 1, v => { hole = v; d(); }), U.slider(t('মোমবাতি ওপর-নিচ', 'Candle up/down'), -50, 50, 0, 1, v => { cy = v; d(); }), U.slider(t('মোমবাতির আকার', 'Candle size'), .6, 1.4, 1, .05, v => { sz = v; d(); }, v => U.num(v, 2)));
      D.insertAdjacentHTML('beforeend', `<p class="hint">${t('💡 লক্ষ করো: মোমবাতি ওপরে নিলে ছবি নিচে নামে। ছিদ্র বড় করলে ছবি উজ্জ্বল কিন্তু ঝাপসা — তোমার মোবাইল ক্যামেরায় এই সমস্যা লেন্স দিয়ে সমাধান করা হয়।', '💡 Move the candle up and the image moves down. A bigger hole makes the image brighter but blurrier — phone cameras fix this with a lens.')}</p>`);
      d();
    }
    function kindi(D) { // ফ্রিকোয়েন্সি বিশ্লেষণ
      const PLAIN = 'KNOWLEDGE IS A TREASURE AND PRACTICE IS THE KEY TO IT. SEEK KNOWLEDGE FROM THE CRADLE TO THE GRAVE AND SHARE WHAT YOU LEARN WITH EVERYONE YOU MEET',
        SH = U.rand(3, 22), enc = s => s.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + SH) % 26 + 65)), C = enc(PLAIN), EF = 'ETAOINSHRDLCUMWFGYPBVKJXQZ';
      let g = 0;
      D.innerHTML = `<div class="box" style="font-size:17px">${t('একটা ইংরেজি বার্তার প্রতিটা অক্ষর কয়েক ঘর সরিয়ে লুকানো হয়েছে। আল-কিন্দির কৌশল: কোন অক্ষর সবচেয়ে বেশি এসেছে গুনে দেখো — ইংরেজিতে সাধারণত সবচেয়ে বেশি আসে <b>E</b>। তাহলে কয় ঘর সরানো, বোঝা যাবে!', 'Each letter of an English message was shifted. Al-Kindi’s trick: count which letter appears most — in English it’s usually <b>E</b>. That reveals the shift!')}</div><div class="box" style="font-family:monospace;font-size:15px;word-break:break-all" id="kC"></div><svg class="fig" viewBox="0 0 640 170" id="kF"></svg><div class="row" id="kR"></div><div class="box" style="font-family:monospace;font-size:15px;word-break:break-all" id="kP"></div>`;
      D.querySelector('#kC').textContent = C;
      const cnt = Array(26).fill(0); for (const c of C) if (/[A-Z]/.test(c)) cnt[c.charCodeAt(0) - 65]++;
      const mx = Math.max(...cnt); let h = '';
      cnt.forEach((n, i) => { const x = 14 + i * 23.8, hh = n / mx * 120; h += `<rect x="${x}" y="${140 - hh}" width="18" height="${hh}" rx="3" fill="${n === mx ? '#e03131' : '#74c0fc'}"><animate attributeName="height" from="0" to="${hh}" dur=".6s"/><animate attributeName="y" from="140" to="${140 - hh}" dur=".6s"/></rect><text x="${x + 9}" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${String.fromCharCode(65 + i)}</text>`; });
      D.querySelector('#kF').innerHTML = h;
      const P = D.querySelector('#kP'), dec = s => s.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 - g + 26) % 26 + 65));
      const sh = () => { P.textContent = dec(C); if (g === SH) { U.win(t('কোড ভেঙে ফেলেছ! আল-কিন্দি এভাবেই ১১০০ বছর আগে করেছিলেন।', 'Code cracked! Al-Kindi did this 1100 years ago.')); P.style.background = '#d3f9d8'; } else P.style.background = ''; };
      D.querySelector('#kR').append(U.slider(t('কয় ঘর পেছনে সরাবে?', 'Shift back by'), 0, 25, 0, 1, v => { g = v; Snd.play('tick'); sh(); }));
      D.insertAdjacentHTML('beforeend', `<p class="hint">${t(`💡 সংকেত: সবচেয়ে লম্বা লাল দণ্ডটা আসলে E। ইংরেজিতে অক্ষরের সাধারণ ক্রম: ${EF.slice(0, 8).split('').join(' ')}…`, `💡 Hint: the tallest red bar is probably E. Common English order: ${EF.slice(0, 8).split('').join(' ')}…`)}</p>`);
      sh();
    }
    function biruni(D) { // R = h·cosθ / (1 − cosθ)
      let h = .32, th = .574;
      D.innerHTML = `<div class="box" style="font-size:17px">${t('আল-বিরুনি পাহাড়ের চূড়া থেকে দিগন্ত কতটা নিচে দেখা যায় (ডিপ কোণ θ) আর পাহাড়ের উচ্চতা h মেপে পৃথিবীর ব্যাসার্ধ বের করেন: <b>R = h·cos θ ÷ (১ − cos θ)</b>', 'Al-Biruni measured a mountain’s height h and how far below level the horizon appears (dip angle θ), then: <b>R = h·cos θ ÷ (1 − cos θ)</b>')}</div><svg class="fig" viewBox="0 0 640 300" id="bS" style="max-width:700px"></svg><div class="row" id="bC"></div><div class="box" id="bO" style="font-size:19px"></div>`;
      const sv = D.querySelector('#bS');
      function d() {
        const R = h * Math.cos(th * Math.PI / 180) / (1 - Math.cos(th * Math.PI / 180));
        sv.innerHTML = `<circle cx="320" cy="560" r="400" fill="#74c0fc" stroke="#1c7ed6" stroke-width="3"/><path d="M320 560L320 160" stroke="#1d2340" stroke-dasharray="6 5"/><text x="328" y="400" font-weight="800">R</text><path d="M300 165l20 -55 20 55z" fill="#8d5a2b"/><text x="345" y="140" font-weight="800">h</text><path d="M320 110L560 190" stroke="#e03131" stroke-width="3"/><path d="M320 110H600" stroke="#2f9e44" stroke-width="2" stroke-dasharray="6 4"/><text x="410" y="128" font-weight="800" fill="#e03131">θ</text><circle cx="320" cy="110" r="5" fill="#e03131"/><text x="560" y="210" font-size="13" fill="#e03131" font-weight="800">${t('দিগন্ত', 'horizon')}</text><text x="600" y="104" font-size="13" fill="#2f9e44" text-anchor="end" font-weight="800">${t('সমতল', 'level')}</text>`;
        D.querySelector('#bO').innerHTML = `<div class="kv"><span>${t('পাহাড়ের উচ্চতা h', 'Height h')}</span><b>${U.num(h, 2)} km</b><span>${t('ডিপ কোণ θ', 'Dip angle θ')}</span><b>${U.num(th, 3)}°</b><span>${t('হিসাবের ব্যাসার্ধ R', 'Calculated radius R')}</span><b style="color:#1c7ed6;font-size:24px">${U.num(R, 0)} km</b><span>${t('আধুনিক মাপ (গড়)', 'Modern mean radius')}</span><b>৬,৩৭১ km</b></div><p class="hint">${t('খুব ছোট কোণ মাপতে হয় বলে সামান্য ভুলেই ফল অনেক বদলায় — কোণ একটু নাড়িয়ে দেখো! আল-বিরুনির ফল আধুনিক মাপের প্রায় ১%-এর মধ্যে ছিল।', 'The angle is tiny, so small errors change the result a lot — try it! Al-Biruni’s result was within about 1% of the modern value.')}</p>`.replace('৬,৩৭১', U.lang === 'en' ? '6,371' : '৬,৩৭১');
      }
      D.querySelector('#bC').append(U.slider(t('উচ্চতা h (km)', 'Height h (km)'), .2, .8, h, .01, v => { h = v; d(); }, v => U.num(v, 2)), U.slider(t('ডিপ কোণ θ (°)', 'Dip angle θ (°)'), .4, .9, th, .005, v => { th = v; d(); }, v => U.num(v, 3)));
      d();
    }
    function jazari(D) { // ঘূর্ণন → আগে-পিছে (ক্র্যাঙ্ক ও সংযোগ-দণ্ড)
      D.innerHTML = `<div class="box" style="font-size:17px">${t('আল-জাজারির পানি তোলার যন্ত্রে চাকার <b>ঘূর্ণন</b>কে ক্র্যাঙ্ক আর সংযোগ-দণ্ড দিয়ে <b>আগে-পিছে</b> নড়াচড়ায় বদলানো হয়। আজকের গাড়ি-মোটরসাইকেলের ইঞ্জিনে এর উল্টোটা হয় — পিস্টনের আগে-পিছে নড়াচড়া থেকে চাকা ঘোরে।', 'In al-Jazari’s water pump, a crank and connecting rod turn <b>rotation</b> into <b>back-and-forth</b> motion. Car engines do the reverse — pistons turn the crankshaft.')}</div><svg class="fig" viewBox="0 0 640 260" id="jS" style="max-width:700px"></svg><div class="row" id="jC"></div>`;
      const sv = D.querySelector('#jS'); let a = 0, sp = 1.2, last = performance.now(), water = 0;
      const loop = now => { if (!sv.isConnected) return; const dt = (now - last) / 1000; last = now; a += dt * sp * 2; const cx = 150, cy = 130, r = 50, L = 170, px = cx + r * Math.cos(a), py = cy + r * Math.sin(a), sx = px + Math.sqrt(L * L - (py - cy) ** 2); water = Math.min(100, water + dt * sp * 6) % 100;
        sv.innerHTML = `<circle cx="${cx}" cy="${cy}" r="72" fill="#ffe8cc" stroke="#8d5a2b" stroke-width="6"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${cx} ${cy}L${cx + 72 * Math.cos(a + i * Math.PI / 4)} ${cy + 72 * Math.sin(a + i * Math.PI / 4)}" stroke="#8d5a2b" stroke-width="4"/>`).join('')}<circle cx="${px}" cy="${py}" r="8" fill="#e03131"/><path d="M${px} ${py}L${sx} ${cy}" stroke="#495057" stroke-width="9" stroke-linecap="round"/><rect x="${sx - 10}" y="${cy - 22}" width="20" height="44" fill="#1c7ed6"/><rect x="340" y="${cy - 30}" width="210" height="60" fill="none" stroke="#868e96" stroke-width="4"/><rect x="${sx + 10}" y="${cy - 26}" width="${Math.max(0, 540 - sx - 10)}" height="52" fill="#74c0fc" opacity=".6"/><path d="M550 ${cy}h40v60" stroke="#74c0fc" stroke-width="10" fill="none"/><ellipse cx="590" cy="${210 + Math.sin(a * 2) * 2}" rx="30" ry="8" fill="#4dabf7"/><text x="${cx}" y="230" text-anchor="middle" font-weight="800">${t('চাকা ঘোরে', 'Wheel turns')} 🔄</text><text x="430" y="230" text-anchor="middle" font-weight="800">${t('পিস্টন আগে-পিছে', 'Piston moves')} ↔</text>`; void water; raf = requestAnimationFrame(loop); };
      D.querySelector('#jC').append(U.slider(t('গতি', 'Speed'), .3, 3, sp, .1, v => { sp = v; }, v => U.num(v, 1)));
      raf = requestAnimationFrame(loop);
    }
    // ---------- কুইজ ----------
    let qs = [], qi = 0, sc = 0;
    function makeQ() {
      const pool = S.filter(s => !s.warn), out = [], P = U.shuffle(pool.slice());
      for (const s of P.slice(0, 8)) {
        const wrong = U.shuffle(pool.filter(x => x !== s)).slice(0, 3);
        if (lvl <= 1) out.push({ q: t(`কে এটা করেছিলেন? “${s.m}”`, `Who did this? “${s.e.split(/[;.]/)[0]}”`), a: nm(s), o: U.shuffle([s, ...wrong].map(nm)) });
        else if (lvl === 2) out.push({ q: t(`${s.n} কোন ক্ষেত্রে কাজ করেছেন?`, `Which field did ${s.en} work in?`), a: FIELDS.find(f => f[0] === s.f || (s.f === 'edu' && f[0] === 'soc'))[1], o: U.shuffle(FIELDS.slice(1).map(f => f[1])).filter((v, i, A) => A.indexOf(v) === i).slice(0, 4) });
        else { const pair = U.shuffle(pool.filter(x => Math.abs(x.yr - s.yr) > 60)).slice(0, 1)[0]; if (!pair) continue; const first = s.yr < pair.yr ? s : pair; out.push({ q: t(`কে আগে কাজ করেছেন — ${s.n} নাকি ${pair.n}?`, `Who came first — ${s.en} or ${pair.en}?`), a: nm(first), o: [nm(s), nm(pair)] }); }
      }
      out.forEach(o => { if (!o.o.includes(o.a)) o.o[0] = o.a; o.o = U.shuffle(o.o); });
      return out;
    }
    function quiz() { qs = makeQ(); qi = 0; sc = 0; nextQ(); }
    function nextQ() {
      if (qi >= qs.length) { B.innerHTML = `<div class="box" style="text-align:center;font-size:22px">🏆 ${t(`${U.bn(qs.length)}টার মধ্যে ${U.bn(sc)}টা ঠিক!`, `${sc} out of ${qs.length}!`)}</div>`; B.append(U.btn(t('আবার খেলো', 'Play again'), quiz, 'pri')); if (sc >= qs.length - 1) U.win(); return; }
      const Q = qs[qi]; B.innerHTML = `<div class="box" style="font-size:19px"><span class="hint">${U.bn(qi + 1)}/${U.bn(qs.length)}</span><br>${Q.q}</div>`;
      const O = U.el('div', { style: 'display:grid;gap:8px' });
      Q.o.forEach(o => O.append(U.btn(o, e => { const b = e.currentTarget; if (o === Q.a) { sc++; U.good(); b.classList.add('pri'); setTimeout(() => { if (B.isConnected) { qi++; nextQ(); } }, 900); } else { U.bad(t('সঠিক: ', 'Answer: ') + Q.a); b.style.opacity = .4; setTimeout(() => { if (B.isConnected) { qi++; nextQ(); } }, 1600); } })));
      B.append(O);
    }
    function read() {
      B.innerHTML = `<div class="box" style="font-size:17px;line-height:1.8">
        <h3 style="margin-top:0">📚 ${t('“1001 Inventions” বই সম্পর্কে', 'About the book “1001 Inventions”')}</h3>
        <p>${t('“1001 Inventions: The Enduring Legacy of Muslim Civilization” বইটির সম্পাদক অধ্যাপক সালিম আল-হাসানি, প্রকাশক ন্যাশনাল জিওগ্রাফিক (তৃতীয় সংস্করণ, ২০১২)। বইটা ঘর, স্কুল, হাসপাতাল, বাজার, শহর, পৃথিবী আর মহাবিশ্ব — এই সাতটা ভাগে সাজানো। ছোটদের জন্য আলাদা একটা সংস্করণও আছে: “1001 Inventions and Awesome Facts from Muslim Civilization”।', '“1001 Inventions: The Enduring Legacy of Muslim Civilization”, edited by Prof. Salim al-Hassani, published by National Geographic (3rd edition, 2012), is organised in seven areas: home, school, hospital, market, town, world and universe. A children’s edition is “1001 Inventions and Awesome Facts from Muslim Civilization”.')}</p>
        <p>⚠️ ${t('বইটা কপিরাইট-সুরক্ষিত, তাই এখানে পুরো বই দেওয়া যায় না। এই অংশের সব লেখা খেলাঘরের নিজের, নানা ইতিহাস-সূত্র মিলিয়ে লেখা। বইটা স্কুল বা পাবলিক লাইব্রেরিতে খুঁজে দেখো, অথবা কিনে পড়ো।', 'The book is copyrighted, so it can’t be included here. Everything in this section is Khelaghor’s own writing, checked against several history sources. Look for the book in a library or buy a copy.')}</p>
        <h3>🔗 ${t('বিনামূল্যে আরও পড়ো', 'Free further reading')}</h3>
        <ul><li><a href="https://www.1001inventions.com" target="_blank" rel="noopener">1001inventions.com</a> — ${t('বই ও প্রদর্শনীর অফিসিয়াল সাইট, ছোট ভিডিও আছে', 'official site with short films')}</li><li><a href="https://muslimheritage.com" target="_blank" rel="noopener">muslimheritage.com</a> — ${t('ইংরেজিতে বিস্তারিত প্রবন্ধ', 'detailed articles in English')}</li><li><a href="https://artsandculture.google.com/story/ZgVBINJnnb9HJg" target="_blank" rel="noopener">Google Arts & Culture</a> — ${t('জ্ঞানের ঘরের ছবি-গল্প', 'an illustrated story of the House of Wisdom')}</li></ul>
        <h3>🧠 ${t('ইতিহাস পড়ার তিনটা প্রশ্ন', 'Three questions for reading history')}</h3>
        <ol><li>${t('এই দাবির সূত্র কী? সমসাময়িক লেখা, নাকি অনেক পরের?', 'What is the source — contemporary, or much later?')}</li><li>${t('অন্য ইতিহাসবিদরা কী বলেন?', 'What do other historians say?')}</li><li>${t('“প্রথম” দাবিটা কি সত্যি প্রথম, নাকি আগেও কেউ করেছিলেন? (বিজ্ঞান সবসময় আগের জ্ঞানের ওপর দাঁড়ায়।)', 'Is the “first” really first? (Science always builds on earlier knowledge.)')}</li></ol></div>`;
    }
    draw();
    return () => cancelAnimationFrame(raf);
  }
});
