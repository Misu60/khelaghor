# মানচিত্রে ইতিহাস: ডেটার গঠন / History-map data format

নতুন ইতিহাসের গল্প যোগ করতে কোড লিখতে হয় না — `tools/history/` ফোল্ডারে একটা ফাইলে শুধু ডেটা লিখে `HistMap.mount(root, U, story)` ডাকলেই হয় (ইঞ্জিন: `js/histmap.js`, মানচিত্র: `js/worldmap.js`)।
To add a story you only write data in `tools/history/` and call `HistMap.mount(root, U, story)`.

## story

| ঘর / field | মানে / meaning |
|---|---|
| `id` | ছোট নাম (প্রগতি মনে রাখতে) / short id (used to remember progress) |
| `title` | `[বাংলা, English]` |
| `factions` | `{ key: { c: '#রং', t: [bn, en] } }` — মানচিত্রের পক্ষ ও রং / sides and colours |
| `chapters` | `[{ from: ধাপের ক্রমিক, t: [bn, en] }]` |
| `compare` | `[{ t, idx: [ধাপ ক, ধাপ খ], cam: [দ্রাঘিমা, অক্ষাংশ, কত ডিগ্রি চওড়া], lab: [[bn,en],[bn,en]] }]` — আগে বনাম পরে |
| `method` | `[bn html, en html]` — উৎস আর যাচাইয়ের পদ্ধতি / sources and method |
| `steps` | ঘটনার তালিকা, সাল অনুযায়ী সাজানো / events in date order |

## step (একটা ঘটনা / one event)

| ঘর / field | উদাহরণ / example | মানে / meaning |
|---|---|---|
| `y`, `m`, `d` | `1914, 6, 28` | সাল, মাস, দিন (মাস-দিন ঐচ্ছিক) |
| `y2` | `1918` | পরিসর হলে শেষ সাল / end year of a range |
| `c` | `1` | “প্রায়” / circa |
| `dt` | `['২৮ জুলাই – ৪ আগস্ট ১৯১৪', '28 July – 4 August 1914']` | নিজের মতো তারিখ-লেখা / custom date text |
| `t`, `x` | `[bn, en]` | শিরোনাম, বর্ণনা (নিজের ভাষায় লেখা — কপি নয়) |
| `set` | `{ ottoman: ['TUR','SYR'], '-': ['DEU'] }` | এই ধাপ থেকে কোন দেশ (ISO-3) কোন পক্ষে; `'-'` = রং মুছে দাও। আগের ধাপগুলো জমে থাকে |
| `reset` | `1` | আগের সব রং মুছে নতুন করে শুরু |
| `tmp` | `{ plBr: ['IRQ'] }` | শুধু এই ধাপে দেখাও (যেমন গোপন পরিকল্পনা) — জমে না |
| `hl` | `['PSX']` | দেশের সীমানা মোটা করে দেখাও |
| `pins` | `[দ্রাঘিমা, অক্ষাংশ, bn, en, ধরন]` | ধরন: `city`, `battle`, `hum` (মানবিক), `treaty`, `idea` |
| `arr` | `[lon1, lat1, lon2, lat2, ধরন, bn, en, বাঁক]` | ধরন: `mil`, `sea`, `air`, `move`, `res` (সম্পদ/ঋণ), `dip` (চুক্তি), `hum` |
| `cam` | `[lon, lat, ডিগ্রি]` | ক্যামেরা নিজে ঠিক করতে না চাইলে; না দিলে সব পিন-তীর দেখা যায় এমনভাবে নিজে বসে |
| `v` | `'ok'` / `'check'` / `'add'` | ✅ নথিতে প্রতিষ্ঠিত / ⚠️ যাচাই দরকার (needs_verification) / ➕ প্রেক্ষাপটের জন্য যোগ |
| `n` | `[['check', bn, en]]` | যাচাই-নোট: কোনটা নিশ্চিত, কোনটা বিতর্কিত, সংখ্যার পরিসর |
| `link` | `['my-bangladesh', [bn, en]]` | অন্য টুলের লিংক |

## নিয়ম / rules

- বিতর্কিত বা নাটকীয় দাবি মুছে ফেলবে না — `v: 'check'` আর নোটে লেখো কোনটা প্রমাণিত, কোনটা নয়। Never silently drop a disputed claim; flag it.
- মৃত্যু বা সংখ্যায় নানা অনুমান থাকলে পরিসর দাও। Give ranges where estimates differ.
- মানবিক বিপর্যয় তথ্যনির্ভর ও সংযত ভাষায়; কোনো ভয়ংকর ছবি নয়। Keep humanitarian content factual and restrained.
- আধুনিক দেশ দিয়ে পুরোনো সাম্রাজ্য আনুমানিক — দরকার হলে নোটে বলো। Empires are approximated with modern countries; say so where it matters.
- ভিডিও, বই বা ওয়েবসাইটের লেখা হুবহু কপি নয় — নিজের ভাষায়। No copied text from videos, books or websites.
