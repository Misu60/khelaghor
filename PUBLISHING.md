# অ্যাপ প্রকাশের নির্দেশিকা — পিসি, অ্যান্ড্রয়েড, আইফোন

> **Publishing guide (English summary).** The same code runs as a website (GitHub Pages), as an installable PWA on PC, Android and iPhone, and as a store app. *Google Play:* a one-time US$25 developer fee; new personal accounts must run a closed test with at least 12 testers for 14 days. Build the `.aab` with Capacitor via `.github/workflows/android.yml`: add the signing keystore as repository secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`. Alternatively, package the site with PWABuilder. *App Store:* an Apple Developer account (US$99/year) and a Mac; run `npm install && npm run ios`. *Microsoft Store:* PWABuilder. Store text and screenshots are in `store/`; the privacy policy is `privacy.html`. The detailed steps below are in Bangla.

এই অ্যাপ একটাই কোড থেকে তিন জায়গায় চলে:

| প্ল্যাটফর্ম | সবচেয়ে সহজ উপায় (ফ্রি) | স্টোরে প্রকাশ |
|---|---|---|
| 💻 পিসি (Windows/Mac/Linux) | Chrome/Edge-এ সাইট খুলে ঠিকানার পাশের **⊕ Install** চাপো — অ্যাপের মতো আলাদা জানালায় চলবে | Microsoft Store (PWABuilder দিয়ে, ফ্রি অ্যাকাউন্ট) |
| 🤖 অ্যান্ড্রয়েড | Chrome-এ সাইট খুলে ⋮ → **Add to Home screen / Install app** | Google Play (২৫ ডলার একবার) |
| 🍎 আইফোন/আইপ্যাড | Safari-তে সাইট খুলে **Share → Add to Home Screen** | App Store (বছরে ৯৯ ডলার + Mac লাগে) |
| 📴 ইন্টারনেট ছাড়া | `*-offline.html` ফাইল যেকোনো ব্রাউজারে খোলো | — |

## ১. ওয়েবসাইট চালু (সব কিছুর ভিত্তি)
1. GitHub-এ রিপোজিটরি → **Settings → Pages → Branch: main → Save**।
2. **Settings → Actions → General → Workflow permissions → Read and write** চালু করো।
3. কয়েক মিনিটে সাইট: `https://misu60.github.io/<রিপোর-নাম>/`

## ২. Google Play
### ধাপ ক — অ্যাকাউন্ট
- play.google.com/console → ব্যক্তিগত (Personal) অ্যাকাউন্ট, ২৫ ডলার (ডুয়াল-কারেন্সি ডেবিট/ক্রেডিট কার্ড; প্রিপেইড চলে না), জাতীয় পরিচয়পত্র/পাসপোর্ট দিয়ে পরিচয় যাচাই।
- নতুন ব্যক্তিগত অ্যাকাউন্টে **কমপক্ষে ১২ জন টেস্টারকে টানা ১৪ দিন** Closed testing-এ রাখতে হয় — ১৫–২০ জন ঠিক করে রাখো।

### ধাপ খ — অ্যাপ ফাইল (.aab) বানানো (দুই পথের যেকোনো একটা)
**পথ ১: Capacitor (শিশুদের অ্যাপের জন্য সুপারিশ — সব ফাইল অ্যাপের ভেতরে, পুরো অফলাইন)**
1. কম্পিউটারে `keytool -genkey -v -keystore release.keystore -alias app -keyalg RSA -keysize 2048 -validity 10000` চালিয়ে keystore বানাও। **এই ফাইল আর পাসওয়ার্ড হারালে অ্যাপ আর আপডেট করা যাবে না — নিরাপদে রাখো, GitHub-এ তুলবে না।**
2. `base64 -w0 release.keystore` এর আউটপুট রিপোর **Settings → Secrets and variables → Actions**-এ `ANDROID_KEYSTORE_BASE64` নামে রাখো; সাথে `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (app), `ANDROID_KEY_PASSWORD`।
3. প্রতিটি নতুন রিলিজের পর **Actions → অ্যান্ড্রয়েড অ্যাপ বানানো** নিজে চলে (হাতেও Run workflow চাপা যায়)। শেষে **Artifacts** থেকে `.aab` (Play Store-এর জন্য) আর `.apk` (ফোনে পরীক্ষার জন্য) নামাও।
4. নিজের কম্পিউটারে করতে চাইলে: Node.js আর Android Studio ইনস্টল করে `npm install` → `npm run android`।

**পথ ২: PWABuilder (সবচেয়ে সহজ, কোড ছাড়া — বড়দের অ্যাপের জন্য ভালো)**
1. pwabuilder.com-এ সাইটের ঠিকানা দাও → **Package for stores → Android** → ডাউনলোড।
2. জিপের ভেতরের `assetlinks.json` ফাইলটা রিপোর `.well-known/assetlinks.json`-এ রাখো (তাহলে অ্যাপের ওপরে ব্রাউজারের ঠিকানা-বার দেখাবে না)।
3. ⚠️ Google-এর নির্দেশনা অনুযায়ী ১৩ বছরের কম বয়সীদের অ্যাপে এই পদ্ধতি Families নীতির সাথে নাও মিলতে পারে — তাই খেলাঘরের জন্য পথ ১ ভালো।

### ধাপ গ — প্লে কনসোলে যা পূরণ করতে হবে
- **App content:** প্রাইভেসি পলিসি URL (`.../privacy.html`), Ads: **No**, Data safety: **No data collected**, Content rating প্রশ্নাবলি, Target audience (বয়স-গ্রুপ)।
- **Store listing:** `store/listing.md` থেকে নাম ও বিবরণ কপি করো; ছবি `store/screenshots/`, আইকন `icons/icon-512.png`, ব্যানার `store/feature-graphic.png`।
- শিশুরা লক্ষ্য হলে Families নীতি মানলে “Teacher Approved” রিভিউর যোগ্য হতে পারে।

## ৩. আইফোন App Store
- Apple Developer Program (বছরে ৯৯ ডলার) আর একটা Mac লাগবে।
- Mac-এ: `npm install` → `npm run ios` → Xcode খুলবে → Signing-এ নিজের টিম বেছে **Product → Archive → Distribute**।
- ফ্রি বিকল্প: আইফোন ব্যবহারকারীরা Safari থেকে **Add to Home Screen** করলেই অ্যাপের মতো আইকন পাবে, অফলাইনেও চলবে।

## ৪. নতুন ফিচার → নতুন ভার্সন (স্বয়ংক্রিয়)
`git commit -m "feat: নতুন খেলা"` দিয়ে main-এ পুশ করলেই ভার্সন বাড়ে, Release হয়, ওয়েবসাইট আর অফলাইন ফাইল আপডেট হয়, অ্যান্ড্রয়েড বিল্ড চলে। Play Store-এ নতুন `.aab` আপলোড করলেই অ্যাপ আপডেট।
