/*
 * binary-adder.js — সার্কিটের ভেতরে বাইনারি: ট্রানজিস্টর থেকে কম্পিউটারের যোগ
 *  ১) ট্রানজিস্টর = বিদ্যুতে চলা সুইচ (চালু = ১, বন্ধ = ০)
 *  ২) দুটো সুইচ পাশাপাশি/পরপর = OR / AND গেট
 *  ৩) ৪-বিটের যোগের সার্কিট: ক্যারি ধাপে ধাপে ডান থেকে বাঁয়ে যায় (তারে বিদ্যুৎ চলা দেখা যায়)
 *  ৪) লেখা → বাইনারি: যেকোনো অক্ষর (বাংলাও) কম্পিউটারে কোন ০-১ হয় (UTF-8)
 */
(function () {
  Lab.register({
    id: 'binary-adder', order: 2, name: 'সার্কিটে বাইনারি যোগ', en: 'Binary inside a circuit', zh: '电路里的二进制', cat: 'electronics', grades: [6, 7, 8, 9, 10, 11, 12],
    icon: '<svg viewBox="0 0 64 64"><rect x="6" y="14" width="52" height="36" rx="6" fill="#1d2340"/><path d="M14 26h10v12h10V26h10v12h8" stroke="#ffd43b" stroke-width="3" fill="none"/><text x="32" y="60" font-size="11" text-anchor="middle" fill="#e8590c" font-weight="700">1011</text></svg>',
    desc: 'ট্রানজিস্টর সুইচ থেকে গেট, তারপর ক্যারিসহ যোগের সার্কিট — কম্পিউটার ভেতরে কীভাবে যোগ করে', descEn: 'From transistor switches to gates to an adder with ripple carry — how a computer really adds',
    help: '<p>১) ট্রানজিস্টরে চাপ দিয়ে দেখো সুইচ কীভাবে চালু হয়। ২) নিচে A আর B-এর বিটগুলো চেপে সংখ্যা বানাও, তারপর “▶ যোগ করো” — ডান থেকে বাঁয়ে প্রতিটা যোগকারী (full adder) কাজ করে, ক্যারি পরের ঘরে যায়। হলুদ চলমান তার = বিদ্যুৎ (১)। ৩) শেষে যেকোনো অক্ষর লিখে দেখো সেটা কোন ০-১।</p>',
    helpEn: '<p>1) Tap the transistor to switch it. 2) Tap bits of A and B, then “▶ Add” — each full adder works right to left and passes its carry on. Moving yellow wires = current (1). 3) Type any character to see its 0s and 1s.</p>',
    mount(root, U) {
      const t = U.t, bn = n => U.bn ? U.bn(n) : n; let A = 11, B = 6, stage = 4, timer = 0, gate = true, g2 = [true, false];
      root.innerHTML = `<div class="ba">
        <h3>① ${t('ট্রানজিস্টর: বিদ্যুতে চলা সুইচ', 'Transistor: a switch run by electricity')}</h3>
        <div class="col2"><svg class="fig" viewBox="0 0 320 200" id="baT"></svg><div class="box"><p class="hint">${t('গেটে (G) সামান্য ভোল্টেজ দিলে উৎস (S) থেকে নিষ্কাশনে (D) বড় প্রবাহ চলে — যেন পানির কলের হাতল। চালু = ১, বন্ধ = ০। একটা মোবাইলের চিপে এমন সুইচ থাকে প্রায় ১,০০০ থেকে ২,০০০ কোটি, প্রতি সেকেন্ডে শত কোটিবার জ্বলে-নেভে।', 'A small voltage on the gate (G) lets a big current flow from source (S) to drain (D) — like a tap handle. On = 1, off = 0. A phone chip has roughly 10–20 billion of them, switching billions of times a second.')}</p><div id="baTB"></div></div></div>
        <h3>② ${t('দুটো সুইচে গেট', 'Two switches make a gate')}</h3>
        <div class="col2"><svg class="fig" viewBox="0 0 320 200" id="baG"></svg><div class="box"><p class="hint">${t('পরপর (সিরিজ) বসালে দুটোই চালু হলে তবেই বাতি জ্বলে = AND। পাশাপাশি (প্যারালাল) বসালে যেকোনো একটা চালু হলেই জ্বলে = OR। এমন গেট জুড়েই সব হিসাব হয়।', 'In series both must be on to light the bulb = AND. In parallel either one is enough = OR. All computing is built from gates like these.')}</p><div id="baGB" class="row"></div></div></div>
        <h3>③ ${t('৪-বিটের যোগের সার্কিট (রিপল ক্যারি অ্যাডার)', '4-bit adder circuit (ripple carry)')}</h3>
        <div class="row" id="baIn"></div>
        <svg class="fig baAdd" viewBox="0 0 660 380" id="baA"></svg>
        <div class="row" id="baCtl"></div><div class="kv" id="baO"></div>
        <p class="hint">${t('প্রতিটা যোগকারী বক্সের ভেতরে: যোগফল = a ⊕ b ⊕ c (XOR), ক্যারি = a·b + c·(a ⊕ b)। কম্পিউটারের CPU-তে ঠিক এমন ৬৪টা বক্স পাশাপাশি থাকে (৬৪-বিট), আর আধুনিক চিপে দ্রুত “ক্যারি-আগাম-দেখা” কৌশলে যোগ হয় এক ঘড়ির টিকেরও কম সময়ে।', 'Inside each adder: sum = a ⊕ b ⊕ c (XOR), carry = a·b + c·(a ⊕ b). A CPU has 64 of these side by side (64-bit), and modern chips use carry-lookahead tricks to add in under one clock tick.')}</p>
        <h3>④ ${t('লেখা → বাইনারি', 'Text → binary')}</h3>
        <div class="row"><input id="baTx" maxlength="12" value="${t('ক A ১', 'A b 1')}" style="font-size:20px;min-height:46px;border-radius:12px;border:2px solid var(--line);padding:4px 12px;background:var(--paper);max-width:100%"></div>
        <div id="baBits" class="baBits"></div>
        <p class="hint">${t('কিবোর্ডে চাপ দিলে প্রতিটা অক্ষর একটা সংখ্যা (ইউনিকোড) হয়, সেটা ০-১-এর বাইট হয়ে মেমরিতে ছোট ছোট ক্যাপাসিটরে চার্জ (১) বা চার্জহীন (০) হিসেবে থাকে, আর তারে বিদ্যুতের উঁচু-নিচু ভোল্টেজ হয়ে চলে। বাংলা অক্ষর ৩ বাইটের, ইংরেজি ১ বাইটের।', 'Each key becomes a number (Unicode), stored as bytes of 0s and 1s — tiny capacitors charged (1) or empty (0) in memory, and high/low voltages on wires. Bangla letters take 3 bytes in UTF-8, English 1.')}</p></div>`;
      const q = s => root.querySelector(s), S = (tag, a, p) => U.svg(tag, a, p);

      // ① ট্রানজিস্টর
      function drawT() { const s = q('#baT'); s.innerHTML = ''; const on = gate;
        S('rect', { x: 120, y: 60, width: 80, height: 80, rx: 10, fill: '#343a40' }, s); S('text', { x: 160, y: 106, 'text-anchor': 'middle', fill: '#fff', 'font-size': 14 }, s).textContent = 'MOSFET';
        S('path', { d: 'M20 100H120M200 100H300', class: 'baW' + (on ? ' on' : ''), fill: 'none' }, s); S('path', { d: 'M160 20V60', class: 'baW' + (on ? ' on' : ''), stroke: on ? '#e03131' : '#adb5bd' }, s);
        S('text', { x: 20, y: 90, 'font-size': 13, fill: 'var(--ink)' }, s).textContent = 'S'; S('text', { x: 290, y: 90, 'font-size': 13, fill: 'var(--ink)' }, s).textContent = 'D'; S('text', { x: 170, y: 30, 'font-size': 13, fill: 'var(--ink)' }, s).textContent = 'G';
        S('circle', { cx: 300, cy: 160, r: 16, fill: on ? '#ffd43b' : '#dee2e6', stroke: '#495057' }, s); S('text', { x: 160, y: 185, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: on ? '#2b8a3e' : '#c92a2a' }, s).textContent = on ? '1' : '0'; }
      const tb = U.btn('', () => { gate = !gate; tb.textContent = gate ? t('গেট: চালু (১) — চাপো বন্ধ করতে', 'Gate: ON (1) — tap to switch off') : t('গেট: বন্ধ (০) — চাপো চালু করতে', 'Gate: OFF (0) — tap to switch on'); drawT(); Snd.play(gate ? 'on' : 'off'); }, 'pri');
      tb.textContent = t('গেট: চালু (১) — চাপো বন্ধ করতে', 'Gate: ON (1) — tap to switch off'); q('#baTB').append(tb); drawT();
      // ② গেট
      let gm = 'and';
      function drawG() { const s = q('#baG'); s.innerHTML = ''; const [a, b] = g2, out = gm === 'and' ? a && b : a || b;
        const sw = (x, y, on, i) => { const gr = S('g', { class: 'drag', style: 'cursor:pointer' }, s); S('rect', { x: x - 22, y: y - 22, width: 44, height: 44, rx: 8, fill: on ? '#2b8a3e' : '#868e96' }, gr); S('text', { x, y: y + 6, 'text-anchor': 'middle', fill: '#fff', 'font-weight': 800, 'font-size': 18 }, gr).textContent = on ? '1' : '0'; gr.onclick = () => { g2[i] = !g2[i]; Snd.play('click'); drawG(); }; };
        if (gm === 'and') { S('path', { d: 'M10 100H80M120 100H170M210 100H260', class: 'baW' + (a && b ? ' on' : ''), fill: 'none' }, s); sw(100, 100, a, 0); sw(190, 100, b, 1); }
        else { S('path', { d: 'M10 100H60V60H100M140 60H200V100H260M60 100V140H100M140 140H200V100', class: 'baW' + (out ? ' on' : ''), fill: 'none' }, s); sw(120, 60, a, 0); sw(120, 140, b, 1); }
        S('circle', { cx: 285, cy: 100, r: 20, fill: out ? '#ffd43b' : '#dee2e6', stroke: '#495057' }, s); S('text', { x: 160, y: 190, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: 'var(--ink)' }, s).textContent = `${gm.toUpperCase()}: ${+a} ${gm === 'and' ? '·' : '+'} ${+b} = ${+out}`; }
      q('#baGB').append(U.seg([['and', 'AND (' + t('পরপর', 'series') + ')'], ['or', 'OR (' + t('পাশাপাশি', 'parallel') + ')']], gm, v => { gm = v; drawG(); })); drawG();

      // ③ যোগের সার্কিট
      const bits = n => [0, 1, 2, 3].map(i => (n >> i) & 1);
      function calc() { const a = bits(A), b = bits(B), c = [0], s = []; for (let i = 0; i < 4; i++) { s[i] = a[i] ^ b[i] ^ c[i]; c[i + 1] = (a[i] & b[i]) | (c[i] & (a[i] ^ b[i])); } return { a, b, c, s }; }
      function inputs() { const box = q('#baIn'); box.innerHTML = ''; [['A', () => A, v => A = v], ['B', () => B, v => B = v]].forEach(([nm, get, set]) => {
          const w = U.el('div', { class: 'baNum' }); w.append(U.el('b', {}, nm + ' = '));
          for (let i = 3; i >= 0; i--) { const on = (get() >> i) & 1, bt = U.el('button', { class: 'baBit' + (on ? ' on' : ''), 'aria-label': `${nm} bit ${i}` }, String(on)); bt.onclick = () => { set(get() ^ (1 << i)); Snd.play('click'); stage = 4; inputs(); drawA(); }; w.append(bt); }
          w.append(U.el('span', {}, ' = ' + bn(get()))); box.append(w); }); }
      function drawA() { const s = q('#baA'); s.innerHTML = ''; const { a, b, c, s: sm } = calc(), X = i => 520 - i * 150, Y = 150;
        const wire = (d, on, col) => S('path', { d, class: 'baW' + (on ? ' on' : ''), fill: 'none', style: col ? `stroke:${col}` : '' }, s);
        for (let i = 0; i < 4; i++) { const x = X(i), done = stage > i, act = stage === i;
          wire(`M${x + 30} 40V${Y}`, a[i], ''); wire(`M${x + 80} 40V${Y}`, b[i], '');
          S('text', { x: x + 30, y: 30, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#1c7ed6' }, s).textContent = 'a' + i + '=' + a[i]; S('text', { x: x + 80, y: 30, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#e8590c' }, s).textContent = 'b' + i + '=' + b[i];
          S('rect', { x, y: Y, width: 110, height: 90, rx: 12, fill: act ? '#fff3bf' : done ? '#ebfbee' : 'var(--paper)', stroke: act ? '#f59f00' : '#495057', 'stroke-width': act ? 4 : 2 }, s);
          S('text', { x: x + 55, y: Y + 26, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: 'var(--ink)' }, s).textContent = t('যোগকারী', 'Full adder') + ' ' + i;
          S('text', { x: x + 55, y: Y + 50, 'text-anchor': 'middle', 'font-size': 13, fill: 'var(--ink)' }, s).textContent = done ? `${a[i]}+${b[i]}+${c[i]} = ${a[i] + b[i] + c[i]}` : '…';
          S('text', { x: x + 55, y: Y + 72, 'text-anchor': 'middle', 'font-size': 12, fill: 'var(--mute)' }, s).textContent = done ? `${t('যোগফল', 'sum')} ${sm[i]}, ${t('ক্যারি', 'carry')} ${c[i + 1]}` : '';
          wire(`M${x + 55} ${Y + 90}V${Y + 160}`, done && sm[i], '');
          S('circle', { cx: x + 55, cy: Y + 185, r: 22, fill: done ? (sm[i] ? '#2b8a3e' : '#868e96') : 'var(--line)' }, s); S('text', { x: x + 55, y: Y + 192, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#fff' }, s).textContent = done ? sm[i] : '?';
          // ক্যারি: এই বক্সের বাঁ দিক থেকে পরের (বাঁয়ের) বক্সের ডান দিকে
          wire(`M${x} ${Y + 45}H${x - 40}`, done && c[i + 1], '#e03131');
          if (i === 0) { wire(`M${x + 150} ${Y + 45}H${x + 110}`, 0, ''); S('text', { x: x + 128, y: Y + 36, 'font-size': 12, fill: 'var(--mute)' }, s).textContent = 'c=0'; } }
        const last = X(3); S('circle', { cx: last - 55, cy: Y + 185, r: 22, fill: stage >= 4 ? (c[4] ? '#e03131' : '#868e96') : 'var(--line)' }, s); S('text', { x: last - 55, y: Y + 192, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#fff' }, s).textContent = stage >= 4 ? c[4] : '?';
        S('path', { d: `M${last} ${Y + 45}H${last - 55}V${Y + 163}`, class: 'baW' + (stage >= 4 && c[4] ? ' on' : ''), fill: 'none', style: 'stroke:#e03131' }, s);
        S('text', { x: 330, y: 372, 'text-anchor': 'middle', 'font-size': 14, fill: 'var(--mute)' }, s).textContent = t('লাল তার = ক্যারি (হাতে থাকা ১), সবুজ বৃত্ত = উত্তরের বিট', 'red wire = carry, green circles = answer bits');
        const R = A + B; q('#baO').innerHTML = `<span>A + B</span><b>${bn(A)} + ${bn(B)} = ${bn(R)}</b><span>${t('বাইনারিতে', 'in binary')}</span><b>${A.toString(2).padStart(4, '0')} + ${B.toString(2).padStart(4, '0')} = ${stage >= 4 ? R.toString(2).padStart(5, '0') : '…'}</b>`;
        if (stage >= 4 && R > 15) q('#baO').innerHTML += `<span>⚠️</span><b>${t('৪ বিটে ধরে না — পঞ্চম বিট (ওভারফ্লো) লাগল', 'Doesn’t fit in 4 bits — overflow into a 5th bit')}</b>`; }
      const run = () => { clearTimeout(timer); stage = 0; drawA(); const step = () => { if (!q('#baA')) return; stage++; Snd.play('tick', 1 + stage * .15); drawA(); if (stage < 4) timer = setTimeout(step, 900); else U.good(t(`${A} + ${B} = ${A + B}!`, `${A} + ${B} = ${A + B}!`)); }; timer = setTimeout(step, 700); };
      q('#baCtl').append(U.btn('▶ ' + t('যোগ করো (ধাপে ধাপে)', 'Add (step by step)'), run, 'pri'), U.btn('🎲 ' + t('নতুন সংখ্যা', 'New numbers'), () => { A = U.rand(0, 15); B = U.rand(0, 15); stage = 4; inputs(); drawA(); }));
      inputs(); drawA();

      // ④ লেখা → বাইনারি
      function bitsOf() { const tx = q('#baTx').value.slice(0, 12), enc = new TextEncoder(); q('#baBits').innerHTML = [...tx].map(ch => { if (ch === ' ') return '<div class="baCh sp">␣</div>'; const by = [...enc.encode(ch)];
          return `<div class="baCh"><b>${U.esc(ch)}</b><small>U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')} = ${ch.codePointAt(0)}</small>${by.map(x => `<code>${x.toString(2).padStart(8, '0').replace(/1/g, '<i>1</i>')}</code>`).join('')}</div>`; }).join(''); }
      q('#baTx').oninput = bitsOf; bitsOf();
      return () => clearTimeout(timer);
    }
  });
})();
