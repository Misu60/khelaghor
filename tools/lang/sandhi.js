// সন্ধি জোড়া লাগাও — স্বরসন্ধি, ব্যঞ্জনসন্ধি, বিসর্গসন্ধি
Lab.register({
  id: 'sandhi', order: 960, name: 'সন্ধির কারখানা', en: 'Bangla sandhi factory', zh: '孟加拉语连音', cat: 'bangla', grades: [5, 6, 7, 8, 9, 10],
  desc: 'দুই শব্দ জোড়া লাগাও, নিয়ম দেখো', descEn: 'Join two Bangla words and see the rule',
  icon: '<svg viewBox="0 0 64 64"><rect x="2" y="20" width="24" height="24" rx="6" fill="#d0bfff"/><rect x="38" y="20" width="24" height="24" rx="6" fill="#d0bfff"/><text x="14" y="38" text-anchor="middle" font-size="14" font-weight="800">অ</text><text x="50" y="38" text-anchor="middle" font-size="14" font-weight="800">আ</text><text x="32" y="38" text-anchor="middle" font-size="18" font-weight="800" fill="#7048e8">+</text></svg>',
  help: '<p><b>কী শিখবে:</b> পাশাপাশি দুটো ধ্বনি মিলে যখন বদলে যায়, তাকে <b>সন্ধি</b> বলে। যেমন বিদ্যা + আলয় = বিদ্যালয় (আ + আ = আ)।</p><ul><li><b>স্বরসন্ধি:</b> স্বর + স্বর</li><li><b>ব্যঞ্জনসন্ধি:</b> ব্যঞ্জন + স্বর বা ব্যঞ্জন</li><li><b>বিসর্গসন্ধি:</b> বিসর্গ (ঃ) + স্বর বা ব্যঞ্জন</li></ul><p><b>খেলা:</b> দুই অংশ দেখে সঠিক জোড়া শব্দ বাছো — অ্যানিমেশনে দেখবে কোন ধ্বনি মিলে কী হলো। <b>উল্টো খেলা:</b> জোড়া শব্দ দেখে ভাঙো (সন্ধিবিচ্ছেদ)।</p>',
  helpEn: '<p><b>Sandhi</b> is when two sounds meet and change as words join, e.g. বিদ্যা + আলয় = বিদ্যালয় (ā + ā = ā). Types: vowel sandhi (vowel + vowel), consonant sandhi, and visarga sandhi (ঃ + sound). Pick the correct joined word and watch the animation of which sounds merge; in reverse mode, split a word into its parts.</p>',
  mount(root, U) {
    const t = U.t;
    // [প্রথম, দ্বিতীয়, ফল, নিয়ম, ধরন, ভুল বিকল্প]
    const W = [
      ['বিদ্যা', 'আলয়', 'বিদ্যালয়', 'আ + আ = আ', 'স্বর', ['বিদ্যাআলয়', 'বিদ্যেলয়']], ['হিম', 'আলয়', 'হিমালয়', 'অ + আ = আ', 'স্বর', ['হিমআলয়', 'হিমেলয়']], ['রবি', 'ইন্দ্র', 'রবীন্দ্র', 'ই + ই = ঈ', 'স্বর', ['রবিন্দ্র', 'রবেন্দ্র']],
      ['নর', 'ইন্দ্র', 'নরেন্দ্র', 'অ + ই = এ', 'স্বর', ['নরিন্দ্র', 'নরৈন্দ্র']], ['মহা', 'ঈশ', 'মহেশ', 'আ + ঈ = এ', 'স্বর', ['মহাঈশ', 'মহীশ']], ['সূর্য', 'উদয়', 'সূর্যোদয়', 'অ + উ = ও', 'স্বর', ['সূর্যুদয়', 'সূর্যাদয়']],
      ['মহা', 'উৎসব', 'মহোৎসব', 'আ + উ = ও', 'স্বর', ['মহাউৎসব', 'মহুৎসব']], ['যথা', 'ইষ্ট', 'যথেষ্ট', 'আ + ই = এ', 'স্বর', ['যথিষ্ট', 'যথাইষ্ট']], ['এক', 'এক', 'একৈক', 'অ + এ = ঐ', 'স্বর', ['একেক', 'একাক']],
      ['বন', 'ঔষধি', 'বনৌষধি', 'অ + ঔ = ঔ', 'স্বর', ['বনোষধি', 'বনাষধি']], ['ইতি', 'আদি', 'ইত্যাদি', 'ই + আ = য-ফলা + আ', 'স্বর', ['ইতাদি', 'ইতিআদি']], ['সু', 'আগত', 'স্বাগত', 'উ + আ = ব-ফলা + আ', 'স্বর', ['সুআগত', 'সাগত']],
      ['অনু', 'এষণ', 'অন্বেষণ', 'উ + এ = ব-ফলা + এ', 'স্বর', ['অনেষণ', 'অনুষণ']], ['নৌ', 'ইক', 'নাবিক', 'ঔ + ই = আবি', 'স্বর', ['নৌইক', 'নৈক']],
      ['দিক', 'অন্ত', 'দিগন্ত', 'ক + অ = গ (ক্ → গ্)', 'ব্যঞ্জন', ['দিকন্ত', 'দিঘন্ত']], ['উৎ', 'লাস', 'উল্লাস', 'ৎ + ল = ল্ল', 'ব্যঞ্জন', ['উৎলাস', 'উচ্ছাস']], ['বাক', 'দান', 'বাগ্দান', 'ক + দ = গ্দ', 'ব্যঞ্জন', ['বাকদান', 'বাগান']], ['সম্', 'চয়', 'সঞ্চয়', 'ম্ + চ = ঞ্চ', 'ব্যঞ্জন', ['সমচয়', 'সংচয়']],
      ['মনঃ', 'যোগ', 'মনোযোগ', 'অঃ + য = ও', 'বিসর্গ', ['মনযোগ', 'মনঃযোগ']], ['নিঃ', 'রোগ', 'নীরোগ', 'ইঃ + র = ঈ (র আগে বিসর্গ লোপ, আগের স্বর দীর্ঘ)', 'বিসর্গ', ['নিরোগ', 'নির্রোগ']], ['দুঃ', 'গতি', 'দুর্গতি', 'উঃ + গ = র্গ', 'বিসর্গ', ['দুগতি', 'দুঃগতি']], ['নিঃ', 'আশা', 'নিরাশা', 'ইঃ + আ = রা', 'বিসর্গ', ['নিআশা', 'নীশা']]
    ];
    let mode = 'join', order = U.shuffle(W.map((_, i) => i)), k = 0, score = 0;
    root.innerHTML = '<div class="row" id="snM"></div><div id="snB"></div>';
    function play() { const B = root.querySelector('#snB'); if (!B || !B.isConnected) return; if (k >= order.length) { B.innerHTML = `<div class="box" style="text-align:center;font-size:24px">${U.bn(score)}/${U.bn(order.length)}</div>`; B.append(U.btn(t('আবার', 'Again'), () => { order = U.shuffle(W.map((_, i) => i)); k = score = 0; play(); }, 'pri')); if (score >= order.length - 2) U.win(); return; }
      const w = W[order[k]], join = mode === 'join';
      const opts = join ? U.shuffle([w[2]].concat(w[5])) : U.shuffle([w[0] + ' + ' + w[1]].concat(W.filter(x => x !== w).slice(0, 40).sort(() => Math.random() - .5).slice(0, 2).map(x => x[0] + ' + ' + w[1])));
      B.innerHTML = `<div class="box" style="text-align:center"><div class="hint">${U.bn(k + 1)}/${U.bn(order.length)} · ${w[4]}${t('সন্ধি', ' sandhi')}</div><div id="snV" style="font-size:40px;font-weight:800;margin:14px 0">${join ? `<span class="sa">${w[0]}</span> <span style="color:#7048e8">+</span> <span class="sb">${w[1]}</span> = ?` : `${w[2]} = ? + ?`}</div><div class="row" style="justify-content:center" id="snO"></div><div id="snX"></div></div>`;
      opts.forEach(o => B.querySelector('#snO').append(U.btn(o, () => { if (!B.isConnected) return; const ok = join ? o === w[2] : o === w[0] + ' + ' + w[1]; B.querySelectorAll('#snO button').forEach(x => x.disabled = true);
        if (ok) { score++; U.good(); } else U.bad(t('সঠিক: ', 'Answer: ') + (join ? w[2] : w[0] + ' + ' + w[1]));
        const V = B.querySelector('#snV'); V.innerHTML = `<span style="display:inline-block;animation:pop .5s">${w[0]}</span> <span style="color:#7048e8">+</span> <span style="display:inline-block;animation:pop .5s .15s both">${w[1]}</span> <span style="color:#7048e8">→</span> <span style="display:inline-block;color:#2b8a3e;animation:pop .6s .4s both">${w[2]}</span>`;
        B.querySelector('#snX').innerHTML = `<p class="formula" style="font-size:22px">${w[3]}</p>`; B.querySelector('#snX').append(U.btn(t('পরেরটা ▶', 'Next ▶'), () => { k++; play(); }, 'pri')); Snd.play('magic'); }))); }
    root.querySelector('#snM').append(U.seg([['join', t('🔗 জোড়া লাগাও', '🔗 Join')], ['split', t('✂️ ভাঙো (সন্ধিবিচ্ছেদ)', '✂️ Split')]], mode, m => { mode = m; order = U.shuffle(W.map((_, i) => i)); k = score = 0; Snd.play('whoosh'); play(); }));
    play();
  }
});
