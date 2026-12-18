// মাইন্ড ম্যাপ — নিজে ম্যাপ বানাও, লুকিয়ে মনে করো (সক্রিয় স্মরণ), পড়াশোনায় কীভাবে কাজে লাগাবে তার গাইড
// ইঞ্জিন: js/mindmap.js (HSK টাইপিং অ্যাপেও একই ইঞ্জিন)। টেমপ্লেটের প্রতিটা লাইন "বাংলা | English"; ২ স্পেস = এক ধাপ ভেতরে।
(function () {
  const TPL = [
    { id: 'photo', ic: '🌿', bn: 'সালোকসংশ্লেষণ', en: 'Photosynthesis', sub: ['বিজ্ঞান · ৬–১০ শ্রেণি', 'Science · classes 6–10'], first: true, o: `🌿 সালোকসংশ্লেষণ | 🌿 Photosynthesis
  কী লাগে | What it needs
    সূর্যের আলো | Sunlight
    পানি (মূল দিয়ে) | Water (through roots)
    কার্বন ডাই-অক্সাইড (পাতার পত্ররন্ধ্র দিয়ে) | Carbon dioxide (through stomata)
    ক্লোরোফিল | Chlorophyll
  কোথায় হয় | Where it happens
    সবুজ পাতা | Green leaves
    ক্লোরোপ্লাস্ট | Chloroplasts
  কী তৈরি হয় | What it makes
    গ্লুকোজ (খাবার) | Glucose (food)
    অক্সিজেন | Oxygen
  সমীকরণ | Equation
    6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂
  কেন জরুরি | Why it matters
    খাদ্যশৃঙ্খলের শুরু | Start of every food chain
    বাতাসে অক্সিজেন | Oxygen in the air` },
    { id: 'fraction', ic: '🍕', bn: 'ভগ্নাংশ', en: 'Fractions', sub: ['গণিত · ৩–৬ শ্রেণি', 'Maths · classes 3–6'], o: `🍕 ভগ্নাংশ | 🍕 Fractions
  কী | What it is
    লব = কয় ভাগ নিলাম | Numerator = parts taken
    হর = মোট কয় ভাগ | Denominator = total parts
  প্রকার | Types
    প্রকৃত (৩/৪) | Proper (3/4)
    অপ্রকৃত (৫/৪) | Improper (5/4)
    মিশ্র (১¼) | Mixed (1¼)
  সমতুল ভগ্নাংশ | Equivalent fractions
    ১/২ = ২/৪ = ৪/৮ | 1/2 = 2/4 = 4/8
    লঘিষ্ঠ আকার | Simplest form
  যোগ-বিয়োগ | Add and subtract
    হর সমান করো (ল.সা.গু.) | Make denominators equal (LCM)
  গুণ-ভাগ | Multiply and divide
    লবে লবে, হরে হরে গুণ | Top × top, bottom × bottom
    ভাগে উল্টে গুণ | To divide, flip and multiply
  জীবনে | In real life
    পিৎজা ভাগ | Sharing a pizza
    টাকা, সময় | Money, time` },
    { id: 'newton', ic: '🍎', bn: 'নিউটনের গতিসূত্র', en: 'Newton’s laws of motion', sub: ['পদার্থবিজ্ঞান · ৯–১০', 'Physics · classes 9–10'], o: `🍎 নিউটনের গতিসূত্র | 🍎 Newton’s laws of motion
  ১ম সূত্র: জড়তা | 1st law: inertia
    বল না দিলে স্থির থাকে স্থির | No force: still stays still
    চলন্ত থাকে সমবেগে | Moving keeps moving steadily
    উদাহরণ: বাস থামলে সামনে ঝুঁকে পড়া | Example: lurching forward when a bus stops
  ২য় সূত্র: F = ma | 2nd law: F = ma
    বেশি বল → বেশি ত্বরণ | More force → more acceleration
    বেশি ভর → কম ত্বরণ | More mass → less acceleration
    একক: নিউটন | Unit: newton
  ৩য় সূত্র: ক্রিয়া-প্রতিক্রিয়া | 3rd law: action–reaction
    সমান ও বিপরীত | Equal and opposite
    উদাহরণ: রকেট, নৌকা থেকে লাফ | Example: rockets, jumping off a boat
  ঘর্ষণ | Friction
    গতির বিপরীতে | Opposes motion` },
    { id: 'water', ic: '💧', bn: 'পানিচক্র', en: 'The water cycle', sub: ['বিজ্ঞান/ভূগোল · ৩–৮', 'Science/geography · 3–8'], o: `💧 পানিচক্র | 💧 The water cycle
  বাষ্পীভবন | Evaporation
    সূর্যের তাপে পানি → বাষ্প | Sun heats water → vapour
    সাগর, নদী, পুকুর | Seas, rivers, ponds
  প্রস্বেদন | Transpiration
    গাছের পাতা দিয়ে | Through plant leaves
  ঘনীভবন | Condensation
    ঠান্ডায় বাষ্প → ফোঁটা | Cold turns vapour → droplets
    মেঘ | Clouds
  বৃষ্টিপাত | Precipitation
    বৃষ্টি, শিলা, তুষার | Rain, hail, snow
  সংগ্রহ | Collection
    নদী → সাগর | Rivers → sea
    মাটির নিচের পানি | Groundwater` },
    { id: 'cell', ic: '🔬', bn: 'কোষ', en: 'The cell', sub: ['জীববিজ্ঞান · ৬–১০', 'Biology · classes 6–10'], o: `🔬 কোষ | 🔬 The cell
  সব কোষে | In every cell
    কোষঝিল্লি — দরজা | Cell membrane — the door
    সাইটোপ্লাজম | Cytoplasm
    নিউক্লিয়াস — নিয়ন্ত্রণকেন্দ্র (DNA) | Nucleus — control centre (DNA)
    মাইটোকন্ড্রিয়া — শক্তিঘর | Mitochondria — powerhouse
  শুধু উদ্ভিদকোষে | Plant cells only
    কোষপ্রাচীর | Cell wall
    ক্লোরোপ্লাস্ট | Chloroplasts
    বড় কোষগহ্বর | Large vacuole
  কোষ বিভাজন | Cell division
    মাইটোসিস — বৃদ্ধি | Mitosis — growth
    মিয়োসিস — জননকোষ | Meiosis — sex cells` },
    { id: 'computer', ic: '💻', bn: 'কম্পিউটার', en: 'Computers', sub: ['আইসিটি · ৬–১২', 'ICT · classes 6–12'], o: `💻 কম্পিউটার | 💻 Computers
  হার্ডওয়্যার | Hardware
    CPU — মস্তিষ্ক | CPU — the brain
    RAM — কাজের টেবিল | RAM — the work desk
    স্টোরেজ — আলমারি | Storage — the cupboard
    ইনপুট: কিবোর্ড, মাউস | Input: keyboard, mouse
    আউটপুট: পর্দা, প্রিন্টার | Output: screen, printer
  সফটওয়্যার | Software
    অপারেটিং সিস্টেম | Operating system
    অ্যাপ | Apps
  সংখ্যা | Numbers
    বাইনারি ০ আর ১ | Binary 0 and 1
    ৮ বিট = ১ বাইট | 8 bits = 1 byte
  নেটওয়ার্ক | Networks
    ইন্টারনেট | The internet
    IP ঠিকানা, DNS | IP address, DNS
  নিরাপত্তা | Safety
    লম্বা পাসওয়ার্ড | Long passwords
    ফিশিং চিনে রাখো | Spot phishing
    আপডেট | Updates` },
    { id: 'exam', ic: '🎯', bn: 'পরীক্ষার প্রস্তুতি', en: 'Exam preparation', sub: ['সব শ্রেণি', 'All classes'], o: `🎯 পরীক্ষার প্রস্তুতি | 🎯 Exam preparation
  বিষয় তালিকা | List of subjects
    কঠিন অধ্যায় আগে | Hard chapters first
    সিলেবাস মিলিয়ে নাও | Check the syllabus
  সময় | Time
    রোজকার রুটিন | Daily routine
    ২৫ মিনিট পড়া + ৫ মিনিট বিরতি | 25 min study + 5 min break
  কৌশল | Techniques
    বই বন্ধ করে মনে করো | Recall with the book closed
    ছড়িয়ে রিভিশন (১-৩-৭ দিন) | Spaced revision (1-3-7 days)
    পুরোনো প্রশ্ন সমাধান | Solve past papers
    মাইন্ড ম্যাপ | Mind maps
  শরীর | Body
    ঘুম ৮ ঘণ্টা | 8 hours of sleep
    পানি, খাবার | Water, food
    হাঁটা/খেলা | Walking/sport
  পরীক্ষার দিন | Exam day
    কলম, প্রবেশপত্র আগের রাতে | Pens and admit card the night before
    আগে সহজ প্রশ্ন | Easy questions first` },
    { id: 'essay', ic: '✍️', bn: 'রচনা পরিকল্পনা: পরিবেশ দূষণ', en: 'Essay plan: pollution', sub: ['বাংলা/ইংরেজি রচনা', 'Bangla/English essays'], o: `✍️ পরিবেশ দূষণ | ✍️ Pollution
  ভূমিকা | Introduction
    দূষণ কী | What pollution is
  প্রকার | Types
    বায়ু — ধোঁয়া, ধুলা | Air — smoke, dust
    পানি — কারখানার বর্জ্য | Water — factory waste
    শব্দ — হর্ন, মাইক | Noise — horns, loudspeakers
    মাটি — প্লাস্টিক | Soil — plastic
  কারণ | Causes
    জনসংখ্যা, শহর | Population, cities
    গাছ কাটা | Cutting trees
  প্রভাব | Effects
    রোগ (শ্বাসকষ্ট) | Illness (breathing problems)
    জলবায়ু পরিবর্তন | Climate change
  প্রতিকার | Solutions
    গাছ লাগাও | Plant trees
    প্লাস্টিক কমাও | Use less plastic
    আইন মানা | Follow the law
  উপসংহার | Conclusion
    সবার দায়িত্ব | Everyone’s responsibility` },
    { id: 'chapter', ic: '📖', bn: 'যেকোনো অধ্যায়ের কাঠামো', en: 'Any chapter: a skeleton', sub: ['পড়ার আগে ভরাও', 'Fill in as you read'], o: `📖 অধ্যায়ের নাম | 📖 Chapter name
  কী? (সংজ্ঞা) | What? (definition)
  কেন? (গুরুত্ব) | Why? (why it matters)
  কীভাবে? (প্রক্রিয়া/সূত্র) | How? (process/formula)
  উদাহরণ | Examples
  কোথায় ভুল হয় | Common mistakes
  আগের অধ্যায়ের সাথে সংযোগ | Link to earlier chapters
  আমার প্রশ্ন | My questions` }
  ];

  Lab.register({
    id: 'mind-map', order: 645, name: 'মাইন্ড ম্যাপ', en: 'Mind map', zh: '思维导图', cat: 'study',
    grades: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    desc: 'বানাও, লুকাও, মনে করো — এক পাতায় পুরো অধ্যায়',
    icon: '<svg viewBox="0 0 64 64"><g stroke-width="4" stroke-linecap="round" fill="none"><path d="M32 32C22 32 18 16 8 16" stroke="#e8590c"/><path d="M32 32C42 32 46 14 56 14" stroke="#1c7ed6"/><path d="M32 32C22 32 18 48 8 50" stroke="#2b8a3e"/><path d="M32 32C42 32 46 50 56 50" stroke="#9c36b5"/></g><rect x="20" y="24" width="24" height="16" rx="7" fill="#fff3bf" stroke="#f08c00" stroke-width="3"/><circle cx="8" cy="16" r="5" fill="#e8590c"/><circle cx="56" cy="14" r="5" fill="#1c7ed6"/><circle cx="8" cy="50" r="5" fill="#2b8a3e"/><circle cx="56" cy="50" r="5" fill="#9c36b5"/></svg>',
    help: '<p><b>কী শিখবে:</b> এক পাতায় পুরো বিষয় সাজানো — মাঝখানে মূল বিষয়, শাখায় শাখায় কীওয়ার্ড, রং আর ছবি দিয়ে।</p><ul><li><b>✏️ বানাও:</b> শাখায় চাপো বাছতে, দুবার চাপো লিখতে; ➕ শাখা, ↕ পাশে, 🎨 রং, 😀 ছবি। টেনে সরাও, দুই আঙুলে ছোট-বড়।</li><li><b>🙈 মনে করো:</b> শাখা লুকানো থাকে — আগে মনে মনে বলো, তারপর ❓ চেপে মিলাও। শেষে পরের রিভিশনের তারিখ।</li><li><b>📖 কীভাবে কাজে লাগাবে:</b> পড়াশোনায় মাইন্ড ম্যাপ ব্যবহারের ধাপ, ভুল আর গবেষণা।</li><li>📥 দিয়ে খাতার তালিকা থেকে ম্যাপ, 📤 দিয়ে ছবি/ফাইল। সব এই ডিভাইসেই সেভ থাকে।</li></ul>',
    helpEn: '<p><b>What you learn:</b> organising a whole topic on one page — main topic in the middle, keywords on branches, with colours and pictures.</p><ul><li><b>✏️ Build:</b> tap a branch to select, double-tap to type; ➕ branch, ↕ sibling, 🎨 colour, 😀 picture. Drag to move, pinch to zoom.</li><li><b>🙈 Recall:</b> branches are hidden — say the answer first, then tap ❓ to check. At the end you get the next revision date.</li><li><b>📖 How to use it:</b> steps, mistakes and research on mind maps for studying.</li><li>📥 makes a map from a list in your notebook, 📤 saves a picture or file. Everything stays on this device.</li></ul>',
    mount(root, U) {
      const lang = U.lang === 'en' ? 'en' : 'bn';
      const mm = window.MindMap(root, {
        t: (b, e) => (lang === 'en' ? e : b), lang,
        num: n => (lang === 'en' ? String(n) : U.bn(n)),
        store: { get: (k, d) => U.store.get(k, d), set: (k, v) => U.store.set(k, v) },
        templates: TPL.map(tp => ({ ...tp, make: () => window.MindMap.parse(tp.o, lang) })),
        say: s => U.say(s),
        sound: n => Snd.play(n),
        win: m => U.win(m)
      });
      return () => mm.destroy();
    }
  });
})();
