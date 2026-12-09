// দশের ফ্রেম (十格阵) — গোনা, ৫ ও ১০-এর দল চেনা, যোগ দেখা
Lab.register({
  id: 'ten-frame', order: 1, name: 'দশের ফ্রেম', en: 'Ten frame', zh: '十格阵', cat: 'number', grades: [1, 2],
  desc: 'গুটি বসিয়ে গোনো, ১০ বানাও',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="16" width="56" height="26" rx="4" fill="#fff" stroke="#e8590c" stroke-width="3"/><path d="M15 16v26M26 16v26M37 16v26M48 16v26M4 29h56" stroke="#e8590c" stroke-width="2"/><g fill="#e03131"><circle cx="10" cy="22.5" r="4"/><circle cx="21" cy="22.5" r="4"/><circle cx="32" cy="22.5" r="4"/></g><g fill="#fab005"><circle cx="43" cy="22.5" r="4"/><circle cx="10" cy="35.5" r="4"/></g></svg>',
  help: '<p><b>কী শিখবে:</b> ৫ আর ১০-এর দল দেখে এক নজরে সংখ্যা চেনা, আর দুই রঙের গুটি দিয়ে যোগ।</p><ul><li>ঘরে চাপ দিলে গুটি বসে/ওঠে।</li><li>“লাল/হলুদ” বেছে দুই রঙে বসাও — নিচে যোগফল দেখাবে।</li><li>“চ্যালেঞ্জ”: যত বলা হবে ঠিক ততটা গুটি বসাও।</li></ul>',
  mount(root, U) {
    let cells = Array(20).fill(0), color = 1, target = 0;
    root.innerHTML = '<div class="col2"><div><svg class="fig" viewBox="0 0 560 300" id="tf"></svg></div><div class="box"><div class="hint">মোট গুটি</div><div class="big" id="tfN">০</div><div id="tfEq" class="hint" style="font-size:20px"></div><div id="tfW" class="hint"></div><div class="row" id="tfC"></div><div id="tfT" class="hint"></div></div></div>';
    const svg = root.querySelector('#tf'), C = root.querySelector('#tfC');
    function draw() {
      svg.innerHTML = '';
      for (let f = 0; f < 2; f++) {
        U.svg('rect', { x: 20, y: 20 + f * 140, width: 520, height: 120, rx: 14, fill: 'var(--bg)', stroke: '#e8590c', 'stroke-width': 4 }, svg);
        for (let i = 0; i < 10; i++) {
          const k = f * 10 + i, x = 20 + (i % 5) * 104, y = 20 + f * 140 + Math.floor(i / 5) * 60;
          const r = U.svg('rect', { x, y, width: 104, height: 60, fill: 'transparent', stroke: '#e8590c', 'stroke-width': 2, style: 'cursor:pointer' }, svg);
          if (cells[k]) U.svg('circle', { cx: x + 52, cy: y + 30, r: 22, fill: cells[k] === 1 ? '#e03131' : '#fab005', class: k === last ? 'pop' : '', style: 'transform-origin:' + (x + 52) + 'px ' + (y + 30) + 'px' }, svg);
          r.onclick = () => { last = k; cells[k] = cells[k] ? 0 : color; Snd.play(cells[k] ? 'pop' : 'drop'); draw(); const n = cells.filter(Boolean).length; if (cells[k]) U.say(U.words(n)); check(); };
        }
      }
      const r = cells.filter(c => c === 1).length, y = cells.filter(c => c === 2).length, n = r + y;
      root.querySelector('#tfN').textContent = U.bn(n);
      root.querySelector('#tfEq').innerHTML = r && y ? `<span style="color:#e03131">${U.bn(r)}</span> + <span style="color:#e8a400">${U.bn(y)}</span> = ${U.bn(n)}` : '';
      root.querySelector('#tfW').textContent = U.words(n) + (n >= 10 ? ` (১০ আর ${U.bn(n - 10)})` : n > 5 ? ` (৫ আর ${U.bn(n - 5)})` : '');
    }
    let last = -1;
    function check() { if (target && cells.filter(Boolean).length === target) { U.good('ঠিক ' + U.bn(target) + 'টা!'); target = 0; root.querySelector('#tfT').textContent = ''; } }
    C.append(U.seg([['1', '● লাল'], ['2', '● হলুদ']], '1', v => color = +v), U.btn('সব মুছে ফেলো', () => { cells.fill(0); draw(); }), U.btn('চ্যালেঞ্জ', () => { cells.fill(0); target = U.rand(3, 19); draw(); root.querySelector('#tfT').innerHTML = `<b style="font-size:22px">${U.bn(target)}টা গুটি বসাও!</b>`; U.say(U.words(target) + 'টা গুটি বসাও'); }, 'pri'));
    draw();
  }
});
