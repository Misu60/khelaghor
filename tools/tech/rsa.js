// RSA — পাবলিক কি দিয়ে তালা, প্রাইভেট কি দিয়ে খোলা (ছোট মৌলিক সংখ্যা দিয়ে হাতে-কলমে)
Lab.register({
  id: 'rsa', order: 510, name: 'RSA তালা-চাবি', en: 'RSA public-key', zh: 'RSA公钥加密', cat: 'security', grades: [10, 11, 12, 13, 14, 15, 16],
  desc: 'মৌলিক সংখ্যা দিয়ে ইন্টারনেটের তালা',
  icon: '<svg viewBox="0 0 64 64"><rect x="6" y="30" width="26" height="24" rx="4" fill="#0b7285"/><path d="M11 30v-7a8 8 0 0 1 16 0v7" fill="none" stroke="#0b7285" stroke-width="5"/><circle cx="46" cy="22" r="9" fill="none" stroke="#e8590c" stroke-width="5"/><path d="M46 31v24M46 44h7M46 50h5" stroke="#e8590c" stroke-width="5"/></svg>',
  help: '<p><b>কী শিখবে:</b> HTTPS, ব্যাংকিং অ্যাপ, হোয়াটসঅ্যাপ — সবাই পাবলিক-কি ক্রিপ্টোগ্রাফি ব্যবহার করে। তালা (পাবলিক কি) সবাইকে দেওয়া যায়, কিন্তু খোলার চাবি (প্রাইভেট কি) শুধু তোমার কাছে।</p><ol><li>দুটো মৌলিক সংখ্যা p, q বাছো → n = p×q</li><li>φ = (p−1)(q−1); e বাছো যেন gcd(e, φ) = ১</li><li>d বের করো যেন e×d ≡ ১ (mod φ)</li><li>তালা: c = mᵉ mod n · খোলা: m = cᵈ mod n</li></ol><p>নিরাপত্তার রহস্য: n দেওয়া থাকলে p আর q খুঁজে পাওয়া (উৎপাদকে ভাঙা) খুব বড় সংখ্যায় প্রায় অসম্ভব। আসল RSA-তে n প্রায় ৬০০ অঙ্কের!</p>',
  mount(root, U) {
    const PR = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
    let p = 61, q = 53, e = 17, msg = 'HI';
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    const inv = (a, m) => { let [r0, r1, s0, s1] = [m, a % m, 0, 1]; while (r1) { const t = Math.floor(r0 / r1);[r0, r1] = [r1, r0 - t * r1];[s0, s1] = [s1, s0 - t * s1]; } return ((s0 % m) + m) % m; };
    const pw = (b, x, m) => { let r = 1n, B = BigInt(b) % BigInt(m), X = BigInt(x), M = BigInt(m); while (X > 0n) { if (X & 1n) r = r * B % M; B = B * B % M; X >>= 1n; } return Number(r); };
    root.innerHTML = '<div class="row" id="rsP"></div><div class="box" id="rsK"></div><div class="row"><span>বার্তা:</span><input id="rsM" value="HI" maxlength="8" style="font-size:20px;padding:8px;border-radius:10px;border:2px solid var(--line);font-family:monospace;width:160px"></div><div id="rsO"></div><div class="box" id="rsF"></div>';
    const sel = (lab, v, cb) => { const s = U.el('select', { style: 'font-size:18px;padding:6px;border-radius:10px' }); PR.forEach(x => s.append(U.el('option', { value: x }, String(x)))); s.value = v; s.onchange = () => { cb(+s.value); Snd.play('click'); calc(); }; const w = U.el('label', { class: 'row', style: 'gap:4px' }, lab); w.append(s); return w; };
    root.querySelector('#rsP').append(sel('p =', p, v => p = v), sel('q =', q, v => q = v), U.btn('🎲 নতুন চাবি', () => { const a = U.shuffle(PR.slice()); p = a[0]; q = a[1]; root.querySelectorAll('#rsP select').forEach((s, i) => s.value = [p, q][i]); calc(); Snd.play('magic'); }));
    root.querySelector('#rsM').oninput = e2 => { msg = e2.target.value.toUpperCase(); calc(); };
    function calc() { if (p === q) { root.querySelector('#rsK').innerHTML = '⚠️ p আর q আলাদা হতে হবে'; return; }
      const n = p * q, ph = (p - 1) * (q - 1); e = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 65537].find(x => x < ph && gcd(x, ph) === 1); const d = inv(e, ph);
      root.querySelector('#rsK').innerHTML = `<div class="kv" style="font-family:monospace"><span>n = p × q</span><b>${p} × ${q} = ${n}</b><span>φ = (p−1)(q−1)</span><b>${ph}</b><span>🔓 পাবলিক কি (সবাইকে দাও)</span><b style="color:#0b7285">(e=${e}, n=${n})</b><span>🔑 প্রাইভেট কি (গোপন!)</span><b style="color:#e8590c">(d=${d}, n=${n})</b><span>যাচাই e×d mod φ</span><b>${e}×${d} mod ${ph} = ${(e * d) % ph} ✅</b></div>`;
      const ms = [...msg].map(c => c.charCodeAt(0)).filter(c => c < n);
      const O = root.querySelector('#rsO'); O.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0">${ms.map((m, i) => { const c = pw(m, e, n), b = pw(c, d, n); return `<div class="box" style="text-align:center;font-family:monospace;min-width:110px;animation:pop .4s ${i * 150}ms both"><div style="font-size:24px">${U.esc(String.fromCharCode(m))}</div><div>m = ${m}</div><div style="color:#0b7285">↓ m<sup>${e}</sup> mod ${n}</div><div style="font-size:22px;background:#0b7285;color:#fff;border-radius:8px">🔒 ${c}</div><div style="color:#e8590c">↓ c<sup>${d}</sup> mod ${n}</div><div style="font-size:22px">${b} = <b>${U.esc(String.fromCharCode(b))}</b> ✅</div></div>`; }).join('')}</div>`;
      Snd.play('whoosh');
      const F = root.querySelector('#rsF'); F.innerHTML = `<b>🦹 হ্যাকার হয়ে দেখো:</b> শুধু n = ${n} জানা আছে। p আর q খুঁজে বের করো: <span id="rsA"></span><p class="hint">ছোট n সহজ, কিন্তু ৬০০ অঙ্কের n ভাঙতে সব কম্পিউটার মিলে কোটি কোটি বছর লাগবে। (ভবিষ্যতের কোয়ান্টাম কম্পিউটার এটা ভাঙতে পারে — তাই এখন “পোস্ট-কোয়ান্টাম” ক্রিপ্টোগ্রাফি আসছে।)</p>`;
      U.ask(F.querySelector('#rsA'), 'ছোট মৌলিক উৎপাদকটি =', Math.min(p, q), () => U.win('ফ্যাক্টর করে ফেলেছো — তুমি প্রাইভেট কি বের করতে পারবে!')); }
    calc();
  }
});
