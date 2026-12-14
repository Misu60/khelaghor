# নিরাপত্তা নীতি · Security policy

## 🇧🇩 বাংলা

### সমস্যা জানানো
নিরাপত্তা-ত্রুটি পেলে প্রকাশ্য Issue না খুলে GitHub-এর **Security → Report a vulnerability** (Private vulnerability reporting) দিয়ে গোপনে জানান। আমরা যত দ্রুত সম্ভব যাচাই করে ঠিক করব এবং ঠিক হওয়ার পর আপনার নাম (চাইলে) কৃতজ্ঞতায় রাখব। শুধু সর্বশেষ সংস্করণ রক্ষণাবেক্ষণ করা হয়।

### অ্যাপে কী কী সুরক্ষা আছে
| ঝুঁকি | সুরক্ষা |
|---|---|
| ক্ষতিকর স্ক্রিপ্ট ঢোকানো (XSS) | কঠোর Content-Security-Policy: শুধু অ্যাপের নিজের ফাইলের স্ক্রিপ্ট চলে, পাতার ভেতরে লেখা স্ক্রিপ্ট, `eval`, প্লাগইন (`object`) নিষেধ। ব্যবহারকারীর লেখা, স্ক্যান বা কথা থেকে পাওয়া সব লেখা HTML-এ বসানোর আগে escape করা হয়। |
| অচেনা সার্ভারে তথ্য পাঠানো | CSP-র `connect-src`-এ শুধু তালিকাভুক্ত সার্ভার (লাইভ-গোনা)। ফর্ম জমা (`form-action 'none'`) নিষেধ। |
| ক্লিকজ্যাকিং (লুকানো ফ্রেমে ভরে ধোঁকা) | `js/guard.js` অন্য সাইটের ফ্রেমে খুললে নিজেকে বের করে আনে বা লুকিয়ে ফেলে। |
| জমা ডেটা বদলে অ্যাপ ভাঙা / prototype pollution | `js/guard.js` প্রতিবার চালুর সময় localStorage যাচাই করে: নষ্ট JSON, অতিরিক্ত বড় মান, `__proto__`/`constructor` চাবি সরায়। ভেতরের পাতা (route) শুধু নির্দিষ্ট তালিকা থেকে খোলে। |
| শিশুর লেখা প্রোগ্রাম চালানো (পাইথন শেখো) | কোড চলে `runner.html`-এ — `sandbox` ফ্রেম, আলাদা উৎস, নেটওয়ার্ক বন্ধ (`connect-src 'none'`), ৫ সেকেন্ডের সময়সীমা; মূল অ্যাপে `eval` বন্ধ। |
| তৃতীয় পক্ষের কোড (OCR) | লেখা চেনার লাইব্রেরি (tesseract.js, নির্দিষ্ট সংস্করণ) চলে `ocr.html`-এ — `sandbox="allow-scripts"` ফ্রেম, যার উৎস আলাদা (opaque), তাই অ্যাপের localStorage, পাতা বা কুকি ছুঁতে পারে না; শুধু পাঠানো ছবিটা পড়ে লেখা ফেরত দেয়। সেই ফ্রেমেরও নিজস্ব কঠোর CSP আছে। |
| ক্যামেরা/মাইক্রোফোন | শুধু ব্যবহারকারী বোতাম চাপলে চালু হয়; পাতা ছাড়লে, অ্যাপ পেছনে গেলে সাথে সাথে বন্ধ। ছবি আপলোড হয় না। |
| শিশুদের নিরাপত্তা | চ্যাট বা অন্যের সাথে যোগাযোগ নেই; লাইভ-গোনায় শুধু সংখ্যা দেখা যায়, কে আছে নয়। সাইবার-নিরাপত্তার উদাহরণে শুধু কাল্পনিক `example-*` ঠিকানা। |
| লাইভ-গোনায় ভুয়া বার্তা | শুধু নির্দিষ্ট ধাঁচের আইডি ও ছোট বার্তা গ্রহণ, সর্বোচ্চ সংখ্যার সীমা; বার্তার কোনো অংশ HTML হিসেবে বসানো হয় না। পরীক্ষার সার্ভার-ঠিকানা শুধু localhost হতে পারে। |
| পুরোনো/ক্ষতিকর ক্যাশ | সার্ভিস-ওয়ার্কার শুধু নিজের সাইটের GET অনুরোধ ক্যাশ করে, সবসময় আগে নতুন ফাইল আনে। |
| অ্যান্ড্রয়েড অ্যাপ | শুধু https (cleartext বন্ধ), mixed content বন্ধ, WebView ডিবাগিং বন্ধ, ক্লাউড-ব্যাকআপ বন্ধ; অনুমতি শুধু ক্যামেরা, মাইক, নোটিফিকেশন — ব্যবহারের সময় চাওয়া হয়। |
| কোড ও নির্ভরতা | প্রতিটা push-এ CodeQL নিরাপত্তা-স্ক্যান, Dependabot নির্ভরতার হালনাগাদ প্রস্তাব করে। সাইন করার চাবি (keystore) রিপোজিটরিতে নয়, GitHub Secrets-এ। |

### সীমাবদ্ধতা (সৎভাবে)
- GitHub Pages নিজস্ব HTTP হেডার (যেমন `frame-ancestors`, HSTS কাস্টম) দিতে দেয় না, তাই এগুলো `<meta>` ও স্ক্রিপ্ট দিয়ে করা হয়েছে।
- লাইভ-গোনার খোলা MQTT সার্ভার তৃতীয় পক্ষের; সেটা সংযোগের IP দেখতে পায়। বন্ধ করা যায়।
- tesseract.js প্রথমবার jsDelivr থেকে নামে; sandbox ফ্রেমের কারণে সেটা আপস হলেও অ্যাপের ডেটা পায় না।

## 🇬🇧 English
Please report vulnerabilities privately via **Security → Report a vulnerability** on GitHub, not as a public issue. Only the latest version is supported. Protections: child-written Python runs in a sandboxed, network-less iframe (no eval in the main app); strict CSP (no inline script, no eval, no plugins, no form submission, allow-listed connections), escaping of all user/OCR/speech text, frame-busting, localStorage validation against corrupt data and prototype pollution, route allow-list, OCR isolated in a sandboxed opaque-origin iframe with its own CSP, camera/mic only on user action and stopped on leaving, validated and capped live-count messages, same-origin-only service-worker caching, hardened Android build (https only, no WebView debugging, no cloud backup, minimal permissions), CodeQL scanning and Dependabot, signing keys kept in GitHub Secrets.
