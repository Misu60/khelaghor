/*
 * scan-read.js — স্ক্যান করে পড়ে শোনাও, বলে লেখো (খেলাঘর)
 *  - বই, খাতা, পোস্টার, সাইনবোর্ডের লেখা পড়তে না পারলে: ক্যামেরা ধরো বা ছবি বাছো → লেখা চিনে (বাংলা, ইংরেজি, আরবি)
 *    জোরে পড়ে শোনায়, আর লেখার বিষয় মিলিয়ে কোন টুলে শিখবে দেখায়।
 *  - 🎤 বলে লেখো: মাইকে বললে লেখা হয়ে যায় (বানান শেখা, প্রশ্ন লেখা)।
 *  - “আমার খাতা”-য় জমা রাখা যায়; পরে আবার শোনা যায়।
 *  নিরাপত্তা: লেখা চেনার প্রোগ্রাম চলে আলাদা তালাবদ্ধ ফ্রেমে (ocr.html, sandbox) — অ্যাপের ডেটা দেখতে পায় না;
 *  ছবি আপলোড হয় না; টুল ছাড়লে বা অ্যাপ পেছনে গেলে ক্যামেরা-মাইক সাথে সাথে বন্ধ।
 */
(function () {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const LANGS = [['ben+eng', 'বাংলা + English', 'bn-BD'], ['eng', 'English', 'en-US'], ['ara', 'العربية (আরবি)', 'ar-SA']];
  let frame = null, ready = false, pend = null, reqId = 0, onMsg = null;
  function ocrFrame(cb) {
    onMsg = cb;
    if (frame && frame.isConnected) return frame;
    frame = document.createElement('iframe'); frame.src = 'ocr.html'; frame.setAttribute('sandbox', 'allow-scripts'); frame.setAttribute('referrerpolicy', 'no-referrer'); frame.hidden = true; frame.title = 'OCR'; ready = false;
    document.body.appendChild(frame);
    if (!window.__kgOcrL) { window.__kgOcrL = 1; addEventListener('message', e => { if (!frame || e.source !== frame.contentWindow || e.origin !== 'null') return; const m = e.data || {};
      if (m.type === 'ready') { ready = true; if (pend) { frame.contentWindow.postMessage(pend, '*'); pend = null; } return; } if (m.id === reqId && onMsg) onMsg(m); }); }
    return frame;
  }
  const notes = () => { const v = Lab.U.store.get('notes', []); return Array.isArray(v) ? v.filter(x => x && typeof x.tx === 'string').slice(-200) : []; };

  Lab.register({
    id: 'scan-read', order: 1, name: 'স্ক্যান করে পড়ে শোনাও', en: 'Scan & read aloud', zh: '扫一扫 · 读给我听', cat: 'study', grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], icon: '📷',
    desc: 'ক্যামেরায় লেখা স্ক্যান করো — অ্যাপ পড়ে শোনাবে, কোন টুলে শিখবে দেখাবে; মাইকে বলে লেখো', descEn: 'Scan text with the camera — it reads it aloud and shows where to learn it; speak to type',
    help: '<p>যে লেখা পড়তে পারছ না, তার দিকে ক্যামেরা ধরে “স্ক্যান” চাপো (বা ছবি বাছো)। অ্যাপ লেখাটা চিনে জোরে পড়ে শোনাবে। চাইলে “আমার খাতা”-য় রাখো। 🎤 চেপে বললে কথাগুলো লেখা হয়ে যাবে।</p><p>প্রথমবার লেখা চেনার প্রোগ্রাম ইন্টারনেট থেকে কয়েক MB নামে। ছবি কোথাও আপলোড হয় না।</p>',
    helpEn: '<p>Point the camera at text you can’t read and tap “Scan” (or pick a photo). The app reads it aloud. Save it to “My notebook” if you like. Tap 🎤 and speak to type.</p><p>The first time, the text-reading program downloads a few MB. Photos are never uploaded.</p>',
    mount(root, U) {
      const t = U.t; let stream = null, rec = null;
      root.innerHTML = `<div class="scanR">
        <div class="srBox" id="srBox"><video id="srVid" playsinline muted></video><div class="srGuide"></div></div>
        <div class="row" style="flex-wrap:wrap;gap:8px" id="srBtns"></div>
        <div class="srProg"><i id="srBar"></i></div><p class="hint" id="srStat" hidden></p>
        <label class="hint" for="srText">${t('লেখা (ঠিক করে নিতে পারো, বা নিজে লিখো/বলো)', 'Text (fix it, or type/speak it yourself)')}</label>
        <textarea id="srText" rows="4" maxlength="2000" style="width:100%;font-size:20px;border-radius:12px;border:2px solid var(--line);padding:10px;background:var(--paper)"></textarea>
        <div class="row" style="flex-wrap:wrap;gap:8px" id="srAct"></div>
        <div id="srTools"></div><div id="srNotes"></div>
        <p class="hint">🔒 ${t('ছবি ফোনের ভেতরেই পড়া হয়, আপলোড হয় না। লেখা চেনার প্রোগ্রাম (tesseract.js) আলাদা তালাবদ্ধ ফ্রেমে চলে — অ্যাপের তথ্য দেখতে পায় না। কথা থেকে লেখা ব্রাউজারের নিজের সুবিধা; কিছু ব্রাউজার (যেমন Chrome) অডিও তাদের সার্ভারে পাঠায় — শুধু 🎤 চাপলে।', 'Photos are read on your device, never uploaded. The text reader (tesseract.js) runs in a separate locked frame that can’t see app data. Speech-to-text is the browser’s own feature; some browsers (e.g. Chrome) send audio to their servers — only when you tap 🎤.')}</p></div>`;
      const q = s => root.querySelector(s), ta = q('#srText');
      const stat = (s, p) => { const e = q('#srStat'); if (!e) return; e.textContent = s || ''; e.hidden = !s; const b = q('#srBar'); if (b) b.style.width = p != null ? Math.round(p * 100) + '%' : '0'; };
      let lang = U.store.get('srLang', Lab.lang === 'en' ? 'eng' : 'ben+eng'); if (!LANGS.some(l => l[0] === lang)) lang = 'ben+eng';
      const stopCam = () => { if (stream) { stream.getTracks().forEach(x => x.stop()); stream = null; } const v = q('#srVid'); if (v) v.srcObject = null; const b = q('#srBox'); if (b) b.classList.remove('live'); };
      const stopMic = () => { try { rec && rec.abort(); } catch (e) {} rec = null; const m = q('#srMic'); if (m) m.classList.remove('on'); };
      const vis = () => { if (document.hidden) { stopCam(); stopMic(); } }; document.addEventListener('visibilitychange', vis);
      async function cam() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !isSecureContext) return stat(t('এখানে ক্যামেরা চালানো যায় না — “ছবি বাছো” দিয়ে চেষ্টা করো।', 'Camera isn’t available here — try “Pick a photo”.'));
        try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 } }, audio: false }); if (!q('#srVid')) return stopCam(); q('#srVid').srcObject = stream; await q('#srVid').play().catch(() => {}); q('#srBox').classList.add('live'); stat(''); }
        catch (e) { stat(e && e.name === 'NotAllowedError' ? t('ক্যামেরার অনুমতি দেওয়া হয়নি।', 'Camera permission denied.') : t('ক্যামেরা চালু করা গেল না।', 'Couldn’t start the camera.')); }
      }
      function blobOf(src, w, h, crop) {
        const cx = crop ? w * .05 : 0, cy = crop ? h * .2 : 0, cw = crop ? w * .9 : w, ch = crop ? h * .6 : h, k = Math.min(1, 1800 / Math.max(cw, ch)), c = document.createElement('canvas');
        c.width = Math.round(cw * k); c.height = Math.round(ch * k); const g = c.getContext('2d'); g.drawImage(src, cx, cy, cw, ch, 0, 0, c.width, c.height);
        try { const d = g.getImageData(0, 0, c.width, c.height), a = d.data; let lo = 255, hi = 0; for (let i = 0; i < a.length; i += 4) { const y = (a[i] * 299 + a[i + 1] * 587 + a[i + 2] * 114) / 1000; a[i] = y; lo = Math.min(lo, y); hi = Math.max(hi, y); }
          const r = hi - lo > 20 ? 255 / (hi - lo) : 1; for (let i = 0; i < a.length; i += 4) { const y = (a[i] - lo) * r; a[i] = a[i + 1] = a[i + 2] = y; } g.putImageData(d, 0, 0); } catch (e) {}
        return new Promise(res => c.toBlob(res, 'image/png'));
      }
      function ocr(blob) {
        if (!blob || blob.size > 8e6) return stat(t('ছবিটা খুব বড়।', 'Image too large.'));
        reqId++; const msg = { type: 'ocr', id: reqId, img: blob, lang };
        stat(t('লেখা পড়া হচ্ছে… (প্রথমবার একটু সময় লাগবে)', 'Reading the text… (slower the first time)'), .05);
        const f = ocrFrame(m => { if (!q('#srText')) return;
          if (m.type === 'prog') stat(/recogn/i.test(m.s) ? t('লেখা চেনা হচ্ছে… ', 'Recognising… ') + Math.round(m.p * 100) + '%' : t('প্রস্তুত হচ্ছে… ', 'Preparing… ') + Math.round(m.p * 100) + '%', m.p);
          else if (m.type === 'done') { const tx = String(m.text || '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 2000); ta.value = tx; stat(tx ? '' : t('লেখা পাওয়া যায়নি — কাছে ধরো, আলো বাড়াও।', 'No text found — hold closer, add light.')); after(); if (tx) read(); }
          else if (m.type === 'err') stat(t('লেখা পড়া গেল না (প্রথমবার ইন্টারনেট লাগে)। নিজে লিখে বা বলে দেখো।', 'Couldn’t read it (needs internet the first time). Type or speak it instead.')); });
        if (ready) f.contentWindow.postMessage(msg, '*'); else pend = msg;
      }
      const lng = () => /[؀-ۿ]/.test(ta.value) ? 'ar-SA' : /[ঀ-৿]/.test(ta.value) ? 'bn-BD' : /[a-z]/i.test(ta.value) ? 'en-US' : (LANGS.find(l => l[0] === lang) || LANGS[0])[2];
      function read() { const tx = ta.value.trim(); if (!tx) return; const was = Lab.voiceOn; Lab.voiceOn = true; U.say(tx.slice(0, 600), lng()); Lab.voiceOn = was; }
      function after() {
        const box = q('#srTools'); if (!box) return; const res = window.KG_COACH ? KG_COACH.find(ta.value.slice(0, 300), 4) : [];
        box.innerHTML = res.length ? `<p class="hint" style="margin:10px 0 4px">📚 ${t('এই লেখার বিষয় শিখতে পারো এখানে:', 'Learn this topic here:')}</p><div class="chList">${res.map(tl => `<a class="chItem" href="#${tl.id}"><span class="ic sm">${tl.icon || ''}</span><span><b>${U.esc(t(tl.name, tl.en || tl.name))}</b><small>${U.esc(t(tl.desc || '', tl.descEn || tl.desc || ''))}</small></span></a>`).join('')}</div>` : '';
      }
      function drawNotes() {
        const box = q('#srNotes'); if (!box) return; const N = notes().slice().reverse();
        box.innerHTML = `<h3 style="margin:16px 0 6px">📒 ${t('আমার খাতা', 'My notebook')} <small class="hint">(${U.bn(N.length)})</small></h3>` + (N.length ? N.slice(0, 50).map((n, i) => `<div class="srNote"><p dir="auto">${U.esc(n.tx)}</p><small class="hint">${new Date(n.at).toLocaleDateString(Lab.lang === 'en' ? 'en-GB' : 'bn-BD')}</small><span><button class="iconBtn" data-say="${i}" aria-label="${t('শোনো', 'Listen')}">🔊</button><button class="iconBtn" data-rm="${i}" aria-label="${t('মুছো', 'Delete')}">🗑️</button></span></div>`).join('') : `<p class="hint">${t('এখনো কিছু রাখা হয়নি।', 'Nothing saved yet.')}</p>`);
        box.querySelectorAll('[data-say]').forEach(b => b.onclick = () => { const was = Lab.voiceOn; Lab.voiceOn = true; const tx = N[+b.dataset.say].tx; U.say(tx.slice(0, 600), /[؀-ۿ]/.test(tx) ? 'ar-SA' : /[ঀ-৿]/.test(tx) ? 'bn-BD' : 'en-US'); Lab.voiceOn = was; });
        box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const x = N[+b.dataset.rm]; U.store.set('notes', notes().filter(n => n.at !== x.at)); drawNotes(); });
      }
      function mic() {
        if (rec) return stopMic();
        if (!SR) { ta.focus(); return stat(t('এখানে সরাসরি কথা-চেনা নেই — ফোনের কি-বোর্ডের 🎤 চেপে বলো, লেখা এই ঘরে উঠবে।', 'No speech recognition here — use the 🎤 key on your keyboard.')); }
        try { rec = new SR(); rec.lang = (LANGS.find(l => l[0] === lang) || LANGS[0])[2]; rec.interimResults = true; rec.continuous = true; const base = ta.value ? ta.value + ' ' : '';
          let fin = ''; rec.onresult = e => { let tmp = ''; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript; else tmp += e.results[i][0].transcript; } ta.value = (base + fin + tmp).slice(0, 2000); };
          rec.onend = () => { rec = null; const m = q('#srMic'); if (m) m.classList.remove('on'); after(); };
          rec.onerror = e => { if (e.error === 'not-allowed') stat(t('মাইক্রোফোনের অনুমতি দেওয়া হয়নি।', 'Microphone permission denied.')); };
          rec.start(); q('#srMic').classList.add('on'); stat(t('শুনছি… বলো। থামাতে আবার 🎤 চাপো।', 'Listening… tap 🎤 again to stop.')); } catch (e) { rec = null; }
      }
      const B = q('#srBtns');
      B.append(U.btn('📷 ' + t('ক্যামেরা চালু', 'Start camera'), cam, 'pri'),
        U.btn('📸 ' + t('স্ক্যান', 'Scan'), async () => { const v = q('#srVid'); if (!stream || !v.videoWidth) return cam(); ocr(await blobOf(v, v.videoWidth, v.videoHeight, true)); }, 'pri'),
        U.btn('⏹ ' + t('ক্যামেরা বন্ধ', 'Stop camera'), stopCam));
      const fl = U.el('input', { type: 'file', accept: 'image/*', hidden: '' }), pb = U.btn('🖼 ' + t('ছবি বাছো', 'Pick a photo'), () => fl.click());
      fl.onchange = async () => { const f = fl.files[0]; fl.value = ''; if (!f || !/^image\//.test(f.type) || f.size > 25e6) return; try { const bmp = await createImageBitmap(f); ocr(await blobOf(bmp, bmp.width, bmp.height, false)); } catch (e) { stat(t('ছবিটা খোলা গেল না।', 'Couldn’t open the image.')); } };
      B.append(pb, fl, U.seg(LANGS.map(l => [l[0], l[1]]), lang, v => { lang = v; U.store.set('srLang', v); }));
      const A = q('#srAct');
      A.append(U.btn('🔊 ' + t('পড়ে শোনাও', 'Read aloud'), read, 'pri'));
      const mb = U.btn('🎤 ' + t('বলে লেখো', 'Speak to type'), mic); mb.id = 'srMic'; A.append(mb);
      A.append(U.btn('📒 ' + t('খাতায় রাখো', 'Save to notebook'), () => { const tx = ta.value.trim().slice(0, 2000); if (!tx) return; const N = notes(); N.push({ tx, at: Date.now() }); U.store.set('notes', N.slice(-200)); drawNotes(); U.good(t('খাতায় রাখা হলো!', 'Saved!')); }),
        U.btn('✕ ' + t('মুছো', 'Clear'), () => { ta.value = ''; after(); }));
      let tm = 0; ta.oninput = () => { clearTimeout(tm); tm = setTimeout(after, 400); };
      drawNotes();
      return () => { stopCam(); stopMic(); document.removeEventListener('visibilitychange', vis); onMsg = null; };
    }
  });
})();
