// ফাইনম্যান কৌশল — সহজ করে বোঝাও, কঠিন শব্দ ধরো, ফাঁক খুঁজে বের করো
Lab.register({
  id: 'feynman', order: 650, name: 'ফাইনম্যান কৌশল', en: 'Feynman technique', zh: '费曼学习法', cat: 'study', grades: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  desc: '১০ বছরের শিশুকে বোঝাও — ফাঁক খুঁজে পাও',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="10" width="40" height="30" rx="8" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="3"/><path d="M16 40l-4 10 12-10" fill="#e7f5ff" stroke="#1c7ed6" stroke-width="3"/><text x="26" y="31" text-anchor="middle" font-size="16">💡</text><circle cx="50" cy="44" r="10" fill="#ffd43b"/></svg>',
  help: '<p><b>৪ ধাপ:</b></p><ol><li><b>বিষয় বাছো</b> — যেটা শিখতে চাও।</li><li><b>সহজ ভাষায় লেখো</b> — যেন ১০ বছরের শিশু বোঝে। উদাহরণ আর তুলনা দাও।</li><li><b>ফাঁক খোঁজো</b> — যেখানে আটকে গেলে বা কঠিন শব্দ ছাড়া বোঝাতে পারলে না, সেখানেই বোঝার ঘাটতি। বইয়ে ফিরে যাও।</li><li><b>সরল করো ও গল্প বানাও</b> — আবার লেখো, আরও ছোট আর পরিষ্কার।</li></ol><p>এই টুল তোমার লেখা থেকে লম্বা বাক্য আর কঠিন/পারিভাষিক শব্দ হাইলাইট করে, আর চেকলিস্ট দেয়। সব কিছু শুধু তোমার ব্রাউজারে থাকে।</p>',
  mount(root, U) {
    const JARGON = ['প্রক্রিয়া', 'পদ্ধতি', 'কার্যকারিতা', 'বৈশিষ্ট্য', 'পরিপ্রেক্ষিতে', 'সংশ্লেষণ', 'বিক্রিয়া', 'ঘনত্ব', 'ত্বরণ', 'অ্যালগরিদম', 'প্রোটোকল', 'এনক্রিপশন', 'ফাংশন', 'ভেক্টর', 'ডেরিভেটিভ', 'ইন্টিগ্রাল', 'আয়ন', 'অণু', 'পরমাণু', 'শক্তি', 'বিভব', 'রোধ', 'অন্তরক', 'সমীকরণ', 'বস্তুতপক্ষে', 'অর্থাৎ', 'তথাপি', 'সুতরাং', 'photosynthesis', 'algorithm', 'protocol', 'function', 'derivative', 'entropy'];
    const TOP = ['ইন্টারনেট কীভাবে কাজ করে', 'সালোকসংশ্লেষণ', 'বিদ্যুৎ কী', 'পাসওয়ার্ড কেন লম্বা হওয়া উচিত', 'ভগ্নাংশ', 'মাধ্যাকর্ষণ', 'বাইনারি সংখ্যা', 'নিজের পছন্দের বিষয়'];
    const st = U.store.get('feyn') || { topic: TOP[0], text: '' };
    root.innerHTML = '<div class="row" id="fyT"></div><textarea id="fyX" rows="7" style="width:100%;font-size:18px;padding:10px;border-radius:12px;border:2px solid var(--line);line-height:1.6" placeholder="' + U.t('এখানে এমনভাবে লেখো যেন ছোট ভাই/বোনকে বোঝাচ্ছ…', 'Write here as if explaining to a younger brother or sister…') + '"></textarea><div class="box" id="fyH" style="font-size:17px;line-height:1.8"></div><div class="box" id="fyC"></div>';
    const X = root.querySelector('#fyX'); X.value = st.text;
    const sel = U.el('select', { style: 'font-size:18px;padding:6px;border-radius:10px' }); TOP.forEach(t => sel.append(U.el('option', { value: t }, t))); sel.value = st.topic; sel.onchange = () => { st.topic = sel.value; U.store.set('feyn', st); Snd.play('click'); };
    root.querySelector('#fyT').append(U.el('b', {}, '১. বিষয়:'), sel, U.btn('🔊 পড়ে শোনাও', () => U.say(X.value || 'আগে কিছু লেখো')));
    function check() { const t = X.value; st.text = t; U.store.set('feyn', st);
      const sents = t.split(/(?<=[।?!\.\n])/).filter(s => s.trim()); const words = t.split(/\s+/).filter(Boolean); let jar = 0, longS = 0;
      const html = sents.map(s => { const wc = s.split(/\s+/).filter(Boolean).length; let h = U.esc(s); JARGON.forEach(j => { const re = new RegExp(j, 'gi'); if (re.test(h)) { jar++; h = h.replace(re, m => `<mark style="background:#ffe3e3;border-radius:4px">${m}</mark>`); } }); if (wc > 20) { longS++; return `<span style="border-bottom:3px wavy #fab005">${h}</span>`; } return h; }).join('');
      root.querySelector('#fyH').innerHTML = t.trim() ? `<div class="hint">২. তোমার ব্যাখ্যা — <mark style="background:#ffe3e3">লাল</mark> = কঠিন শব্দ (সহজ করে বোঝাও), <span style="border-bottom:3px wavy #fab005">ঢেউ</span> = ২০ শব্দের বেশি লম্বা বাক্য</div>${html}` : '<span class="hint">লিখতে শুরু করো…</span>';
      const hasEx = /যেমন|মনে করো|ধরো|মতো|উদাহরণ/.test(t), hasQ = /\?|কেন|কীভাবে/.test(t);
      const C = [[words.length >= 40, `অন্তত ৪০ শব্দ লিখেছো (${U.bn(words.length)})`], [hasEx, 'উদাহরণ বা তুলনা দিয়েছো (“যেমন”, “…এর মতো”)'], [jar <= 2, `কঠিন শব্দ ২টার বেশি নয় (এখন ${U.bn(jar)})`], [longS === 0, 'সব বাক্য ছোট আর পরিষ্কার'], [hasQ, '“কেন” বা “কীভাবে”-র উত্তর দিয়েছো']];
      const ok = C.filter(c => c[0]).length;
      root.querySelector('#fyC').innerHTML = `<b>৩. ফাঁক খোঁজার চেকলিস্ট (${U.bn(ok)}/৫)</b><ul style="list-style:none;padding:0">${C.map(([v, n]) => `<li style="transition:color .3s;color:${v ? '#2b8a3e' : 'var(--mute)'}">${v ? '✅' : '⬜'} ${n}</li>`).join('')}</ul><div style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><div style="height:100%;width:${ok * 20}%;background:#1c7ed6;transition:width .4s"></div></div><p class="hint">৪. যেখানে আটকে গিয়েছিলে, বই/শিক্ষকের কাছে ফিরে যাও — তারপর আবার আরও সহজ করে লেখো।</p>`;
      if (ok === 5 && !check.done) { check.done = true; U.win('চমৎকার ব্যাখ্যা! এবার কাউকে শুনিয়ে দাও।'); } }
    let tm; X.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { check(); Snd.play('tick'); }, 300); };
    check();
    return () => clearTimeout(tm);
  }
});
