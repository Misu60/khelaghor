// গুণের জোড়া মেলাও (乘法消消乐) — স্মৃতির খেলা
Lab.register({
  id: 'times-match', order: 10, name: 'গুণের জোড়া', en: 'Times-table match', zh: '乘法消消乐', cat: 'operation', grades: [2, 3, 4],
  desc: 'গুণ আর গুণফলের কার্ড মেলাও',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="10" width="24" height="32" rx="5" fill="#d6336c"/><rect x="34" y="22" width="24" height="32" rx="5" fill="#fab005"/><g font-family="sans-serif" font-weight="800" text-anchor="middle" fill="#fff"><text x="18" y="31" font-size="11">3×4</text><text x="46" y="43" font-size="14">12</text></g></svg>',
  help: '<p><b>কী শিখবে:</b> নামতা মুখস্থ — খেলতে খেলতে।</p><ul><li>দুটো কার্ড উল্টাও। “৩×৪” আর “১২” মিললে কার্ড দুটো উধাও।</li><li>কম চালে শেষ করার চেষ্টা করো। নামতা বাছাই করে কঠিন করতে পারো।</li></ul>',
  mount(root, U) {
    let table = 'mix', open = [], moves = 0, done = 0, lock = false, t0 = 0, timer;
    root.innerHTML = '<div class="row" id="tmC"></div><div class="row hint"><span id="tmM"></span><span id="tmT"></span></div><div id="tmG" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-width:640px"></div>';
    const G = root.querySelector('#tmG');
    function deal() {
      const pairs = new Map();
      while (pairs.size < 8) { const a = table === 'mix' ? U.rand(2, 9) : +table, b = U.rand(2, 9), p = a * b; if (![...pairs.values()].includes(p)) pairs.set(a + 'x' + b, p); }
      const cards = U.shuffle([...pairs].flatMap(([k, p]) => [{ t: U.bn(k.replace('x', '×')), v: p, k }, { t: U.bn(p), v: p, k }]));
      open = []; moves = 0; done = 0; t0 = Date.now(); clearInterval(timer); timer = setInterval(() => root.querySelector('#tmT') && (root.querySelector('#tmT').textContent = ' · সময় ' + U.bn(Math.floor((Date.now() - t0) / 1000)) + ' সে.'), 1000);
      G.innerHTML = cards.map((c, i) => `<button data-i="${i}" style="aspect-ratio:3/4;border-radius:14px;border:0;font-size:clamp(18px,4.5vw,30px);font-weight:800;background:#d6336c;color:#fff;transition:transform .3s;transform-style:preserve-3d">?</button>`).join('');
      G.onclick = e => { const b = e.target.closest('[data-i]'); if (!b || lock || b.dataset.open || b.style.visibility === 'hidden') return; const c = cards[+b.dataset.i];
        b.dataset.open = 1; b.textContent = c.t; b.style.background = '#fff'; b.style.color = '#d6336c'; b.style.border = '3px solid #d6336c'; b.style.transform = 'rotateY(360deg)'; Snd.play('slide'); open.push([b, c]);
        if (open.length === 2) { moves++; root.querySelector('#tmM').textContent = 'চাল: ' + U.bn(moves); const [[b1, c1], [b2, c2]] = open; open = []; lock = true;
          if (c1.v === c2.v && c1.t !== c2.t) { setTimeout(() => { Snd.play('good'); [b1, b2].forEach(x => { x.classList.add('pop'); x.style.background = '#0ca678'; x.style.color = '#fff'; }); setTimeout(() => { [b1, b2].forEach(x => x.style.visibility = 'hidden'); lock = false; if (++done === 8) { clearInterval(timer); U.win(U.bn(moves) + ' চালে শেষ!'); } }, 450); }, 300); }
          else setTimeout(() => { Snd.play('drop'); [b1, b2].forEach(x => { delete x.dataset.open; x.textContent = '?'; x.style.background = '#d6336c'; x.style.color = '#fff'; x.style.border = '0'; x.style.transform = ''; }); lock = false; }, 900); } };
      root.querySelector('#tmM').textContent = 'চাল: ০';
    }
    root.querySelector('#tmC').append(U.seg([['mix', 'মিশ্র']].concat([2, 3, 4, 5, 6, 7, 8, 9].map(k => [String(k), U.bn(k) + '-এর ঘর'])), 'mix', v => { table = v; deal(); }), U.btn('নতুন খেলা', deal, 'pri'));
    deal();
    return () => clearInterval(timer);
  }
});
