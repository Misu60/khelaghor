# অবদান রাখার নির্দেশিকা

ধন্যবাদ! এই প্রকল্পের লক্ষ্য: প্রতিটি শিশু যেন হাতে-কলমে, খেলতে খেলতে অঙ্ক বোঝে।

> **লাইসেন্স ও অবদান:** খেলাঘর PolyForm Noncommercial 1.0.0 লাইসেন্সে (© মো. মাহফুজুর রহমান, দেখো [`NOTICE.md`](NOTICE.md))। Pull Request পাঠালে তুমি সম্মতি দিচ্ছ যে তোমার অবদান এই প্রকল্পের লাইসেন্সে প্রকাশিত হবে, আর মালিক সেটা ভবিষ্যতে অন্য লাইসেন্সে (প্লে স্টোরের অ্যাপসহ) প্রকাশ করার অধিকার রাখবেন; বিনিময়ে তোমার নাম অবদানকারী হিসেবে থাকবে।
> *By sending a pull request you agree that your contribution is published under this project’s licence and that the owner may also publish it under other terms (including the store app); you will be credited as a contributor.*

## নতুন টুল বানানোর ৪ ধাপ

1. `tools/_template.js` কপি করে ঠিক বিষয়ের ফোল্ডারে রাখো (যেমন `tools/higher-math/parallel-lines.js`, `tools/physics/magnet.js`)।
2. `id`, নাম, বিভাগ (`cat`), শ্রেণি, আইকন আর `help` লেখো; `mount(root, U)`-এর ভেতরে টুলটা বানাও।
3. `index.html`-এর নিচে `<script src="tools/higher-math/parallel-lines.js"></script>` যোগ করো।
4. ব্রাউজারে খুলে পরীক্ষা করো (ফোনের মাপেও), তারপর Pull Request পাঠাও।

## নতুন বিষয় যোগ করা (যেমন জীববিজ্ঞান)

`js/core.js`-এর শুরুতে `SUBJECTS` তালিকায় একটা বিষয় আর `CATS` তালিকায় তার বিভাগগুলো যোগ করো (`s: 'bio'`), তারপর `tools/biology/` ফোল্ডারে টুল রাখো। লেখচিত্রের জন্য `U.graph(svg, {x0, x1, y0, y1})` ব্যবহার করো — অক্ষ, ফাংশনের রেখা, বিন্দু সব আঁকা যায়।

## একটা ভালো টুলের নিয়ম

- **হাতে করে বোঝা:** শুধু উত্তর দেখানো নয় — টেনে, ঘুরিয়ে, ভাগ করে শিশু নিজে আবিষ্কার করবে।
- **সাউন্ড:** প্রতিটি কাজে ছোট সাড়া (`Snd.play('pop')`); সঠিক হলে `U.good()`, ভুল হলে `U.bad()` (উৎসাহ দেয়, বকা দেয় না)।
- **অ্যানিমেশন:** পরিবর্তন ধীরে দেখাও যেন চোখে ধরা পড়ে; `prefers-reduced-motion` CSS নিজেই সামলায়।
- **চ্যালেঞ্জ মোড:** খেলার পর একটা প্রশ্ন (`U.ask`) বা লক্ষ্য দাও।
- **চওড়া জিনিস স্লাইড করো:** ফোনের পর্দার চেয়ে চওড়া কিছু (সারণি, লম্বা গ্রিড) হলে `U.scroller(elem, { minWidth: 820, fit: true })` দিয়ে মুড়ে দাও — আঙুলে টানা, ◀ ▶ বোতাম, স্ক্রলবার আর “পুরোটা দেখাও” নিজে থেকেই আসবে।
- **নিরাপত্তা শেখানোর নিয়ম:** সাইবার নিরাপত্তার টুলে আসল কোনো প্রতিষ্ঠানের নাম/লোগো/ঠিকানা নকল কোরো না (example-*.com ব্যবহার করো), আর ব্যবহারকারীর লেখা কিছু বাইরে পাঠিয়ো না।
- **দুই ভাষা:** টুলের লেখা `U.t('বাংলা', 'English')` দিয়ে লেখো; `descEn` আর `helpEn` দাও। সংখ্যা দেখাতে `U.bn(n)` — ইংরেজি মোডে নিজে থেকেই 0-9 হয়।
- **অ্যানিমেশনের ভেতরে চাপ:** যে SVG প্রতি ফ্রেমে নতুন করে আঁকা হয়, তার ভেতরের জিনিসে `onclick` দিও না (আঙুলের চাপ হারিয়ে যায়) — SVG-তে একবার `pointerdown` লাগিয়ে `data-` দিয়ে চেনো।
- **ফোনে চলবে:** বোতাম কমপক্ষে ৪৪px, SVG-তে `viewBox` দিয়ে আঁকো, `U.drag` ব্যবহার করো (মাউস ও টাচ দুটোই)।
- **পরিষ্কার করা:** `setInterval`/`requestAnimationFrame` থাকলে `mount` থেকে বন্ধ করার ফাংশন ফেরত দাও।
- **নিজের তৈরি:** অন্যের ছবি, আইকন, লোগো বা চরিত্র কপি কোরো না — নিজের SVG আঁকো।
- **কোনো বিল্ড ধাপ নেই:** সাধারণ JavaScript, বাইরের লাইব্রেরি ছাড়া।

## বানানো বাকি — প্রযুক্তি ও শেখার কৌশলের ধারণা

| ধারণা | বিভাগ |
|---|---|
| টিউরিং মেশিন / স্টেট মেশিন খেলা | coding |
| স্ট্যাক ও কিউ (প্লেট আর লাইনের খেলা) | coding |
| গ্রাফ: BFS/DFS দিয়ে গোলকধাঁধা সমাধান | coding |
| ট্রানজিস্টর সুইচ ও ৭-সেগমেন্ট ডিসপ্লে | electronics |
| মাল্টিমিটার দিয়ে সার্কিট পরীক্ষা (কি-বোর্ড/মাউস মেরামত) | electronics |
| OSI মডেলের লিফট | network |
| SQL ইনজেকশন ও XSS — নিরাপদ স্যান্ডবক্সে কেন ইনপুট যাচাই দরকার | security |
| টু-ফ্যাক্টর (TOTP) কীভাবে কাজ করে | security |
| স্পেসড-রিপিটিশন ডেক শেয়ার (JSON ফাইল) | memory |

## বানানো বাকি — উচ্চতর বিষয়ের ধারণা

| বিষয় | ধারণা |
|---|---|
| গণিত | সর্বসমতা ও সদৃশতা, স্পর্শকের উপপাদ্য, সূচক ও লগারিদম লেখচিত্র, সমান্তর/গুণোত্তর ধারা, ম্যাট্রিক্স রূপান্তর, ভেক্টর যোগ, স্থানাঙ্ক জ্যামিতি (বৃত্তের সমীকরণ), কণিক (উপবৃত্ত, পরাবৃত্ত), সীমা ও অবিচ্ছিন্নতা, সম্ভাবনা গাছ, পরিসংখ্যান (গড়-মধ্যক-প্রচুরক) |
| পদার্থবিজ্ঞান | বৃত্তাকার গতি, মহাকর্ষ ও কক্ষপথ, সংঘর্ষ ও ভরবেগ সংরক্ষণ, আলোর প্রতিফলন-প্রতিসরণ (স্নেলের সূত্র, পূর্ণ অভ্যন্তরীণ প্রতিফলন), দর্পণ, চুম্বক ক্ষেত্র, তড়িৎ চুম্বকীয় আবেশ, ডপলার প্রভাব, তাপ পরিবাহিতা |
| রসায়ন | রাসায়নিক বন্ধন (আয়নিক/সমযোজী), অণুর আকৃতি (VSEPR), মোল ধারণা ও স্টয়কিওমেট্রি, বিক্রিয়ার হার, রাসায়নিক সাম্যাবস্থা, তড়িৎ বিশ্লেষণ, জৈব যৌগের গঠন |

## বানানো বাকি — প্রাথমিক গণিতের টুলের ধারণা (যে কেউ নিতে পারো)

চীনা প্রাথমিক গণিতের জনপ্রিয় উপকরণ থেকে নেওয়া। একটা বেছে নিয়ে Issue খোলো যেন দুজন একই কাজ না করে।

| ধারণা | চীনা নাম | কী দেখাবে |
|---|---|---|
| সমান্তরাল রেখা ও কোণ | 平行线 | ছেদক রেখা ঘোরালে একান্তর/অনুরূপ কোণ |
| সমতলে ঘূর্ণন | 平面旋转 | বিন্দুর চারপাশে আকার ৯০°/১৮০° ঘোরানো |
| কাগজ ভাঁজ | 图形折叠 | ভাঁজ করে কাটলে খুললে কী আকার |
| ট্রাপিজিয়ামের ক্ষেত্রফল | 梯形割补法 | কেটে-জুড়ে সামান্তরিক বানানো |
| সামান্তরিক/ত্রিভুজের ক্ষেত্রফল | 平行四边形面积 | কেটে আয়ত বানানো |
| বেলনের ক্ষেত্রফল | 圆柱面积 | বেলন খুলে আয়ত + দুটো বৃত্ত |
| বেলন ও কোণক | 圆锥与圆柱 | কোণকের আয়তন = বেলনের ১/৩ (পানি ঢেলে) |
| ঘূর্ণনে ঘনবস্তু | 平面转立体 / 旋转面积 | আয়ত/ত্রিভুজ ঘুরিয়ে বেলন/কোণক |
| বাঁধা কুকুরের এলাকা | 狗活动面积 | দড়ির দৈর্ঘ্য বদলালে বৃত্তাংশের ক্ষেত্রফল |
| নৌকা ভাড়ার সমস্যা | 租船问题 | বড়/ছোট নৌকায় সবচেয়ে কম খরচ |
| এক কিনলে কয়টা ফ্রি | 买几送几 | অফারের হিসাব, প্রকৃত দাম |
| একই দিনে আবার | 同时的日子 | লসাগু — কবে দুজন একসাথে লাইব্রেরি যাবে |
| চার-বর্গের টুকরো | 四连方 | টেট্রোমিনো দিয়ে জায়গা ভরাট |
| দেয়াল মেরামত | 补墙游戏 | কোন আকারের টুকরো ফাঁকে বসে |
| চুম্বক টালি কারখানা | 磁力片工坊 | ত্রিভুজ-বর্গ জুড়ে ঘনবস্তু |
| ছায়া/প্রক্ষেপণ | 几何投影 | ঘনবস্তুর আলো থেকে ছায়া |
| ৩D আকার ঘোরানো | 3D立体图 | ঘনক, প্রিজম, পিরামিড — তল/ধার/শীর্ষ গোনা |
| যোগ-বিয়োগ মেলাও | 运算消消乐 | যোগফল ১০ হয় এমন টালি মেলানো |
| জাদুর ওষুধ প্রতিযোগিতা | 魔法药水PK | ভগ্নাংশ/শতাংশ মিশ্রণের তুলনা |
| সাইকেলের অঙ্ক | 自行车数学 | গিয়ার অনুপাত ও চাকার পরিধি |
| পরিচয়পত্র যাচাই | 身份校验 | চেক-ডিজিট (মডুলো) কীভাবে ভুল ধরে |
| ঝাড়ু রোবট | 扫地机器人 | গ্রিডে দিক-নির্দেশ ও প্রোগ্রামিং চিন্তা |
| সংখ্যা ও আকার | 数与形 | ১+৩+৫… = বর্গসংখ্যা ছবিতে |
| ফুলের পিঠার সমস্যা | 鲜花饼问题 | ভাগশেষ ও দলবদ্ধ করা |
| গাছ লাগানো | 植树问题 | দুই প্রান্তে গাছ থাকলে কয়টা গাছ |

## অন্যান্য অবদান

- **ভাষা:** নির্দেশনা ও বার্তার ভুল ঠিক করো, বা ইংরেজি/অন্য ভাষার সংস্করণে সাহায্য করো।
- **বাগ রিপোর্ট:** কোন টুল, কোন ডিভাইস/ব্রাউজার, কী করলে সমস্যা হয় — Issue-তে লেখো।
- **শিক্ষকদের মতামত:** ক্লাসে ব্যবহার করে কী কাজে লাগল/লাগল না, জানাও।

---

# Contributing guide (English)

Thank you for helping! The goal is that every child understands ideas hands-on, by playing.

## Add a new tool in 4 steps
1. Copy `tools/_template.js` into the right subject folder (e.g. `tools/physics/magnet.js`).
2. Fill in `id`, `name` (Bangla), `en` (English name), `descEn`, `cat`, `grades`, `icon`, `help` and `helpEn`. Build the tool inside `mount(root, U)`.
3. Add `<script src="tools/physics/magnet.js"></script>` near the end of `index.html`.
4. Test in a browser, including at phone width (≈360 px) and in both languages. Then open a pull request.

## Rules of thumb
- **Bilingual text:** write UI strings as `U.t('বাংলা', 'English')`. Show numbers with `U.bn(n)`, which gives Bangla digits in Bangla mode and 0–9 in English mode.
- **Sound & feedback:** `Snd.play('pop' | 'good' | 'bad' | 'win' | …)`, `U.good()`, `U.bad()`, `U.win()`.
- **Animations:** stop the `requestAnimationFrame` loop when the tool closes (`if (!svg.isConnected) return`) and return a cleanup function from `mount`.
- **Taps inside animated SVGs:** if an SVG is redrawn every frame, don’t put `onclick` on its children. Taps get lost. Add one `pointerdown` listener on the SVG and identify targets with `data-` attributes.
- **Wide content on phones:** wrap it in `U.scroller(elem, { minWidth: 820, fit: true })`.
- **Graphs:** `U.graph(svg, { x0, x1, y0, y1 })` draws axes, functions and points.
- **Safety & ethics:** no ads, tracking or network calls with user data. Use fictional names (`example-*.com`) in cyber-security examples. Use only original or freely licensed images and sounds. See the [Code of Conduct](CODE_OF_CONDUCT.md).
- **New subject:** add it to `SUBJECTS` and its categories to `CATS` in `js/core.js` (with `en` names), then create `tools/<subject>/`.

## Releases
Commit messages starting with `feat:` bump the minor version, `BREAKING` bumps the major version, and anything else bumps the patch version. GitHub Actions then updates `CHANGELOG.md`, creates a release with an offline single-file build, and builds an Android APK.
