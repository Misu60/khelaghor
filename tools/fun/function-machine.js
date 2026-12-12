// রহস্যময় রোবট — ফাংশন মেশিন (神秘机器人)
Lab.register({
  id: 'function-machine', order: 80, name: 'রহস্যময় নিয়ম-রোবট', en: 'Mystery rule robot', zh: '神秘机器人', cat: 'algebra', grades: [3, 4, 5, 6, 7, 8, 9],
  desc: 'রোবটে সংখ্যা দাও, ফল দেখে গোপন নিয়ম ধরো', descEn: 'Feed the robot numbers and crack its secret rule',
  icon: '<svg viewBox="0 0 64 64"><rect x="14" y="16" width="36" height="34" rx="6" fill="#d0bfff" stroke="#5f3dc4" stroke-width="3"/><circle cx="25" cy="30" r="4" fill="#1d2340"/><circle cx="39" cy="30" r="4" fill="#1d2340"/><path d="M24 41h16" stroke="#1d2340" stroke-width="3"/><path d="M32 16V8" stroke="#5f3dc4" stroke-width="3"/><circle cx="32" cy="6" r="3" fill="#e03131"/><path d="M2 33h12M50 33h12" stroke="#e8590c" stroke-width="3"/><text x="32" y="62" text-anchor="middle" font-size="10" font-weight="900" fill="#5f3dc4">?</text></svg>',
  help: '<p><b>কী শিখবে:</b> বীজগণিতের “ফাংশন” — একটা নিয়ম যা প্রতিটা ইনপুটকে একটা আউটপুটে বদলায়, যেমন x → ২x + ১।</p><ul><li>নিজের পছন্দের সংখ্যা রোবটে দাও, কী বের হয় দেখো। ফলগুলো তালিকায় জমবে।</li><li>নিয়ম ধরতে পারলে “পরীক্ষা” প্রশ্নের উত্তর দাও।</li><li>কৌশল: ০, ১, ২ দিয়ে শুরু করো। ০ দিলে যোগের অংশটা বোঝা যায়; ১ বাড়ালে ফল কত বাড়ে, সেটা গুণের অংশ!</li><li>বিজ্ঞানীরাও এভাবেই কাজ করেন — পরীক্ষা করে প্রকৃতির নিয়ম খোঁজেন।</li></ul>',
  helpEn: '<p>A <b>function</b> is a rule that turns each input into an output, like x → 2x + 1.</p><ul><li>Feed the robot any number and watch what comes out. Results collect in the table.</li><li>When you think you know the rule, answer the test question.</li><li>Tip: try 0, 1, 2 first. Input 0 reveals the “add” part; how much the output grows when input grows by 1 is the “multiply” part!</li><li>Scientists work the same way — experiment to find nature’s rules.</li></ul>',
  mount(root, U) {
    const t = U.t; let lvl = 1, f, rule, log = [], ask, solved = 0, busy = 0;
    root.innerHTML = '<div id="fmL"></div><div class="col2"><svg class="fig" viewBox="0 0 400 230" id="fm"></svg><div class="box"><table class="fmT" id="fmT"></table></div></div><div id="fmI"></div><div class="box" id="fmQ" style="font-size:19px"></div><div class="row" id="fmB"></div>';
    const svg = root.querySelector('#fm');
    root.querySelector('#fmL').append(U.seg([[1, t('এক ধাপ', 'One step')], [2, t('দুই ধাপ', 'Two steps')], [3, t('বর্গ', 'Squares')]], 1, v => { lvl = +v; newRule(); }));
    function newRule() {
      const a = U.rand(2, 9), b = U.rand(1, 9), k = U.rand(0, 2);
      if (lvl === 1) [f, rule] = k === 0 ? [x => x + b, `x + ${b}`] : k === 1 ? [x => x * a, `${a}x`] : [x => x + 10 * b, `x + ${10 * b}`];
      else if (lvl === 2) [f, rule] = k === 0 ? [x => a * x + b, `${a}x + ${b}`] : k === 1 ? [x => a * x - b, `${a}x − ${b}`] : [x => (x + b) * a, `(x + ${b}) × ${a}`];
      else [f, rule] = k === 0 ? [x => x * x, 'x²'] : k === 1 ? [x => x * x + b, `x² + ${b}`] : [x => x * (x + 1), 'x(x + 1)'];
      log = []; ask = U.rand(11, 20); draw('?', '?'); table(); quiz();
    }
    function draw(i, o, blink) {
      svg.innerHTML = `<rect x="130" y="40" width="140" height="130" rx="18" fill="#d0bfff" stroke="#5f3dc4" stroke-width="4"/><circle cx="175" cy="90" r="14" fill="#fff"/><circle cx="225" cy="90" r="14" fill="#fff"/><circle cx="175" cy="90" r="6" fill="#1d2340"/><circle cx="225" cy="90" r="6" fill="#1d2340"/><path d="M170 135q30 ${blink ? 20 : 8} 60 0" stroke="#1d2340" stroke-width="5" fill="none"/><path d="M200 40V18" stroke="#5f3dc4" stroke-width="4"/><circle cx="200" cy="14" r="7" fill="${blink ? '#fab005' : '#e03131'}"/><path d="M30 105h100M270 105h100" stroke="#e8590c" stroke-width="6"/><path d="M118 95l12 10-12 10M358 95l12 10-12 10" fill="none" stroke="#e8590c" stroke-width="5"/><rect x="20" y="130" width="90" height="46" rx="10" fill="#fff4e6" stroke="#e8590c" stroke-width="2"/><text x="65" y="162" text-anchor="middle" font-size="24" font-weight="900">${i === '?' ? '?' : U.bn(i)}</text><rect x="290" y="130" width="90" height="46" rx="10" fill="#d3f9d8" stroke="#2f9e44" stroke-width="2"/><text x="335" y="162" text-anchor="middle" font-size="24" font-weight="900">${o === '?' ? '?' : U.bn(o)}</text><text x="65" y="200" text-anchor="middle" font-size="13" fill="var(--mute)">${t('ঢোকে', 'in')}</text><text x="335" y="200" text-anchor="middle" font-size="13" fill="var(--mute)">${t('বের হয়', 'out')}</text>`;
    }
    const table = () => root.querySelector('#fmT').innerHTML = `<tr><th>${t('ঢোকে', 'In')} x</th><th>${t('বের হয়', 'Out')}</th></tr>` + log.map(([i, o]) => `<tr><td>${U.bn(i)}</td><td>${U.bn(o)}</td></tr>`).join('');
    function feed(x) { const my = ++busy; draw(x, '?'); Snd.play('whoosh'); setTimeout(() => { if (my !== busy || !svg.isConnected) return; draw(x, '?', 1); Snd.play('magic'); }, 350); setTimeout(() => { if (my !== busy || !svg.isConnected) return; const o = f(x); draw(x, o); Snd.play('pop'); if (!log.some(r => r[0] === x)) { log.push([x, o]); log.sort((p, q) => p[0] - q[0]); } table(); }, 800); }
    const I = root.querySelector('#fmI'), form = U.el('form', { class: 'ask' }); form.innerHTML = `<span>${t('রোবটকে দাও:', 'Feed the robot:')}</span><input inputmode="numeric" style="width:90px"><button class="btn">${t('ঢোকাও ▶', 'Feed ▶')}</button>`;
    form.onsubmit = e => { e.preventDefault(); const v = parseInt(form.querySelector('input').value.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d))); if (isNaN(v) || Math.abs(v) > 999) return; feed(v); form.querySelector('input').value = ''; };
    I.append(form, ...[0, 1, 2, 5, 10].map(v => U.btn(U.bn(v), () => feed(v))));
    function quiz() { const Q = root.querySelector('#fmQ'); Q.innerHTML = ''; U.ask(Q, t(`পরীক্ষা: ${U.bn(ask)} দিলে কী বের হবে?`, `Test: what comes out for ${ask}?`), f(ask), () => { solved++; Q.innerHTML = `<b style="color:#2f9e44">${t('নিয়মটা ছিল', 'The rule was')}: x → ${rule.replace(/\d+/g, d => U.bn(+d))}</b> · ${t('সমাধান', 'Solved')}: ${U.bn(solved)}`; U.win(); }); }
    root.querySelector('#fmB').append(U.btn(t('নতুন রোবট', 'New robot'), newRule, 'pri'), U.btn(t('নিয়ম দেখাও', 'Reveal rule'), () => U.toast('x → ' + rule.replace(/\d+/g, d => U.bn(+d)), 'good')));
    newRule();
  }
});
