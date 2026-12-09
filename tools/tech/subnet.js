// IP ও সাবনেট — ঠিকানা, মাস্ক, নেটওয়ার্ক — বাইনারিতে দেখো
Lab.register({
  id: 'subnet', order: 470, name: 'IP ঠিকানা ও সাবনেট', en: 'IP & subnetting', zh: 'IP与子网', cat: 'network', grades: [9, 10, 11, 12, 13, 14, 15, 16],
  desc: 'IPv4, /CIDR মাস্ক, কয়টা ডিভাইস ধরবে',
  icon: '<svg viewBox="0 0 64 64"><text x="32" y="28" text-anchor="middle" font-family="monospace" font-weight="800" font-size="13" fill="#0b7285">192.168</text><text x="32" y="46" text-anchor="middle" font-family="monospace" font-weight="800" font-size="13" fill="#e8590c">/24</text></svg>',
  help: '<p><b>কী শিখবে:</b> প্রতিটি ডিভাইসের একটা IPv4 ঠিকানা — ৪টা বাইট (৩২ বিট), যেমন 192.168.1.10। সাবনেট মাস্ক বলে কতগুলো বিট “নেটওয়ার্ক”, বাকিগুলো “হোস্ট” (ডিভাইস)।</p><ul><li><b style="color:#0b7285">নীল বিট</b> = নেটওয়ার্ক অংশ, <b style="color:#e8590c">কমলা বিট</b> = হোস্ট অংশ।</li><li>/24 মানে প্রথম ২৪ বিট নেটওয়ার্ক → হোস্ট বিট ৮ → ২⁸ − ২ = ২৫৪টা ডিভাইস।</li><li>নেটওয়ার্ক ঠিকানা = IP AND মাস্ক; ব্রডকাস্ট = হোস্ট বিট সব ১।</li><li><b>চ্যালেঞ্জ:</b> দুটো ডিভাইস কি একই নেটওয়ার্কে? সঠিক উত্তর দাও।</li><li>প্রাইভেট রেঞ্জ: 10.x, 172.16–31.x, 192.168.x — বাসার ওয়াইফাইতে এগুলোই থাকে।</li></ul>',
  mount(root, U) {
    let ip = [192, 168, 1, 10], cidr = 24;
    root.innerHTML = '<div class="row" id="snI"></div><div id="snS"></div><div id="snB"></div><div class="box" id="snO"></div><div class="box" id="snQ"></div>';
    const I = root.querySelector('#snI');
    ip.forEach((v, i) => { const inp = U.el('input', { type: 'number', min: 0, max: 255, value: v, inputmode: 'numeric', style: 'width:76px;font-size:20px;padding:6px;border-radius:10px;border:2px solid var(--line);font-family:monospace' }); inp.oninput = () => { ip[i] = U.clamp(+inp.value || 0, 0, 255); Snd.play('tick'); show(); }; I.append(inp); if (i < 3) I.append(U.el('b', {}, '.')); });
    I.append(U.el('b', { style: 'font-size:22px' }, ' /'));
    root.querySelector('#snS').append(U.slider('মাস্ক /CIDR', 8, 30, cidr, 1, v => { cidr = v; Snd.play('slide', 0.6 + v / 30); show(); }, v => '/' + U.bn(v)));
    const n32 = a => ((a[0] << 24) >>> 0) + (a[1] << 16) + (a[2] << 8) + a[3], toA = n => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255], s = a => a.join('.');
    const mask = c => c ? (0xFFFFFFFF << (32 - c)) >>> 0 : 0;
    function show() { const m = mask(cidr), x = n32(ip), net = (x & m) >>> 0, bc = (net | (~m >>> 0)) >>> 0, hosts = Math.max(0, 2 ** (32 - cidr) - 2);
      const bits = x.toString(2).padStart(32, '0');
      root.querySelector('#snB').innerHTML = `<div style="display:grid;grid-template-columns:repeat(32,minmax(0,1fr));gap:2px;margin:10px 0">${bits.split('').map((b, i) => `<div style="aspect-ratio:1/1.6;display:grid;place-items:center;border-radius:4px;font-family:monospace;font-weight:800;font-size:clamp(9px,2vw,15px);color:#fff;background:${i < cidr ? '#0b7285' : '#e8590c'};${i % 8 === 7 && i < 31 ? 'margin-right:4px' : ''};transition:background .25s">${b}</div>`).join('')}</div>`;
      const priv = ip[0] === 10 || (ip[0] === 172 && ip[1] >= 16 && ip[1] <= 31) || (ip[0] === 192 && ip[1] === 168);
      root.querySelector('#snO').innerHTML = `<div class="kv" style="font-family:monospace"><span>সাবনেট মাস্ক</span><b>${s(toA(m))}</b><span>নেটওয়ার্ক ঠিকানা</span><b style="color:#0b7285">${s(toA(net))}/${cidr}</b><span>প্রথম ডিভাইস</span><b>${s(toA(cidr < 31 ? net + 1 : net))}</b><span>শেষ ডিভাইস</span><b>${s(toA(cidr < 31 ? bc - 1 : bc))}</b><span>ব্রডকাস্ট</span><b style="color:#e8590c">${s(toA(bc))}</b><span>কয়টা ডিভাইস</span><b style="font-size:22px">${U.bn(hosts.toLocaleString('en-IN'))}</b><span>ধরন</span><b>${priv ? '🏠 প্রাইভেট (বাসা/অফিসের ভেতরে)' : '🌍 পাবলিক (ইন্টারনেটে)'}</b></div><p class="hint">হোস্ট বিট = ${U.bn(32 - cidr)} → ২<sup>${U.bn(32 - cidr)}</sup> − ২ (নেটওয়ার্ক আর ব্রডকাস্ট বাদ)</p>`; }
    const cidrRoom = c => c - 17;
    function quiz() { if (!root.querySelector('#snQ')) return; const c = [16, 20, 24, 25, 26, 27, 28][U.rand(0, 6)], a = [192, 168, U.rand(0, 255), U.rand(1, 254)], b = a.slice(); const flip = U.rand(0, 1); const hb = 32 - c;
      let bn = n32(b); bn = flip ? (bn ^ (1 << (hb + U.rand(0, Math.max(0, Math.min(3, cidrRoom(c))))))) >>> 0 : ((bn & mask(c)) | U.rand(1, 2 ** hb - 2)) >>> 0; const B2 = toA(bn), same = ((n32(a) & mask(c)) >>> 0) === ((bn & mask(c)) >>> 0);
      const Q = root.querySelector('#snQ'); Q.innerHTML = `<b>🎯 চ্যালেঞ্জ:</b> <span style="font-family:monospace;font-size:18px">${s(a)}/${c}</span> আর <span style="font-family:monospace;font-size:18px">${s(B2)}/${c}</span> — একই নেটওয়ার্কে?<div class="row" id="snA"></div>`;
      const ans = v => { if (v === same) { U.good(); } else { U.bad(same ? 'একই নেটওয়ার্ক — প্রথম ' + U.bn(c) + ' বিট মিলে গেছে' : 'আলাদা — নেটওয়ার্ক বিট মেলেনি'); } ip = a.slice(); cidr = c; root.querySelectorAll('#snI input').forEach((x, i) => x.value = ip[i]); const sl = root.querySelector('#snS').firstChild; if (sl && sl.set) sl.set(c); show(); setTimeout(quiz, 1600); };
      Q.querySelector('#snA').append(U.btn('✅ হ্যাঁ, একই', () => ans(true)), U.btn('❌ না, আলাদা', () => ans(false))); }
    show(); quiz();
  }
});
