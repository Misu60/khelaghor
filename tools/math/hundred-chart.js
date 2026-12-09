// শতের ছক (百数表) — গুণিতক, জোড়-বিজোড়, মৌলিক সংখ্যা (এরাটোস্থেনিসের চালনি)
Lab.register({
  id: 'hundred-chart', order: 4, name: 'শতের ছক', en: 'Hundred chart', zh: '百数表', cat: 'number', grades: [1, 2, 3, 4, 5],
  desc: 'গুণিতক আর মৌলিক সংখ্যার নকশা',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="6" fill="#fff" stroke="#e8590c" stroke-width="3"/><g fill="#e8590c"><rect x="17" y="10" width="8" height="8" rx="2"/><rect x="39" y="10" width="8" height="8" rx="2"/><rect x="28" y="21" width="8" height="8" rx="2"/><rect x="17" y="32" width="8" height="8" rx="2"/><rect x="39" y="32" width="8" height="8" rx="2"/><rect x="28" y="43" width="8" height="8" rx="2"/></g></svg>',
  help: '<p><b>কী শিখবে:</b> সংখ্যার নকশা দেখে গুণের নামতা, জোড়-বিজোড় আর মৌলিক সংখ্যা চেনা।</p><ul><li>“…-এর গুণিতক” চাপলে একে একে রং হবে — নামতা শোনো।</li><li>“মৌলিক সংখ্যা” চাপলে চালনির মতো ছেঁকে মৌলিক সংখ্যা বের করবে।</li><li>নিজে যেকোনো ঘরে চাপ দিয়ে রং করতে পারো।</li></ul>',
  mount(root, U) {
    root.innerHTML = '<div class="row" id="hcC"></div><div class="row" id="hcK"></div><div id="hcG" style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px;max-width:620px"></div><p class="hint" id="hcT"></p>';
    const G = root.querySelector('#hcG'), cols = ['#e8590c', '#1c7ed6', '#0ca678', '#d6336c', '#7048e8', '#f08c00', '#2b8a3e', '#ae3ec9', '#1098ad'];
    G.innerHTML = Array.from({ length: 100 }, (_, i) => `<button data-n="${i + 1}" style="aspect-ratio:1;border:1px solid var(--line);border-radius:8px;background:var(--bg);font-weight:700;font-size:clamp(12px,2.6vw,18px);padding:0">${U.bn(i + 1)}</button>`).join('');
    const cell = n => G.querySelector(`[data-n="${n}"]`);
    let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; G.querySelectorAll('button').forEach(b => { b.style.background = 'var(--bg)'; b.style.color = ''; b.style.opacity = 1; }); };
    const paint = (n, c, i, snd) => timers.push(setTimeout(() => { const b = cell(n); b.style.background = c; b.style.color = '#fff'; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); if (snd) Snd.play('tick', 1 + (n % 10) / 10); }, i));
    G.onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; const on = b.style.color === 'rgb(255, 255, 255)'; b.style.background = on ? 'var(--bg)' : '#e8590c'; b.style.color = on ? '' : '#fff'; Snd.play(on ? 'drop' : 'pop'); U.say(U.words(+b.dataset.n)); };
    const K = root.querySelector('#hcK');
    for (let k = 2; k <= 10; k++) K.append(U.btn(U.bn(k) + '-এর গুণিতক', () => { clear(); let i = 0; for (let n = k; n <= 100; n += k) paint(n, cols[k - 2], 140 * i++, true); root.querySelector('#hcT').textContent = U.bn(k) + '-এর নামতা: ' + Array.from({ length: 10 }, (_, j) => U.bn(k * (j + 1))).join(', ') + ' …'; }));
    root.querySelector('#hcC').append(U.btn('জোড়/বিজোড়', () => { clear(); for (let n = 1; n <= 100; n++) paint(n, n % 2 ? '#fab005' : '#1c7ed6', n * 15, n % 10 === 0); root.querySelector('#hcT').textContent = 'নীল = জোড় (২ দিয়ে ভাগ যায়), হলুদ = বিজোড়।'; }),
      U.btn('মৌলিক সংখ্যা (চালনি)', () => { clear(); let t = 0; cell(1).style.opacity = .3; const dead = new Set([1]);
        [2, 3, 5, 7].forEach(p => { paint(p, '#0ca678', t, true); t += 300; for (let m = p * 2; m <= 100; m += p) if (!dead.has(m)) { dead.add(m); const mm = m; timers.push(setTimeout(() => { cell(mm).style.opacity = .25; Snd.play('drop', 1.5); }, t)); t += 40; } t += 300; });
        timers.push(setTimeout(() => { for (let n = 2; n <= 100; n++) if (!dead.has(n)) { cell(n).style.background = '#0ca678'; cell(n).style.color = '#fff'; } U.win('১০০-এর মধ্যে ২৫টি মৌলিক সংখ্যা!'); }, t + 200));
        root.querySelector('#hcT').textContent = '২, ৩, ৫, ৭-এর গুণিতকগুলো কেটে দিলে যা বাকি থাকে তারাই মৌলিক — শুধু ১ আর নিজেকে দিয়ে ভাগ যায়।'; }, 'pri'), U.btn('মুছে ফেলো', clear));
    return () => timers.forEach(clearTimeout);
  }
});
