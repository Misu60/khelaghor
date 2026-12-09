// পাসওয়ার্ড শক্তি — কত দ্রুত ভাঙা যায়, কীভাবে শক্ত বানাবে (সব কিছু শুধু তোমার ডিভাইসে)
Lab.register({
  id: 'password', order: 480, name: 'পাসওয়ার্ড দুর্গ', en: 'Password strength', zh: '密码强度', cat: 'security', grades: [5, 6, 7, 8, 9, 10, 11, 12, 13],
  desc: 'ভাঙতে কত সময়? শক্ত পাসফ্রেজ বানাও',
  icon: '<svg viewBox="0 0 64 64"><rect x="12" y="28" width="40" height="30" rx="6" fill="#0b7285"/><path d="M20 28v-8a12 12 0 0 1 24 0v8" fill="none" stroke="#0b7285" stroke-width="6"/><circle cx="32" cy="42" r="5" fill="#fab005"/></svg>',
  help: '<p><b>কী শিখবে:</b> হ্যাকার অনুমান করে করে পাসওয়ার্ড ভাঙে (brute force আর ডিকশনারি অ্যাটাক)। দৈর্ঘ্য যত বেশি, ভাঙতে সময় তত গুণ বেশি।</p><ul><li>এখানে টাইপ করা কিছুই কোথাও পাঠানো হয় না — শুধু তোমার ব্রাউজারে হিসাব। তবু আসল পাসওয়ার্ড লিখো না।</li><li><b>এনট্রপি</b> (বিট) = দৈর্ঘ্য × log₂(অক্ষরের ধরন)। প্রতি ১ বিট বাড়লে ভাঙার সময় দ্বিগুণ!</li><li><b>পাসফ্রেজ:</b> ৪–৫টা এলোমেলো শব্দ (যেমন “নদী-চশমা-বেগুন-রকেট”) — মনে রাখা সহজ, ভাঙা কঠিন।</li><li>সবচেয়ে জরুরি: প্রতিটি সাইটে আলাদা পাসওয়ার্ড + পাসওয়ার্ড ম্যানেজার + টু-ফ্যাক্টর (2FA)।</li></ul>',
  mount(root, U) {
    const COMMON = ['123456', 'password', '123456789', '12345678', 'qwerty', 'abc123', '111111', '123123', 'admin', 'iloveyou', 'welcome', 'monkey', 'dragon', 'football', 'bangladesh', 'pass123', 'qwerty123', '000000', 'letmein', 'sunshine'];
    const WORDS = 'nodi akash chosma begun roket kola boi pakhi megh tara gach phul jol batash chand surjo nouka rasta ghor dorja janala kolom khata ghori bus rel jahaj mach bhat dal am jam lichu kathal tiger hati bagh shial biral kukur hash murgi gorur chhagol paharh samudro dwip'.split(' ');
    root.innerHTML = '<div class="row"><input id="pwI" type="text" autocomplete="off" spellcheck="false" placeholder="একটা নমুনা পাসওয়ার্ড লেখো…" style="flex:1;min-width:200px;font-size:22px;padding:10px;border-radius:12px;border:2px solid var(--line);font-family:monospace"></div><div class="row" id="pwB"></div><svg class="fig" viewBox="0 0 600 200" id="pw"></svg><div class="box" id="pwO"></div>';
    const inp = root.querySelector('#pwI'), svg = root.querySelector('#pw');
    let shown = 0, target = 0, raf;
    function analyse(p) { let pool = 0; if (/[a-z]/.test(p)) pool += 26; if (/[A-Z]/.test(p)) pool += 26; if (/[0-9]/.test(p)) pool += 10; if (/[^a-zA-Z0-9]/.test(p)) pool += 33;
      let bits = p.length * Math.log2(pool || 1), warn = [];
      if (COMMON.includes(p.toLowerCase())) { bits = 1; warn.push('😱 এটা পৃথিবীর সবচেয়ে বেশি ব্যবহৃত পাসওয়ার্ডগুলোর একটা — এক সেকেন্ডেই ভাঙে!'); }
      if (/(.)\1\1/.test(p)) { bits *= .8; warn.push('একই অক্ষর বারবার'); } if (/(012|123|234|345|456|567|678|789|abc|bcd|qwe|asd)/i.test(p)) { bits *= .8; warn.push('ক্রমিক অক্ষর (123, abc, qwe)'); }
      if (/(19|20)\d\d/.test(p)) { bits *= .9; warn.push('সাল/জন্মতারিখ আন্দাজ করা সহজ'); } if (p.length && p.length < 8) warn.push('৮ অক্ষরের কম — খুব ছোট');
      return { bits: Math.max(0, bits), pool, warn }; }
    const human = s => s < 1 ? 'এক সেকেন্ডের কম ⚡' : s < 60 ? U.bn(Math.round(s)) + ' সেকেন্ড' : s < 3600 ? U.bn(Math.round(s / 60)) + ' মিনিট' : s < 86400 ? U.bn(Math.round(s / 3600)) + ' ঘণ্টা' : s < 3.15e7 ? U.bn(Math.round(s / 86400)) + ' দিন' : s < 3.15e9 ? U.bn(Math.round(s / 3.15e7)) + ' বছর' : s < 3.15e13 ? U.bn(Math.round(s / 3.15e9)) + ' শতাব্দী' : 'মহাবিশ্বের বয়সের চেয়ে বেশি 🌌';
    function show() { const p = inp.value, a = analyse(p); target = a.bits;
      const sec = 2 ** a.bits / 2 / 1e10; // অফলাইনে ১০০০ কোটি অনুমান/সেকেন্ড (GPU)
      const lv = a.bits < 28 ? ['খুব দুর্বল', '#e03131'] : a.bits < 40 ? ['দুর্বল', '#f76707'] : a.bits < 60 ? ['মাঝারি', '#fab005'] : a.bits < 80 ? ['শক্ত', '#40c057'] : ['খুব শক্ত 💪', '#2b8a3e'];
      root.querySelector('#pwO').innerHTML = p ? `<div class="kv"><span>শক্তি</span><b style="color:${lv[1]};font-size:24px">${lv[0]}</b><span>এনট্রপি</span><b>${U.num(a.bits, 0)} বিট</b><span>দৈর্ঘ্য × ধরন</span><b>${U.bn(p.length)} × ${U.bn(a.pool)} রকম অক্ষর</b><span>GPU দিয়ে ভাঙতে*</span><b style="font-size:20px">${human(sec)}</b></div>${a.warn.map(w => `<p>⚠️ ${w}</p>`).join('')}<p class="hint">* অফলাইন আক্রমণ, প্রতি সেকেন্ডে ১০০০ কোটি অনুমান ধরে। গড়ে অর্ধেক চেষ্টায় মেলে।</p>` : '<p class="hint">লিখতে থাকো — দুর্গের দেয়াল উঁচু হবে।</p>';
      if (p) Snd.play('tick', 0.6 + Math.min(1.4, a.bits / 70)); }
    function draw() { if (!svg.isConnected) return; shown += (target - shown) * .12; svg.innerHTML = ''; const h = Math.min(150, shown * 1.4), c = shown < 28 ? '#e03131' : shown < 40 ? '#f76707' : shown < 60 ? '#fab005' : '#2b8a3e';
      U.svg('rect', { x: 0, y: 180, width: 600, height: 20, fill: '#8ce99a' }, svg);
      for (let i = 0; i < 8; i++) U.svg('rect', { x: 180 + i * 30, y: 180 - h, width: 28, height: h, fill: c, stroke: 'rgba(0,0,0,.2)', 'stroke-width': 1, rx: 2 }, svg);
      for (let i = 0; i < 8; i += 2) U.svg('rect', { x: 180 + i * 30, y: 165 - h, width: 28, height: 15, fill: c }, svg);
      const kn = U.svg('text', { x: 90, y: 178, 'font-size': 50, 'text-anchor': 'middle' }, svg); kn.textContent = shown > 60 ? '😫' : '🦹'; const t = U.svg('text', { x: 510, y: 178, 'font-size': 50, 'text-anchor': 'middle' }, svg); t.textContent = shown > 60 ? '🏰' : '🏚️';
      raf = requestAnimationFrame(draw); }
    inp.oninput = show;
    root.querySelector('#pwB').append(U.btn('🎲 শক্ত পাসফ্রেজ বানাও', () => { const r = new Uint32Array(5); crypto.getRandomValues(r); inp.value = Array.from(r, x => WORDS[x % WORDS.length]).join('-') + '-' + (r[0] % 90 + 10); Snd.play('magic'); show(); }, 'pri'), U.btn('🔣 এলোমেলো ১৬ অক্ষর', () => { const cs = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*?'; const r = new Uint32Array(16); crypto.getRandomValues(r); inp.value = Array.from(r, x => cs[x % cs.length]).join(''); Snd.play('magic'); show(); }), U.btn('😱 দুর্বল উদাহরণ', () => { inp.value = COMMON[U.rand(0, 9)]; show(); U.bad('এমন পাসওয়ার্ড কখনো না!'); }));
    show(); draw();
    return () => cancelAnimationFrame(raf);
  }
});
