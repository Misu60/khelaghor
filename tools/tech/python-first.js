// কোড-চালানোর তালাবদ্ধ ফ্রেম (runner.html, sandbox) — একবার বানানো হয়; অসীম লুপে আটকালে ফ্রেম ফেলে দিয়ে নতুন বানায়
window.PYRUN = window.PYRUN || (function () {
  let fr = null, ready = null, seq = 0;
  function make() { if (fr) fr.remove(); fr = document.createElement('iframe'); fr.src = 'runner.html'; fr.setAttribute('sandbox', 'allow-scripts'); fr.hidden = true; fr.title = 'runner';
    ready = new Promise((res, rej) => { const to = setTimeout(() => rej('nosandbox'), 4000); const on = e => { if (e.source === fr.contentWindow && e.data && e.data.type === 'ready') { clearTimeout(to); removeEventListener('message', on); res(); } }; addEventListener('message', on); });
    document.body.appendChild(fr); }
  return function (js, loopMsg) {
    if (!fr) make(); const id = ++seq, f = fr;
    return ready.then(() => new Promise((res, rej) => {
      const to = setTimeout(() => { removeEventListener('message', on); fr = null; f.remove(); rej('timeout'); }, 5000);
      const on = e => { if (e.source !== f.contentWindow || e.origin !== 'null' || !e.data || e.data.type !== 'ran' || e.data.id !== id) return; clearTimeout(to); removeEventListener('message', on);
        res({ out: Array.isArray(e.data.out) ? e.data.out.map(String).slice(0, 2000) : [], err: e.data.err ? { syntax: !!e.data.err.syntax, message: String(e.data.err.message || '').slice(0, 300) } : null }); };
      addEventListener('message', on); f.contentWindow.postMessage({ type: 'run', id, js, loopMsg }, '*');
    }), e => { fr = null; throw e; });
  };
})();
// পাইথনের প্রথম পাঠ — নিজে কোড লেখো, চালাও, ফলাফল দেখো (ছোট্ট পাইথন-ধাঁচের ইন্টারপ্রেটার, সব ব্রাউজারেই চলে)
Lab.register({
  id: 'python-first', order: 455, name: 'পাইথনের প্রথম পাঠ', en: 'First steps in Python', zh: 'Python入门', cat: 'coding', grades: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
  desc: 'print, চলক, লুপ, শর্ত — লিখে চালাও', descEn: 'print, variables, loops, conditions — write and run',
  icon: '<svg viewBox="0 0 64 64"><rect x="4" y="10" width="56" height="44" rx="8" fill="#1d2340"/><text x="12" y="30" font-family="monospace" font-size="11" fill="#ffd43b">&gt;&gt;&gt;</text><text x="12" y="45" font-family="monospace" font-size="10" fill="#8ce99a">print()</text></svg>',
  help: '<p><b>কী শিখবে:</b> পাইথন পৃথিবীর সবচেয়ে জনপ্রিয় প্রোগ্রামিং ভাষাগুলোর একটা — সহজ, ইংরেজির মতো পড়া যায়। এখানে ৮টা পাঠে মূল ধারণাগুলো:</p><ol><li>print — লেখা দেখানো</li><li>চলক (variable) আর অঙ্ক</li><li>স্ট্রিং জোড়া</li><li>for লুপ ও range</li><li>if / elif / else</li><li>while লুপ</li><li>লিস্ট</li><li>ফাংশন (def)</li></ol><p>কোড বদলাও, ▶ চালাও চাপো। প্রতিটি পাঠের শেষে একটা চ্যালেঞ্জ — ঠিক আউটপুট মিললে তারকা!</p><p class="hint">এটা পাইথনের একটা ছোট অংশ (কম্পিউটারে আসল পাইথন ইনস্টল না করেই শেখার জন্য)। পরে python.org থেকে আসল পাইথন নামিয়ে একই কোড চালাতে পারবে। ইনডেন্ট (লাইনের শুরুর ফাঁকা) পাইথনে খুব জরুরি — ৪টা স্পেস দাও।</p>',
  helpEn: '<p>Python is one of the world’s most popular programming languages — simple and readable. 8 lessons: print, variables & maths, strings, for loops & range, if/elif/else, while loops, lists and functions (def). Edit the code and press ▶ Run. Each lesson ends with a challenge — match the expected output to earn a star. This is a small subset of Python that runs in the browser; later you can run the same code in real Python from python.org. Indentation matters: use 4 spaces.</p>',
  mount(root, U) {
    const t = U.t;
    const L = [
      [t('১. print — লেখা দেখাও', '1. print — show text'), t('কম্পিউটারকে কিছু দেখাতে বলো print() দিয়ে। লেখা থাকবে উদ্ধৃতিচিহ্নের ("") ভেতরে।', 'Use print() to show something. Text goes inside quotes ("").'), t('print("Hello, Bangladesh!")\nprint("আমি কোড লিখছি")\nprint(2 + 3)', 'print("Hello, Bangladesh!")\nprint("I am writing code")\nprint(2 + 3)'), t('চ্যালেঞ্জ: দুই লাইনে তোমার নাম আর বয়স প্রিন্ট করো।', 'Challenge: print your name and your age on two lines.'), o => o.length >= 2],
      [t('২. চলক ও অঙ্ক', '2. Variables & maths'), t('চলক হলো নাম দেওয়া বাক্স। = দিয়ে মান রাখো। + − * / ** (ঘাত) % (ভাগশেষ)।', 'A variable is a named box. Use = to store a value. Operators: + − * / ** (power) % (remainder).'), t('apple = 12\nprice = 15\ntotal = apple * price\nprint("মোট দাম:", total)\nprint("৭ ভাগ ২-এর ভাগশেষ:", 7 % 2)\nprint("২ এর ১০ ঘাত:", 2 ** 10)', 'apple = 12\nprice = 15\ntotal = apple * price\nprint("Total price:", total)\nprint("7 divided by 2 remainder:", 7 % 2)\nprint("2 to the power 10:", 2 ** 10)'), t('চ্যালেঞ্জ: আয়তের দৈর্ঘ্য ৮, প্রস্থ ৫ — ক্ষেত্রফল ৪০ প্রিন্ট করো।', 'Challenge: a rectangle is 8 by 5 — print its area 40.'), o => o.some(l => /\b40\b/.test(l))],
      [t('৩. স্ট্রিং (লেখা)', '3. Strings'), t('লেখাকে + দিয়ে জোড়া যায়, * দিয়ে বারবার। len() দেয় দৈর্ঘ্য।', 'Join text with +, repeat it with *. len() gives the length.'), 'name = "Rafi"\ngreet = "Hello, " + name + "!"\nprint(greet)\nprint("ha" * 3)\nprint(len(name))', t('চ্যালেঞ্জ: "*" দিয়ে ১০টা তারার একটা লাইন প্রিন্ট করো।', 'Challenge: print a line of 10 stars using "*".'), o => o.some(l => l.trim() === '**********')],
      [t('৪. for লুপ', '4. for loops'), t('একই কাজ বারবার: for i in range(1, 6) মানে i = ১,২,৩,৪,৫। লুপের ভেতরের লাইন ৪ স্পেস ভেতরে।', 'Repeat work: for i in range(1, 6) gives i = 1,2,3,4,5. The loop body is indented 4 spaces.'), 'for i in range(1, 6):\n    print(i, "x 7 =", i * 7)', t('চ্যালেঞ্জ: ৯-এর নামতা ১ থেকে ১০ পর্যন্ত (শেষ লাইনে ৯০)।', 'Challenge: the 9 times table from 1 to 10 (last line ends in 90).'), o => o.length >= 10 && /\b90\b/.test(o[o.length - 1])],
      [t('৫. if / else', '5. if / else'), t('শর্ত সত্য হলে এক কাজ, না হলে আরেক। তুলনা: == (সমান), != , <, >, <=, >=', 'Do one thing if a condition is true, otherwise another. Compare with ==, !=, <, >, <=, >=.'), t('marks = 78\nif marks >= 80:\n    print("A+")\nelif marks >= 70:\n    print("A")\nelse:\n    print("আরও চেষ্টা করো")', 'marks = 78\nif marks >= 80:\n    print("A+")\nelif marks >= 70:\n    print("A")\nelse:\n    print("Keep trying")'), t('চ্যালেঞ্জ: ১ থেকে ১০ পর্যন্ত শুধু জোড় সংখ্যা প্রিন্ট করো (২ ৪ ৬ ৮ ১০)।', 'Challenge: print only the even numbers from 1 to 10.'), o => o.join(' ').split(/\s+/).filter(Boolean).join(',') === '2,4,6,8,10'],
      [t('৬. while লুপ', '6. while loops'), t('শর্ত যতক্ষণ সত্য, ততক্ষণ ঘুরবে। শর্ত বদলানো ভুলে গেলে চিরকাল ঘুরবে!', 'Repeats while the condition is true. Forget to change it and it loops forever!'), t('savings = 0\nweek = 0\nwhile savings < 100:\n    savings = savings + 15\n    week = week + 1\nprint("সপ্তাহ:", week, "জমা:", savings)', 'savings = 0\nweek = 0\nwhile savings < 100:\n    savings = savings + 15\n    week = week + 1\nprint("Week:", week, "Saved:", savings)'), t('চ্যালেঞ্জ: ১ থেকে শুরু করে দ্বিগুণ করতে থাকো, ১০০০ পার হলে থামো — শেষ সংখ্যা ১০২৪।', 'Challenge: start at 1 and keep doubling until it passes 1000 — print 1024.'), o => o.some(l => /\b1024\b/.test(l))],
      [t('৭. লিস্ট', '7. Lists'), t('অনেক জিনিস একসাথে: [ ] এর ভেতরে। append() দিয়ে যোগ, for দিয়ে প্রতিটা দেখা।', 'Many items together in [ ]. Add with append(), visit each with for.'), t('fruits = ["আম", "কাঁঠাল", "লিচু"]\nfruits.append("কলা")\nfor f in fruits:\n    print("আমি খাই", f)\nprint("মোট:", len(fruits))\nprint("সবচেয়ে বড়:", max([4, 9, 2]))', 'fruits = ["mango", "jackfruit", "lychee"]\nfruits.append("banana")\nfor f in fruits:\n    print("I eat", f)\nprint("Total:", len(fruits))\nprint("Largest:", max([4, 9, 2]))'), t('চ্যালেঞ্জ: [3, 8, 5, 10] লিস্টের যোগফল ২৬ প্রিন্ট করো (sum বা লুপ দিয়ে)।', 'Challenge: print the sum of [3, 8, 5, 10], which is 26.'), o => o.some(l => /\b26\b/.test(l))],
      [t('৮. ফাংশন', '8. Functions'), t('বারবার লাগে এমন কাজের নাম দাও: def নাম(ইনপুট): … return ফলাফল', 'Name a reusable job: def name(inputs): … return result'), t('def area(r):\n    return 3.14 * r * r\n\nfor r in range(1, 4):\n    print("ব্যাসার্ধ", r, "ক্ষেত্রফল", area(r))', 'def area(r):\n    return 3.14 * r * r\n\nfor r in range(1, 4):\n    print("radius", r, "area", area(r))'), t('চ্যালেঞ্জ: def square(n) বানাও, square(12) প্রিন্ট করলে ১৪৪ আসবে।', 'Challenge: write def square(n) so that print(square(12)) shows 144.'), o => o.some(l => /\b144\b/.test(l))]
    ];
    let li = 0, stars = U.store.get('pyStars', []);
    root.innerHTML = `<div class="row" id="pyL"></div><div class="box" id="pyI" style="font-size:17px"></div><textarea id="pyC" spellcheck="false" autocapitalize="off" autocomplete="off" style="width:100%;min-height:190px;font-family:monospace;font-size:16px;line-height:1.5;padding:12px;border-radius:12px;border:2px solid var(--line);background:#1d2340;color:#e9ecef;tab-size:4"></textarea><div class="row"><span id="pyB"></span></div><pre id="pyO" style="background:#000;color:#8ce99a;border-radius:12px;padding:12px;min-height:80px;font-size:15px;white-space:pre-wrap;overflow:auto"></pre><div id="pyX"></div>`;
    const C = root.querySelector('#pyC'), O = root.querySelector('#pyO');
    C.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const s = C.selectionStart; C.value = C.value.slice(0, s) + '    ' + C.value.slice(C.selectionEnd); C.selectionStart = C.selectionEnd = s + 4; } if (e.key === 'Enter') { const s = C.selectionStart, line = C.value.slice(0, s).split('\n').pop(), ind = line.match(/^ */)[0] + (/:\s*$/.test(line) ? '    ' : ''); e.preventDefault(); C.value = C.value.slice(0, s) + '\n' + ind + C.value.slice(C.selectionEnd); C.selectionStart = C.selectionEnd = s + 1 + ind.length; } });
    // ---- ছোট্ট পাইথন → জাভাস্ক্রিপ্ট অনুবাদক ----
    function expr(e) { const S = []; e = e.replace(/"([^"\\]*(?:\\.[^"\\]*)*)"|'([^'\\]*(?:\\.[^'\\]*)*)'/g, m => { S.push(m); return '\u0000' + (S.length - 1) + '\u0000'; });
      if (/[;`{}$]|=>|\bnew\b|\bfunction\b|\bwindow\b|\bdocument\b|\beval\b|\bimport\b|\bconstructor\b|\bglobalThis\b|\bself\b|\bfetch\b|\blocation\b|\bparent\b|\btop\b|\blocalStorage\b|__/.test(e)) throw new Error(t('এই চিহ্ন/শব্দ এখানে চলে না', 'This symbol/word is not supported here'));
      e = e.replace(/\bTrue\b/g, 'true').replace(/\bFalse\b/g, 'false').replace(/\bNone\b/g, 'null').replace(/\band\b/g, '&&').replace(/\bor\b/g, '||').replace(/\bnot\b/g, '!').replace(/(\w+|\))\s*\/\/\s*(\w+)/g, 'Math.floor($1/$2)').replace(/\.append\(/g, '.push(');
      e = e.replace(/(\u0000\d+\u0000)\s*\*\s*(\w+|\([^()]*\))/g, '$1.repeat($2)');
      return e.replace(/\u0000(\d+)\u0000/g, (_, i) => S[i]); }
    function compile(src) { const lines = src.replace(/\t/g, '    ').split('\n'), out = [], stack = [0], names = new Set(); let opened = false;
      lines.forEach((raw, n) => { const code = raw.replace(/#.*$/, ''); if (!code.trim()) return; const ind = code.match(/^ */)[0].length, s = code.trim();
        if (ind > stack[stack.length - 1]) { if (!opened) throw new Error(t(`লাইন ${n + 1}: অপ্রত্যাশিত ইনডেন্ট`, `Line ${n + 1}: unexpected indent`)); stack.push(ind); }
        while (ind < stack[stack.length - 1]) { stack.pop(); out.push('}'); }
        if (ind !== stack[stack.length - 1]) throw new Error(t(`লাইন ${n + 1}: ইনডেন্ট মিলছে না`, `Line ${n + 1}: indentation does not match`));
        let m; const before = out.length;
        if ((m = s.match(/^for\s+(\w+)\s+in\s+(.+):$/))) { names.add(m[1]); out.push(`for (${m[1]} of __it(${expr(m[2])})) { __tick();`); }
        else if ((m = s.match(/^while\s+(.+):$/))) out.push(`while (${expr(m[1])}) { __tick();`);
        else if ((m = s.match(/^if\s+(.+):$/))) out.push(`if (${expr(m[1])}) {`);
        else if ((m = s.match(/^elif\s+(.+):$/))) { if (out[out.length - 1] !== '}') throw new Error(t(`লাইন ${n + 1}: elif-এর আগে if লাগবে`, `Line ${n + 1}: elif needs an if`)); out[out.length - 1] = `} else if (${expr(m[1])}) {`; }
        else if (/^else\s*:$/.test(s)) { if (out[out.length - 1] !== '}') throw new Error(t(`লাইন ${n + 1}: else-এর আগে if লাগবে`, `Line ${n + 1}: else needs an if`)); out[out.length - 1] = '} else {'; }
        else if ((m = s.match(/^def\s+(\w+)\s*\(([^)]*)\)\s*:$/))) { names.add(m[1]); out.push(`${m[1]} = function(${m[2]}) { let ${'__x'};`); }
        else if ((m = s.match(/^return\b(.*)$/))) out.push(`return ${expr(m[1] || 'None')};`);
        else if ((m = s.match(/^(\w+)\s*([+\-*/%]?)=\s*(.+)$/)) && !/^(\w+)\s*==/.test(s)) { names.add(m[1]); out.push(m[2] ? `${m[1]} = ${m[1]} ${m[2]} (${expr(m[3])});` : `${m[1]} = ${expr(m[3])};`); }
        else if (/^(break|continue|pass)$/.test(s)) out.push(s === 'pass' ? ';' : s + ';');
        else out.push(expr(s) + ';');
        opened = /:$/.test(s); });
      while (stack.length > 1) { stack.pop(); out.push('}'); }
      return 'let ' + ['__dummy'].concat([...names]).join(',') + ';\n' + out.join('\n'); }
    function run() { const out = []; let ticks = 0, buf = '';
      const fmt = v => v === true ? 'True' : v === false ? 'False' : v == null ? 'None' : Array.isArray(v) ? '[' + v.map(x => typeof x === 'string' ? "'" + x + "'" : fmt(x)).join(', ') + ']' : typeof v === 'number' && !Number.isInteger(v) ? String(Math.round(v * 1e10) / 1e10) : String(v);
      const env = { print: (...a) => { out.push(a.map(fmt).join(' ')); }, range: (a, b, c) => { if (b === undefined) { b = a; a = 0; } c = c || 1; const r = []; for (let i = a; c > 0 ? i < b : i > b; i += c) { r.push(i); if (r.length > 1e5) break; } return r; }, len: x => x.length, str: x => fmt(x), int: x => Math.trunc(+x), float: x => +x, abs: Math.abs, max: (...a) => Math.max(...(a.length === 1 ? a[0] : a)), min: (...a) => Math.min(...(a.length === 1 ? a[0] : a)), sum: a => a.reduce((s, x) => s + x, 0), round: (x, d) => d ? Math.round(x * 10 ** d) / 10 ** d : Math.round(x), __it: x => typeof x === 'string' ? [...x] : x, __tick: () => { if (++ticks > 200000) throw new Error(t('লুপ থামছে না! শর্তটা দেখো (অসীম লুপ)', 'The loop never stops! Check the condition (infinite loop)')); } };
      O.textContent = ''; O.style.color = '#8ce99a';
      const fail = (syntax, msg) => { out.push('❌ ' + (syntax ? t('লেখায় ভুল (সিনট্যাক্স) — উদ্ধৃতিচিহ্ন, বন্ধনী আর : দেখো', 'Syntax error — check quotes, brackets and :') : msg)); O.style.color = '#ff8787'; Snd.play('bad'); };
      let js; try { js = compile(C.value).replace(/(\d)\s*\*\*\s*/g, '$1 ** '); } catch (e) { fail(e instanceof SyntaxError, e.message); return finish(); }
      // নিরাপত্তা: কোড চলে আলাদা তালাবদ্ধ ফ্রেমে (runner.html) — অ্যাপের ডেটা ছুঁতে পারে না। এক-ফাইলের অফলাইন সংস্করণে সেই ফ্রেম নেই, তখন এখানেই চলে।
      const loopMsg = t('লুপ থামছে না! শর্তটা দেখো (অসীম লুপ)', 'The loop never stops! Check the condition (infinite loop)');
      const local = () => { try { const f = new Function(...Object.keys(env), '"use strict";\n' + js); f(...Object.values(env)); } catch (e) { fail(e instanceof SyntaxError, e.message); } finish(); };
      if (location.protocol === 'file:') return local();
      PYRUN(js, loopMsg).then(r => { r.out.forEach(l => out.push(l)); if (r.err) fail(r.err.syntax, r.err.message); finish(); }).catch(err => { if (err === 'nosandbox') return local(); fail(false, loopMsg); finish(); });
      return;
      function finish() {
      let i = 0; const show = () => { if (!O.isConnected) return; if (i < out.length) { O.textContent += out[i++] + '\n'; Snd.play('tick', 1.3); setTimeout(show, 90); } else check(out); }; show(); } }
    function check(out) { const X = root.querySelector('#pyX'); if (out.some(l => l.startsWith('❌'))) { X.innerHTML = ''; return; } if (L[li][4](out)) { if (!stars.includes(li)) { stars.push(li); U.store.set('pyStars', stars); tabs(); } X.innerHTML = `<p style="font-size:18px">⭐ ${t('চ্যালেঞ্জ পূর্ণ!', 'Challenge complete!')}</p>`; U.win(); } else { X.innerHTML = `<p class="hint">${t('কোড চলেছে ✅ এবার চ্যালেঞ্জটা পূরণ করো।', 'The code ran ✅ Now complete the challenge.')}</p>`; Snd.play('good'); } }
    function tabs() { const T = root.querySelector('#pyL'); T.innerHTML = ''; L.forEach((l, i) => T.append(U.btn((stars.includes(i) ? '⭐' : '') + U.bn(i + 1), () => { li = i; lesson(); }, i === li ? 'pri sm' : 'sm'))); }
    function lesson() { const l = L[li]; root.querySelector('#pyI').innerHTML = `<b style="font-size:20px">${U.esc(l[0])}</b><p>${U.esc(l[1])}</p><p>🎯 ${U.esc(l[3])}</p>`; C.value = l[2]; O.textContent = ''; root.querySelector('#pyX').innerHTML = ''; tabs(); Snd.play('whoosh'); }
    root.querySelector('#pyB').append(U.btn('▶ ' + t('চালাও', 'Run'), run, 'pri'), U.btn('↺ ' + t('আগের কোড', 'Reset code'), () => { C.value = L[li][2]; }), U.btn(t('পরের পাঠ ▶', 'Next lesson ▶'), () => { li = (li + 1) % L.length; lesson(); }));
    lesson();
  }
});
