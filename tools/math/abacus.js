// গণনা যন্ত্র / স্থানীয় মান (数学计数器) — হাজার-শতক-দশক-একক, হাতে রাখা (carry) অ্যানিমেশনসহ
Lab.register({
  id: 'abacus', order: 3, name: 'গণনা যন্ত্র', en: 'Place-value counter', zh: '数学计数器', cat: 'number', grades: [1, 2, 3],
  desc: 'একক, দশক, শতক, হাজার',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="52" width="52" height="6" rx="2" fill="#8d5a2b"/><g stroke="#8d5a2b" stroke-width="3"><path d="M14 14v38M26 14v38M38 14v38M50 14v38"/></g><g><ellipse cx="14" cy="47" rx="6" ry="3.5" fill="#e03131"/><ellipse cx="26" cy="47" rx="6" ry="3.5" fill="#1c7ed6"/><ellipse cx="26" cy="41" rx="6" ry="3.5" fill="#1c7ed6"/><ellipse cx="38" cy="47" rx="6" ry="3.5" fill="#0ca678"/><ellipse cx="50" cy="47" rx="6" ry="3.5" fill="#fab005"/><ellipse cx="50" cy="41" rx="6" ry="3.5" fill="#fab005"/><ellipse cx="50" cy="35" rx="6" ry="3.5" fill="#fab005"/></g></svg>',
  help: '<p><b>কী শিখবে:</b> স্থানীয় মান — ডান দিকের প্রথম দণ্ড একক, তারপর দশক, শতক, হাজার। একটা দণ্ডে ১০টা পুঁতি হলে সেগুলো চলে গিয়ে বাঁ দিকের দণ্ডে ১টা পুঁতি আসে (হাতে রাখা)।</p><ul><li>দণ্ডের নিচের + / − চাপো।</li><li>সংখ্যা লিখে “দেখাও” চাপলে পুঁতি সাজিয়ে দেবে।</li></ul>',
  mount(root, U) {
    const names = ['হাজার', 'শতক', 'দশক', 'একক'], cols = ['#fab005', '#0ca678', '#1c7ed6', '#e03131'];
    let d = [0, 1, 2, 3], busy = false;
    root.innerHTML = '<div class="col2"><svg class="fig" viewBox="0 0 520 420" id="ab"></svg><div class="box"><div class="big" id="abN"></div><div id="abW" style="font-size:20px"></div><div id="abE" class="hint" style="font-size:18px"></div><form class="ask" id="abF"><input inputmode="numeric" placeholder="০–৯৯৯৯" aria-label="সংখ্যা"><button class="btn pri">দেখাও</button></form><div class="row" id="abC"></div></div></div>';
    const svg = root.querySelector('#ab');
    const val = () => d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
    function draw(anim) {
      svg.innerHTML = '';
      U.svg('rect', { x: 20, y: 330, width: 480, height: 18, rx: 6, fill: '#8d5a2b' }, svg);
      for (let c = 0; c < 4; c++) {
        const x = 80 + c * 120; U.svg('rect', { x: x - 4, y: 40, width: 8, height: 290, rx: 4, fill: '#a9744a' }, svg);
        for (let b = 0; b < d[c]; b++) U.svg('ellipse', { cx: x, cy: 316 - b * 26, rx: 36, ry: 12, fill: cols[c], stroke: 'rgba(0,0,0,.2)', class: anim === c && b === d[c] - 1 ? 'pop' : '', style: `transform-origin:${x}px ${316 - b * 26}px` }, svg);
        const t = U.svg('text', { x, y: 380, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: 'var(--ink)' }, svg); t.textContent = names[c];
        [['+', x - 26], ['−', x + 26]].forEach(([s, bx]) => { const g = U.svg('g', { style: 'cursor:pointer' }, svg); U.svg('circle', { cx: bx, cy: 404, r: 15, fill: s === '+' ? cols[c] : 'var(--line)' }, g); const tt = U.svg('text', { x: bx, y: 411, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: s === '+' ? '#fff' : 'var(--ink)' }, g); tt.textContent = s; g.onclick = () => s === '+' ? add(c) : sub(c); });
      }
      const v = val(); root.querySelector('#abN').textContent = U.bn(v);
      root.querySelector('#abW').textContent = U.words(v);
      root.querySelector('#abE').textContent = d.map((x, i) => U.bn(x) + ' ' + names[i]).join(' + ');
    }
    function add(c) {
      if (busy) return; if (c === 0 && d[0] === 9) { U.bad('৯৯৯৯-এর বেশি এই যন্ত্রে ধরে না!'); return; }
      d[c]++; Snd.play('pop', 1 + c * .05); draw(c);
      if (d[c] === 10 && c > 0) { busy = true; setTimeout(() => { d[c] = 0; d[c - 1]++; Snd.play('magic'); U.toast('১০টা ' + names[c] + ' = ১টা ' + names[c - 1] + '!'); draw(c - 1); busy = false; if (d[c - 1] === 10) add(c - 1, d[c - 1]--); }, 650); }
    }
    function sub(c) { if (busy) return; if (d[c] > 0) { d[c]--; Snd.play('drop'); draw(); } else if (d.slice(0, c).some(x => x)) { let k = c - 1; while (d[k] === 0) k--; d[k]--; for (let j = k + 1; j <= c; j++) d[j] = 9; d[c] = 9; Snd.play('magic'); U.toast('ধার নেওয়া: ১টা বড় ঘর ভেঙে ১০টা ছোট!'); draw(); } }
    root.querySelector('#abF').onsubmit = e => { e.preventDefault(); const v = parseInt(e.target.querySelector('input').value.replace(/[০-৯]/g, x => '০১২৩৪৫৬৭৮৯'.indexOf(x))); if (isNaN(v) || v < 0 || v > 9999) { U.bad('০ থেকে ৯৯৯৯ লেখো'); return; } d = [Math.floor(v / 1000), Math.floor(v / 100) % 10, Math.floor(v / 10) % 10, v % 10]; Snd.play('magic'); draw(); U.say(U.words(v)); };
    root.querySelector('#abC').append(U.btn('শূন্য করো', () => { d = [0, 0, 0, 0]; draw(); }), U.btn('পড়ে শোনাও', () => U.say(U.words(val()))));
    draw();
  }
});
