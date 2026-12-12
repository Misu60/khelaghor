/*
 * kvoice.js — প্রাণবন্ত কণ্ঠ (ব্রাউজারের Text-to-Speech, আরও ভালোভাবে)
 *  - ডিভাইসে থাকা সবচেয়ে স্বাভাবিক ভয়েস বেছে নেয় (Natural/Neural/Google/Enhanced আগে)
 *  - লম্বা লেখা বাক্যে ভেঙে পড়ে, যাতে মাঝপথে থেমে না যায়
 *  - প্রশংসার সময় একটু উঁচু সুর আর দ্রুত লয় — শুনতে আনন্দের
 *  - 🗣️ বোতামে চাপলে সেটিংস: চালু/বন্ধ, ভয়েস বাছাই, গতি, সুর, শুনে দেখা
 *  কোনো তথ্য ইন্টারনেটে পাঠানো হয় না (ডিভাইসের নিজের ভয়েস ব্যবহার হয়; কিছু ব্রাউজারের অনলাইন ভয়েস ব্রাউজার নিজেই চালায়)।
 */
(function () {
  const S = window.speechSynthesis; let voices = [], keep = [];
  const get = (k, d) => { try { const v = localStorage.getItem('glab_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem('glab_' + k, JSON.stringify(v)); } catch (e) {} };
  let cfg = Object.assign({ rate: 1, pitch: 1.1, bn: '', en: '' }, get('voiceCfg', {}));
  const load = () => { try { voices = S ? S.getVoices() : []; } catch (e) { voices = []; } };
  if (S) { load(); try { S.addEventListener('voiceschanged', load); } catch (e) { S.onvoiceschanged = load; } let n = 0; const t = setInterval(() => { load(); if (voices.length || ++n > 20) clearInterval(t); }, 300); }
  const norm = l => (l || '').replace('_', '-').toLowerCase();
  const list = lang => voices.filter(v => norm(v.lang).startsWith(lang));
  const score = v => (/natural|neural|online/i.test(v.name) ? 6 : 0) + (/google/i.test(v.name) ? 4 : 0) + (/premium|enhanced|siri/i.test(v.name) ? 3 : 0) + (/bd/.test(norm(v.lang)) ? 1 : 0) + (/nabanita|tanishaa|pradeep|bashkar/i.test(v.name) ? 2 : 0);
  function pick(lang) { if (!voices.length) load(); const L = lang.slice(0, 2), mine = cfg[L] && voices.find(v => v.name === cfg[L]); if (mine) return mine; return list(L).sort((a, b) => score(b) - score(a))[0] || null; }
  function speak(text, lang, mood, onend) {
    if (!S || !text) return false; lang = lang || 'bn-BD'; const v = pick(lang); if (!v && !/^en/.test(lang)) return false;
    text = String(text).replace(/<[^>]+>/g, ' ').replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, '').replace(/\s+/g, ' ').trim(); if (!text) return false;
    const parts = text.match(/[^।.!?…]+[।.!?…]*/g) || [text];
    try { S.cancel(); } catch (e) {}
    const cheer = mood === 'cheer';
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p.trim()); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = lang;
      u.rate = Math.min(1.6, cfg.rate * (cheer ? 1.06 : 1)); u.pitch = Math.min(2, cfg.pitch * (cheer ? 1.15 : 1) * (i % 2 ? .97 : 1)); u.volume = 1;
      keep.push(u); if (keep.length > 12) keep.shift();
      if (i === parts.length - 1 && onend) u.onend = u.onerror = onend;
      setTimeout(() => { try { S.speak(u); } catch (e) {} }, 60);
    });
    return true;
  }
  // ---------- সেটিংস প্যানেল ----------
  function panel(T, onToggle, isOn) {
    load(); let d = document.querySelector('#kvPanel');
    if (!d) { d = document.createElement('dialog'); d.id = 'kvPanel'; d.className = 'kvPanel'; document.body.appendChild(d); }
    const opts = L => list(L).sort((a, b) => score(b) - score(a)).map(v => `<option value="${v.name.replace(/"/g, '&quot;')}" ${pick(L) === v ? 'selected' : ''}>${v.name} (${v.lang})</option>`).join('');
    d.innerHTML = `<h3 style="margin:0 0 8px">🗣️ ${T('কণ্ঠ (ভয়েস)', 'Voice')}</h3>
      <label class="kvRow"><span>${T('কণ্ঠে বলা', 'Speak aloud')}</span><button class="btn ${isOn() ? 'pri' : ''}" id="kvOn">${isOn() ? T('চালু ✓', 'On ✓') : T('বন্ধ', 'Off')}</button></label>
      <label class="kvRow"><span>${T('বাংলা ভয়েস', 'Bangla voice')}</span><select id="kvBn">${opts('bn') || `<option>${T('এই ডিভাইসে নেই', 'Not on this device')}</option>`}</select></label>
      <label class="kvRow"><span>${T('ইংরেজি ভয়েস', 'English voice')}</span><select id="kvEn">${opts('en')}</select></label>
      <label class="kvRow"><span>${T('গতি', 'Speed')} <b id="kvRv">${cfg.rate.toFixed(2)}</b></span><input type="range" id="kvR" min=".6" max="1.4" step=".05" value="${cfg.rate}"></label>
      <label class="kvRow"><span>${T('সুর (পিচ)', 'Pitch')} <b id="kvPv">${cfg.pitch.toFixed(2)}</b></span><input type="range" id="kvP" min=".7" max="1.6" step=".05" value="${cfg.pitch}"></label>
      ${list('bn').length ? '' : `<p class="hint">${T('এই ফোনে বাংলা ভয়েস নেই। Android: Settings → Google Text-to-speech → Install voice data → বাংলা (বাংলাদেশ)। iPhone: Settings → Accessibility → Spoken Content → Voices → Bangla। কম্পিউটারে Edge ব্রাউজারে “Nabanita (Natural)” ভয়েস খুব সুন্দর।', 'No Bangla voice on this device. Android: Settings → Google Text-to-speech → Install voice data → Bangla. iPhone: Settings → Accessibility → Spoken Content → Voices. On a computer, Edge has a lovely “Nabanita (Natural)” voice.')}</p>`}
      <div class="row" style="justify-content:flex-end"><button class="btn" id="kvTest">▶ ${T('শুনে দেখো', 'Test')}</button><button class="btn pri" id="kvX">${T('ঠিক আছে', 'Done')}</button></div>`;
    const save = () => set('voiceCfg', cfg);
    d.querySelector('#kvOn').onclick = () => { onToggle(); panel(T, onToggle, isOn); };
    d.querySelector('#kvBn').onchange = e => { cfg.bn = e.target.value; save(); test(); };
    d.querySelector('#kvEn').onchange = e => { cfg.en = e.target.value; save(); speak('Great job! Keep going.', 'en-US', 'cheer'); };
    d.querySelector('#kvR').oninput = e => { cfg.rate = +e.target.value; d.querySelector('#kvRv').textContent = cfg.rate.toFixed(2); save(); };
    d.querySelector('#kvP').oninput = e => { cfg.pitch = +e.target.value; d.querySelector('#kvPv').textContent = cfg.pitch.toFixed(2); save(); };
    const test = () => document.documentElement.lang === 'en' ? speak('Hello! Let’s learn by playing. Well done!', 'en-US', 'cheer') : (speak('হ্যালো! চলো, খেলতে খেলতে শিখি। দারুণ হয়েছে!', 'bn-BD', 'cheer') || speak('Hello! Let’s learn by playing!', 'en-US', 'cheer'));
    d.querySelector('#kvTest').onclick = test; d.querySelector('#kvR').onchange = test; d.querySelector('#kvP').onchange = test;
    d.querySelector('#kvX').onclick = () => d.close();
    if (!d.open) d.showModal();
  }
  window.KVOICE = { speak, panel, has: lang => { load(); return !!pick(lang || 'bn-BD'); }, cancel: () => { try { S.cancel(); } catch (e) {} } };
})();
