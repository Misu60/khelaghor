// বাইনারি সার্চ — অর্ধেক অর্ধেক করে খোঁজা: ১০০০-এর মধ্যে ১০ বারে!
Lab.register({
  id: 'binary-search', order: 440, name: 'অর্ধেক করে খোঁজো', en: 'Binary search', zh: '二分查找', cat: 'coding', grades: [5, 6, 7, 8, 9, 10, 11, 12],
  desc: 'সংখ্যা আন্দাজ খেলা — লিনিয়ার বনাম বাইনারি',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="26" width="56" height="12" rx="6" fill="#dee2e6"/><rect x="4" y="26" width="28" height="12" rx="6" fill="#0b7285"/><circle cx="32" cy="32" r="12" fill="none" stroke="#e8590c" stroke-width="4"/><path d="M41 41l12 12" stroke="#e8590c" stroke-width="5" stroke-linecap="round"/></svg>',
  help: '<p><b>কী শিখবে:</b> সাজানো তালিকায় মাঝখান থেকে খুঁজলে প্রতিবার অর্ধেক বাদ পড়ে। ১০০ সংখ্যায় সর্বোচ্চ ৭ বার, ১০০০-এ ১০ বার, ১০ লাখে মাত্র ২০ বার! এটাই log₂n।</p><ul><li><b>তুমি খোঁজো:</b> কম্পিউটার একটা সংখ্যা ভেবেছে — তুমি আন্দাজ করো, সে বলবে “বড়” না “ছোট”।</li><li><b>কম্পিউটার খুঁজুক:</b> তুমি মনে মনে সংখ্যা ভাবো, কম্পিউটার মাঝখান থেকে জিজ্ঞেস করবে।</li><li><b>দৌড়:</b> এক এক করে খোঁজা (লিনিয়ার) বনাম অর্ধেক করে খোঁজা (বাইনারি) — পাশাপাশি দেখো।</li><li>বাস্তবে: অভিধানে শব্দ খোঁজা, ফোনবুক, ডেটাবেস ইনডেক্স, git bisect।</li></ul>',
  mount(root, U) {
    let mode = 'you', N = 100, lo, hi, secret, tries, hist, raf;
    root.innerHTML = '<div class="row" id="bsM"></div><svg class="fig" viewBox="0 0 600 120" id="bs"></svg><div id="bsB"></div>';
    const svg = root.querySelector('#bs');
    function bar(l, h, mark, extra) { svg.innerHTML = ''; U.svg('rect', { x: 10, y: 40, width: 580, height: 34, rx: 17, fill: 'var(--line)' }, svg);
      const X = v => 10 + (v - 1) / (N - 1) * 580; U.svg('rect', { x: X(l), y: 40, width: Math.max(8, X(h) - X(l)), height: 34, rx: 17, fill: '#0b7285', style: 'transition:all .4s' }, svg);
      [[1, 10], [N, 590]].forEach(([v, x]) => { const t = U.svg('text', { x, y: 100, 'text-anchor': x < 300 ? 'start' : 'end', 'font-size': 15, fill: 'var(--mute)' }, svg); t.textContent = U.bn(v); });
      (hist || []).forEach(g => U.svg('line', { x1: X(g), x2: X(g), y1: 34, y2: 80, stroke: '#adb5bd', 'stroke-width': 2 }, svg));
      if (mark != null) { U.svg('path', { d: `M${X(mark)} 34l-8-14h16z`, fill: '#e8590c' }, svg); const t = U.svg('text', { x: X(mark), y: 16, 'text-anchor': 'middle', 'font-weight': 800, fill: '#e8590c', 'font-size': 16 }, svg); t.textContent = U.bn(mark); }
      if (extra) extra(X); }
    function you() { lo = 1; hi = N; secret = U.rand(1, N); tries = 0; hist = []; bar(lo, hi);
      const B = root.querySelector('#bsB'); B.innerHTML = `<p style="font-size:20px">আমি ১ থেকে ${U.bn(N)}-এর মধ্যে একটা সংখ্যা ভেবেছি। সবচেয়ে কম চেষ্টায় খুঁজে বের করো! (সেরা কৌশলে লাগবে সর্বোচ্চ ${U.bn(Math.ceil(Math.log2(N + 1)))} বার)</p><div class="row"><input id="bsIn" type="number" inputmode="numeric" style="font-size:22px;width:140px;padding:8px;border-radius:12px;border:2px solid var(--line)"><span id="bsG"></span></div><div id="bsF" style="font-size:22px;min-height:40px"></div>`;
      const inp = B.querySelector('#bsIn'); B.querySelector('#bsG').append(U.btn('আন্দাজ', go, 'pri'), U.btn('💡 মাঝখান', () => { inp.value = Math.floor((lo + hi) / 2); }));
      inp.onkeydown = e => { if (e.key === 'Enter') go(); };
      function go() { const g = +inp.value; if (!g || g < 1 || g > N) return; tries++; hist.push(g);
        const F = B.querySelector('#bsF');
        if (g === secret) { bar(g, g, g); F.innerHTML = `🎉 ${U.bn(tries)} বারে পেয়েছো!`; U.win(tries <= Math.ceil(Math.log2(N + 1)) ? 'বাইনারি সার্চ মাস্টার!' : 'পেয়েছো!'); B.querySelector('#bsG').append(U.btn('আবার', you)); return; }
        if (g < secret) { lo = Math.max(lo, g + 1); F.innerHTML = `⬆️ ${U.bn(g)}-এর চেয়ে <b>বড়</b>`; Snd.play('step', 1.3); } else { hi = Math.min(hi, g - 1); F.innerHTML = `⬇️ ${U.bn(g)}-এর চেয়ে <b>ছোট</b>`; Snd.play('step', 0.8); }
        F.innerHTML += ` <span class="hint">(বাকি ঘর: ${U.bn(hi - lo + 1)})</span>`; bar(lo, hi, g); inp.value = ''; inp.focus(); } }
    function comp() { lo = 1; hi = N; tries = 0; hist = []; const B = root.querySelector('#bsB');
      const ask = () => { const m = Math.floor((lo + hi) / 2); tries++; bar(lo, hi, m); Snd.play('magic');
        B.innerHTML = `<p style="font-size:20px">মনে মনে ১–${U.bn(N)} এর একটা সংখ্যা ভাবো।</p><p style="font-size:26px">প্রশ্ন ${U.bn(tries)}: তোমার সংখ্যা কি <b style="color:#e8590c">${U.bn(m)}</b>?</p><div class="row" id="bsA"></div>`;
        B.querySelector('#bsA').append(U.btn('⬇️ ছোট', () => { hi = m - 1; hist.push(m); next(); }), U.btn('✅ হ্যাঁ!', () => { U.win(U.bn(tries) + ' প্রশ্নেই ধরে ফেললাম!'); B.querySelector('#bsA').append(U.btn('আবার', comp)); }, 'pri'), U.btn('⬆️ বড়', () => { lo = m + 1; hist.push(m); next(); })); };
      const next = () => { if (lo > hi) { B.innerHTML = '<p style="font-size:20px">🤔 উত্তরে গোলমাল হয়েছে — আবার চেষ্টা করো।</p>'; B.append(U.btn('আবার', comp)); return; } ask(); };
      ask(); }
    function race() { const B = root.querySelector('#bsB'); secret = U.rand(1, N); let li = 0, bl = 1, bh = N, bc = 0, found = false, last = 0;
      B.innerHTML = `<p>খুঁজছি: <b style="font-size:24px">${U.bn(secret)}</b></p><div class="kv" id="bsR"></div>`;
      const step = now => { if (!svg.isConnected) return; if (now - last > 120) { last = now;
          if (li < secret) { li++; Snd.play('tick', 0.8); }
          if (!found) { bc++; const m = Math.floor((bl + bh) / 2); if (m === secret) { found = true; Snd.play('good'); } else if (m < secret) bl = m + 1; else bh = m - 1; }
          bar(bl, bh, null, X => { U.svg('rect', { x: 10, y: 84, width: Math.max(4, X(li) - 10), height: 12, rx: 6, fill: '#e8590c' }, svg); });
          root.querySelector('#bsR').innerHTML = `<span>🐢 এক এক করে (লিনিয়ার)</span><b style="color:#e8590c">${U.bn(li)} ধাপ</b><span>⚡ অর্ধেক করে (বাইনারি)</span><b style="color:#0b7285">${U.bn(bc)} ধাপ ${found ? '✅' : ''}</b>`;
          if (li >= secret && found) { U.toast(`বাইনারি ${U.bn(Math.round(li / bc))} গুণ দ্রুত!`); B.append(U.btn('আবার দৌড়', race, 'pri')); return; } }
        raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step); }
    root.querySelector('#bsM').append(U.seg([['you', '🙋 তুমি খোঁজো'], ['comp', '🤖 কম্পিউটার খুঁজুক'], ['race', '🏁 দৌড়']], mode, m => { mode = m; cancelAnimationFrame(raf); ({ you, comp, race })[m](); }), U.seg([['100', '১–১০০'], ['1000', '১–১০০০']], '100', v => { N = +v; cancelAnimationFrame(raf); ({ you, comp, race })[mode](); }));
    you();
    return () => cancelAnimationFrame(raf);
  }
});
