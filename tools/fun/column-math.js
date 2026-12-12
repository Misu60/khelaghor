// খাতায় অঙ্ক — হাতে রেখে যোগ, ধার করে বিয়োগ, গুণ (竖式练习)
Lab.register({
  id: 'column-math', order: 12, name: 'খাতার অঙ্ক (হাতে রাখা)', en: 'Column arithmetic', zh: '竖式练习', cat: 'operation', grades: [1, 2, 3, 4, 5],
  desc: 'ডান দিক থেকে ঘর ধরে যোগ-বিয়োগ-গুণ, হাতে রাখা দেখে', descEn: 'Add, subtract and multiply column by column with carries',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="4" width="52" height="56" rx="5" fill="#fff" stroke="#d6336c" stroke-width="3"/><text x="50" y="16" font-size="9" text-anchor="end" fill="#e03131" font-weight="800">1</text><text x="50" y="28" font-size="14" text-anchor="end" font-weight="800">47</text><text x="50" y="42" font-size="14" text-anchor="end" font-weight="800">+38</text><path d="M14 46h40" stroke="#1d2340" stroke-width="2.5"/><text x="50" y="57" font-size="14" text-anchor="end" font-weight="800" fill="#2f9e44">85</text></svg>',
  help: '<p><b>কী শিখবে:</b> খাতায় যেভাবে অঙ্ক করো — একক → দশক → শতক, ডান থেকে বামে।</p><ul><li><b>যোগ:</b> একটা ঘরে যোগফল ১০ বা বেশি হলে একক অঙ্কটা লেখো, দশকটা (১) “হাতে রাখো” — সেটা পরের ঘরে যোগ হয় (ওপরে লাল ছোট সংখ্যা)।</li><li><b>বিয়োগ:</b> ওপরের অঙ্ক ছোট হলে বাম পাশের ঘর থেকে ১ “ধার” নাও — এতে ওপরের অঙ্কে ১০ যোগ হয়।</li><li><b>গুণ:</b> প্রতিটা অঙ্ককে গুণ করো, আগের হাতে রাখা যোগ করো।</li><li>যে ঘর জ্বলছে, তার উত্তর নিচের বোতামে চাপো। ভুল হলে ধাপের ব্যাখ্যা দেখাবে।</li></ul>',
  helpEn: '<p>Work like you do in your notebook — ones → tens → hundreds, right to left.</p><ul><li><b>Addition:</b> if a column adds to 10 or more, write the ones digit and <b>carry</b> the 1 into the next column (small red digit on top).</li><li><b>Subtraction:</b> if the top digit is smaller, <b>borrow</b> 1 from the next column — the top digit gets 10 more.</li><li><b>Multiplication:</b> multiply each digit and add the previous carry.</li><li>Type the digit for the glowing column. A wrong answer shows the step explained.</li></ul>',
  mount(root, U) {
    const t = U.t; let op = '+', A, B, cols, k, carries, got;
    root.innerHTML = '<div id="cmO"></div><div class="row" style="justify-content:center"><div id="cmW" class="colmath"></div></div><div class="box" id="cmH" style="font-size:18px;text-align:center;min-height:52px"></div><div id="cmK" class="keypad" style="max-width:360px;margin:auto"></div><div class="row" id="cmB" style="justify-content:center"></div>';
    root.querySelector('#cmO').append(U.seg([['+', t('যোগ', 'Add') + ' +'], ['-', t('বিয়োগ', 'Subtract') + ' −'], ['*', t('গুণ', 'Multiply') + ' ×']], '+', v => { op = v; newQ(); }));
    const dig = (x, i) => Math.floor(x / 10 ** i) % 10;
    function newQ() {
      if (op === '+') { A = U.rand(100, 9999); B = U.rand(10, 999); }
      else if (op === '-') { A = U.rand(200, 9999); B = U.rand(10, A - 1); }
      else { A = U.rand(12, 999); B = U.rand(2, 9); }
      plan(); k = 0; got = []; Snd.play('whoosh'); draw(); root.querySelector('#cmH').innerHTML = t('একক ঘর (সবচেয়ে ডানে) থেকে শুরু করো।', 'Start with the ones column (far right).');
    }
    function plan() {
      cols = []; carries = {};
      const R = op === '+' ? A + B : op === '-' ? A - B : A * B, nA = String(A).length, nR = String(R).length;
      const N = op === '-' ? nA : nR; let c = 0;
      for (let i = 0; i < N; i++) {
        const a = dig(A, i), b = op === '*' ? B : dig(B, i);
        if (op === '+') { const s = a + b + c; cols.push({ d: s % 10, why: i >= String(A).length && i >= String(B).length ? t(`হাতে থাকা ${U.bn(c)} নিচে নামিয়ে লেখো`, `Bring down the carried ${c}`) : t(`${U.bn(a)} + ${U.bn(b)}${c ? ' + ' + U.bn(c) + ' (হাতে)' : ''} = ${U.bn(s)}${s > 9 ? ` → ${U.bn(s % 10)} লেখো, ${U.bn(1)} হাতে রাখো` : ''}`, `${a} + ${b}${c ? ' + ' + c + ' (carry)' : ''} = ${s}${s > 9 ? ` → write ${s % 10}, carry 1` : ''}`) }); c = s > 9 ? 1 : 0; if (c) carries[i + 1] = 1; }
        else if (op === '-') { let top = a - c; const br = top < b; const why = br ? t(`${U.bn(a)}${c ? ' − ১ (ধার দেওয়া)' : ''} থেকে ${U.bn(b)} বাদ যায় না → বাম থেকে ১ ধার: ${U.bn(top + 10)} − ${U.bn(b)} = ${U.bn(top + 10 - b)}`, `${a}${c ? ' − 1 (lent)' : ''} is smaller than ${b} → borrow 1: ${top + 10} − ${b} = ${top + 10 - b}`) : t(`${U.bn(a)}${c ? ' − ১ (ধার দেওয়া)' : ''} − ${U.bn(b)} = ${U.bn(top - b)}`, `${a}${c ? ' − 1 (lent)' : ''} − ${b} = ${top - b}`); if (br) top += 10; cols.push({ d: top - b, why }); c = br ? 1 : 0; if (c) carries[i + 1] = -1; }
        else { const p = (i < nA ? a * B : 0) + c; cols.push({ d: p % 10, why: i >= nA ? t(`হাতে থাকা ${U.bn(c)} লেখো`, `Write the carried ${c}`) : t(`${U.bn(a)} × ${U.bn(B)}${c ? ' + ' + U.bn(c) + ' (হাতে)' : ''} = ${U.bn(p)}${p > 9 ? ` → ${U.bn(p % 10)} লেখো, ${U.bn(Math.floor(p / 10))} হাতে` : ''}`, `${a} × ${B}${c ? ' + ' + c + ' (carry)' : ''} = ${p}${p > 9 ? ` → write ${p % 10}, carry ${Math.floor(p / 10)}` : ''}`) }); c = Math.floor(p / 10); if (c) carries[i + 1] = c; }
      }
    }
    function draw() {
      const W = Math.max(String(A).length, String(B).length + 1, cols.length) , cell = (s, cls = '') => `<span class="${cls}">${s}</span>`;
      const row = (arr) => `<div class="cmRow">${arr.join('')}</div>`;
      const carryRow = Array.from({ length: W }, (_, j) => { const i = W - 1 - j, c = carries[i]; return cell(c && i <= k ? (c < 0 ? '•' : U.bn(c)) : '', 'cmC'); });
      const aRow = Array.from({ length: W }, (_, j) => { const i = W - 1 - j; return cell(i < String(A).length ? U.bn(dig(A, i)) : '', i === k ? 'hl' : ''); });
      const bStr = String(B), bRow = Array.from({ length: W }, (_, j) => { const i = W - 1 - j; return cell(j === 0 ? (op === '+' ? '+' : op === '-' ? '−' : '×') : i < bStr.length ? U.bn(dig(B, i)) : '', i === k && op !== '*' ? 'hl' : ''); });
      const rRow = Array.from({ length: W }, (_, j) => { const i = W - 1 - j; return cell(i < got.length ? U.bn(got[i]) : i === k && k < cols.length ? '?' : '', i === k ? 'hl ans' : 'ans'); });
      root.querySelector('#cmW').innerHTML = row(carryRow) + row(aRow) + row(bRow) + '<div class="cmLine"></div>' + row(rRow);
    }
    const K = root.querySelector('#cmK'); K.innerHTML = [7, 8, 9, 4, 5, 6, 1, 2, 3, 0].map(d => `<button class="btn" data-d="${d}" style="font-size:24px">${U.bn(d)}</button>`).join('');
    K.addEventListener('click', e => {
      const b = e.target.closest('[data-d]'); if (!b || k >= cols.length) return; const d = +b.dataset.d, H = root.querySelector('#cmH');
      if (d === cols[k].d) { got.push(d); H.innerHTML = '✓ ' + cols[k].why; k++; Snd.play('pop', 1 + k / 8); draw();
        if (k >= cols.length) { const R = op === '+' ? A + B : op === '-' ? A - B : A * B; H.innerHTML += `<br><b style="font-size:24px;color:#2f9e44">${U.bn(A)} ${op === '+' ? '+' : op === '-' ? '−' : '×'} ${U.bn(B)} = ${U.bn(R)}</b>`; U.win(); } }
      else { U.bad(); H.innerHTML = '💡 ' + cols[k].why; }
    });
    root.querySelector('#cmB').append(U.btn(t('নতুন অঙ্ক', 'New sum'), newQ, 'pri'));
    newQ();
  }
});
