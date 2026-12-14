/*
 * live.js — এই মুহূর্তে কতজন খেলাঘরে আছে (লাইভ গোনা)
 *
 * কীভাবে কাজ করে:
 *  - প্রতিটা খোলা ট্যাব একটা এলোমেলো, একবারের আইডি বানায় (ডিভাইসে জমা থাকে না, নাম/ইমেইল/লোকেশন নেই)।
 *  - সেই আইডি দিয়ে একটা খোলা (public) MQTT সার্ভারে WebSocket-এ "আমি আছি" জানায়, প্রতি ৩০ সেকেন্ডে আবার।
 *  - সবার "আমি আছি" শুনে গোনে কতজন গত ~৯০ সেকেন্ডে সক্রিয় ছিল। ট্যাব বন্ধ হলে নিজের চিহ্ন মুছে দেয়।
 *  - সাথে যায় শুধু মহাদেশের নাম (ব্রাউজারের সময়-অঞ্চল থেকে, যেমন "Asia") — দেশ, শহর বা IP অ্যাপ কোথাও রাখে না।
 *  - তুমি যা টাইপ করো, তোমার অগ্রগতি — কিছুই পাঠানো হয় না।
 *  - গোনায় থাকতে না চাইলে লাইভ-চিপে চেপে বন্ধ করা যায় (glab_live = off); তখন কোনো সংযোগই হয় না।
 * সার্ভারটা বিনা অ্যাকাউন্টের খোলা পরীক্ষামূলক সার্ভার, তাই কখনো বন্ধ থাকলে চিপটা শুধু লুকিয়ে যায়।
 */
(function () {
  const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  const BASE = 'misu60/khelaghor/live/v1/';
  const HB = 30000, TTL = 90000;
  const EN = () => !!(window.Lab && Lab.lang === 'en');
  const L = (bn, en) => (EN() ? en : bn);
  const N = n => (EN() ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]));
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  if (typeof WebSocket === 'undefined' || typeof TextEncoder === 'undefined') return;

  const rid = () => { const a = new Uint8Array(8); (self.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => a[i] = Math.random() * 256); return [...a].map(b => b.toString(36).padStart(2, '0')).join('').slice(0, 12).padEnd(12, '0'); };
  const ID = rid();
  const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } })();
  const CONT = ['Asia', 'Europe', 'Africa', 'America', 'Australia', 'Pacific', 'Atlantic', 'Indian', 'Antarctica'].find(c => tz.startsWith(c)) || '';
  const CNAME = { Asia: ['এশিয়া', 'Asia'], Europe: ['ইউরোপ', 'Europe'], Africa: ['আফ্রিকা', 'Africa'], America: ['আমেরিকা', 'Americas'], Australia: ['অস্ট্রেলিয়া', 'Australia'], Pacific: ['প্রশান্ত মহাসাগরীয়', 'Pacific'], Atlantic: ['আটলান্টিক', 'Atlantic'], Indian: ['ভারত মহাসাগরীয়', 'Indian Ocean'], Antarctica: ['অ্যান্টার্কটিকা', 'Antarctica'], '': ['অজানা', 'Unknown'] };
  const TE = new TextEncoder(), TD = new TextDecoder();

  // ---------- ছোট্ট MQTT 3.1.1 ক্লায়েন্ট (QoS 0) ----------
  const str = s => { const b = TE.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const len = n => { const o = []; do { let d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; o.push(d); } while (n > 0); return o; };
  const pkt = (h, body) => new Uint8Array([h, ...len(body.length), ...body]);
  const pConnect = () => pkt(0x10, [...str('MQTT'), 4, 0x02 | 0x04 | 0x20, 0, 45, ...str('kg' + ID), ...str(BASE + ID), 0, 0]);
  const pSub = () => pkt(0x82, [0, 1, ...str(BASE + '+'), 0]);
  const pPub = (topic, payload, retain) => { const p = TE.encode(payload); return pkt(0x30 | (retain ? 1 : 0), [...str(topic), ...p]); };

  const peers = new Map(); // id -> {t, c}
  const MAXP = 20000; // ভুয়া বার্তার বন্যা ঠেকাতে সীমা
  let ws = null, bi = 0, hb = null, ping = null, buf = new Uint8Array(0), up = false, tries = 0, stopped = false;
  const send = p => { try { if (ws && ws.readyState === 1) ws.send(p); } catch (e) {} };
  const beat = () => send(pPub(BASE + ID, JSON.stringify({ t: Date.now(), c: CONT }), true));

  function onData(chunk) {
    const a = new Uint8Array(buf.length + chunk.length); a.set(buf); a.set(chunk, buf.length); buf = a;
    for (;;) {
      if (buf.length < 2) return;
      let m = 1, n = 0, i = 1, d;
      do { if (i >= buf.length) return; d = buf[i++]; n += (d & 127) * m; m *= 128; } while (d & 128 && i < 5);
      if (buf.length < i + n) return;
      const h = buf[0], body = buf.subarray(i, i + n); buf = buf.slice(i + n);
      const type = h >> 4;
      if (type === 2) { if (body[1] === 0) { up = true; tries = 0; send(pSub()); beat(); clearInterval(hb); hb = setInterval(beat, HB); clearInterval(ping); ping = setInterval(() => send(new Uint8Array([0xC0, 0])), 25000); } }
      else if (type === 3) {
        const tl = (body[0] << 8) | body[1], topic = TD.decode(body.subarray(2, 2 + tl)), q = (h >> 1) & 3;
        const pl = body.subarray(2 + tl + (q ? 2 : 0)), id = topic.slice(BASE.length);
        if (!/^[0-9a-z]{12}$/.test(id) || pl.length > 200) continue;
        if (!pl.length) { peers.delete(id); continue; }
        try { const o = JSON.parse(TD.decode(pl)); const t = +o.t; if (!t) continue;
          // পুরোনো (retained) চিহ্ন হলে পাঠানোর সময় দেখে বিচার; নতুন বার্তা হলে এখনকার সময় ধরো
          const seen = (h & 1) ? Math.min(t, Date.now()) : Date.now();
          if (peers.size >= MAXP && !peers.has(id)) continue;
          peers.set(id, { t: seen, c: typeof o.c === 'string' ? o.c.slice(0, 12) : '' }); } catch (e) {}
      }
    }
  }
  function connect() {
    if (stopped) return;
    const lu = get('glab_liveUrl'), url = lu && /^ws:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(lu) ? lu : BROKERS[bi % BROKERS.length];
    try { ws = new WebSocket(url, 'mqtt'); } catch (e) { return retry(); }
    ws.binaryType = 'arraybuffer'; buf = new Uint8Array(0); up = false;
    const to = setTimeout(() => { if (!up) try { ws.close(); } catch (e) {} }, 8000);
    ws.onopen = () => send(pConnect());
    ws.onmessage = e => onData(new Uint8Array(e.data));
    ws.onclose = ws.onerror = () => { clearTimeout(to); if (ws && ws._done) return; if (ws) ws._done = 1; up = false; clearInterval(hb); clearInterval(ping); peers.clear(); draw(); retry(); };
  }
  function retry() { if (stopped) return; tries++; bi++; setTimeout(connect, Math.min(60000, 2000 * tries)); }
  function leave() { send(pPub(BASE + ID, '', true)); }
  addEventListener('pagehide', leave);
  // অন্য ট্যাবে চালু/বন্ধ করলে এই ট্যাবও মেনে চলে
  addEventListener('storage', e => { if (e.key !== 'glab_live') return; if (e.newValue === 'off') { stopped = true; leave(); try { ws && ws.close(); } catch (x) {} } else if (stopped) { stopped = false; tries = 0; connect(); } draw(); });

  // ---------- দেখানো ----------
  function counts() { const now = Date.now(), by = {}; let n = 0;
    for (const [id, p] of peers) { if (now - p.t > TTL) { peers.delete(id); continue; } n++; by[p.c] = (by[p.c] || 0) + 1; }
    if (up && !peers.has(ID)) { n++; by[CONT] = (by[CONT] || 0) + 1; }
    return { n, by }; }
  let chip = null;
  function draw() {
    if (!chip) { const pill = document.querySelector('header .topBtns'); if (!pill) return;
      chip = document.createElement('button'); chip.id = 'liveChip'; chip.className = 'liveChip'; chip.setAttribute('data-keep-bn', '');
      pill.insertBefore(chip, pill.firstChild); chip.onclick = pop; }
    const off = get('glab_live') === 'off';
    if (off) { chip.hidden = false; chip.className = 'liveChip off'; chip.innerHTML = `<i></i>${L('লাইভ বন্ধ', 'Live off')}`; chip.title = L('লাইভ গোনা বন্ধ করা আছে', 'Live count is off'); return; }
    if (!up) { chip.hidden = true; return; }
    const { n } = counts(); chip.hidden = false; chip.className = 'liveChip';
    chip.innerHTML = `<i></i><b>${N(n)}</b> ${L('জন লাইভ', 'live')}`; chip.title = L(`এই মুহূর্তে ${N(n)} জন খেলাঘর ব্যবহার করছে`, `${n} people using the app right now`);
    const d = document.getElementById('liveDlg'); if (d && d.open) fill(d);
  }
  function fill(d) {
    const off = get('glab_live') === 'off', { n, by } = counts();
    const rows = Object.entries(by).sort((a, b) => b[1] - a[1]).map(([c, k]) => `<li><span>${(CNAME[c] || CNAME[''])[EN() ? 1 : 0]}</span><b>${N(k)}</b></li>`).join('');
    d.innerHTML = `<h2 style="margin:0 0 4px">🟢 ${off ? L('লাইভ গোনা বন্ধ', 'Live count is off') : L(`এই মুহূর্তে ${N(n)} জন খেলছে ও শিখছে`, `${n} learning right now`)}</h2>
      ${off ? '' : `<p class="sub">${L('পৃথিবীর যেখান থেকেই কেউ খুলুক, গত দেড় মিনিটে যারা সক্রিয় ছিল তাদের গোনা হয়।', 'Everyone with the app open anywhere in the world, active in the last 90 seconds.')}</p><ul class="liveList">${rows}</ul>`}
      <p class="keys">${L('🔒 শুধু একটা এলোমেলো একবারের আইডি আর মহাদেশের নাম যায় — নাম, দেশ, শহর, তুমি কী লিখছ, কিছুই না। সংযোগটা একটা খোলা MQTT সার্ভারের মাধ্যমে হয়; সেই সার্ভার যেকোনো ওয়েবসাইটের মতো সংযোগের IP দেখতে পায়।', '🔒 Only a random one-time ID and your continent are sent — no name, country, city or anything you type. It goes through a public MQTT server, which (like any website) can see the connection’s IP.')}</p>
      <div class="bar"><button class="btn ${off ? 'pri' : ''}" id="liveTg">${off ? L('লাইভ গোনা চালু করো', 'Turn live count on') : L('আমাকে গোনায় ধরো না (বন্ধ)', 'Don’t count me (turn off)')}</button><button class="btn" id="liveX">${L('বন্ধ', 'Close')}</button></div>`;
    d.querySelector('#liveX').onclick = () => d.close();
    d.querySelector('#liveTg').onclick = () => { if (off) { set('glab_live', 'on'); stopped = false; tries = 0; connect(); } else { set('glab_live', 'off'); stopped = true; leave(); try { ws && ws.close(); } catch (e) {} } draw(); fill(d); };
  }
  function pop() { let d = document.getElementById('liveDlg'); if (!d) { d = document.createElement('dialog'); d.id = 'liveDlg'; d.className = 'liveDlg'; document.body.appendChild(d); d.onclick = e => { if (e.target === d) d.close(); }; } fill(d); d.showModal(); }

  function start() { draw(); setInterval(draw, 5000); if (get('glab_live') === 'off') { stopped = true; return; } connect(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.KG_LIVE = { count: () => counts().n, up: () => up };
})();
