// ঝটপট মুখে অঙ্ক + দুজনের লড়াই (快速口算 / 口算挑战 / 数学对战)
Lab.register({
  id: 'mental-math', order: 14, name: 'ঝটপট অঙ্ক ও লড়াই', en: 'Quick maths & duel', zh: '口算挑战·数学对战', cat: 'operation', grades: [1, 2, 3, 4, 5, 6],
  desc: '৬০ সেকেন্ডে কতগুলো? অথবা এক ফোনে দুজনের লড়াই', descEn: 'How many in 60 seconds? Or a two-player duel on one phone',
  icon: '<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="24" fill="#fff" stroke="#d6336c" stroke-width="4"/><path d="M32 34V18" stroke="#1d2340" stroke-width="4" stroke-linecap="round"/><path d="M32 34l10 6" stroke="#e03131" stroke-width="4" stroke-linecap="round"/><path d="M26 6h12" stroke="#d6336c" stroke-width="5" stroke-linecap="round"/><text x="32" y="54" text-anchor="middle" font-size="9" font-weight="900" fill="#d6336c">7×8</text></svg>',
  help: '<p><b>কী শিখবে:</b> মুখে দ্রুত হিসাব — যোগ, বিয়োগ, নামতা। প্রতিদিন ৫ মিনিট চর্চায় অনেক উন্নতি হয়।</p><ul><li><b>একা:</b> ৬০ সেকেন্ডে যত বেশি পারো। তোমার সেরা স্কোর মনে রাখা হবে (শুধু এই ডিভাইসে)।</li><li><b>দুজনের লড়াই:</b> ফোন টেবিলে রাখো, দুজন দুই দিকে বসো। একই প্রশ্ন দুজনের কাছে — যে আগে ঠিক উত্তরে চাপবে সে পয়েন্ট পাবে। ভুল চাপলে ১ পয়েন্ট কাটা!</li><li>কৌশল: ৯ যোগ করতে ১০ যোগ করে ১ বাদ দাও; ৫ দিয়ে গুণ করতে ১০ দিয়ে গুণ করে অর্ধেক করো।</li></ul>',
  helpEn: '<p>Fast mental arithmetic — adding, subtracting, times tables. Five minutes a day makes a big difference.</p><ul><li><b>Solo:</b> as many as you can in 60 seconds. Your best score is remembered (on this device only).</li><li><b>Duel:</b> put the phone flat between two players. Both see the same question — first correct tap scores. A wrong tap loses a point!</li><li>Tips: to add 9, add 10 and take 1; to multiply by 5, multiply by 10 and halve.</li></ul>',
  mount(root, U) {
    const t = U.t; let lvl = 'a20', mode = 'solo', q, timer, left = 60, sc = [0, 0], buf = '', lock = false;
    root.innerHTML = '<div id="mmM"></div><div id="mmL"></div><div id="mmA"></div>';
    root.querySelector('#mmM').append(U.seg([['solo', t('⏱ একা ৬০ সেকেন্ড', '⏱ Solo 60 s')], ['duel', t('⚔️ দুজনের লড়াই', '⚔️ Two-player duel')]], 'solo', v => { mode = v; stop(); idle(); }));
    root.querySelector('#mmL').append(U.seg([['a20', t('২০-এর মধ্যে ±', '± within 20')], ['a100', t('১০০-এর মধ্যে ±', '± within 100')], ['mul', t('নামতা ×', 'Times ×')], ['div', t('ভাগ ÷', 'Divide ÷')], ['mix', t('মিশ্র', 'Mixed')]], 'a20', v => { lvl = v; stop(); idle(); }));
    const A = root.querySelector('#mmA');
    function gen() {
      const L = lvl === 'mix' ? ['a20', 'a100', 'mul', 'div'][U.rand(0, 3)] : lvl; let a, b, op, ans;
      if (L === 'a20' || L === 'a100') { const m = L === 'a20' ? 20 : 100; a = U.rand(1, m); b = U.rand(1, m); if (Math.random() < .5) { op = '+'; if (a + b > m) b = U.rand(1, m - a || 1); ans = a + b; } else { op = '−'; if (b > a) [a, b] = [b, a]; ans = a - b; } }
      else if (L === 'mul') { a = U.rand(2, 10); b = U.rand(2, 10); op = '×'; ans = a * b; }
      else { b = U.rand(2, 10); ans = U.rand(1, 10); a = b * ans; op = '÷'; }
      const opts = new Set([ans]); while (opts.size < 4) { const d = ans + U.rand(-5, 5) || ans + 6; if (d >= 0) opts.add(d); }
      return { s: `${U.bn(a)} ${op} ${U.bn(b)}`, ans, opts: U.shuffle([...opts]) };
    }
    const stop = () => { clearInterval(timer); timer = 0; };
    function idle() {
      const best = U.store.get('mm_best_' + lvl, 0);
      A.innerHTML = `<div class="box" style="text-align:center;font-size:20px">${mode === 'solo' ? t(`৬০ সেকেন্ডে যত বেশি পারো! সেরা: <b>${U.bn(best)}</b>`, `As many as you can in 60 s! Best: <b>${best}</b>`) : t('ফোনটা দুজনের মাঝে সমান করে রাখো। ওপরের জনের প্রশ্ন উল্টো দেখাবে।', 'Lay the phone flat between you. The top player’s side is upside down.')}</div>`;
      A.append(U.btn(t('▶ শুরু', '▶ Start'), mode === 'solo' ? solo : duel, 'pri'));
    }
    function solo() {
      sc = [0, 0]; left = 60; buf = ''; q = gen();
      A.innerHTML = '<div class="box" style="text-align:center"><div id="mmT" style="font-size:18px"></div><div class="big" id="mmQ"></div><div style="font-size:30px;font-weight:800;min-height:40px" id="mmD"></div></div><div class="keypad" id="mmK" style="max-width:360px;margin:auto"></div>';
      const K = A.querySelector('#mmK'); K.innerHTML = [7, 8, 9, 4, 5, 6, 1, 2, 3, 'C', 0, 'OK'].map(k => `<button class="btn ${k === 'OK' ? 'pri' : ''}" data-k="${k}">${k === 'C' ? '⌫' : k === 'OK' ? '✓' : U.bn(k)}</button>`).join('');
      const show = () => { A.querySelector('#mmQ').textContent = q.s + ' = ?'; A.querySelector('#mmD').textContent = U.bn(buf); A.querySelector('#mmT').innerHTML = `⏱ <b>${U.bn(left)}</b> · ${t('সঠিক', 'Correct')}: <b>${U.bn(sc[0])}</b>`; };
      K.onclick = e => { const b = e.target.closest('[data-k]'); if (!b || !timer) return; const k = b.dataset.k; if (k === 'C') buf = buf.slice(0, -1); else if (k === 'OK') { if (+buf === q.ans) { sc[0]++; Snd.play('good'); } else { Snd.play('bad'); U.toast(`${q.s} = ${U.bn(q.ans)}`, 'bad'); } buf = ''; q = gen(); } else if (buf.length < 3) { buf += k; Snd.play('tick'); if (+buf === q.ans) { sc[0]++; Snd.play('good'); buf = ''; q = gen(); } } show(); };
      stop(); timer = setInterval(() => { if (!A.isConnected) return stop(); left--; if (left <= 0) { stop(); const best = U.store.get('mm_best_' + lvl, 0); if (sc[0] > best) U.store.set('mm_best_' + lvl, sc[0]); U.win(sc[0] > best ? t(`নতুন রেকর্ড: ${U.bn(sc[0])}! 🏆`, `New record: ${sc[0]}! 🏆`) : t(`সময় শেষ! ${U.bn(sc[0])}টা ঠিক`, `Time! ${sc[0]} correct`)); idle(); } else show(); }, 1000); show();
    }
    function duel() {
      sc = [0, 0]; lock = false; q = gen();
      A.innerHTML = `<div class="duel"><div class="half top" data-p="1"></div><div class="mid" id="mmS"></div><div class="half" data-p="0"></div></div>`;
      const H = [...A.querySelectorAll('.half')];
      const render = () => { H.forEach(h => { h.innerHTML = `<div class="dq">${q.s} = ?</div><div class="dopts">${q.opts.map(o => `<button data-o="${o}">${U.bn(o)}</button>`).join('')}</div>`; }); A.querySelector('#mmS').innerHTML = `<span style="color:#e03131">${t('লাল', 'Red')} ${U.bn(sc[1])}</span> · ${U.bn(10)} ${t('পয়েন্টে জয়', 'to win')} · <span style="color:#1c7ed6">${t('নীল', 'Blue')} ${U.bn(sc[0])}</span>`; };
      A.querySelector('.duel').addEventListener('pointerdown', e => {
        const b = e.target.closest('[data-o]'); if (!b || lock) return; const p = +b.closest('.half').dataset.p;
        if (+b.dataset.o === q.ans) { sc[p]++; lock = true; b.classList.add('ok'); Snd.play('good'); if (sc[p] >= 10) { render(); U.win(p ? t('লাল জিতেছে! 🏆', 'Red wins! 🏆') : t('নীল জিতেছে! 🏆', 'Blue wins! 🏆')); setTimeout(() => A.isConnected && idle(), 1800); return; } setTimeout(() => { if (!A.isConnected) return; q = gen(); lock = false; render(); }, 700); }
        else { sc[p] = Math.max(0, sc[p] - 1); b.classList.add('no'); Snd.play('bad'); setTimeout(render, 300); }
      });
      render();
    }
    idle();
  }
});
