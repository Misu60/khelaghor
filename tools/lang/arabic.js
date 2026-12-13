// আরবি শেখো — একেবারে শুরু (হরফ) থেকে উচ্চতর (ই'রাব, ক্রিয়ার রূপ) পর্যন্ত ৮ ধাপের কোর্স
// সব লেখা হরকতসহ (আধুনিক প্রমিত আরবি / ফুসহা)। উচ্চারণ ডিভাইসের আরবি টেক্সট-টু-স্পিচ দিয়ে, কিছু বাইরে পাঠানো হয় না।
Lab.register({
  id: 'arabic', order: 975, name: 'আরবি শেখো: শুরু থেকে উচ্চতর', en: 'Learn Arabic: beginner to advanced', zh: '阿拉伯语入门到进阶', cat: 'arabic', grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  desc: 'হরফ, হরকত, শব্দ, ব্যাকরণ, ক্রিয়া, ই\'রাব, কথোপকথন — ৮ ধাপে', descEn: 'Letters, vowels, words, grammar, verbs, case endings, dialogues — 8 stages',
  icon: '<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0ca678"/><text x="32" y="44" text-anchor="middle" font-size="34" fill="#fff" font-family="serif">ع</text><text x="12" y="20" font-size="12" fill="#fff" font-family="serif">ب</text><text x="50" y="58" font-size="12" fill="#fff" font-family="serif">ت</text></svg>',
  help: '<p><b>কী শিখবে:</b> আরবি — কুরআনের ভাষা, ২২টা দেশের সরকারি ভাষা আর মধ্যপ্রাচ্যে কাজ করা লাখো বাংলাদেশির কাজের ভাষা। কোর্সটা ৮ ধাপে সাজানো:</p><ol><li><b>হরফ</b> — ২৮টা অক্ষর, উচ্চারণ, চার রকম আকার, লেখা অনুশীলন।</li><li><b>হরকত</b> — যবর, যের, পেশ, সাকিন, তাশদিদ, তানবিন, মদ্দ।</li><li><b>শব্দভান্ডার</b> — ১০টা বিষয়ে ১৩০+ শব্দ।</li><li><b>প্রাথমিক ব্যাকরণ</b> — সর্বনাম, লিঙ্গ, “আল”, বাক্য, প্রশ্ন।</li><li><b>ক্রিয়া</b> — মূল ধাতু, অতীত-বর্তমান-আদেশ, না-বোধক।</li><li><b>উচ্চতর</b> — ই\'রাব (কারক চিহ্ন), ইযাফা, দ্বিবচন-বহুবচন, ক্রিয়ার ১০ রূপ।</li><li><b>পড়া ও কথোপকথন</b> — লাইন ধরে শোনো।</li><li><b>মিশ্র পরীক্ষা</b>।</li></ol><p>আরবি লেখা হয় <b>ডান থেকে বামে</b>। 🔊 চিহ্নে চাপলে উচ্চারণ শোনাবে — এজন্য ফোনে আরবি টেক্সট-টু-স্পিচ ভয়েস থাকতে হবে।</p>',
  helpEn: '<p>Arabic — language of the Qur’an, official in 22 countries, and the working language of millions of Bangladeshis in the Middle East. 8 stages: letters, vowel marks, vocabulary, basic grammar, verbs, advanced grammar (case endings, idafa, plurals, verb forms), reading & dialogues, mixed test. Arabic is written <b>right to left</b>. 🔊 needs an Arabic text-to-speech voice on your device.</p>',
  mount(root, U) {
    const t = U.t, st = U.store, LAT = U.lang === 'en';
    // ---------- উচ্চারণ ----------
    let voice = null, warned = false;
    const findV = () => { try { const vs = speechSynthesis.getVoices().filter(v => /^ar/i.test(v.lang)); voice = vs.sort((a, b) => (/google|natural|neural/i.test(b.name) ? 1 : 0) - (/google|natural|neural/i.test(a.name) ? 1 : 0))[0] || null; } catch (e) {} };
    try { findV(); speechSynthesis.addEventListener('voiceschanged', findV); } catch (e) {}
    function say(s, onend, rate) {
      try { findV(); if (voice) { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.voice = voice; u.lang = voice.lang; u.rate = rate || .78; if (onend) u.onend = onend; speechSynthesis.speak(u); return true; } } catch (e) {}
      if (!warned) { warned = true; U.toast(t('এই ডিভাইসে আরবি কণ্ঠ পাওয়া যায়নি। Android: Settings → Text-to-speech → Google → ভাষা যোগ করো → Arabic। ততক্ষণ উচ্চারণ-নির্দেশনা দেখে শেখো।', 'No Arabic voice on this device. Android: Settings → Text-to-speech → Google → add Arabic. Meanwhile, use the pronunciation notes.'), 'bad'); }
      if (onend) U.after(onend, 600); return false;
    }
    const sp = (ar, big) => `<span class="ar${big ? ' arBig' : ''}" data-say="${U.esc(ar.replace(/…/g, ''))}">${ar}</span>`;
    const spk = ar => `<button class="iconBtn arSpk" data-say="${U.esc(ar)}" aria-label="${t('শোনো', 'Listen')}">🔊</button>`;
    const onSay = e => { const el = e.target.closest('[data-say]'); if (!el) return; say(el.getAttribute('data-say')); el.classList.add('arOn'); setTimeout(() => el.classList.remove('arOn'), 600); };

    // ---------- হরফ ----------
    // [হরফ, আরবি নাম, বাংলায় নাম, ল্যাটিন, বাংলা কাছাকাছি শব্দ, উচ্চারণের টিপ (বাং), টিপ (ইং), জোড়া লাগে?, সূর্য হরফ?, উদাহরণ শব্দ, অর্থ, ইংরেজি অর্থ]
    const L = [
      ['ا', 'أَلِف', 'আলিফ', 'ā / a', 'আ', 'দীর্ঘ “আ” স্বর বা হামযার বাহক; নিজের কোনো ব্যঞ্জনধ্বনি নেই।', 'Long “ā”, or a seat for hamza.', 0, 0, 'أَسَد', 'সিংহ', 'lion'],
      ['ب', 'بَاء', 'বা', 'b', 'ব', 'বাংলা “ব”-এর মতো।', 'Like English b.', 1, 0, 'بَاب', 'দরজা', 'door'],
      ['ت', 'تَاء', 'তা', 't', 'ত', 'জিভের ডগা ওপরের দাঁতের গোড়ায় — নরম “ত”।', 'Soft t, tongue at the teeth.', 1, 1, 'تُفَّاح', 'আপেল', 'apple'],
      ['ث', 'ثَاء', 'ছা', 'th', 'থ/স', 'জিভের ডগা দুই দাঁতের ফাঁকে রেখে বাতাস — ইংরেজি “think”-এর th।', 'th as in “think”.', 1, 1, 'ثَعْلَب', 'শিয়াল', 'fox'],
      ['ج', 'جِيم', 'জিম', 'j', 'জ', 'বাংলা “জ”-এর মতো।', 'j as in “jam”.', 1, 0, 'جَمَل', 'উট', 'camel'],
      ['ح', 'حَاء', 'হা (ভারী)', 'ḥ', 'হ', 'গলার মাঝখান চেপে জোরে শ্বাস ছেড়ে “হ” — বাংলায় নেই।', 'A strong breathy h from the middle of the throat.', 1, 0, 'حِصَان', 'ঘোড়া', 'horse'],
      ['خ', 'خَاء', 'খা', 'kh', 'খ', 'গলার ওপর থেকে ঘষে “খ” — যেন গলা খাঁকারি।', 'Rasping kh, like Scottish “loch”.', 1, 0, 'خُبْز', 'রুটি', 'bread'],
      ['د', 'دَال', 'দাল', 'd', 'দ', 'জিভ দাঁতের গোড়ায় — নরম “দ”।', 'Soft d.', 0, 1, 'دِيك', 'মোরগ', 'rooster'],
      ['ذ', 'ذَال', 'যাল', 'dh', 'য', 'জিভ দুই দাঁতের ফাঁকে — ইংরেজি “this”-এর th।', 'th as in “this”.', 0, 1, 'ذَهَب', 'সোনা', 'gold'],
      ['ر', 'رَاء', 'রা', 'r', 'র', 'জিভ কাঁপিয়ে “র”।', 'Rolled r.', 0, 1, 'رُمَّان', 'ডালিম', 'pomegranate'],
      ['ز', 'زَاي', 'যা', 'z', 'য', 'ইংরেজি “zoo”-এর z।', 'z as in “zoo”.', 0, 1, 'زَيْتُون', 'জলপাই', 'olive'],
      ['س', 'سِين', 'সিন', 's', 'স', 'পাতলা “স” (ইংরেজি s)।', 'Thin s.', 1, 1, 'سَمَك', 'মাছ', 'fish'],
      ['ش', 'شِين', 'শিন', 'sh', 'শ', 'বাংলা “শ”।', 'sh as in “ship”.', 1, 1, 'شَمْس', 'সূর্য', 'sun'],
      ['ص', 'صَاد', 'সোয়াদ', 'ṣ', 'স (ভারী)', 'মুখ গোল করে, জিভের পেছন উঁচু রেখে মোটা “স”।', 'Heavy s with a raised tongue-back.', 1, 1, 'صَقْر', 'বাজপাখি', 'falcon'],
      ['ض', 'ضَاد', 'দোয়াদ', 'ḍ', 'দ (ভারী)', 'জিভের পাশ ওপরের মাড়িতে লাগিয়ে মোটা “দ” — আরবির নিজস্ব ধ্বনি, তাই আরবিকে বলে “দোয়াদের ভাষা”।', 'Heavy d — so special Arabic is called “the language of ḍād”.', 1, 1, 'ضِفْدَع', 'ব্যাঙ', 'frog'],
      ['ط', 'طَاء', 'তোয়া', 'ṭ', 'ত (ভারী)', 'জিভের পেছন উঁচু রেখে মোটা “ত”।', 'Heavy t.', 1, 1, 'طَائِرَة', 'বিমান', 'aeroplane'],
      ['ظ', 'ظَاء', 'যোয়া', 'ẓ', 'য (ভারী)', 'জিভ দাঁতের ফাঁকে, মুখ ভারী করে মোটা “য”।', 'Heavy “this”-th.', 1, 1, 'ظَرْف', 'খাম', 'envelope'],
      ['ع', 'عَيْن', 'আইন', 'ʿ', 'আ (গলা)', 'গলার মাঝখান চেপে স্বর — বাংলায় নেই; গলা থেকে চাপা “আ”।', 'A squeezed voiced sound from the throat.', 1, 0, 'عَيْن', 'চোখ', 'eye'],
      ['غ', 'غَيْن', 'গাইন', 'gh', 'গ (ঘষা)', 'গলার ওপর থেকে গড়গড়া “গ” — কুলকুচি করার মতো।', 'Gargled g, like French r.', 1, 0, 'غُرَاب', 'কাক', 'crow'],
      ['ف', 'فَاء', 'ফা', 'f', 'ফ', 'ওপরের দাঁত নিচের ঠোঁটে — ইংরেজি f।', 'f.', 1, 0, 'فِيل', 'হাতি', 'elephant'],
      ['ق', 'قَاف', 'ক্বাফ', 'q', 'ক (গভীর)', 'জিভের একদম গোড়া আলজিভে লাগিয়ে ভারী “ক”।', 'Deep k from the back of the throat.', 1, 0, 'قَمَر', 'চাঁদ', 'moon'],
      ['ك', 'كَاف', 'কাফ', 'k', 'ক', 'বাংলা “ক”।', 'k.', 1, 0, 'كِتَاب', 'বই', 'book'],
      ['ل', 'لَام', 'লাম', 'l', 'ল', 'বাংলা “ল”।', 'l.', 1, 1, 'لَيْمُون', 'লেবু', 'lemon'],
      ['م', 'مِيم', 'মীম', 'm', 'ম', 'বাংলা “ম”।', 'm.', 1, 0, 'مَسْجِد', 'মসজিদ', 'mosque'],
      ['ن', 'نُون', 'নূন', 'n', 'ন', 'বাংলা “ন”।', 'n.', 1, 1, 'نَجْم', 'তারা', 'star'],
      ['ه', 'هَاء', 'হা (হালকা)', 'h', 'হ', 'হালকা “হ”, বুক থেকে।', 'Light h.', 1, 0, 'هِلَال', 'নতুন চাঁদ', 'crescent'],
      ['و', 'وَاو', 'ওয়াও', 'w / ū', 'ওয়/ঊ', 'ব্যঞ্জন হলে “ওয়”, স্বর হলে দীর্ঘ “ঊ”।', 'w, or long ū.', 0, 0, 'وَرْدَة', 'গোলাপ', 'rose'],
      ['ي', 'يَاء', 'ইয়া', 'y / ī', 'ইয়/ঈ', 'ব্যঞ্জন হলে “ইয়”, স্বর হলে দীর্ঘ “ঈ”।', 'y, or long ī.', 1, 0, 'يَد', 'হাত', 'hand']
    ];
    const TR = { 'ا': '', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': 'ʿ', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y' };
    const ZW = '‍', forms = c => { const j = L.find(x => x[0] === c)[7]; return [c, j ? c + ZW : c, j ? ZW + c + ZW : ZW + c, ZW + c]; };

    // ---------- শব্দভান্ডার: [আরবি, উচ্চারণ, বাংলা, ইংরেজি] ----------
    const V = {
      greet: [t('সালাম ও ভদ্রতা', 'Greetings'), [['السَّلَامُ عَلَيْكُمْ', 'as-salāmu ʿalaykum', 'আপনার ওপর শান্তি বর্ষিত হোক', 'Peace be upon you'], ['وَعَلَيْكُمُ السَّلَامُ', 'wa ʿalaykumu s-salām', 'আপনার ওপরও শান্তি', 'And upon you peace'], ['صَبَاحُ الْخَيْرِ', 'ṣabāḥu l-khayr', 'সুপ্রভাত', 'Good morning'], ['مَسَاءُ الْخَيْرِ', 'masāʾu l-khayr', 'শুভ সন্ধ্যা', 'Good evening'], ['أَهْلًا وَسَهْلًا', 'ahlan wa sahlan', 'স্বাগতম', 'Welcome'], ['شُكْرًا', 'shukran', 'ধন্যবাদ', 'Thank you'], ['عَفْوًا', 'ʿafwan', 'কিছু না / মাফ করবেন', 'You’re welcome / excuse me'], ['مِنْ فَضْلِكَ', 'min faḍlik', 'দয়া করে', 'Please'], ['نَعَمْ', 'naʿam', 'হ্যাঁ', 'Yes'], ['لَا', 'lā', 'না', 'No'], ['كَيْفَ حَالُكَ؟', 'kayfa ḥāluk?', 'কেমন আছ?', 'How are you?'], ['بِخَيْرٍ', 'bi-khayr', 'ভালো আছি', 'Fine'], ['مَا اسْمُكَ؟', 'masmuk?', 'তোমার নাম কী?', 'What is your name?'], ['اِسْمِي…', 'ismī…', 'আমার নাম…', 'My name is…'], ['مَعَ السَّلَامَةِ', 'maʿa s-salāmah', 'বিদায়', 'Goodbye']]],
      dua: [t('দৈনন্দিন বাক্য', 'Everyday phrases'), [['بِسْمِ اللَّهِ', 'bismi llāh', 'আল্লাহর নামে (শুরু করছি)', 'In the name of God'], ['الْحَمْدُ لِلَّهِ', 'al-ḥamdu lillāh', 'সব প্রশংসা আল্লাহর', 'Praise be to God'], ['سُبْحَانَ اللَّهِ', 'subḥāna llāh', 'আল্লাহ পবিত্র', 'Glory be to God'], ['اللَّهُ أَكْبَرُ', 'allāhu akbar', 'আল্লাহ সবচেয়ে বড়', 'God is the Greatest'], ['إِنْ شَاءَ اللَّهُ', 'in shāʾa llāh', 'আল্লাহ চাইলে', 'If God wills'], ['مَا شَاءَ اللَّهُ', 'mā shāʾa llāh', 'আল্লাহ যা চেয়েছেন (প্রশংসায়)', 'What God has willed (praise)'], ['جَزَاكَ اللَّهُ خَيْرًا', 'jazāka llāhu khayran', 'আল্লাহ তোমাকে উত্তম প্রতিদান দিন', 'May God reward you well']]],
      num: [t('সংখ্যা', 'Numbers'), [['صِفْر ٠', 'ṣifr', '০ শূন্য', '0 zero'], ['وَاحِد ١', 'wāḥid', '১ এক', '1 one'], ['اِثْنَانِ ٢', 'ithnān', '২ দুই', '2 two'], ['ثَلَاثَة ٣', 'thalātha', '৩ তিন', '3 three'], ['أَرْبَعَة ٤', 'arbaʿa', '৪ চার', '4 four'], ['خَمْسَة ٥', 'khamsa', '৫ পাঁচ', '5 five'], ['سِتَّة ٦', 'sitta', '৬ ছয়', '6 six'], ['سَبْعَة ٧', 'sabʿa', '৭ সাত', '7 seven'], ['ثَمَانِيَة ٨', 'thamāniya', '৮ আট', '8 eight'], ['تِسْعَة ٩', 'tisʿa', '৯ নয়', '9 nine'], ['عَشَرَة ١٠', 'ʿashara', '১০ দশ', '10 ten'], ['مِائَة ١٠٠', 'miʾa', '১০০ এক শ', '100 hundred'], ['أَلْف ١٠٠٠', 'alf', '১০০০ হাজার', '1000 thousand']]],
      fam: [t('পরিবার', 'Family'), [['أَب', 'ab', 'বাবা', 'father'], ['أُمّ', 'umm', 'মা', 'mother'], ['أَخ', 'akh', 'ভাই', 'brother'], ['أُخْت', 'ukht', 'বোন', 'sister'], ['اِبْن', 'ibn', 'ছেলে (পুত্র)', 'son'], ['بِنْت', 'bint', 'মেয়ে (কন্যা)', 'daughter'], ['جَدّ', 'jadd', 'দাদা/নানা', 'grandfather'], ['جَدَّة', 'jadda', 'দাদি/নানি', 'grandmother'], ['عَمّ', 'ʿamm', 'চাচা', 'paternal uncle'], ['خَال', 'khāl', 'মামা', 'maternal uncle'], ['أُسْرَة', 'usra', 'পরিবার', 'family'], ['صَدِيق', 'ṣadīq', 'বন্ধু', 'friend']]],
      body: [t('শরীর', 'Body'), [['رَأْس', 'raʾs', 'মাথা', 'head'], ['عَيْن', 'ʿayn', 'চোখ', 'eye'], ['أُذُن', 'udhun', 'কান', 'ear'], ['أَنْف', 'anf', 'নাক', 'nose'], ['فَم', 'fam', 'মুখ', 'mouth'], ['سِنّ', 'sinn', 'দাঁত', 'tooth'], ['يَد', 'yad', 'হাত', 'hand'], ['رِجْل', 'rijl', 'পা', 'leg'], ['قَلْب', 'qalb', 'হৃদয়', 'heart'], ['شَعْر', 'shaʿr', 'চুল', 'hair']]],
      col: [t('রং ও গুণ', 'Colours & adjectives'), [['أَحْمَر', 'aḥmar', 'লাল', 'red'], ['أَزْرَق', 'azraq', 'নীল', 'blue'], ['أَخْضَر', 'akhḍar', 'সবুজ', 'green'], ['أَصْفَر', 'aṣfar', 'হলুদ', 'yellow'], ['أَبْيَض', 'abyaḍ', 'সাদা', 'white'], ['أَسْوَد', 'aswad', 'কালো', 'black'], ['كَبِير', 'kabīr', 'বড়', 'big'], ['صَغِير', 'ṣaghīr', 'ছোট', 'small'], ['جَمِيل', 'jamīl', 'সুন্দর', 'beautiful'], ['جَدِيد', 'jadīd', 'নতুন', 'new'], ['قَدِيم', 'qadīm', 'পুরনো', 'old'], ['طَوِيل', 'ṭawīl', 'লম্বা', 'tall / long']]],
      food: [t('খাবার', 'Food'), [['مَاء', 'māʾ', 'পানি', 'water'], ['خُبْز', 'khubz', 'রুটি', 'bread'], ['أَرُزّ', 'aruzz', 'ভাত/চাল', 'rice'], ['لَحْم', 'laḥm', 'মাংস', 'meat'], ['سَمَك', 'samak', 'মাছ', 'fish'], ['حَلِيب', 'ḥalīb', 'দুধ', 'milk'], ['بَيْض', 'bayḍ', 'ডিম', 'eggs'], ['تَمْر', 'tamr', 'খেজুর', 'dates'], ['تُفَّاح', 'tuffāḥ', 'আপেল', 'apples'], ['مَوْز', 'mawz', 'কলা', 'bananas'], ['عَسَل', 'ʿasal', 'মধু', 'honey'], ['شَاي', 'shāy', 'চা', 'tea']]],
      school: [t('ঘর ও স্কুল', 'Home & school'), [['بَيْت', 'bayt', 'ঘর/বাড়ি', 'house'], ['بَاب', 'bāb', 'দরজা', 'door'], ['نَافِذَة', 'nāfidha', 'জানালা', 'window'], ['كِتَاب', 'kitāb', 'বই', 'book'], ['قَلَم', 'qalam', 'কলম', 'pen'], ['دَفْتَر', 'daftar', 'খাতা', 'notebook'], ['مَكْتَب', 'maktab', 'টেবিল/অফিস', 'desk / office'], ['كُرْسِيّ', 'kursī', 'চেয়ার', 'chair'], ['حَقِيبَة', 'ḥaqība', 'ব্যাগ', 'bag'], ['مَدْرَسَة', 'madrasa', 'স্কুল', 'school'], ['مُعَلِّم', 'muʿallim', 'শিক্ষক', 'teacher'], ['طَالِب', 'ṭālib', 'ছাত্র', 'student'], ['مَسْجِد', 'masjid', 'মসজিদ', 'mosque']]],
      time: [t('সময় ও দিন', 'Time & days'), [['يَوْم', 'yawm', 'দিন', 'day'], ['لَيْل', 'layl', 'রাত', 'night'], ['اَلْيَوْمَ', 'al-yawma', 'আজ', 'today'], ['غَدًا', 'ghadan', 'আগামীকাল', 'tomorrow'], ['أَمْسِ', 'amsi', 'গতকাল', 'yesterday'], ['سَاعَة', 'sāʿa', 'ঘণ্টা/ঘড়ি', 'hour / clock'], ['اَلسَّبْت', 'as-sabt', 'শনিবার', 'Saturday'], ['اَلْأَحَد', 'al-aḥad', 'রবিবার', 'Sunday'], ['اَلِاثْنَيْن', 'al-ithnayn', 'সোমবার', 'Monday'], ['اَلثُّلَاثَاء', 'ath-thulāthāʾ', 'মঙ্গলবার', 'Tuesday'], ['اَلْأَرْبِعَاء', 'al-arbiʿāʾ', 'বুধবার', 'Wednesday'], ['اَلْخَمِيس', 'al-khamīs', 'বৃহস্পতিবার', 'Thursday'], ['اَلْجُمُعَة', 'al-jumuʿa', 'শুক্রবার', 'Friday']]],
      nature: [t('প্রকৃতি', 'Nature'), [['شَمْس', 'shams', 'সূর্য', 'sun'], ['قَمَر', 'qamar', 'চাঁদ', 'moon'], ['نَجْم', 'najm', 'তারা', 'star'], ['سَمَاء', 'samāʾ', 'আকাশ', 'sky'], ['أَرْض', 'arḍ', 'পৃথিবী/মাটি', 'earth / ground'], ['بَحْر', 'baḥr', 'সমুদ্র', 'sea'], ['نَهْر', 'nahr', 'নদী', 'river'], ['جَبَل', 'jabal', 'পাহাড়', 'mountain'], ['شَجَرَة', 'shajara', 'গাছ', 'tree'], ['وَرْدَة', 'warda', 'গোলাপ', 'rose'], ['مَطَر', 'maṭar', 'বৃষ্টি', 'rain'], ['رِيح', 'rīḥ', 'বাতাস', 'wind']]],
      verb: [t('ক্রিয়া (সে করল)', 'Verbs (he did)'), [['ذَهَبَ', 'dhahaba', 'সে গেল', 'he went'], ['جَاءَ', 'jāʾa', 'সে এলো', 'he came'], ['أَكَلَ', 'akala', 'সে খেল', 'he ate'], ['شَرِبَ', 'shariba', 'সে পান করল', 'he drank'], ['كَتَبَ', 'kataba', 'সে লিখল', 'he wrote'], ['قَرَأَ', 'qaraʾa', 'সে পড়ল', 'he read'], ['جَلَسَ', 'jalasa', 'সে বসল', 'he sat'], ['نَامَ', 'nāma', 'সে ঘুমাল', 'he slept'], ['فَتَحَ', 'fataḥa', 'সে খুলল', 'he opened'], ['سَمِعَ', 'samiʿa', 'সে শুনল', 'he heard'], ['فَهِمَ', 'fahima', 'সে বুঝল', 'he understood'], ['لَعِبَ', 'laʿiba', 'সে খেলল', 'he played']]]
    };
    const allV = Object.values(V).flatMap(v => v[1]), mean = w => LAT ? w[3] : w[2];

    // ---------- ক্রিয়ার রূপ তৈরি (সহজ ত্রি-অক্ষরী ক্রিয়া) ----------
    // [তিন মূল অক্ষর, অতীতের মাঝের স্বর, বর্তমানের মাঝের স্বর, অর্থ]
    const VB = [['كتب', 'a', 'u', t('লেখা', 'write')], ['ذهب', 'a', 'a', t('যাওয়া', 'go')], ['فتح', 'a', 'a', t('খোলা', 'open')], ['درس', 'a', 'u', t('পড়াশোনা করা', 'study')], ['جلس', 'a', 'i', t('বসা', 'sit')], ['خرج', 'a', 'u', t('বের হওয়া', 'go out')], ['دخل', 'a', 'u', t('ঢোকা', 'enter')], ['شرب', 'i', 'a', t('পান করা', 'drink')], ['فهم', 'i', 'a', t('বোঝা', 'understand')], ['لعب', 'i', 'a', t('খেলা', 'play')], ['سمع', 'i', 'a', t('শোনা', 'hear')]];
    const HM = { a: 'َ', i: 'ِ', u: 'ُ' }, SK = 'ْ';
    const PR = [['أَنَا', 'anā', t('আমি', 'I')], ['أَنْتَ', 'anta', t('তুমি (ছেলে)', 'you (m)')], ['أَنْتِ', 'anti', t('তুমি (মেয়ে)', 'you (f)')], ['هُوَ', 'huwa', t('সে (ছেলে)', 'he')], ['هِيَ', 'hiya', t('সে (মেয়ে)', 'she')], ['نَحْنُ', 'naḥnu', t('আমরা', 'we')], ['أَنْتُمْ', 'antum', t('তোমরা', 'you (pl)')], ['هُمْ', 'hum', t('তারা', 'they')]];
    function conj(v, tense, p) {
      const [r, pv, nv] = v, [a, b, c] = [...r], ta = TR[a], tb = TR[b], tc = TR[c];
      if (tense === 'past') { const stem = a + HM.a + b + HM[pv] + c, ts = ta + 'a' + tb + pv + tc, sf = [[SK + 'تُ', 'tu'], [SK + 'تَ', 'ta'], [SK + 'تِ', 'ti'], [HM.a, 'a'], [HM.a + 'تْ', 'at'], [SK + 'نَا', 'nā'], [SK + 'تُمْ', 'tum'], ['ُوا', 'ū']][p]; return [stem + sf[0], ts + sf[1]]; }
      if (tense === 'pres') { const pf = [['أَ', 'a'], ['تَ', 'ta'], ['تَ', 'ta'], ['يَ', 'ya'], ['تَ', 'ta'], ['نَ', 'na'], ['تَ', 'ta'], ['يَ', 'ya']][p], en = [['ُ', 'u'], ['ُ', 'u'], ['ِينَ', 'īna'], ['ُ', 'u'], ['ُ', 'u'], ['ُ', 'u'], ['ُونَ', 'ūna'], ['ُونَ', 'ūna']][p]; return [pf[0] + a + SK + b + HM[nv] + c + en[0], pf[1] + ta + tb + nv + tc + en[1]]; }
      if (tense === 'imp') { const pf = nv === 'u' ? 'اُ' : 'اِ'; return [pf + a + SK + b + HM[nv] + c + SK, (nv === 'u' ? 'u' : 'i') + ta + tb + nv + tc]; }
    }

    // ---------- ধাপগুলো ----------
    const LV = [['l1', t('১ · হরফ', '1 · Letters')], ['l2', t('২ · হরকত', '2 · Vowels')], ['l3', t('৩ · শব্দ', '3 · Words')], ['l4', t('৪ · ব্যাকরণ', '4 · Grammar')], ['l5', t('৫ · ক্রিয়া', '5 · Verbs')], ['l6', t('৬ · উচ্চতর', '6 · Advanced')], ['l7', t('৭ · পড়া ও কথা', '7 · Reading')], ['l8', t('৮ · পরীক্ষা', '8 · Test')]];
    let lv = st.get('ar_lv', 'l1'), xp = st.get('ar_xp', {});
    root.innerHTML = `<div class="box arIntro"><div class="row" style="justify-content:space-between"><div>${t('আরবি লেখা হয় <b>ডান থেকে বামে ←</b>। যেকোনো আরবি লেখায় চাপ দিলে উচ্চারণ শোনাবে।', 'Arabic runs <b>right to left ←</b>. Tap any Arabic text to hear it.')}</div><label class="hint"><input type="checkbox" id="arTr" ${st.get('ar_tr', true) ? 'checked' : ''}> ${t('উচ্চারণ (ল্যাটিন) দেখাও', 'Show transliteration')}</label></div><div class="chips" id="arLv" style="margin-top:8px"></div></div><div id="arBody"></div>`;
    root.querySelector('.arIntro').addEventListener('click', onSay); root.querySelector('#arBody').addEventListener('click', onSay);
    // বাংলা লেখার ভেতরে আরবি অংশ উল্টে না যায় — আরবি টুকরোকে <bdi>-তে মোড়াও
    const AR = /[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff]/, ARRUN = /[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff\u200d]+(?:[ ،\u200d]+[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff\u200d]+)*/g;
    function fixBidi(el) { const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => !AR.test(n.data) || !/[^\s\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff\u200d،؟.!…«»()]/.test(n.data) || n.parentElement.closest('.ar,bdi,.arTr,canvas,svg,button.arTile') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }), ns = []; while (tw.nextNode()) ns.push(tw.currentNode);
      ns.forEach(n => { const f = document.createDocumentFragment(); let last = 0; n.data.replace(ARRUN, (m, i) => { f.append(n.data.slice(last, i)); const b = document.createElement('bdi'); b.className = 'arIn'; b.textContent = m; f.append(b); last = i + m.length; return m; }); f.append(n.data.slice(last)); n.replaceWith(f); }); }
    let fbT; new MutationObserver(() => { clearTimeout(fbT); fbT = setTimeout(() => fixBidi(root.querySelector('#arBody') || document.createElement('div')), 30); }).observe(root.querySelector('#arBody'), { childList: true, subtree: true });
    const body = root.querySelector('#arBody'), showTr = () => root.querySelector('#arTr').checked;
    root.querySelector('#arTr').onchange = e => { st.set('ar_tr', e.target.checked); go(lv); };
    function tabs() { root.querySelector('#arLv').innerHTML = LV.map(([k, n]) => `<button class="btn ${k === lv ? 'pri' : ''}" data-lv="${k}">${n}${xp[k] ? ' ⭐'.repeat(Math.min(3, Math.ceil(xp[k] / 10))) : ''}</button>`).join(''); }
    root.querySelector('#arLv').addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (b) { Snd.play('click'); go(b.dataset.lv); } });
    const gain = n => { xp[lv] = (xp[lv] || 0) + (n || 1); st.set('ar_xp', xp); tabs(); };
    const trn = s => showTr() ? `<span class="arTr">${s}</span>` : '';
    const subTabs = (items, cur, on) => { const w = U.el('div', { class: 'row' }); w.append(U.seg(items, cur, on)); return w; };
    const row = w => `<div class="arRow">${sp(w[0])}${trn(w[1])}<span class="arMean">${mean(w)}</span></div>`;

    // সাধারণ বহুনির্বাচনী কুইজ: gen() → {q (html), opts:[html], a (index), say?}
    function mcq(box, gen, after) {
      let n = 0, ok = 0; const nx = () => { const Q = gen(), ord = U.shuffle(Q.opts.map((_, i) => i)); n++;
        box.innerHTML = `<div class="box"><div class="hint">${t('প্রশ্ন', 'Question')} ${U.bn(n)} · ${t('সঠিক', 'correct')} ${U.bn(ok)}</div><div class="arQ">${Q.q}</div><div class="arOpts"></div><div class="hint arWhy"></div></div>`;
        if (Q.say) U.after(() => say(Q.say), 250);
        ord.forEach(i => { const b = U.el('button', { class: 'btn arOpt' }, Q.opts[i]); b.onclick = () => { if (box._lock) return; if (i === Q.a) { ok++; gain(); U.good(); box._lock = true; b.classList.add('arRight'); if (Q.why) box.querySelector('.arWhy').innerHTML = Q.why; U.after(() => { box._lock = false; nx(); }, Q.why ? 2200 : 900); } else { b.classList.add('arWrong'); U.bad(); if (Q.why) box.querySelector('.arWhy').innerHTML = Q.why; } }; box.querySelector('.arOpts').append(b); });
        after && after(); };
      nx();
    }
    const pick = (arr, n, not) => U.shuffle(arr.filter(x => x !== not)).slice(0, n);

    function go(k) {
      lv = k; st.set('ar_lv', k); tabs(); body.innerHTML = ''; try { speechSynthesis.cancel(); } catch (e) {}
      ({ l1, l2, l3, l4, l5, l6, l7, l8 })[k]();
    }

    // ====== ১. হরফ ======
    function l1() {
      let sub = 'grid', sel = 1; const area = U.el('div');
      body.append(subTabs([['grid', t('চেনো', 'Meet')], ['forms', t('চার আকার', '4 shapes')], ['build', t('শব্দ জোড়া দাও', 'Join letters')], ['write', t('লেখো', 'Write')], ['quiz', t('কুইজ', 'Quiz')]], sub, v => { sub = v; draw(); }), area);
      function detail(i) { const x = L[i], f = forms(x[0]); return `<div class="box arDetail"><div class="row" style="justify-content:space-between;align-items:flex-start"><div>${sp(x[0], 1)}</div><div style="flex:1;min-width:200px"><div style="font-size:22px;font-weight:800">${sp(x[1])} · ${LAT ? x[1] : x[2]} <span class="arTr">${x[3]}</span></div><p>${t('কাছাকাছি বাংলা ধ্বনি', 'Closest sound')}: <b>${LAT ? x[3] : x[4]}</b></p><p>${LAT ? x[6] : x[5]}</p><p class="hint">${x[7] ? t('পরের হরফের সাথে জোড়া লাগে', 'Joins to the next letter') : t('<b>পরের হরফের সাথে জোড়া লাগে না</b> (৬টা হরফ এমন: ا د ذ ر ز و)', '<b>Does not join to the next letter</b> (six letters: ا د ذ ر ز و)')} · ${x[8] ? t('☀️ সূর্য হরফ', '☀️ Sun letter') : t('🌙 চাঁদ হরফ', '🌙 Moon letter')}</p></div></div><div class="arForms">${[t('একা', 'Alone'), t('শুরুতে', 'Start'), t('মাঝে', 'Middle'), t('শেষে', 'End')].map((n, k) => `<div><span class="ar arBig2">${f[k]}</span><small>${n}</small></div>`).join('')}</div><div class="arRow"><small class="hint">${t('উদাহরণ', 'Example')}:</small> ${sp(x[9])}<span class="arMean">${LAT ? x[11] : x[10]}</span></div></div>`; }
      function draw() {
        area.innerHTML = '';
        if (sub === 'grid') { area.innerHTML = `<div id="arD"></div><div class="arGrid">${L.map((x, i) => `<button class="arTile ${i === sel ? 'on' : ''}" data-i="${i}"><span class="ar">${x[0]}</span><small>${LAT ? x[3] : x[2]}</small></button>`).join('')}</div><p class="hint">${t('মনে রাখার কৌশল: একই আকারের হরফগুলো শুধু বিন্দুতে আলাদা — ب ت ث (১ নিচে, ২ ওপরে, ৩ ওপরে), ج ح خ, د ذ, ر ز, س ش, ص ض, ط ظ, ع غ।', 'Tip: same-shape letters differ only by dots — ب ت ث, ج ح خ, د ذ, ر ز, س ش, ص ض, ط ظ, ع غ.')}</p>`; area.querySelector('#arD').innerHTML = detail(sel);
          area.querySelector('.arGrid').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; sel = +b.dataset.i; say(L[sel][1]); gain(.2); draw(); }; }
        if (sub === 'forms') area.innerHTML = `<p>${t('আরবি হরফ শব্দের কোথায় বসেছে তার ওপর আকার বদলায় — বাংলার যুক্তাক্ষরের মতো। ব্রাউজার নিজেই জুড়ে দেয়।', 'Letters change shape by position, a bit like Bangla conjuncts. Your browser joins them automatically.')}</p><div style="overflow-x:auto"><table class="arTable"><tr><th>${t('নাম', 'Name')}</th><th>${t('একা', 'Alone')}</th><th>${t('শুরুতে', 'Start')}</th><th>${t('মাঝে', 'Middle')}</th><th>${t('শেষে', 'End')}</th></tr>${L.map(x => { const f = forms(x[0]); return `<tr${x[7] ? '' : ' class="arNo"'}><td>${LAT ? x[3] : x[2]}</td>${f.map(s => `<td class="ar" data-say="${x[1]}">${s}</td>`).join('')}</tr>`; }).join('')}</table></div><p class="hint">${t('হলুদ সারির হরফগুলো বাম দিকে (পরের হরফের সাথে) জোড়া লাগে না।', 'Highlighted rows don’t join to the following letter.')}</p>`;
        if (sub === 'build') { let w = st.get('ar_build', 'كتاب'); area.innerHTML = `<p>${t('হরফে চাপ দাও — ডান থেকে বামে জুড়ে শব্দ তৈরি হবে। দেখো একই হরফের আকার কীভাবে বদলায়।', 'Tap letters — they join right to left. Watch the shapes change.')}</p><div class="box"><div class="ar arWord" id="arW"></div><div class="row"><button class="btn" id="arBk">⌫ ${t('মুছো', 'Delete')}</button><button class="btn" id="arCl">${t('খালি', 'Clear')}</button><button class="btn pri" id="arSay">🔊 ${t('শোনো', 'Listen')}</button></div></div><div class="arGrid arSmall">${[...L.map(x => x[0]), 'ة', 'ى', 'ء', ' '].map(c => `<button class="arTile" data-c="${c}"><span class="ar">${c === ' ' ? '␣' : c}</span></button>`).join('')}</div><p class="hint">${t('চেষ্টা করো: كتاب (বই), مدرسة (স্কুল), بنغلاديش (বাংলাদেশ), شمس (সূর্য)। হরকত ছাড়া লেখায় স্বর আন্দাজ করে পড়তে হয় — খবরের কাগজ এভাবেই লেখা হয়।', 'Try: كتاب (book), مدرسة (school), بنغلاديش (Bangladesh). Newspapers are written without vowel marks.')}</p>`;
          const out = () => { if (!area.querySelector('#arW')) return; area.querySelector('#arW').textContent = w || '…'; st.set('ar_build', w); }; out();
          area.querySelector('.arGrid').onclick = e => { const b = e.target.closest('[data-c]'); if (!b || w.length > 24) return; w += b.dataset.c; Snd.play('pop'); out(); };
          area.querySelector('#arBk').onclick = () => { w = [...w].slice(0, -1).join(''); out(); }; area.querySelector('#arCl').onclick = () => { w = ''; out(); }; area.querySelector('#arSay').onclick = () => w.trim() && say(w); }
        if (sub === 'write') writeTab(area);
        if (sub === 'quiz') { const qb = U.el('div'); area.append(qb); mcq(qb, () => { const k = U.rand(0, 3), x = U.shuffle(L)[0], o = pick(L, 3, x), opts = [x, ...o];
          if (k === 0) return { q: t(`কোনটা <b>${x[2]}</b> (${x[3]})?`, `Which is <b>${x[3]}</b>?`), opts: opts.map(y => `<span class="ar arBig2">${y[0]}</span>`), a: 0, say: x[1] };
          if (k === 1) { const f = forms(x[0])[U.rand(1, 3)]; return { q: t(`এই আকারটা কোন হরফের? <span class="ar arBig2">${f}</span>`, `Which letter is this shape? <span class="ar arBig2">${f}</span>`), opts: opts.map(y => `<span class="ar arBig2">${y[0]}</span>`), a: 0 }; }
          if (k === 2) return { q: t(`<span class="ar arBig2">${x[0]}</span> — এর নাম কী?`, `<span class="ar arBig2">${x[0]}</span> — what is it called?`), opts: opts.map(y => LAT ? y[3] : y[2]), a: 0 };
          const s = U.shuffle(L.filter(y => y[0] !== 'ا'))[0], sun = s[8]; return { q: t(`<span class="ar arBig2">${s[0]}</span> সূর্য হরফ না চাঁদ হরফ?`, `<span class="ar arBig2">${s[0]}</span> — sun or moon letter?`), opts: [t('☀️ সূর্য', '☀️ Sun'), t('🌙 চাঁদ', '🌙 Moon')], a: sun ? 0 : 1, why: t('সূর্য হরফের আগে “আল”-এর ল উচ্চারিত হয় না, হরফটা দ্বিগুণ হয় (اَلشَّمْس = আশ-শামস)।', 'Before a sun letter the l of “al” is silent and the letter doubles (ash-shams).') }; }); }
      }
      draw();
    }
    function writeTab(area) {
      let i = 0; area.innerHTML = `<p>${t('ধূসর হরফের ওপর আঙুল দিয়ে লেখো। আরবি লেখা শুরু হয় ডান দিক থেকে, আর বিন্দু দেওয়া হয় শেষে।', 'Trace the grey letter. Arabic strokes start from the right; add dots last.')}</p><div class="row"><button class="btn" id="arPv">→</button><b id="arNm"></b><button class="btn" id="arNx">←</button><button class="btn" id="arEr">${t('মুছো', 'Clear')}</button></div><canvas id="arCv" width="320" height="320" style="width:min(320px,90vw);touch-action:none;border-radius:16px;border:2px solid var(--line);background:var(--bg)"></canvas>`;
      const cv = area.querySelector('#arCv'), g = cv.getContext('2d');
      const bg = () => { if (!cv.isConnected) return; g.clearRect(0, 0, 320, 320); g.fillStyle = 'rgba(134,142,150,.25)'; g.font = '230px "Noto Naskh Arabic","Amiri","Scheherazade New",serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(L[i][0], 160, 150); area.querySelector('#arNm').textContent = `${LAT ? L[i][3] : L[i][2]}  ${L[i][0]}`; };
      let pen = false; const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 320 / r.width, (e.clientY - r.top) * 320 / r.height]; };
      cv.addEventListener('pointerdown', e => { pen = true; cv.setPointerCapture(e.pointerId); g.beginPath(); g.moveTo(...pos(e)); g.lineWidth = 12; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#0ca678'; });
      cv.addEventListener('pointermove', e => { if (!pen) return; g.lineTo(...pos(e)); g.stroke(); });
      cv.addEventListener('pointerup', () => { pen = false; gain(.1); });
      area.querySelector('#arEr').onclick = bg; area.querySelector('#arNx').onclick = () => { i = (i + 1) % 28; bg(); say(L[i][1]); }; area.querySelector('#arPv').onclick = () => { i = (i + 27) % 28; bg(); say(L[i][1]); };
      bg();
    }

    // ====== ২. হরকত ======
    function l2() {
      const H = [
        ['ـَ', t('যবর / ফাতহা', 'Fatḥa'), 'a', t('হরফের ওপরে ছোট দাগ — “আ”-এর মতো ছোট স্বর।', 'A dash above — short “a”.'), 'بَ', 'ba'],
        ['ـِ', t('যের / কাসরা', 'Kasra'), 'i', t('হরফের নিচে ছোট দাগ — ছোট “ই”।', 'A dash below — short “i”.'), 'بِ', 'bi'],
        ['ـُ', t('পেশ / দাম্মা', 'Ḍamma'), 'u', t('ওপরে ছোট “و” — ছোট “উ”।', 'A small و above — short “u”.'), 'بُ', 'bu'],
        ['ـْ', t('সাকিন / সুকুন', 'Sukūn'), '—', t('ছোট বৃত্ত — কোনো স্বর নেই, হরফ থেমে যায়।', 'A small circle — no vowel.'), 'قُلْ', 'qul'],
        ['ـّ', t('তাশদিদ / শাদ্দা', 'Shadda'), '×২', t('হরফ দুবার — একবার থেমে, একবার স্বরসহ।', 'The letter is doubled.'), 'رَبَّ', 'rabba'],
        ['ـً ـٍ ـٌ', t('তানবিন', 'Tanwīn'), 'an in un', t('দুই যবর/যের/পেশ — শেষে “ন” যোগ হয়; বিশেষ্য অনির্দিষ্ট বোঝায়।', 'Doubled marks add “-n”; the noun is indefinite.'), 'كِتَابٌ', 'kitābun'],
        ['ا و ي', t('মদ্দ (দীর্ঘ স্বর)', 'Long vowels'), 'ā ū ī', t('যবরের পরে ا, পেশের পরে و, যেরের পরে ي — স্বর দুই মাত্রা টেনে।', 'ا after fatḥa, و after ḍamma, ي after kasra — hold the vowel twice as long.'), 'بَابٌ', 'bābun'],
        ['ة', t('গোল তা (তা মারবুতা)', 'Tāʾ marbūṭa'), '-a / -at', t('সাধারণত স্ত্রীলিঙ্গ শব্দের শেষে; থামলে হালকা “আ/হ”।', 'Usually ends feminine words; said “-a” when stopping.'), 'مَدْرَسَة', 'madrasa'],
        ['ء', t('হামযা', 'Hamza'), 'ʾ', t('গলায় এক মুহূর্ত থামা — “আ-আ”-র মাঝের মতো।', 'A glottal stop, like the break in “uh-oh”.'), 'سَأَلَ', 'saʾala'],
        ['ال', t('আল (নির্দিষ্টবাচক)', 'al- (“the”)'), 'al-', t('চাঁদ হরফের আগে “আল” পড়া হয় (اَلْقَمَر আল-কামার), সূর্য হরফের আগে ল নীরব (اَلشَّمْس আশ-শামস)।', 'Read “al-” before moon letters, but the l assimilates before sun letters: ash-shams.'), 'اَلشَّمْسُ', 'ash-shamsu']
      ];
      let sub = 'learn'; const area = U.el('div');
      body.append(subTabs([['learn', t('চিহ্নগুলো', 'The marks')], ['build', t('অক্ষর গড়ো', 'Build syllables')], ['read', t('পড়ো', 'Read')], ['quiz', t('কুইজ', 'Quiz')]], sub, v => { sub = v; draw(); }), area);
      function draw() {
        area.innerHTML = '';
        if (sub === 'learn') area.innerHTML = `<div class="arCards">${H.map(h => `<div class="box"><div class="row" style="justify-content:space-between"><span class="ar arBig2">${h[0]}</span><b>${h[1]}</b><span class="arTr">${h[2]}</span></div><p>${h[3]}</p><div class="arRow">${sp(h[4])}<span class="arTr">${h[5]}</span>${spk(h[4])}</div></div>`).join('')}</div><p class="hint">${t('বাংলাদেশে প্রচলিত নাম যবর-যের-পেশ ফারসি থেকে এসেছে; আরবি নাম ফাতহা-কাসরা-দাম্মা।', 'In Bangladesh the marks are often called zabar, zer, pesh (from Persian).')}</p>`;
        if (sub === 'build') { let c = 'ب', vw = 'a'; const VW = [['a', 'ـَ'], ['i', 'ـِ'], ['u', 'ـُ'], ['ā', 'ـَا'], ['ī', 'ـِي'], ['ū', 'ـُو'], ['an', 'ـً'], ['in', 'ـٍ'], ['un', 'ـٌ'], ['°', 'ـْ']];
          area.innerHTML = `<div class="box" style="text-align:center"><div class="ar" id="arSy" style="font-size:90px;line-height:1.5"></div><div class="arTr" id="arSt" style="font-size:24px"></div></div><div class="row" id="arVw"></div><div class="arGrid arSmall" id="arCs">${L.slice(1).map(x => `<button class="arTile" data-c="${x[0]}"><span class="ar">${x[0]}</span></button>`).join('')}</div>`;
          const mk = () => { if (!area.querySelector('#arSy')) return; const m = { a: 'َ', i: 'ِ', u: 'ُ', 'ā': 'َا', 'ī': 'ِي', 'ū': 'ُو', an: 'ً', in: 'ٍ', un: 'ٌ', '°': 'ْ' }[vw]; let s = c + m; if (vw === 'an') s = c + 'ًا'; const tr = TR[c] + (vw === '°' ? '' : vw); area.querySelector('#arSy').textContent = s; area.querySelector('#arSt').textContent = tr; say(vw === '°' ? 'أَ' + s : s); gain(.1); };
          area.querySelector('#arVw').append(U.seg(VW.map(([k, s]) => [k, `${s} ${k}`]), vw, v => { vw = v; mk(); }));
          area.querySelector('#arCs').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { c = b.dataset.c; mk(); } }; mk();
          area.append(U.el('p', { class: 'hint' }, t('তানবিন “an” লেখার সময় সাধারণত শেষে একটা বাড়তি ا বসে: كِتَابًا।', 'Tanwīn “-an” usually adds an extra ا: كِتَابًا.'))); }
        if (sub === 'read') { const ws = U.shuffle(allV.filter(w => !/[ ؟…]/.test(w[0]))).slice(0, 12); area.innerHTML = `<p>${t('আগে নিজে পড়ার চেষ্টা করো, তারপর শব্দে চাপ দিয়ে মিলিয়ে নাও।', 'Try reading first, then tap to check.')}</p><div class="arCards">${ws.map(w => `<div class="box">${row(w)}</div>`).join('')}</div>`; const b = U.btn(t('নতুন শব্দ', 'New words'), draw, 'pri'); area.append(b); }
        if (sub === 'quiz') { const qb = U.el('div'); area.append(qb); mcq(qb, () => { const ws = U.shuffle(allV.filter(w => w[1].length < 10 && !/[ ؟…]/.test(w[0]))), x = ws[0]; return { q: t(`কীভাবে পড়বে? <span class="ar arBig2">${x[0]}</span>`, `How do you read <span class="ar arBig2">${x[0]}</span>?`), opts: [x, ...ws.slice(1, 4)].map(w => `<span class="arTr" style="font-size:20px">${w[1]}</span>`), a: 0, why: `${x[1]} = ${mean(x)}` }; }); }
      }
      draw();
    }

    // ====== ৩. শব্দভান্ডার ======
    function l3() {
      let th = 'greet', mode = 'list'; const area = U.el('div');
      body.append(subTabs(Object.keys(V).map(k => [k, V[k][0]]), th, v => { th = v; draw(); }), subTabs([['list', t('তালিকা', 'List')], ['card', t('ফ্ল্যাশকার্ড', 'Flashcards')], ['quiz', t('কুইজ', 'Quiz')]], mode, v => { mode = v; draw(); }), area);
      function draw() {
        const W = V[th][1]; area.innerHTML = '';
        if (mode === 'list') { area.innerHTML = `<div class="arCards">${W.map(w => `<div class="box">${row(w)}</div>`).join('')}</div>${th === 'num' ? `<p class="hint">${t('আরবিতে অঙ্ক লেখা হয় ٠١٢٣٤٥٦٧٨٩ দিয়ে, আর সংখ্যা পড়া হয় বাম থেকে ডানে — শব্দ ডান থেকে বামে হলেও! আমরা যে ০-৯ ব্যবহার করি, তা ভারত থেকে আরবদের হাত ঘুরে ইউরোপে গেছে।', 'Arabic digits are ٠١٢٣٤٥٦٧٨٩, and numbers are read left to right even though words go right to left.')}</p>` : ''}${th === 'col' ? `<p class="hint">${t('রঙের নাম ছেলে-মেয়েভেদে বদলায়: أَحْمَر → حَمْرَاء (লাল, স্ত্রী)।', 'Colours change for feminine nouns: أَحْمَر → حَمْرَاء.')}</p>` : ''}`; }
        if (mode === 'card') { let i = 0, flip = false; const W2 = U.shuffle(W); const c = U.el('div', { class: 'box arFlash' }); const nav = U.el('div', { class: 'row' }); area.append(c, nav);
          const show = () => { const w = W2[i]; c.innerHTML = flip ? `<div style="font-size:26px;font-weight:800">${mean(w)}</div><div class="arTr" style="font-size:20px">${w[1]}</div>${sp(w[0])}` : `<div>${sp(w[0], 1)}</div><div class="hint">${t('উল্টাতে কার্ডে চাপ দাও', 'Tap the card to flip')} · ${U.bn(i + 1)}/${U.bn(W2.length)}</div>`; if (!flip) say(w[0]); };
          c.onclick = e => { if (e.target.closest('[data-say]')) return; flip = !flip; Snd.play('slide'); show(); };
          nav.append(U.btn('→ ' + t('আগের', 'Prev'), () => { i = (i + W2.length - 1) % W2.length; flip = false; show(); }), U.btn(t('পরের', 'Next') + ' ←', () => { i = (i + 1) % W2.length; flip = false; gain(.2); show(); }, 'pri')); show(); }
        if (mode === 'quiz') { const qb = U.el('div'); area.append(qb); mcq(qb, () => { const ws = U.shuffle(W), x = ws[0], r = Math.random() < .5; return r ? { q: `${sp(x[0], 1)}${trn(x[1])}`, opts: [x, ...ws.slice(1, 4)].map(mean), a: 0, say: x[0] } : { q: t(`“${mean(x)}” আরবিতে কোনটা?`, `Which is “${mean(x)}”?`), opts: [x, ...ws.slice(1, 4)].map(w => `<span class="ar" style="font-size:26px">${w[0]}</span>`), a: 0 }; }); }
      }
      draw();
    }

    // ====== ৪. প্রাথমিক ব্যাকরণ ======
    function l4() {
      const S = [
        [t('সর্বনাম', 'Pronouns'), t('আরবিতে “তুমি” আর “সে” ছেলে-মেয়েভেদে আলাদা।', '“You” and “he/she” differ by gender.'), PR.map(p => [p[0], p[1], p[2], p[2]])],
        [t('এটা / ওটা', 'This / that'), t('কাছের জিনিসে هٰذَا (পুং) / هٰذِهِ (স্ত্রী), দূরের জিনিসে ذٰلِكَ / تِلْكَ।', 'Near: هٰذَا (m) / هٰذِهِ (f); far: ذٰلِكَ / تِلْكَ.'), [['هٰذَا كِتَابٌ', 'hādhā kitābun', 'এটা একটা বই', 'This is a book'], ['هٰذِهِ مَدْرَسَةٌ', 'hādhihi madrasatun', 'এটা একটা স্কুল', 'This is a school'], ['ذٰلِكَ قَلَمٌ', 'dhālika qalamun', 'ওটা একটা কলম', 'That is a pen'], ['تِلْكَ شَجَرَةٌ', 'tilka shajaratun', 'ওটা একটা গাছ', 'That is a tree']]],
        [t('“আল” = নির্দিষ্ট', '“al-” = the'), t('তানবিন থাকলে অনির্দিষ্ট (“একটা”), সামনে اَلْ বসলে নির্দিষ্ট (“-টা”) — তখন তানবিন চলে যায়।', 'Tanwīn means “a”; adding اَلْ means “the” and tanwīn drops.'), [['كِتَابٌ', 'kitābun', 'একটা বই', 'a book'], ['اَلْكِتَابُ', 'al-kitābu', 'বইটা', 'the book'], ['شَمْسٌ', 'shamsun', 'একটা সূর্য', 'a sun'], ['اَلشَّمْسُ', 'ash-shamsu', 'সূর্যটা (ল নীরব)', 'the sun (l silent)']]],
        [t('পুংলিঙ্গ ও স্ত্রীলিঙ্গ', 'Masculine & feminine'), t('সাধারণত শেষে ة যোগ করলে স্ত্রীলিঙ্গ হয়।', 'Usually adding ة makes a word feminine.'), [['مُعَلِّمٌ', 'muʿallimun', 'শিক্ষক', 'teacher (m)'], ['مُعَلِّمَةٌ', 'muʿallimatun', 'শিক্ষিকা', 'teacher (f)'], ['طَالِبٌ', 'ṭālibun', 'ছাত্র', 'student (m)'], ['طَالِبَةٌ', 'ṭālibatun', 'ছাত্রী', 'student (f)']]],
        [t('“হয়” ছাড়া বাক্য', 'Sentences without “is”'), t('বর্তমান কালে “হয়/আছে” ক্রিয়া লাগে না: উদ্দেশ্য (মুবতাদা) + বিধেয় (খবর)।', 'In the present, no “is” is needed: subject + predicate.'), [['أَنَا طَالِبٌ', 'anā ṭālibun', 'আমি একজন ছাত্র', 'I am a student'], ['اَلْبَيْتُ كَبِيرٌ', 'al-baytu kabīrun', 'ঘরটা বড়', 'The house is big'], ['هِيَ مُعَلِّمَةٌ', 'hiya muʿallimatun', 'সে একজন শিক্ষিকা', 'She is a teacher'], ['اَلْكِتَابُ جَدِيدٌ', 'al-kitābu jadīdun', 'বইটা নতুন', 'The book is new']]],
        [t('আমার, তোমার…', 'My, your…'), t('মালিকানা বোঝাতে শব্দের শেষে ছোট অংশ জুড়ে দাও।', 'Add a small ending for possession.'), [['كِتَابِي', 'kitābī', 'আমার বই', 'my book'], ['كِتَابُكَ', 'kitābuka', 'তোমার (ছেলে) বই', 'your (m) book'], ['كِتَابُكِ', 'kitābuki', 'তোমার (মেয়ে) বই', 'your (f) book'], ['كِتَابُهُ', 'kitābuhu', 'তার (ছেলে) বই', 'his book'], ['كِتَابُهَا', 'kitābuhā', 'তার (মেয়ে) বই', 'her book'], ['كِتَابُنَا', 'kitābunā', 'আমাদের বই', 'our book']]],
        [t('অব্যয় (কোথায়)', 'Prepositions'), t('অব্যয়ের পরের শব্দ যের (কাসরা) পায়।', 'The noun after a preposition takes kasra.'), [['فِي الْبَيْتِ', 'fi l-bayti', 'ঘরে', 'in the house'], ['عَلَى الْمَكْتَبِ', 'ʿala l-maktabi', 'টেবিলের ওপরে', 'on the desk'], ['تَحْتَ الشَّجَرَةِ', 'taḥta sh-shajarati', 'গাছের নিচে', 'under the tree'], ['مِنْ بَنْغْلَادِيش', 'min banghlādīsh', 'বাংলাদেশ থেকে', 'from Bangladesh'], ['إِلَى الْمَدْرَسَةِ', 'ila l-madrasati', 'স্কুলের দিকে', 'to school'], ['مَعَ صَدِيقِي', 'maʿa ṣadīqī', 'আমার বন্ধুর সাথে', 'with my friend']]],
        [t('প্রশ্ন', 'Questions'), t('প্রশ্নবোধক শব্দ বাক্যের শুরুতে বসে; হ্যাঁ/না প্রশ্নে هَلْ।', 'Question words come first; yes/no questions start with هَلْ.'), [['مَا هٰذَا؟', 'mā hādhā?', 'এটা কী?', 'What is this?'], ['مَنْ هٰذَا؟', 'man hādhā?', 'ইনি কে?', 'Who is this?'], ['أَيْنَ الْمَسْجِدُ؟', 'ayna l-masjidu?', 'মসজিদ কোথায়?', 'Where is the mosque?'], ['مَتَى الدَّرْسُ؟', 'matā d-darsu?', 'ক্লাস কখন?', 'When is the lesson?'], ['كَمْ عُمْرُكَ؟', 'kam ʿumruk?', 'তোমার বয়স কত?', 'How old are you?'], ['لِمَاذَا؟', 'limādhā?', 'কেন?', 'Why?'], ['هَلْ أَنْتَ طَالِبٌ؟', 'hal anta ṭālibun?', 'তুমি কি ছাত্র?', 'Are you a student?']]]
      ];
      lessons(S, [
        [t('‘এটা একটা বই’ আরবিতে?', '“This is a book”?'), ['هٰذَا كِتَابٌ', 'هٰذِهِ كِتَابٌ', 'ذٰلِكَ بَيْتٌ', 'كِتَابُهُ'], 1],
        [t('কোন শব্দটা স্ত্রীলিঙ্গ?', 'Which word is feminine?'), ['مَدْرَسَةٌ', 'كِتَابٌ', 'قَلَمٌ', 'بَيْتٌ'], 1],
        [t('‘আমার বই’?', '“My book”?'), ['كِتَابِي', 'كِتَابُكَ', 'كِتَابُهُ', 'كِتَابُنَا'], 1],
        [t('أَيْنَ মানে?', 'أَيْنَ means?'), [t('কোথায়', 'where'), t('কখন', 'when'), t('কে', 'who'), t('কত', 'how many')], 0],
        [t('‘সে (মেয়ে)’?', '“She”?'), ['هِيَ', 'هُوَ', 'أَنْتِ', 'نَحْنُ'], 1],
        [t('اَلشَّمْسُ কীভাবে পড়বে?', 'How is اَلشَّمْسُ read?'), ['ash-shamsu', 'al-shamsu', 'a-shamsu', 'al-shamu'], 0],
        [t('اَلْقَلَمُ عَلَى الْمَكْتَبِ মানে?', 'اَلْقَلَمُ عَلَى الْمَكْتَبِ means?'), [t('কলমটা টেবিলের ওপরে', 'The pen is on the desk'), t('কলমটা টেবিলের নিচে', 'The pen is under the desk'), t('বইটা টেবিলে', 'The book is on the desk'), t('টেবিলটা বড়', 'The desk is big')], 0],
        [t('‘তোমরা’?', '“You (plural)”?'), ['أَنْتُمْ', 'هُمْ', 'نَحْنُ', 'أَنْتَ'], 1],
        [t('‘বইটা নতুন’?', '“The book is new”?'), ['اَلْكِتَابُ جَدِيدٌ', 'كِتَابٌ جَدِيدٌ', 'اَلْكِتَابُ الْجَدِيدُ', 'جَدِيدٌ كِتَابٌ'], 1, t('اَلْكِتَابُ الْجَدِيدُ মানে “নতুন বইটা” (বাক্য নয়, শব্দগুচ্ছ)।', 'اَلْكِتَابُ الْجَدِيدُ means “the new book” — a phrase, not a sentence.')]
      ]);
    }
    // সাধারণ পাঠ + কুইজ বিন্যাস। Q: [প্রশ্ন, বিকল্প (প্রথমটা সঠিক), আরবি? (1 = বিকল্পগুলো আরবি), ব্যাখ্যা?]
    function lessons(S, Q, extra) {
      let sub = 'learn'; const area = U.el('div');
      body.append(subTabs([['learn', t('শেখো', 'Learn')], ['quiz', t('কুইজ', 'Quiz')]], sub, v => { sub = v; draw(); }), area);
      function draw() { area.innerHTML = '';
        if (sub === 'learn') { area.innerHTML = S.map(([h, d, ex], i) => `<details class="box arSec" ${i === 0 ? 'open' : ''}><summary><b>${h}</b></summary><p>${d}</p>${ex.length ? `<div class="arCards">${ex.map(w => `<div class="box">${row(w)}</div>`).join('')}</div>` : ''}</details>`).join(''); extra && extra(area); }
        else { const qb = U.el('div'); area.append(qb); let order = U.shuffle(Q.map((_, i) => i)), k = 0; mcq(qb, () => { const [q, o, ar, why] = Q[order[k++ % order.length]]; return { q, opts: o.map(x => ar ? `<span class="ar" style="font-size:24px">${x}</span>` : x), a: 0, why }; }); } }
      draw();
    }

    // ====== ৫. ক্রিয়া ======
    function l5() {
      let sub = 'root', vi = 0, tense = 'past'; const area = U.el('div');
      body.append(subTabs([['root', t('মূল ধাতু', 'Roots')], ['conj', t('রূপ বদল', 'Conjugate')], ['neg', t('না-বোধক', 'Negation')], ['quiz', t('অনুশীলন', 'Practice')]], sub, v => { sub = v; draw(); }), area);
      const ROOTS = [['ك ت ب', t('লেখা', 'writing'), [['كَتَبَ', 'kataba', t('সে লিখল', 'he wrote')], ['يَكْتُبُ', 'yaktubu', t('সে লেখে', 'he writes')], ['كَاتِبٌ', 'kātibun', t('লেখক', 'writer')], ['كِتَابٌ', 'kitābun', t('বই', 'book')], ['مَكْتَبٌ', 'maktabun', t('অফিস/টেবিল (লেখার জায়গা)', 'office/desk (place of writing)')], ['مَكْتَبَةٌ', 'maktabatun', t('লাইব্রেরি', 'library')], ['مَكْتُوبٌ', 'maktūbun', t('যা লেখা হয়েছে; চিঠি', 'written; a letter')]]],
        ['د ر س', t('পড়াশোনা', 'studying'), [['دَرَسَ', 'darasa', t('সে পড়ল', 'he studied')], ['يَدْرُسُ', 'yadrusu', t('সে পড়ে', 'he studies')], ['دَرْسٌ', 'darsun', t('পাঠ', 'lesson')], ['مَدْرَسَةٌ', 'madrasatun', t('স্কুল (পড়ার জায়গা)', 'school (place of study)')], ['مُدَرِّسٌ', 'mudarrisun', t('শিক্ষক', 'teacher')], ['دِرَاسَةٌ', 'dirāsatun', t('অধ্যয়ন', 'study')]]],
        ['ع ل م', t('জ্ঞান', 'knowledge'), [['عَلِمَ', 'ʿalima', t('সে জানল', 'he knew')], ['عِلْمٌ', 'ʿilmun', t('জ্ঞান, বিজ্ঞান', 'knowledge, science')], ['عَالِمٌ', 'ʿālimun', t('জ্ঞানী, বিজ্ঞানী', 'scholar, scientist')], ['مُعَلِّمٌ', 'muʿallimun', t('শিক্ষক', 'teacher')], ['تَعَلَّمَ', 'taʿallama', t('সে শিখল', 'he learned')], ['مَعْلُومَاتٌ', 'maʿlūmātun', t('তথ্য', 'information')]]],
        ['س ج د', t('সিজদা', 'prostrating'), [['سَجَدَ', 'sajada', t('সে সিজদা করল', 'he prostrated')], ['سُجُودٌ', 'sujūdun', t('সিজদা', 'prostration')], ['مَسْجِدٌ', 'masjidun', t('মসজিদ (সিজদার জায়গা)', 'mosque (place of prostration)')], ['سَجَّادَةٌ', 'sajjādatun', t('জায়নামাজ', 'prayer mat')]]]];
      function draw() { area.innerHTML = '';
        if (sub === 'root') { let r = 0; area.innerHTML = `<p>${t('আরবির জাদু: বেশিরভাগ শব্দ তিন অক্ষরের একটা <b>মূল ধাতু</b> থেকে তৈরি। ধাতু অর্থের “বীজ”, আর বিভিন্ন <b>ছাঁচে</b> ফেলে নতুন শব্দ হয়: فَاعِل = যে করে, مَفْعَل/مَفْعَلَة = যেখানে করা হয়, مَفْعُول = যার ওপর করা হয়।', 'Arabic magic: most words grow from a 3-letter <b>root</b>. Patterns make new words: فَاعِل = doer, مَفْعَل = place, مَفْعُول = done-to.')}</p><div id="arRt"></div><div id="arRw"></div>`;
          const show = () => { const [rt, m, ws] = ROOTS[r]; area.querySelector('#arRw').innerHTML = `<div class="box" style="text-align:center"><span class="ar arBig">${rt}</span><div><b>${m}</b></div></div><div class="arCards">${ws.map(w => `<div class="box">${row([w[0], w[1], w[2], w[2]])}</div>`).join('')}</div>`; };
          area.querySelector('#arRt').append(U.seg(ROOTS.map((x, i) => [i, `${x[0]} · ${x[1]}`]), 0, v => { r = +v; show(); gain(.3); })); show(); }
        if (sub === 'conj') { area.innerHTML = '<div id="arVs"></div><div id="arTs"></div><div id="arCt"></div>';
          area.querySelector('#arVs').append(U.seg(VB.map((v, i) => [i, `${v[3]}`]), vi, v => { vi = +v; tb(); }));
          area.querySelector('#arTs').append(U.seg([['past', t('অতীত (করল)', 'Past')], ['pres', t('বর্তমান (করে)', 'Present')], ['imp', t('আদেশ (করো!)', 'Command')]], tense, v => { tense = v; tb(); }));
          const tb = () => { const v = VB[vi], C = area.querySelector('#arCt');
            if (tense === 'imp') { const [ar, tr] = conj(v, 'imp'); C.innerHTML = `<div class="box">${row([ar, tr, '(তুমি, ছেলে) ' + v[3] + '!', `(you m.) ${v[3]}!`])}</div><p class="hint">${t('বর্তমানের মাঝের স্বর পেশ (u) হলে শুরুতে اُ, নইলে اِ। যেমন اُكْتُبْ (লেখো), اِفْتَحْ (খোলো), اِجْلِسْ (বসো)।', 'If the present middle vowel is u, start with اُ, otherwise اِ: اُكْتُبْ, اِفْتَحْ, اِجْلِسْ.')}</p>`; return; }
            C.innerHTML = `<table class="arTable"><tr><th>${t('কে', 'Who')}</th><th>${t('আরবি', 'Arabic')}</th>${showTr() ? `<th>${t('উচ্চারণ', 'Say')}</th>` : ''}</tr>${PR.map((p, k) => { const [ar, tr] = conj(v, tense, k); return `<tr><td>${sp(p[0])} <small>${p[2]}</small></td><td class="ar" data-say="${ar}" style="font-size:26px">${ar}</td>${showTr() ? `<td class="arTr">${tr}</td>` : ''}</tr>`; }).join('')}</table><p class="hint">${tense === 'past' ? t('অতীতে কে করেছে তা বোঝায় শব্দের <b>শেষের</b> অংশ: ـْتُ (আমি), ـْتَ (তুমি), ـَ (সে), ـْنَا (আমরা), ـُوا (তারা)।', 'In the past, the <b>ending</b> shows who: ـْتُ I, ـْتَ you, ـَ he, ـْنَا we, ـُوا they.') : t('বর্তমানে কে করছে তা বোঝায় <b>শুরুর</b> অক্ষর: أَ (আমি), تَ (তুমি/সে-মেয়ে), يَ (সে), نَ (আমরা) — মনে রাখার শব্দ: “أَنَيْتُ”।', 'In the present, the <b>prefix</b> shows who: أَ I, تَ you/she, يَ he, نَ we — remember “أَنَيْتُ”.')}</p>`; gain(.2); };
          tb(); }
        if (sub === 'neg') area.innerHTML = `<div class="arCards">${[['مَا كَتَبْتُ', 'mā katabtu', t('আমি লিখিনি (مَا + অতীত)', 'I did not write (mā + past)')], ['لَا أَكْتُبُ', 'lā aktubu', t('আমি লিখি না (لَا + বর্তমান)', 'I do not write (lā + present)')], ['لَمْ أَكْتُبْ', 'lam aktub', t('আমি লিখিনি (لَمْ + বর্তমান, শেষে সাকিন) — বইয়ের ভাষায় বেশি চলে', 'I did not write (lam + jussive) — formal')], ['لَنْ أَكْتُبَ', 'lan aktuba', t('আমি কখনো লিখব না (لَنْ + বর্তমান, শেষে যবর)', 'I will not write (lan + subjunctive)')], ['سَأَكْتُبُ', 'sa-aktubu', t('আমি লিখব (سَـ + বর্তমান = ভবিষ্যৎ)', 'I will write (sa- + present = future)')], ['لَا تَكْتُبْ', 'lā taktub', t('লিখো না! (নিষেধ)', 'Don’t write!')]].map(w => `<div class="box">${row([w[0], w[1], w[2], w[2]])}</div>`).join('')}</div>`;
        if (sub === 'quiz') { const qb = U.el('div'); area.append(qb); mcq(qb, () => { const v = U.shuffle(VB)[0], ts = U.shuffle(['past', 'pres'])[0], p = U.rand(0, 7), [ar] = conj(v, ts, p), others = U.shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter(k => k !== p && conj(v, ts, k)[0] !== ar)).slice(0, 3).map(k => conj(v, ts, k)[0]);
          return { q: t(`<b>${PR[p][2]}</b> (${PR[p][0]}) — “${v[3]}” ক্রিয়ার <b>${ts === 'past' ? 'অতীত' : 'বর্তমান'}</b> রূপ কোনটা?`, `<b>${PR[p][2]}</b> — the <b>${ts === 'past' ? 'past' : 'present'}</b> of “${v[3]}”?`), opts: [ar, ...others].map(x => `<span class="ar" style="font-size:26px">${x}</span>`), a: 0, say: '' }; }); }
      }
      draw();
    }

    // ====== ৬. উচ্চতর ======
    function l6() {
      const S = [
        [t('ই\'রাব: শব্দের শেষের স্বর বদলায় কেন?', 'Iʿrāb: why do endings change?'), t('আরবিতে বাক্যে শব্দের ভূমিকা বোঝায় শেষের স্বর — বাংলার “-কে”, “-এর”, “-তে”-এর কাজ করে। <b>মারফু</b> (পেশ ـُ): কর্তা বা উদ্দেশ্য। <b>মানসুব</b> (যবর ـَ): কর্ম। <b>মাজরুর</b> (যের ـِ): অব্যয়ের পরে বা সম্বন্ধে। নিচের বাক্যের শব্দে চাপ দাও।', 'Endings show each word’s role. <b>Marfūʿ</b> (-u): subject. <b>Manṣūb</b> (-a): object. <b>Majrūr</b> (-i): after a preposition or as the “of” noun. Tap the words below.'), []],
        [t('ইযাফা: “-এর” সম্পর্ক', 'Iḍāfa: “of” phrases'), t('দুটো বিশেষ্য পাশাপাশি: প্রথমটায় “আল” বা তানবিন থাকে না, দ্বিতীয়টা মাজরুর।', 'Two nouns side by side: the first has no “al-”/tanwīn, the second is majrūr.'), [['كِتَابُ الطَّالِبِ', 'kitābu ṭ-ṭālibi', 'ছাত্রের বই', 'the student’s book'], ['بَابُ الْبَيْتِ', 'bābu l-bayti', 'ঘরের দরজা', 'the door of the house'], ['بَيْتُ الْحِكْمَةِ', 'baytu l-ḥikmati', 'জ্ঞানের ঘর (বাগদাদের বিখ্যাত পাঠাগার)', 'the House of Wisdom'], ['مَاءُ الْبَحْرِ', 'māʾu l-baḥri', 'সমুদ্রের পানি', 'sea water']]],
        [t('বিশেষণ মিল খায়', 'Adjectives agree'), t('বিশেষণ বসে বিশেষ্যের <b>পরে</b>, আর লিঙ্গ, “আল” ও শেষের স্বরে মিল রাখে।', 'Adjectives come <b>after</b> the noun and match its gender, “al-” and ending.'), [['بَيْتٌ كَبِيرٌ', 'baytun kabīrun', 'একটা বড় ঘর', 'a big house'], ['اَلْبَيْتُ الْكَبِيرُ', 'al-baytu l-kabīru', 'বড় ঘরটা', 'the big house'], ['مَدْرَسَةٌ كَبِيرَةٌ', 'madrasatun kabīratun', 'একটা বড় স্কুল', 'a big school'], ['اَلْبَيْتُ كَبِيرٌ', 'al-baytu kabīrun', 'ঘরটা বড় (পুরো বাক্য!)', 'the house is big (a sentence!)']]],
        [t('একবচন, দ্বিবচন, বহুবচন', 'Singular, dual, plural'), t('আরবিতে “দুটো”-র জন্য আলাদা রূপ আছে (ـَانِ)। বহুবচন দুই রকম: নিয়মিত (ـُونَ / ـَاتٌ) আর “ভাঙা” বহুবচন, যেখানে শব্দের ভেতরটাই বদলে যায় — এগুলো মুখস্থ করতে হয়।', 'Arabic has a dual (ـَانِ). Plurals are regular (ـُونَ / ـَاتٌ) or “broken”, where the inside changes — learn them by heart.'), [['مُعَلِّمٌ ← مُعَلِّمَانِ ← مُعَلِّمُونَ', 'muʿallim → muʿallimān → muʿallimūn', 'শিক্ষক → দুজন → অনেক', 'teacher → two → many'], ['مُعَلِّمَةٌ ← مُعَلِّمَتَانِ ← مُعَلِّمَاتٌ', 'muʿallima → muʿallimatān → muʿallimāt', 'শিক্ষিকা → দুজন → অনেক', 'female teacher → two → many'], ['كِتَابٌ ← كُتُبٌ', 'kitāb → kutub', 'বই → বইগুলো', 'book → books'], ['وَلَدٌ ← أَوْلَادٌ', 'walad → awlād', 'ছেলে → ছেলেরা', 'boy → boys'], ['قَلَمٌ ← أَقْلَامٌ', 'qalam → aqlām', 'কলম → কলমগুলো', 'pen → pens'], ['بَيْتٌ ← بُيُوتٌ', 'bayt → buyūt', 'ঘর → ঘরগুলো', 'house → houses'], ['مَدْرَسَةٌ ← مَدَارِسُ', 'madrasa → madāris', 'স্কুল → স্কুলগুলো', 'school → schools'], ['رَجُلٌ ← رِجَالٌ', 'rajul → rijāl', 'পুরুষ → পুরুষেরা', 'man → men'], ['نَجْمٌ ← نُجُومٌ', 'najm → nujūm', 'তারা → তারাগুলো', 'star → stars'], ['مَسْجِدٌ ← مَسَاجِدُ', 'masjid → masājid', 'মসজিদ → মসজিদগুলো', 'mosque → mosques']]],
        [t('ক্রিয়ার ১০ রূপ (ওযন)', 'The 10 verb forms'), t('একই মূল ধাতুকে ১০টা ছাঁচে ফেলে অর্থ বদলানো যায়। ছাঁচ বোঝাতে ف ع ل (করা) ব্যবহার হয়।', 'One root, ten patterns, shown with ف ع ل (“do”).'), [['I فَعَلَ — كَتَبَ', 'faʿala — kataba', 'মূল: সে লিখল', 'basic: he wrote'], ['II فَعَّلَ — عَلَّمَ', 'faʿʿala — ʿallama', 'অন্যকে করানো: সে শেখাল', 'causing: he taught'], ['III فَاعَلَ — سَاعَدَ', 'fāʿala — sāʿada', 'অন্যের সাথে/প্রতি: সে সাহায্য করল', 'towards someone: he helped'], ['IV أَفْعَلَ — أَرْسَلَ', 'afʿala — arsala', 'করানো: সে পাঠাল', 'causing: he sent'], ['V تَفَعَّلَ — تَعَلَّمَ', 'tafaʿʿala — taʿallama', 'নিজে হওয়া: সে শিখল', 'reflexive of II: he learned'], ['VI تَفَاعَلَ — تَعَاوَنَ', 'tafāʿala — taʿāwana', 'পরস্পর: তারা সহযোগিতা করল', 'mutual: cooperated'], ['VII اِنْفَعَلَ — اِنْكَسَرَ', 'infaʿala — inkasara', 'নিজে নিজে হওয়া: ভেঙে গেল', 'passive-like: it broke'], ['VIII اِفْتَعَلَ — اِجْتَمَعَ', 'iftaʿala — ijtamaʿa', 'একত্র হলো', 'gathered'], ['IX اِفْعَلَّ — اِحْمَرَّ', 'ifʿalla — iḥmarra', 'রং হওয়া: লাল হলো', 'colours: turned red'], ['X اِسْتَفْعَلَ — اِسْتَخْدَمَ', 'istafʿala — istakhdama', 'চাওয়া/কাজে লাগানো: ব্যবহার করল', 'seeking/using: he used']]],
        [t('كَانَ আর إِنَّ', 'kāna and inna'), t('كَانَ (ছিল) বিধেয়কে মানসুব করে; إِنَّ (নিশ্চয়ই) উদ্দেশ্যকে মানসুব করে।', 'كَانَ (was) makes the predicate manṣūb; إِنَّ (indeed) makes the subject manṣūb.'), [['اَلْجَوُّ جَمِيلٌ', 'al-jawwu jamīlun', 'আবহাওয়া সুন্দর', 'The weather is nice'], ['كَانَ الْجَوُّ جَمِيلًا', 'kāna l-jawwu jamīlan', 'আবহাওয়া সুন্দর ছিল', 'The weather was nice'], ['إِنَّ الْعِلْمَ نُورٌ', 'inna l-ʿilma nūrun', 'নিশ্চয়ই জ্ঞান আলো', 'Indeed knowledge is light']]],
        [t('সংখ্যার উল্টো লিঙ্গ', 'Numbers flip gender'), t('৩ থেকে ১০ পর্যন্ত সংখ্যা গোনা জিনিসের উল্টো লিঙ্গ নেয়, আর জিনিসটা বহুবচন-মাজরুর হয়।', 'From 3 to 10 the number takes the opposite gender, and the noun is plural, majrūr.'), [['ثَلَاثَةُ كُتُبٍ', 'thalāthatu kutubin', 'তিনটা বই (বই পুং, তাই সংখ্যায় ة)', 'three books'], ['ثَلَاثُ بَنَاتٍ', 'thalāthu banātin', 'তিনটা মেয়ে (মেয়ে স্ত্রী, তাই ة নেই)', 'three girls']]]
      ];
      lessons(S, [
        [t('كَتَبَ الطَّالِبُ الدَّرْسَ — الدَّرْسَ-এর শেষে যবর কেন?', 'Why does الدَّرْسَ end in -a?'), [t('এটা কর্ম, তাই মানসুব', 'It is the object, so manṣūb'), t('এটা কর্তা', 'It is the subject'), t('অব্যয়ের পরে বসেছে', 'It follows a preposition'), t('এটা বহুবচন', 'It is plural')], 0],
        [t('فِي الْمَدْرَسَةِ — শেষে যের কেন?', 'Why -i in فِي الْمَدْرَسَةِ?'), [t('অব্যয় فِي-এর পরে, তাই মাজরুর', 'After the preposition فِي — majrūr'), t('এটা কর্তা', 'It is the subject'), t('এটা কর্ম', 'It is the object'), t('এটা ক্রিয়া', 'It is a verb')], 0],
        [t('كِتَاب-এর বহুবচন?', 'Plural of كِتَاب?'), ['كُتُبٌ', 'أَكْتَابٌ', 'كِتَابُونَ', 'كِتَابَانِ'], 1],
        [t('‘দুজন শিক্ষক’?', '“Two teachers”?'), ['مُعَلِّمَانِ', 'مُعَلِّمُونَ', 'مُعَلِّمَاتٌ', 'مُعَلِّمٌ'], 1],
        [t('تَعَلَّمَ কোন রূপ?', 'Which form is تَعَلَّمَ?'), [t('৫ম (تَفَعَّلَ)', 'V (tafaʿʿala)'), t('২য় (فَعَّلَ)', 'II'), t('৮ম (اِفْتَعَلَ)', 'VIII'), t('১০ম (اِسْتَفْعَلَ)', 'X')], 0],
        [t('‘ঘরের দরজা’?', '“The door of the house”?'), ['بَابُ الْبَيْتِ', 'اَلْبَابُ الْبَيْتُ', 'بَابٌ الْبَيْتِ', 'اَلْبَيْتُ بَابٌ'], 1],
        [t('‘বড় স্কুলটা’ (বাক্য নয়)?', '“The big school” (phrase)?'), ['اَلْمَدْرَسَةُ الْكَبِيرَةُ', 'اَلْمَدْرَسَةُ كَبِيرَةٌ', 'مَدْرَسَةٌ الْكَبِيرَةُ', 'اَلْمَدْرَسَةُ الْكَبِيرُ'], 1, t('اَلْمَدْرَسَةُ كَبِيرَةٌ মানে “স্কুলটা বড়” — পুরো বাক্য।', 'اَلْمَدْرَسَةُ كَبِيرَةٌ means “the school is big”.')],
        [t('كَانَ الْجَوُّ … (আবহাওয়া সুন্দর ছিল)', 'كَانَ الْجَوُّ … (was nice)'), ['جَمِيلًا', 'جَمِيلٌ', 'جَمِيلٍ', 'جَمِيلُ'], 1],
        [t('إِنَّ … نُورٌ (নিশ্চয়ই জ্ঞান আলো)', 'إِنَّ … نُورٌ (knowledge is light)'), ['الْعِلْمَ', 'الْعِلْمُ', 'الْعِلْمِ', 'عِلْمٌ'], 1],
        [t('اِسْتَخْدَمَ মানে?', 'اِسْتَخْدَمَ means?'), [t('ব্যবহার করল', 'used'), t('লিখল', 'wrote'), t('ভেঙে গেল', 'broke'), t('শেখাল', 'taught')], 0]
      ], area => { // ই'রাব বাক্য (প্রথম অংশে বসাও)
        const W = [['كَتَبَ', t('ক্রিয়া: লিখল', 'verb: wrote'), '#868e96'], ['الطَّالِبُ', t('কর্তা → মারফু (ـُ)', 'subject → marfūʿ (-u)'), '#1c7ed6'], ['الدَّرْسَ', t('কর্ম → মানসুব (ـَ)', 'object → manṣūb (-a)'), '#e8590c'], ['فِي', t('অব্যয়: -এ / ভেতরে', 'preposition: in'), '#868e96'], ['الْمَدْرَسَةِ', t('অব্যয়ের পরে → মাজরুর (ـِ)', 'after preposition → majrūr (-i)'), '#2f9e44']];
        const box = U.el('div', { class: 'box' }); box.innerHTML = `<div class="ar arSent">${W.map((w, i) => `<span data-w="${i}" style="color:${w[2]};cursor:pointer">${w[0]}</span>`).join(' ')}</div>${trn('kataba ṭ-ṭālibu d-darsa fi l-madrasati')}<p>${t('ছাত্রটি স্কুলে পাঠ লিখল।', 'The student wrote the lesson at school.')}</p><p id="arWr" style="font-size:18px;font-weight:700">${t('রঙিন শব্দে চাপ দাও', 'Tap a coloured word')}</p>`;
        box.querySelector('.arSent').onclick = e => { const s = e.target.closest('[data-w]'); if (!s) return; const w = W[+s.dataset.w]; say(w[0]); box.querySelector('#arWr').innerHTML = `<span class="ar">${w[0]}</span> — ${w[1]}`; };
        const first = area.querySelector('details'); first && first.append(box); });
    }

    // ====== ৭. পড়া ও কথোপকথন ======
    function l7() {
      const D = [
        [t('পরিচয়', 'Introductions'), [['أ', 'السَّلَامُ عَلَيْكُمْ.', 'as-salāmu ʿalaykum.', 'আসসালামু আলাইকুম।', 'Peace be upon you.'], ['ب', 'وَعَلَيْكُمُ السَّلَامُ.', 'wa ʿalaykumu s-salām.', 'ওয়া আলাইকুমুস সালাম।', 'And upon you peace.'], ['أ', 'مَا اسْمُكَ؟', 'masmuka?', 'তোমার নাম কী?', 'What is your name?'], ['ب', 'اِسْمِي كَرِيمٌ. وَأَنْتَ؟', 'ismī karīm. wa anta?', 'আমার নাম করিম। আর তুমি?', 'My name is Karim. And you?'], ['أ', 'اِسْمِي سَلِيمٌ. مِنْ أَيْنَ أَنْتَ؟', 'ismī salīm. min ayna anta?', 'আমার নাম সালিম। তুমি কোথা থেকে এসেছ?', 'I’m Salim. Where are you from?'], ['ب', 'أَنَا مِنْ بَنْغْلَادِيش.', 'anā min banghlādīsh.', 'আমি বাংলাদেশ থেকে।', 'I’m from Bangladesh.'], ['أ', 'أَهْلًا وَسَهْلًا!', 'ahlan wa sahlan!', 'স্বাগতম!', 'Welcome!']]],
        [t('ক্লাসে', 'In class'), [['المعلم', 'صَبَاحُ الْخَيْرِ يَا طُلَّابُ.', 'ṣabāḥu l-khayri yā ṭullāb.', 'সুপ্রভাত, ছাত্রছাত্রীরা।', 'Good morning, students.'], ['الطلاب', 'صَبَاحُ النُّورِ يَا أُسْتَاذُ.', 'ṣabāḥu n-nūri yā ustādh.', 'সুপ্রভাত, স্যার।', 'Good morning, sir.'], ['المعلم', 'أَيْنَ كِتَابُكَ يَا عَلِيُّ؟', 'ayna kitābuka yā ʿaliyy?', 'আলী, তোমার বই কোথায়?', 'Ali, where is your book?'], ['علي', 'كِتَابِي فِي الْحَقِيبَةِ.', 'kitābī fi l-ḥaqībah.', 'আমার বই ব্যাগে।', 'My book is in the bag.'], ['المعلم', 'اِفْتَحِ الْكِتَابَ، وَاقْرَأِ الدَّرْسَ.', 'iftaḥi l-kitāba, wa-qraʾi d-dars.', 'বইটা খোলো আর পাঠটা পড়ো।', 'Open the book and read the lesson.']]],
        [t('বাজারে', 'At the market'), [['أ', 'بِكَمْ هٰذَا التُّفَّاحُ؟', 'bikam hādha t-tuffāḥ?', 'এই আপেলের দাম কত?', 'How much are these apples?'], ['ب', 'اَلْكِيلُو بِعَشَرَةِ رِيَالَاتٍ.', 'al-kīlū bi-ʿasharati riyālāt.', 'এক কেজি দশ রিয়াল।', 'Ten riyals a kilo.'], ['أ', 'أُرِيدُ كِيلُو وَاحِدًا، مِنْ فَضْلِكَ.', 'urīdu kīlū wāḥidan, min faḍlik.', 'দয়া করে আমাকে এক কেজি দিন।', 'One kilo, please.'], ['ب', 'تَفَضَّلْ.', 'tafaḍḍal.', 'এই নিন।', 'Here you are.'], ['أ', 'شُكْرًا جَزِيلًا!', 'shukran jazīlan!', 'অনেক ধন্যবাদ!', 'Thank you very much!']]],
        [t('পাঠ: জ্ঞানের ঘর', 'Reading: House of Wisdom'), [['', 'بَيْتُ الْحِكْمَةِ مَكْتَبَةٌ كَبِيرَةٌ فِي بَغْدَادَ.', 'baytu l-ḥikmati maktabatun kabīratun fī baghdād.', 'বায়তুল হিকমা (জ্ঞানের ঘর) বাগদাদের একটা বড় পাঠাগার।', 'The House of Wisdom is a large library in Baghdad.'], ['', 'فِيهِ تَرْجَمَ الْعُلَمَاءُ كُتُبًا كَثِيرَةً إِلَى اللُّغَةِ الْعَرَبِيَّةِ.', 'fīhi tarjama l-ʿulamāʾu kutuban kathīratan ila l-lughati l-ʿarabiyyah.', 'সেখানে বিজ্ঞানীরা অনেক বই আরবি ভাষায় অনুবাদ করেছিলেন।', 'There scholars translated many books into Arabic.'], ['', 'كَتَبَ الْخَوَارِزْمِيُّ فِيهِ كِتَابًا فِي الْجَبْرِ.', 'kataba l-khwārizmiyyu fīhi kitāban fi l-jabr.', 'আল-খোয়ারিজমি সেখানে বীজগণিতের ওপর একটা বই লিখেছিলেন।', 'Al-Khwarizmi wrote a book on algebra there.'], ['', 'وَمِنْ كَلِمَةِ «الْجَبْرِ» جَاءَتْ كَلِمَةُ «algebra».', 'wa min kalimati «al-jabr» jāʾat kalimatu «algebra».', '“আল-জাবর” শব্দ থেকেই ইংরেজি “algebra” এসেছে।', 'The English word “algebra” comes from “al-jabr”.']]]
      ];
      let di = 0, showM = true; const area = U.el('div');
      body.append(subTabs(D.map((d, i) => [i, d[0]]), 0, v => { di = +v; draw(); }), area);
      function draw() {
        const [, ls] = D[di]; area.innerHTML = `<div class="row"><button class="btn pri" id="arAll">▶ ${t('পুরোটা শোনো', 'Play all')}</button><label class="hint"><input type="checkbox" id="arMn" ${showM ? 'checked' : ''}> ${t('অর্থ দেখাও', 'Show meaning')}</label></div><div class="arDlg">${ls.map((l, i) => `<div class="box arLine" data-i="${i}">${l[0] ? `<div class="ar" style="font-size:16px;font-weight:800;color:#0ca678">${l[0]}:</div>` : ''}${sp(l[1])}${trn(l[2])}${showM ? `<div class="arMean">${LAT ? l[4] : l[3]}</div>` : ''}</div>`).join('')}</div>`;
        area.querySelector('#arMn').onchange = e => { showM = e.target.checked; draw(); };
        area.querySelector('#arAll').onclick = () => { let i = 0; const nx = () => { if (!area.isConnected || i >= ls.length) { gain(1); return; } area.querySelectorAll('.arLine').forEach((el, k) => el.classList.toggle('arOn', k === i)); say(ls[i][1], () => U.after(nx, 350)); i++; }; nx(); };
      }
      draw();
    }

    // ====== ৮. মিশ্র পরীক্ষা ======
    function l8() {
      const box = U.el('div'); body.append(U.el('p', { class: 'hint' }, t('সব ধাপ থেকে এলোমেলো প্রশ্ন। প্রতিটা সঠিক উত্তরে তারা জমবে।', 'Random questions from every stage. Each correct answer earns stars.')), box);
      mcq(box, () => { const k = U.rand(0, 3);
        if (k === 0) { const x = U.shuffle(L)[0]; return { q: t(`<span class="ar arBig2">${x[0]}</span> হরফের নাম?`, `Name of <span class="ar arBig2">${x[0]}</span>?`), opts: [x, ...pick(L, 3, x)].map(y => LAT ? y[3] : y[2]), a: 0 }; }
        if (k === 1) { const ws = U.shuffle(allV), x = ws[0]; return { q: `${sp(x[0], 1)}`, opts: [x, ...ws.slice(1, 4)].map(mean), a: 0, say: x[0] }; }
        if (k === 2) { const v = U.shuffle(VB)[0], p = U.rand(0, 7), [ar] = conj(v, 'past', p), o = U.shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter(q => q !== p)).slice(0, 3); return { q: t(`<span class="ar" style="font-size:30px">${ar}</span> — কে করেছে?`, `<span class="ar" style="font-size:30px">${ar}</span> — who did it?`), opts: [p, ...o].map(q => `${PR[q][2]} <span class="ar">${PR[q][0]}</span>`), a: 0 }; }
        const ws = U.shuffle(allV.filter(w => !/[ ؟…]/.test(w[0]))), x = ws[0]; return { q: t(`<span class="ar arBig2">${x[0]}</span> পড়ো:`, `Read <span class="ar arBig2">${x[0]}</span>:`), opts: [x, ...ws.slice(1, 4)].map(w => w[1]), a: 0 }; });
    }

    go(LV.some(x => x[0] === lv) ? lv : 'l1');
  }
});
