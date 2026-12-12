// প্রবাদ-প্রবচন (歇后语/谚语-এর মতো) — অর্থ মেলাও, প্রবাদ পূর্ণ করো, ইংরেজি সমতুল্য
Lab.register({
  id: 'proverbs', order: 940, name: 'প্রবাদ-প্রবচন', en: 'Bangla proverbs', zh: '谚语', cat: 'bangla', grades: [4, 5, 6, 7, 8, 9, 10],
  desc: 'অর্থ মেলাও, বাকিটা পূর্ণ করো, ইংরেজি জোড়া খোঁজো', descEn: 'Match meanings, finish the proverb, find the English pair',
  icon: '<svg viewBox="0 0 64 64"><path d="M8 10h48v34H30l-12 10v-10H8z" fill="#f3f0ff" stroke="#7048e8" stroke-width="3" stroke-linejoin="round"/><text x="32" y="33" text-anchor="middle" font-size="16" font-weight="900" fill="#7048e8">প্র</text></svg>',
  help: '<p><b>কী শিখবে:</b> প্রবাদ হলো মানুষের অভিজ্ঞতা থেকে আসা ছোট জ্ঞানের কথা। পরীক্ষায় “প্রবাদের অর্থ লেখো” আসে, আর লেখায় এগুলো ভাষাকে সুন্দর করে।</p><ul><li><b>অর্থ মেলাও:</b> প্রবাদ দেখে সঠিক অর্থ বাছো।</li><li><b>পূর্ণ করো:</b> প্রবাদের প্রথম অংশ দেখে বাকিটা বাছো।</li><li><b>ইংরেজি জোড়া:</b> কাছাকাছি অর্থের ইংরেজি প্রবাদ খোঁজো (সব প্রবাদের হুবহু ইংরেজি নেই)।</li><li>প্রতিটা উত্তরের পরে অর্থ আর একটা ছোট উদাহরণ দেখাবে।</li></ul>',
  helpEn: '<p>Proverbs are short sayings that carry people’s experience. Bangla exams often ask for their meanings, and they make writing richer.</p><ul><li><b>Match meaning:</b> pick the right meaning for a proverb.</li><li><b>Complete it:</b> see the first half and pick the rest.</li><li><b>English pair:</b> find the English proverb with a similar meaning (not every proverb has an exact match).</li></ul>',
  mount(root, U) {
    const t = U.t;
    // [প্রথম অংশ, শেষ অংশ, বাংলা অর্থ, ইংরেজি অর্থ, ইংরেজি সমতুল্য প্রবাদ (না থাকলে '')]
    const PV = [
      ['যত গর্জে', 'তত বর্ষে না', 'যে বেশি হম্বিতম্বি করে, সে কাজে ততটা করে না', 'Those who threaten loudly often do little', 'Barking dogs seldom bite'],
      ['অল্প বিদ্যা', 'ভয়ংকরী', 'অল্প জেনে বেশি জানার ভান করা বিপজ্জনক', 'Half-knowledge used with confidence is dangerous', 'A little learning is a dangerous thing'],
      ['দশের লাঠি', 'একের বোঝা', 'অনেকে মিলে করলে কঠিন কাজও সহজ হয়', 'Shared work becomes light', 'Many hands make light work'],
      ['যেমন কর্ম', 'তেমন ফল', 'যে যেমন কাজ করে, সে তেমন ফল পায়', 'You get the result of what you do', 'As you sow, so shall you reap'],
      ['নাচতে না জানলে', 'উঠান বাঁকা', 'নিজের অক্ষমতা ঢাকতে অন্যের দোষ দেওয়া', 'Blaming others to hide one’s own lack of skill', 'A bad workman blames his tools'],
      ['অতি লোভে', 'তাঁতি নষ্ট', 'বেশি লোভ করলে সবকিছু হারাতে হয়', 'Too much greed ruins everything', 'Grasp all, lose all'],
      ['গাছে কাঁঠাল', 'গোঁফে তেল', 'কিছু পাওয়ার আগেই তা নিয়ে আয়োজন শুরু করা', 'Preparing to enjoy something before you have it', 'Don’t count your chickens before they hatch'],
      ['ঘরপোড়া গরু', 'সিঁদুরে মেঘ দেখলে ডরায়', 'একবার বিপদে পড়লে মানুষ এরপর সামান্য লক্ষণেই ভয় পায়', 'After one disaster, even small signs cause fear', 'Once bitten, twice shy'],
      ['বিনা মেঘে', 'বজ্রপাত', 'হঠাৎ অপ্রত্যাশিত বিপদ', 'A sudden, unexpected calamity', 'A bolt from the blue'],
      ['সময়ের এক ফোঁড়', 'অসময়ের দশ ফোঁড়', 'সময়মতো কাজ করলে পরে অনেক বেশি পরিশ্রম বাঁচে', 'Acting on time saves much more work later', 'A stitch in time saves nine'],
      ['দূরের ঢোল', 'শুনতে ভালো', 'দূর থেকে সবকিছুই সুন্দর মনে হয়', 'Things seem nicer from far away', 'Distance lends enchantment to the view'],
      ['এক মাঘে', 'শীত যায় না', 'একবার রেহাই পেলেই বিপদ চিরদিনের জন্য কাটে না', 'Escaping once doesn’t mean trouble is gone for good', ''],
      ['চোরের মায়ের', 'বড় গলা', 'দোষী লোকই বেশি জোর গলায় কথা বলে', 'The guilty often shout the loudest', ''],
      ['কানা ছেলের নাম', 'পদ্মলোচন', 'নামের সাথে গুণের কোনো মিল নেই', 'A name that doesn’t match the reality', ''],
      ['নুন আনতে', 'পান্তা ফুরায়', 'চরম অভাব — একটা জোগাড় হলে আরেকটা শেষ', 'Extreme poverty — never enough of anything', ''],
      ['ধরি মাছ', 'না ছুঁই পানি', 'কোনো দায় না নিয়ে কৌশলে কাজ হাসিল করা', 'Getting what you want while avoiding any blame', ''],
      ['ঠেলার নাম', 'বাবাজি', 'চাপে পড়লে মানুষ বাধ্য হয়ে কাজ করে', 'Under pressure, people finally do the work', ''],
      ['একতাই', 'বল', 'মিলেমিশে থাকলে শক্তি বাড়ে', 'Unity makes us strong', 'Unity is strength']
    ];
    let mode = 'mean', cur = 0, score = 0, order = [];
    root.innerHTML = '<div id="pvM"></div><div class="box" id="pvQ" style="font-size:24px;text-align:center;min-height:70px"></div><div id="pvO" style="display:grid;gap:8px"></div><div class="box" id="pvE" hidden></div><div class="row" id="pvB" style="justify-content:center"></div><p class="hint" id="pvS" style="text-align:center"></p>';
    root.querySelector('#pvM').append(U.seg([['mean', t('অর্থ মেলাও', 'Match meaning')], ['fill', t('পূর্ণ করো', 'Complete it')], ['eng', t('ইংরেজি জোড়া', 'English pair')]], 'mean', v => { mode = v; deal(); }));
    function deal() { order = U.shuffle(PV.map((_, i) => i).filter(i => mode !== 'eng' || PV[i][4])); cur = 0; next(); }
    function next() {
      const i = order[cur % order.length], p = PV[i], pool = PV.filter((_, k) => k !== i && (mode !== 'eng' || PV[k][4]));
      const key = mode === 'mean' ? (U.lang === 'en' ? 3 : 2) : mode === 'fill' ? 1 : 4;
      const opts = U.shuffle([p].concat(U.shuffle(pool).slice(0, 3)));
      root.querySelector('#pvQ').innerHTML = mode === 'fill' ? `<b>${p[0]}</b> … ?` : `<b>${p[0]} ${p[1]}</b>`;
      root.querySelector('#pvO').innerHTML = opts.map(o => `<button class="btn" data-a="${o === p ? 1 : 0}" style="text-align:left;font-size:17px;white-space:normal">${o[key]}</button>`).join('');
      root.querySelector('#pvE').hidden = true; Snd.play('whoosh');
    }
    root.querySelector('#pvO').addEventListener('click', e => {
      const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const p = PV[order[cur % order.length]];
      if (b.dataset.a === '1') {
        score++; b.classList.add('pri'); root.querySelectorAll('#pvO button').forEach(x => x.disabled = true); U.good();
        const E = root.querySelector('#pvE'); E.hidden = false;
        E.innerHTML = `<b style="font-size:20px">${p[0]} ${p[1]}</b><br>${t('অর্থ', 'Meaning')}: ${t(p[2], p[3])}${p[4] ? `<br>${t('কাছাকাছি ইংরেজি প্রবাদ', 'Similar English proverb')}: <i>${p[4]}</i>` : ''}`;
        root.querySelector('#pvS').innerHTML = t(`সঠিক: ${U.bn(score)}`, `Correct: ${score}`);
      } else { b.style.opacity = .4; b.disabled = true; U.bad(); }
    });
    root.querySelector('#pvB').append(U.btn(t('পরেরটা ➜', 'Next ➜'), () => { cur++; next(); }, 'pri'), U.btn(t('🔊 শোনো', '🔊 Listen'), () => { const p = PV[order[cur % order.length]]; U.say(p[0] + ' ' + p[1], 'bn'); }));
    deal();
  }
});
