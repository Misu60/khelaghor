# খেলাঘর — খেলে খেলে শেখা · Khelaghor — Learn by Playing

[![Live demo](https://img.shields.io/badge/Live%20demo-misu60.github.io%2Fkhelaghor-e8590c)](https://misu60.github.io/khelaghor/)
[![Release](https://img.shields.io/github/v/release/Misu60/khelaghor?label=version)](https://github.com/Misu60/khelaghor/releases)
[![License: PolyForm Noncommercial](https://img.shields.io/badge/license-PolyForm%20Noncommercial-e8590c)](LICENSE)
![Languages](https://img.shields.io/badge/UI-বাংলা%20%7C%20English-1c7ed6)

**[English](#-english)** · **[বাংলা](#-বাংলা)**

<p align="center">
  <img src="store/screenshots/en/1.png" width="23%" alt="Home screen">
  <img src="store/screenshots/en/3.png" width="23%" alt="Memory doctor">
  <img src="store/screenshots/en/5.png" width="23%" alt="Good choices game">
  <img src="store/screenshots/en/6.png" width="23%" alt="Food chain">
</p>

---

## 🇬🇧 English

**Khelaghor** (Bangla for *“playhouse”*) is a free, ad-free, source-available educational web app (noncommercial licence) with **163 interactive tools**. Children and students learn by touching, dragging and playing, with sound and animation. It covers class 1 through higher secondary and beyond. The interface works in **Bangla and English** (tap **EN / বাং** at the top).

👉 **Try it:** https://misu60.github.io/khelaghor/. No sign-up needed, and it works offline once opened.

### 🔍 New: search everything
The 🔍 button at the top (or the `/` key) searches tools, subjects, levels, all 66 formulas, every history-map event (by name or year, e.g. “Plassey” or “1947”) and AI chapters — tap a result to jump straight there.

### 🎨 New: a look for every level
Pick a level on the home page — **🧸 Little ones** (class 1–5), **🚀 Explorers** (6–10), **🎯 Go deeper** (11–12) or **🎓 The lab** (university & lifelong learners). Each has its own colours, picture, headline, rotating messages and tile style, shows only the tools for that level, and picks today’s challenge from them. “All levels” shows everything.

### 🗺️ New: History on an animated map (Islamic & world)
- **The Caliphate & WWI** (`#ww1-islam`): 41 steps from the Hijra (622) to the abolition of the Caliphate (1924) — printing press, Granada, Plassey, Abdul Hamid II, Sarajevo, the seized battleships, the jihad fatwa, Gallipoli, Kut, Sykes–Picot, the Arab Revolt, Balfour, Jerusalem, Damascus, Mudros, Lausanne.
- **WWII & the subcontinent** (`#ww2-subcontinent`): 32 steps from 1933 to 1962 — Poland, the Lahore Resolution, Dunkirk, the Blitz, Pearl Harbor, Singapore and Burma, Quit India, the 1943 Bengal famine, Imphal–Kohima, the Holocaust, Hiroshima, Partition and independence across the Muslim world.
- Offline world map (Natural Earth, public domain), year slider, chapters, auto-play with narration, drag/pinch/zoom, layer toggles (territory, troops/naval/air, resources & debt, pacts, humanitarian), before-vs-after comparison, a year-by-year list.
- Every claim carries a badge: ✅ established, ⚠️ simplified or disputed (with a note on what is certain), ➕ added context. Data format: [`docs/history-data.md`](docs/history-data.md).

### 🧮 Formula world, binary inside a circuit, AI from A to Z
- **Formula world** (`#formula-world`): 66 animated formulas from maths, calculus, physics, chemistry and **electrical, mechanical and civil engineering**; zoom ➕➖, move ◀▲▼▶ or drag, full screen ⛶ — labels always stay on top and inside the picture — sliders change the picture and the answer; each has “In real life” and “Why it exists”.
- **Binary inside a circuit** (`#binary-adder`): transistor switch → AND/OR gates → 4-bit ripple-carry adder with flowing current → any character (Bangla too) as 0s and 1s.
- **AI from A to Z** (`#ai-a-to-z`): 11 chapters — history, the neuron, learning live (gradient descent), backpropagation, tokens & embeddings, attention, next-word prediction, training, the full journey of a question (phone → undersea cable → data centre → GPU), the maths of AI, safe use.
- Sticky notes: ✍️ handwriting; the phone keyboard no longer drops.

### 📌 New: sticky notes & full version history
- **Sticky notes**: tap 📌 (bottom right) → new note. Write the important thing, drag it anywhere; notes stay in front on every page. Change colour, minimise, resize; stored only on this device.
- The version label at the bottom fades away 3 seconds after start (no accidental taps).
- **Full version history**: every version is kept in [Releases](../../releases) with what changed, newest always on top; full list in [CHANGELOG.md](CHANGELOG.md).

### 🧠 New: smart coach, scan & read aloud, live count, stronger security
- **Smart coach** (`#smart-coach`): picks a few tools every day for your class, starting with subjects you’ve explored least. A tool counts as done when you win, get 2 answers right or play for 2 minutes — **anything unfinished comes first tomorrow**. Tips (more/fewer tools a day, retry tools you struggle with, subjects to explore, best reminder time), **daily reminders** (notifications in the Android app; on the web while open plus “Add to calendar”), and a **knowledge helper**: type or say “fractions”, “why does light bend” and it opens the right tool. All on-device, rule-based — no external AI.
- **Scan & read aloud** (`#scan-read`): can’t read something? Point the camera (or pick a photo) — Bangla, English or Arabic text is recognised on the device and read aloud, with matching tools to learn the topic. 🎤 speak to type; save to **My notebook**.
- **Live count**: the green chip shows how many people anywhere in the world have Khelaghor open right now (anonymous, can be turned off).
- **Security**: strict Content-Security-Policy (no eval in the app), Python lessons run in a sandboxed, network-less frame, OCR in another sandboxed frame, frame-busting, storage validation, hardened Android build, CodeQL + Dependabot. See [SECURITY.md](SECURITY.md).

### 📲 Install it like an app
Open the website in any browser and tap the **📲 Install app** button (bottom right). Chrome, Edge, Samsung Internet and Opera install in one tap; for iPhone/iPad, Firefox, Mac Safari and in-app browsers (WeChat, Facebook) the app shows step-by-step instructions. Once installed it opens full-screen from the home screen, works offline, and long-pressing the icon gives shortcuts.

### 🎬 New: “How to play” animation + “Try it today” for every tool
Every tool now has a **Show me** button: an animated hand walks through the tool’s controls, really moving the sliders so you see the picture change, with a short tip at each step. Below it are the step-by-step instructions and **Try it today** — 2–3 small real-life tasks to tick off.

### 🕌 New: Learn Arabic — beginner to advanced
An 8-stage course in Modern Standard Arabic, fully vowelled: the 28 letters (sounds, 4 shapes, letter joiner, tracing), vowel marks, 130+ words in 11 themes, basic grammar, verbs (roots, past/present/command for 11 verbs, negation), advanced grammar (iʿrāb case endings, iḍāfa, agreement, dual & broken plurals, the 10 verb forms, kāna/inna, number gender) and spoken dialogues, plus quizzes. Pronunciation uses the device’s Arabic text-to-speech.

### ➕ New in v1.11: 32 more tools
Lever, pressure, reflection & refraction, prism, wave interference, nuclear fission, photoelectric effect, me on other planets · metal reactivity series, fire triangle & safety, solubility · inequalities, inverse proportion, like terms, parallel-line angles, similar triangles, conic sections, mean/median/variance · HCF & LCM, train on a bridge, wheat on a chessboard, three views, painted cube, tetromino tiling (with an impossibility proof), logic-grid detective, smart scheduling, eight directions, noon shadows & seasons, find the pattern, goat on a rope, transformations · binary search tree.

### 🏛️ New: History of science — the House of Wisdom
An original, levelled section (Class 1–3, 4–6, 7–10, 11–12+) on scholars of the Muslim world from about 750 to 1600: al-Khwarizmi, al-Kindi, the Banu Musa, Hunayn ibn Ishaq, Thabit ibn Qurra, al-Battani, al-Razi, Mariam al-Asturlabi, al-Zahrawi, Ibn al-Haytham, al-Biruni, Ibn Sina, Omar Khayyam, al-Idrisi, al-Jazari, al-Tusi, Ibn al-Nafis, Ibn Battuta (who visited Bengal), Ibn Khaldun, Ulugh Beg, Piri Reis, Taqi al-Din, Fatima al-Fihri and Abbas ibn Firnas — what they made, when, how it was new, and where we see it today. Includes a story, a timeline, a quiz and five hands-on demos (completing the square, camera obscura, frequency analysis, measuring the Earth, the crank). Contested claims are clearly marked. The book *1001 Inventions* is copyrighted, so it is described with links rather than reproduced.

### 🎯 New: “Why learn this?” for every tool
Every tool and every subject now ends with two short notes — **why learn it** and **where it’s used in real life** — in Bangla and English.

### What’s inside (163 tools)

| Subject | Tools |
|---|---|
| **Primary maths** (59) | **New in v1.7:** sieve of primes, factor tree & HCF/LCM, lakh–crore vs million, division with remainder, staggered running-track starts, rolling π, cone vs cylinder, area formulas by cut-and-move, polygon angle sums, repeating decimals, water-jug puzzle, coordinate treasure hunt, mystery rule robot, paratha optimisation, race to 21, quick maths & two-player duel, bar models, negative-number lift, optical illusion museum, calendar & leap years. **New in v1.6:** weigh the elephant (Cao Chong’s boat), clock-reading challenge (6 levels incl. 24-hour & elapsed time), set-square angles, protractor & angle types, column arithmetic with carrying/borrowing, unit conversion (length, mass, volume, time, taka), tree-planting problems, Make 24, find the fake coin (balance logic), sudoku (fruit 4×4 to 9×9), nonogram pixel art, Tower of Hanoi (recursion), probability lab (coin, die, spinner, two dice). Also: Ten frame, number bonds, abacus, hundred chart, times-table match, balance scale, fractions, decimal grid, geoboard, symmetry, area of a circle, cube builder, cube nets, triangle sides, area & perimeter, clock, thermometer, water displacement, pie chart, bar chart, slide puzzle, magic square, chickens & rabbits, meeting problems, sketch pad |
| **Secondary & higher maths** (12) | Pythagoras (animated proof), triangle angles, circle theorem, ruler-and-compass constructions, algebraic identities, linear graphs, quadratics, unit circle & trig waves, heights & distances, solids, derivatives (secant → tangent), integrals (Riemann sums) |
| **Physics** (7) | Projectile game, pendulum, force & motion, lenses & ray diagrams, Ohm’s law circuits, waves & sound (real tones), density |
| **Chemistry** (6) | Periodic table (118 elements, Bohr model, electron configuration), atom builder, balancing equations, pH & titration, gas laws, states of matter |
| **Technology & computers** (14) | Multimeter mechanic (diagnose a keyboard, mouse, charger, fuse…), first steps in Python (8 lessons, runs in the browser), binary cards (decimal/hex/ASCII/RGB), logic gates & half adder, electronics bench (resistor colour code, LED resistor, capacitor charging), sorting algorithms with sound, binary search, coding robot (loops, 7 levels), how a web request travels (DNS → TCP → TLS → HTTP), IP & subnetting, password strength, cipher lab (Caesar, frequency analysis, Vigenère, XOR, SHA-256), spot-the-phishing game (fictional brands only), RSA |
| **Learning skills** (9) | **Memory Doctor**: pick a problem and get Plan A → B → C, with evidence levels. Also an encyclopedia of 60+ study and memory methods from science and world traditions (plus common myths), memory match, forgetting curve & spaced repetition, memory palace, chunking & major system, peg system, Pomodoro + Leitner flashcards, Feynman technique |
| **Biology & nature** (2) | Human body organs (beating heart, find-the-organ game, count your pulse), food chains (Sundarbans, pond, rice field) |
| **Renewable energy** (3) | Solar panel angle (sun path by month and hour, best tilt), wind turbine (P = ½ρAv³), electricity-bill detective (units, savings challenge) |
| **Languages** (3) | Bangla proverbs (meaning, completion, English equivalents), Bangla sandhi factory (join and split), English phonics (ABC, word building, word families) |
| **My Bangladesh** (1) | History timeline (1947–2022), eight divisions, national symbols & heritage quiz |
| **Life skills & values** (3) | Good-choices story game (honesty, kindness, responsibility, online safety, environment), “Our 10 principles”, good-deed star chart. Money shop (shopping, giving change, savings jar). Stay safe: first aid, disasters (cyclone, flood, earthquake, fire, lightning), road safety, emergency number 999 |

Every tool has a *“what you’ll learn”* guide, hands-on play, a challenge mode, sound feedback and confetti.

### Highlights
- 🏅 **Progress & motivation.** Learning streaks, badges, a daily challenge and a “my progress” page, all stored only on the device.
- 📽️ **Teacher mode.** A projector mode enlarges everything, and 🔗 shares a link to any tool with a class.
- 🔊 **Sound & animation everywhere.** All sounds are synthesised in code (Web Audio), so there are no audio files.
- 🌐 **Bilingual.** Bangla and English UI, with Bangla or English digits.
- 📴 **Offline & installable.** It is a PWA, so it can be installed on PC, Android and iPhone. A single-file `khelaghor-offline.html` opens anywhere.
- 🔒 **Privacy.** No ads, no accounts, no tracking, and nothing leaves the device ([privacy policy](privacy.html)).
- 🧩 **No build step.** Plain HTML, CSS and JavaScript. Each tool is one file in `tools/<subject>/`.
- 🚀 **Automatic versioning.** Every push to `main` bumps the version, updates the changelog, creates a GitHub Release and builds an Android APK.

### Run locally
No install needed: open `index.html` in a browser. On a phone, open `khelaghor-offline.html` (everything is inside one file).

### Project structure
```
index.html            main page + list of tool scripts
css/app.css           colours, fonts, layout
js/core.js            subjects, home page, search, tool loader, helpers (U)
js/sound.js           sound engine (synthesised)
js/i18n-en.js         English descriptions
js/update.js, sw.js   version check, auto-update, offline cache
tools/<subject>/*.js  one file per tool (math, higher-math, physics, chemistry, tech, learn, bio, life)
tools/_template.js    starter template for a new tool
store/                store listing text, screenshots, feature graphic
.github/workflows/    auto release + Android build
```

### Versioning & releases
Commit messages decide the next version: `feat: …` → minor (1.4.0 → 1.5.0), `BREAKING` → major, anything else → patch. Add `[skip release]` to skip a release. Open apps show a *“new version available”* banner. See [CHANGELOG.md](CHANGELOG.md).

### Publishing as an app
Steps for Google Play, the App Store and the Microsoft Store are in [PUBLISHING.md](PUBLISHING.md). The steps are written in Bangla; the commands and file names are the same in any language.

### Contributing
New tools, translations (especially English text inside older tools via `U.t('বাংলা', 'English')`), bug fixes and ideas are all welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md).

### Licence
© 2026 Md Mahfuzur Rahman. [PolyForm Noncommercial 1.0.0](LICENSE): free to use, study, teach with, change and share for **noncommercial** purposes; selling it or earning from it (ads, subscriptions, paid apps) needs the owner’s written permission. The name “Khelaghor/খেলাঘর”, logo and icons are not licensed. Details and third-party parts: [NOTICE.md](NOTICE.md). Versions up to v1.15.0 were released under MIT. All designs, icons and sounds are original. The idea was inspired by Chinese primary-school “互动教具” (interactive teaching tool) mini-apps.

---

## 🇧🇩 বাংলা

ছুঁয়ে, টেনে, খেলে শেখার একটি **ফ্রি, বিজ্ঞাপনমুক্ত আর সোর্স কোড উন্মুক্ত (অবাণিজ্যিক লাইসেন্স)** ওয়েব অ্যাপ। এতে প্রথম শ্রেণি থেকে উচ্চ মাধ্যমিক পর্যন্ত মোট ১২১টি ইন্টারঅ্যাকটিভ উপকরণ আছে — গণিত, পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান, প্রযুক্তি-কম্পিউটার-সাইবার নিরাপত্তা, শেখার কৌশল আর নৈতিকতা। প্রতিটিতে সাউন্ড আর অ্যানিমেশন আছে। অ্যাপটা বাংলা ও ইংরেজি দুই ভাষায় চলে।

👉 **সরাসরি খেলো:** https://misu60.github.io/khelaghor/

### 🔍 নতুন: সব কিছু খোঁজো
ওপরের 🔍 বোতাম (বা কি-বোর্ডে `/`) চাপলে টুল, বিষয়, স্তর, ৬৬টা সূত্র, ইতিহাসের মানচিত্রের প্রতিটা ঘটনা (নাম বা সাল দিয়ে, যেমন “পলাশী” বা “১৯৪৭”) আর এআই অধ্যায় — সব একসাথে খোঁজা যায়; চাপলে সরাসরি সেখানে নিয়ে যায়।

### 🎨 নতুন: প্রতিটা স্তরের নিজের চেহারা
হোমে স্তর বাছো — **🧸 ছোটদের খেলাঘর** (শ্রেণি ১–৫), **🚀 আবিষ্কারের ঘর** (৬–১০), **🎯 গভীরে যাও** (১১–১২) বা **🎓 গবেষণাগার** (বিশ্ববিদ্যালয় ও সবার জন্য)। প্রতিটার নিজের রং, ছবি, শিরোনাম, ঘুরে ঘুরে আসা বার্তা আর টাইলের ধরন; শুধু সেই স্তরের টুল দেখায়, আজকের চ্যালেঞ্জও সেখান থেকে। “সব স্তর” বাছলে সব দেখায়।

### 🗺️ নতুন: মানচিত্রে ইতিহাস (ইসলামি ও বিশ্ব)
- **খিলাফত ও প্রথম বিশ্বযুদ্ধ** (`#ww1-islam`): হিজরত (৬২২) থেকে খিলাফতের বিলুপ্তি (১৯২৪) পর্যন্ত ৪১ ধাপ — ছাপাখানা, গ্রানাডা, পলাশী, সুলতান আবদুল হামিদ, সারায়েভো, আটকানো যুদ্ধজাহাজ, জিহাদের ফতোয়া, গ্যালিপলি, কুত, সাইকস-পিকো, আরব বিদ্রোহ, বেলফোর, জেরুজালেম, দামেস্ক, মুদ্রোস, লোজান।
- **দ্বিতীয় বিশ্বযুদ্ধ ও উপমহাদেশ** (`#ww2-subcontinent`): ১৯৩৩ থেকে ১৯৬২ পর্যন্ত ৩২ ধাপ — পোল্যান্ড, লাহোর প্রস্তাব, ডানকার্ক, ব্লিৎস, পার্ল হারবার, সিঙ্গাপুর-বার্মা, ভারত ছাড়ো, পঞ্চাশের মন্বন্তর, ইমফল-কোহিমা, হলোকাস্ট, হিরোশিমা, দেশভাগ আর মুসলিম বিশ্বের স্বাধীনতা।
- অফলাইন বিশ্বমানচিত্র (Natural Earth, পাবলিক ডোমেইন), সালের স্লাইডার, অধ্যায়, নিজে নিজে চলা ও পড়ে শোনানো, আঙুলে সরানো-বড় করা, স্তর বাছাই (এলাকা, সেনা/নৌ/বিমান পথ, সম্পদ ও ঋণ, চুক্তি, মানবিক বিপর্যয়), আগে-পরে তুলনা, সাল অনুযায়ী তালিকা।
- প্রতিটা দাবির পাশে চিহ্ন: ✅ প্রতিষ্ঠিত, ⚠️ সরলীকৃত বা বিতর্কিত (কোনটা নিশ্চিত তার নোটসহ), ➕ প্রেক্ষাপটের জন্য যোগ করা। ডেটার গঠন: [`docs/history-data.md`](docs/history-data.md)।

### 🧮 সূত্রের জগৎ, সার্কিটে বাইনারি, এআই: শুরু থেকে শেষ
- **সূত্রের জগৎ** (`#formula-world`): গণিত, ক্যালকুলাস, পদার্থ, রসায়ন আর **ইলেকট্রিক্যাল, মেকানিক্যাল ও সিভিল ইঞ্জিনিয়ারিংয়ের** ৬৬টা সূত্র চলমান ছবিতে; ➕➖ দিয়ে বড়-ছোট, ◀▲▼▶ বা আঙুলে টেনে সরানো, ⛶ পুরো পর্দা — ছবির লেখা সবসময় সবার ওপরে আর ছবির ভেতরে থাকে — স্লাইডার নাড়ালে ছবি আর উত্তর বদলায়; প্রতিটায় “বাস্তব জীবনে” আর “কেন এল”।
- **সার্কিটে বাইনারি যোগ** (`#binary-adder`): ট্রানজিস্টর সুইচ → AND/OR গেট → ক্যারিসহ ৪-বিটের যোগের সার্কিট (তারে বিদ্যুৎ চলা দেখা যায়) → যেকোনো অক্ষর (বাংলাও) কোন ০-১।
- **এআই: শুরু থেকে শেষ** (`#ai-a-to-z`): ১১ অধ্যায় — ইতিহাস, নিউরন, চোখের সামনে শেখা (গ্র্যাডিয়েন্ট ডিসেন্ট), ব্যাকপ্রপাগেশন, টোকেন ও এমবেডিং, অ্যাটেনশন, পরের শব্দ অনুমান, প্রশিক্ষণ, প্রশ্ন থেকে উত্তরের পুরো যাত্রা (মোবাইল → সাবমেরিন কেবল → ডেটা সেন্টার → GPU), এআই-এর গণিত, নিরাপদ ব্যবহার।
- স্টিকি নোটে ✍️ হাতে লেখা; ফোনের কি-বোর্ড আর নেমে যায় না।

### 📌 নতুন: স্টিকি নোট ও সব ভার্সনের ইতিহাস
- **স্টিকি নোট**: ডানদিকের নিচের 📌 বোতাম → নতুন নোট। দেওয়ালে কাগজ আটকানোর মতো জরুরি কথা লিখে টেনে যেকোনো জায়গায় রাখো; নোট সবসময় সামনে থাকে, সব পাতায় দেখা যায়। রং বদলানো, গুটিয়ে রাখা, কোণ টেনে বড়-ছোট করা যায়; শুধু এই ডিভাইসে জমা থাকে।
- নিচের ভার্সন-লেখা চালুর ৩ সেকেন্ড পরে নিজে থেকে মিলিয়ে যায় (ভুল করে চাপ লাগে না)।
- **সব ভার্সনের ইতিহাস**: প্রতিটা ভার্সন [Releases](../../releases)-এ কী বদলেছে সেই নোটসহ সংরক্ষিত, সবচেয়ে নতুনটা সবসময় ওপরে; পুরো তালিকা [CHANGELOG.md](CHANGELOG.md)-এ।

### 🧠 নতুন: স্মার্ট কোচ, স্ক্যান করে পড়ে শোনাও, লাইভ কতজন, শক্ত নিরাপত্তা
- **স্মার্ট কোচ** (`#smart-coach`): তোমার শ্রেণি অনুযায়ী রোজ কয়েকটা টুল বেছে দেয়, কম-ঘোরা বিষয় আগে। জিতলে, ২টা ঠিক উত্তর দিলে বা ২ মিনিট খেললে টুল “শেষ” — **আজ যা বাকি থাকে, কাল সবার আগে আসে**। পরামর্শ (দিনে কটা টুল, কঠিন টুল আবার চেষ্টা, কোন বিষয়ে ঘোরা কম, কখন মনে করাবে), **রোজকার রিমাইন্ডার** (অ্যান্ড্রয়েড অ্যাপে নোটিফিকেশন; ওয়েবে অ্যাপ খোলা থাকলে আর “ক্যালেন্ডারে যোগ করো”), আর **জ্ঞান-সহায়ক** — “ভগ্নাংশ”, “আলো কেন বাঁকে” লিখে বা বলে খোঁজো, ঠিক টুলটা খুলে দেবে। সব হিসাব ফোনের ভেতরে, নিয়ম-ভিত্তিক; বাইরের AI নয়।
- **স্ক্যান করে পড়ে শোনাও** (`#scan-read`): কিছু পড়তে পারছ না? ক্যামেরা ধরো বা ছবি বাছো — বাংলা, ইংরেজি বা আরবি লেখা ফোনের ভেতরেই চিনে জোরে পড়ে শোনায়, আর বিষয়টা শেখার টুল দেখায়। 🎤 বলে লেখো; **আমার খাতা**-য় রাখো।
- **লাইভ কতজন**: ওপরের সবুজ চিপে দেখায় পৃথিবীর যেকোনো জায়গা থেকে এই মুহূর্তে কতজন খেলাঘর খুলে রেখেছে (নামহীন, বন্ধ করা যায়)।
- **নিরাপত্তা**: কঠোর Content-Security-Policy (অ্যাপে eval বন্ধ), পাইথন পাঠের কোড চলে নেটওয়ার্কহীন তালাবদ্ধ ফ্রেমে, OCR আরেকটা তালাবদ্ধ ফ্রেমে, ফ্রেমে ভরা ঠেকানো, জমা ডেটা যাচাই, শক্ত অ্যান্ড্রয়েড বিল্ড, CodeQL ও Dependabot। বিস্তারিত [SECURITY.md](SECURITY.md)।

### 📲 অ্যাপের মতো ইনস্টল করো
যেকোনো ব্রাউজারে ওয়েবসাইট খুলে নিচে ডানে **📲 অ্যাপ হিসেবে ইনস্টল** বোতামে চাপো। Chrome, Edge, Samsung Internet, Opera-তে এক চাপে ইনস্টল হয়; iPhone/iPad, Firefox, Mac Safari আর WeChat-Facebook-এর ভেতরের ব্রাউজারে ধাপে ধাপে নির্দেশনা দেখায়। ইনস্টলের পর হোম স্ক্রিন থেকে পুরো পর্দায় খোলে, নেট ছাড়াও চলে, আর আইকনে চেপে ধরলে শর্টকাট আসে।

### 🎬 নতুন: প্রতিটা টুলে “কীভাবে খেলবে” অ্যানিমেশন আর “আজই করে দেখো”
প্রতিটা টুলে **🎬 অ্যানিমেশনে দেখাও** বোতাম: একটা হাত পর্দায় ঘুরে ঘুরে নিয়ন্ত্রণগুলো দেখায়, স্লাইডার সত্যি সত্যি সরায় যাতে ছবিটা বদলাতে দেখা যায়, আর প্রতিটা ধাপে ছোট নির্দেশ দেয়। নিচে ধাপে ধাপে ব্যবহারের নিয়ম আর **✅ আজই করে দেখো** — শেখাটা বাস্তবে লাগানোর ২–৩টা ছোট কাজ, টিক দেওয়া যায়।

### 🕌 আরবি: মাদানী নেসাব ধাঁচের দরস, গল্প আর বাংলা উচ্চারণ
১২টা দরস (উস্তাদের কথা → নতুন শব্দ → বাক্য → হিওয়ার → তামরীন), ছোটদের গল্প (সৎ ছেলে হামিদ, পিঁপড়া আর কবুতর, বাজারে, আমার দিন) আর রোজকার বাক্য (খাওয়া, ঘর, মাদরাসা, অসুখ, ভ্রমণ ও কাজ)। প্রতিটা আরবি লাইনের পাশে বাংলা হরফে উচ্চারণ। ২৮টা হরফ ও ০–২০ সংখ্যা মাতৃভাষী আরবের রেকর্ড করা কণ্ঠে (GCompris, GPL)। দরসগুলো মাদানী নেসাবের পদ্ধতি অনুসরণ করে, তবে সব লেখা নিজস্ব — “এসো আরবী শিখি” বইয়ের লেখা কপি করা হয়নি।

### 🕌 নতুন: আরবি শেখো — শুরু থেকে উচ্চতর
হরকতসহ আধুনিক প্রমিত আরবির ৮ ধাপের কোর্স: ২৮ হরফ (উচ্চারণ, চার আকার, শব্দ জোড়া, লেখা অনুশীলন), হরকত, ১১ বিষয়ে ১৩০+ শব্দ, প্রাথমিক ব্যাকরণ, ক্রিয়া (মূল ধাতু, ১১টা ক্রিয়ার অতীত-বর্তমান-আদেশ, না-বোধক), উচ্চতর ব্যাকরণ (ই'রাব, ইযাফা, বিশেষণের মিল, দ্বিবচন ও ভাঙা বহুবচন, ক্রিয়ার ১০ রূপ, কানা/ইন্না, সংখ্যার লিঙ্গ), কথোপকথন আর কুইজ। উচ্চারণ ডিভাইসের আরবি টেক্সট-টু-স্পিচ দিয়ে।

### ➕ v1.11-এ নতুন ৩২টা টুল
লিভার, চাপ, প্রতিফলন-প্রতিসরণ, প্রিজম, তরঙ্গের ব্যতিচার, নিউক্লীয় ফিশন, আলোক-তড়িৎ ক্রিয়া, অন্য গ্রহে আমি · ধাতুর সক্রিয়তা সারি, দহন ও আগুন নেভানো, দ্রাব্যতা · অসমতা, ব্যস্তানুপাত, সদৃশ পদ, সমান্তরাল রেখার কোণ, সদৃশ ত্রিভুজ, কণিক, গড়-মধ্যক-ভেদাঙ্ক · গসাগু-লসাগু, ট্রেন সেতু পার, দাবার ঘরে গম, তিন দিক থেকে দেখা, রং করা ঘনক, টেট্রোমিনো (অসম্ভবতার প্রমাণসহ), যুক্তির গোয়েন্দা, সময় বাঁচানোর পরিকল্পনা, আট দিক, দুপুরের ছায়া ও ঋতু, নিয়ম খোঁজো, দড়িতে বাঁধা ছাগল, সরণ-ঘূর্ণন-প্রতিফলন · বাইনারি ট্রি।

### 🏛️ নতুন: বিজ্ঞানের ইতিহাস — জ্ঞানের ঘর (বায়তুল হিকমাহ)
লেভেল অনুযায়ী (শ্রেণি ১–৩, ৪–৬, ৭–১০, ১১–১২+) প্রায় ৭৫০–১৬০০ সালের মুসলিম সভ্যতার ২৪ জন বিজ্ঞানী ও পণ্ডিত — কে, কবে, কোথায়, কী বানিয়েছেন, কেন নতুন ছিল, আজ কোথায় দেখি। সাথে গল্প, সময়রেখা, কুইজ আর ৫টা “করে দেখো” (বর্গ পূর্ণ করা, অন্ধকার ঘরের ক্যামেরা, কোড ভাঙা, পৃথিবী মাপা, ক্র্যাঙ্ক)। বিতর্কিত দাবি ⚠️ দিয়ে চিহ্নিত। *1001 Inventions* বইটা কপিরাইট-সুরক্ষিত, তাই বইয়ের তথ্য আর লিংক দেওয়া হয়েছে, বই কপি করা হয়নি।

### 🎯 নতুন: প্রতিটা টুলে “কেন শিখব?”
প্রতিটা টুল আর প্রতিটা বিষয়ের সাথে এখন দুটো ছোট অংশ — **কেন শিখব** আর **বাস্তব জীবনে কোথায় কাজে লাগে** — বাংলা ও ইংরেজিতে।

### বিষয় ও টুলসমূহ (মোট ১৬৩টি)

#### প্রাথমিক গণিত (শ্রেণি ১–৬) — ৫৯টি
**নতুন (v1.7):** মৌলিক সংখ্যার ছাঁকনি, উৎপাদক গাছ ও গসাগু-লসাগু, বড় সংখ্যা (লক্ষ-কোটি), ভাগশেষসহ ভাগ, দৌড়ের শুরুর দাগ, চাকা গড়িয়ে π, কোণক বনাম বেলন, কেটে-জুড়ে ক্ষেত্রফল, বহুভুজের কোণ, আবৃত্ত দশমিক, পানির মগের ধাঁধা, স্থানাঙ্কে গুপ্তধন, নিয়ম-রোবট, পরোটা ভাজার অপটিমাইজেশন, কে আগে ২১ বলবে, ঝটপট অঙ্ক ও দুজনের লড়াই, দণ্ড মডেল, ঋণাত্মক সংখ্যার লিফট, চোখের ধাঁধা জাদুঘর, বছর-মাস-দিন। কোন চীনা টুল থেকে কোনটার ধারণা এসেছে, তা আছে `docs/INSPIRATION.md`-এ।

**নতুন (v1.6):** হাতির ওজন মাপো (曹冲称象), ঘড়ি পড়ার চ্যালেঞ্জ (৬ লেভেল, ২৪ ঘণ্টা ও কত সময় গেল), সেট স্কয়ারের কোণ (三角尺), চাঁদা দিয়ে কোণ মাপো, খাতার অঙ্ক — হাতে রাখা ও ধার (竖式), একক রূপান্তর, গাছ লাগানোর অঙ্ক (植树问题), ২৪-এর খেলা (24点), নকল মুদ্রা খোঁজো (找次品), সুডোকু (数独), লুকানো পিক্সেল ছবি (数织), হ্যানয়ের টাওয়ার (汉诺塔), সম্ভাবনার পরীক্ষা (概率实验)। ভাষায় নতুন: প্রবাদ-প্রবচন।

দশের ফ্রেম (十格阵), ভাঙা ও জোড়া (分与合), গণনা যন্ত্র (数学计数器), শতের ছক, গুণের জোড়া (乘法消消乐), দাঁড়িপাল্লা (有趣平衡), ভগ্নাংশ (认识分数), দশমিক ছক (小数分数), পেরেক বোর্ড (虚拟钉子板), প্রতিসাম্য (轴对称), বৃত্তের ক্ষেত্রফল (圆的面积), ঘনক সাজাও (搭积木), ঘনকের জাল (正方体展开), ত্রিভুজের বাহু (三角边关系), কার্পেট বিছাও (铺地毯), ঘড়ি (认识时间), থার্মোমিটার (虚拟温度计), পানির পরীক্ষা (盛水实验), পাই চার্ট (扇形统计图), ছক্কা ও দণ্ড লেখ, সংখ্যা সরানো ধাঁধা (数字华容道), জাদুর বর্গ (九宫格), মুরগি ও খরগোশ (鸡兔同笼), কখন দেখা হবে (相遇问题), আঁকার বোর্ড (小画板)

#### মাধ্যমিক ও উচ্চতর গণিত (শ্রেণি ৬–১২) — ১২টি
| বিভাগ | টুল |
|---|---|
| উপপাদ্য ও সম্পাদ্য | পিথাগোরাসের উপপাদ্য (চার ত্রিভুজ সরিয়ে প্রমাণ), ত্রিভুজের কোণের সমষ্টি ও বহিঃস্থ কোণ, বৃত্তের উপপাদ্য (কেন্দ্রস্থ = ২ × বৃত্তস্থ কোণ), কম্পাস-রুলারে সম্পাদ্য (লম্ব সমদ্বিখণ্ডক, কোণ সমদ্বিখণ্ডক, সমবাহু ত্রিভুজ, বিন্দু থেকে লম্ব) |
| বীজগণিত ও লেখচিত্র | (a+b)², (a−b)², a²−b² ছবিতে; সরলরেখা y = mx + c ও সহসমীকরণ; দ্বিঘাত সমীকরণ ও অধিবৃত্ত |
| ত্রিকোণমিতি | একক বৃত্তে sin-cos-tan ও তরঙ্গ; উচ্চতা ও দূরত্ব |
| পরিমিতি | ঘনক, আয়তাকার ঘনবস্তু, বেলন, কোণক, গোলক, পিরামিডের আয়তন ও তল |
| ক্যালকুলাস | অন্তরীকরণ (ছেদক → স্পর্শক, h → ০), যোগজীকরণ (রিম্যান যোগফল → নির্দিষ্ট যোগজ) |

#### পদার্থবিজ্ঞান — ৭টি
প্রক্ষেপক গতি (লক্ষ্যভেদ খেলা), সরল দোলক, বল ও গতি (F = ma, ঘর্ষণ, v–t লেখ), লেন্স ও প্রতিবিম্ব (রশ্মি চিত্র), বিদ্যুৎ বর্তনী ও ওহমের সূত্র (শ্রেণি/সমান্তরাল), তরঙ্গ ও শব্দ (আসল সুর শোনা যায়), ভাসে না ডোবে (ঘনত্ব)

#### রসায়ন — ৬টি
পর্যায় সারণি (১১৮টি মৌল, বাংলা নাম, ইলেকট্রন বিন্যাস, বোর মডেল), পরমাণু গড়ো (আয়ন, আইসোটোপ), সমীকরণ সমতা (১৪টি বিক্রিয়া), অম্ল-ক্ষার ও pH (প্রশমন/টাইট্রেশন লেখচিত্র), গ্যাসের সূত্র (PV = nRT, কণার অ্যানিমেশন), পদার্থের তিন অবস্থা (সুপ্ততাপ)

#### প্রযুক্তি ও কম্পিউটার — ১২টি
- **বাইনারি ও সংখ্যা পদ্ধতি:** বাইনারি কার্ড (দশমিক/হেক্স/অক্টাল, ASCII অক্ষর, RGB রং, দ্রুততার খেলা)
- **লজিক গেট ও ইলেকট্রনিক্স:** লজিক গেট (AND/OR/NOT/NAND/NOR/XOR, সত্যক সারণি, হাফ অ্যাডার), ইলেকট্রনিক্স বেঞ্চ (রেজিস্টর কালার কোড, LED-এর রেজিস্টর হিসাব, ক্যাপাসিটর চার্জ-ডিসচার্জ)
- **প্রোগ্রামিং ও অ্যালগরিদম:** সাজানোর দৌড় (বাবল/সিলেকশন/ইনসারশন/মার্জ/কুইক, শব্দসহ), অর্ধেক করে খোঁজো (বাইনারি সার্চ), কোডিং রোবট (কমান্ড ব্লক ও লুপ, ৭ লেভেল)
- **নেটওয়ার্ক:** প্যাকেটের যাত্রা (DNS → TCP → TLS → HTTP, প্যাকেট হারানো), IP ঠিকানা ও সাবনেট (/CIDR, বাইনারি মাস্ক)
- **সাইবার নিরাপত্তা:** পাসওয়ার্ড দুর্গ (এনট্রপি, ভাঙার সময়, পাসফ্রেজ জেনারেটর), গোপন সংকেত ল্যাব (সিজার চাকা, ফ্রিকোয়েন্সি দিয়ে কোড ভাঙা, ভিজেনের, XOR, SHA-256), ফাঁদ চেনো (ফিশিং — সব নাম কাল্পনিক), RSA তালা-চাবি

#### শেখার কৌশল — ৯টি
বিশ্বের শেখার কৌশল (৬০+ পদ্ধতির বিশ্বকোষ — অভিজ্ঞদের টিপ আর প্রচলিত ভুল ধারণাসহ: স্পেসড রিপিটিশন, অ্যাকটিভ রিকল, ফাইনম্যান, ইন্টারলিভিং, কর্নেল নোট, SQ3R… আর বৈদিক পাঠ, হিফজের সবক-সবকি-মানজিল, চীনা 熟读成诵, অস্ট্রেলীয় সংলাইন, লুবা লুকাসা, ইনকা কিপু, বাংলা নামতা-শুভঙ্করী), **মনে রাখার ডাক্তার** (১২টা সমস্যা, প্রতিটিতে প্ল্যান A → B → C, প্রমাণের মাত্রাসহ), **জোড়া মেলাও** কার্ড খেলা, ভুলে যাওয়ার বক্ররেখা, স্মৃতির প্রাসাদ, সংখ্যা মনে রাখো (চাঙ্কিং + বাংলা মেজর সিস্টেম), সংখ্যা-ছবি পেগ, পোমোডোরো ও লাইটনার বাক্স, ফাইনম্যান কৌশল

#### জীববিজ্ঞান ও প্রকৃতি — ২টি
আমাদের শরীর (স্পন্দিত হৃৎপিণ্ড, অঙ্গ খোঁজার খেলা, নিজের নাড়ি গোনা), খাদ্যশৃঙ্খল (সুন্দরবন, পুকুর, ধানখেত — শক্তির প্রবাহ, একটা প্রাণী হারালে কী হয়)

#### জীবন ও নৈতিকতা — ২টি
ভালো সিদ্ধান্তের খেলা (১২টা গল্প: সততা, দয়া, দায়িত্ব, সম্মান, সাহস, অনলাইন নিরাপত্তা, পরিবেশ; “আমাদের ১০ নীতি”; রোজকার ভালো কাজের তারকা), টাকার দোকান (কেনাকাটা, ভাংতি ফেরত, সঞ্চয়ের বয়াম)

#### নবায়নযোগ্য শক্তি — ৩টি
সৌর প্যানেলের কোণ (মাস ও সময় অনুযায়ী সূর্যের পথ, সেরা কোণ), বায়ু টারবাইন (P = ½ρAv³), বিদ্যুৎ বিলের গোয়েন্দা (ইউনিট, সাশ্রয়ের চ্যালেঞ্জ)

#### ভাষা — ৩টি
সন্ধির কারখানা (জোড়া লাগানো ও সন্ধিবিচ্ছেদ), ইংরেজি ফোনিক্স (ABC, শব্দ বানানো, ছন্দ-পরিবার), আরবি শেখো: শুরু থেকে উচ্চতর (৮ ধাপ)

#### আমার বাংলাদেশ — ১টি
ইতিহাসের সময়রেখা (১৯৪৭–২০২২), আট বিভাগ, জাতীয় প্রতীক ও ঐতিহ্যের কুইজ

**আরও নতুন:** মাল্টিমিটার মেকানিক আর পাইথনের প্রথম পাঠ (প্রযুক্তি), নিরাপদ থাকি — প্রাথমিক চিকিৎসা, দুর্যোগ, সড়ক নিরাপত্তা (জীবন)। অগ্রগতি, ব্যাজ, টানা শেখার দিন, আজকের চ্যালেঞ্জ, আর শিক্ষকদের জন্য প্রজেক্টর মোড ও লিংক শেয়ার।

**দুই ভাষা:** ওপরের **EN / বাং** বোতামে পুরো হোম, বিষয়, টুলের নাম-বিবরণ, সংখ্যা আর নতুন টুলগুলো ইংরেজিতে বদলায়। (পুরোনো কিছু টুলের ভেতরের লেখা এখনও বাংলায় — অনুবাদে সাহায্য করতে টুলে `U.t('বাংলা', 'English')` ব্যবহার করো।)

প্রতিটি টুলে আছে: “কী শিখবে” নির্দেশনা, হাতে-কলমে খেলা, প্রশ্ন/চ্যালেঞ্জ মোড, সঠিক-ভুলের সাউন্ড ও কনফেটি। বিষয়, বিভাগ আর শ্রেণি (১–৫, ৬–৮, ৯–১০, ১১–১২, বিশ্ববিদ্যালয়+) দিয়ে খোঁজা যায়, প্রিয় টুল তারকা দিয়ে রাখা যায়। চওড়া জিনিস (যেমন পর্যায় সারণি) ফোনে আঙুল দিয়ে ডানে-বাঁয়ে টেনে বা ◀ ▶ বোতামে সরানো যায় (`U.scroller`)।

### চালানো

কোনো ইনস্টল বা বিল্ড লাগে না। `index.html` ব্রাউজারে খুললেই চলবে — ইন্টারনেট ছাড়াও (শুধু ফন্ট অনলাইনে আসে)।

সব সাউন্ড কোডে তৈরি (`js/sound.js`), কোনো অডিও ফাইল নেই। “🗣️” বোতামে কণ্ঠে বলা চালু/বন্ধ — ডিভাইসে বাংলা ভয়েস থাকলে সংখ্যা পড়ে শোনায়।

### GitHub-এ তোলা ও ফ্রি ওয়েবসাইট

1. GitHub-এ নতুন **Public** রিপোজিটরি বানাও, যেমন `khelaghor`।
2. **Add file → Upload files** — এই ফোল্ডারের সব ফাইল ও ফোল্ডার টেনে দাও → **Commit changes**।
3. **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**।
4. কিছুক্ষণ পর সাইট: `https://<username>.github.io/khelaghor/`

কমান্ড লাইনে:
```bash
git init && git add . && git commit -m "খেলাঘর: প্রথম সংস্করণ"
git branch -M main
git remote add origin https://github.com/<username>/khelaghor.git
git push -u origin main
```

### ফাইল কাঠামো

```
index.html        মূল পেজ + টুলের তালিকা (<script> লাইন)
css/app.css       রং, ফন্ট, লেআউট
js/sound.js       সাউন্ড ইঞ্জিন (কোড দিয়ে তৈরি শব্দ)
js/core.js        বিষয়-বিভাগের তালিকা, হোম পেজ, খোঁজা, টুল চালানো, সাহায্যকারী ফাংশন (U, U.graph লেখচিত্র)
tools/math/          প্রাথমিক গণিত
tools/higher-math/   মাধ্যমিক ও উচ্চতর গণিত
tools/physics/       পদার্থবিজ্ঞান
tools/chemistry/     রসায়ন
tools/tech/          প্রযুক্তি, কম্পিউটার, নেটওয়ার্ক, সাইবার নিরাপত্তা
tools/learn/         শেখা ও মনে রাখার কৌশল
tools/bio/           জীববিজ্ঞান ও প্রকৃতি
tools/life/          জীবন, নৈতিকতা ও টাকার হিসাব
js/i18n-en.js        ইংরেজি বিবরণ (ভাষা বদলের জন্য)
tools/_template.js  নতুন টুল বানানোর নমুনা
```



### ফোনে বা কম্পিউটারে ইন্টারনেট ছাড়া খোলা

zip খুলে `index.html` চাপলে অনেক ফোন (Android-এর ফাইল ম্যানেজার → Chrome) শুধু ওই একটা ফাইল পড়ে, পাশের `css/` আর `js/` ফোল্ডার নয় — তখন শুধু সাদা-কালো লেখা দেখায়। তাই সরাসরি খোলার জন্য **`khelaghor-offline.html`** ফাইলটা খোলো — এতে সব ডিজাইন আর খেলা এক ফাইলের ভেতরে ভরা, যেকোনো জায়গা থেকে খুললেই পুরোটা চলে। প্রতিটি GitHub Release-এও এই ফাইলটা থাকে।

কোড বদলানোর পর নিজে বানাতে চাইলে: `python3 build-offline.py`
(এডিট সবসময় আসল ফাইলগুলোতে করো — `index.html`, `css/`, `js/`, `tools/` — অফলাইন ফাইলটা নিজে থেকে তৈরি হয়।)


### অ্যাপ হিসেবে ইনস্টল ও স্টোরে প্রকাশ

- **পিসি, অ্যান্ড্রয়েড, আইফোন** — তিনটাতেই সাইট খুলে “Install / Add to Home Screen” করলে অ্যাপের মতো চলে (manifest, আইকন, অফলাইন সাপোর্ট আছে)।
- **Google Play / App Store**-এ দেওয়ার ধাপ, খরচ আর সেটিং: [PUBLISHING.md](PUBLISHING.md)। স্টোরের নাম-বিবরণ ও স্ক্রিনশট: `store/` ফোল্ডার।
- Capacitor কনফিগ (`capacitor.config.json`, `package.json`) আর `.github/workflows/android.yml` দিয়ে প্রতিটি রিলিজে নিজে থেকে অ্যান্ড্রয়েড APK/AAB তৈরি হয়।
- গোপনীয়তা: [privacy.html](privacy.html) · আচরণবিধি: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

### ভার্সন ও অটো-আপডেট

- বর্তমান ভার্সন থাকে `version.json`-এ, সব পরিবর্তনের তালিকা `CHANGELOG.md`-এ। অ্যাপের নিচে বাঁ কোণে ভার্সন দেখা যায় (চাপলে “কী নতুন”)।
- `main` ব্রাঞ্চে নতুন কিছু গেলেই GitHub Actions (`.github/workflows/release.yml`) নিজে থেকে:
  1. ভার্সন বাড়ায় — কমিট মেসেজ `feat:` বা `নতুন:` দিয়ে শুরু হলে **মাইনর** (1.3.0 → 1.4.0), `BREAKING` থাকলে **মেজর** (→ 2.0.0), বাকি সব **প্যাচ** (→ 1.3.1)।
  2. `CHANGELOG.md` আর `index.html`-এর ভার্সন আপডেট করে।
  3. `vX.Y.Z` ট্যাগ আর zip সহ GitHub Release বানায়।
- যাঁদের ফোন/কম্পিউটারে অ্যাপ খোলা আছে, তাঁরা “🎉 নতুন ভার্সন এসেছে” বার্তা পাবেন, এক চাপে আপডেট। একবার খুললে ইন্টারনেট ছাড়াও (অফলাইন) চলে।
- কমিট মেসেজে `[skip release]` লিখলে সেই কমিটে নতুন ভার্সন হবে না।

উদাহরণ:
```
git commit -m "feat: স্ট্যাক ও কিউ খেলা যোগ"     # 1.3.0 → 1.4.0
git commit -m "fix: ঘড়ির কাঁটা ঠিক করা"         # 1.4.0 → 1.4.1
```

### অবদান রাখো

নতুন টুল, অনুবাদ, ভুল সংশোধন — সব স্বাগত। প্রতিটি টুল আলাদা ফাইলে, তাই কারো কাজ অন্যের সাথে সংঘর্ষ করে না। শুরু করতে পড়ো [CONTRIBUTING.md](CONTRIBUTING.md) — সেখানে এখনো বানানো বাকি এমন অনেক টুলের ধারণার তালিকাও আছে — জীববিজ্ঞান, ভূগোল, আইসিটির মতো নতুন বিষয়ও যোগ করা যায়।

### লাইসেন্স

© ২০২৬ মো. মাহফুজুর রহমান। [PolyForm Noncommercial 1.0.0](LICENSE) — নিজে ব্যবহার, পড়ানো, শেখা, অবাণিজ্যিকভাবে পরিবর্তন ও ভাগ করা যাবে; **বিক্রি বা আয় করা (বিজ্ঞাপন, সাবস্ক্রিপশন, পেইড অ্যাপ) মালিকের লিখিত অনুমতি ছাড়া নিষেধ।** “খেলাঘর” নাম, লোগো ও আইকন লাইসেন্সের বাইরে। বিস্তারিত: [NOTICE.md](NOTICE.md)। v1.15.0 পর্যন্ত ভার্সনগুলো MIT লাইসেন্সে প্রকাশিত হয়েছিল।
