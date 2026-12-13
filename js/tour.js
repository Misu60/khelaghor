/*
 * tour.js — যেকোনো টুলে “🎬 কীভাবে খেলবে” অ্যানিমেশন।
 * একটা হাত (👆) পর্দায় ঘুরে ঘুরে প্রতিটা নিয়ন্ত্রণ দেখায়: স্লাইডার সত্যি সত্যি সরে (টুলটাও সাথে সাথে বদলায়),
 * বোতাম আর বিকল্পগুলো ঝলমল করে, ছবিতে কোথায় চাপ দিতে হবে দেখায় — সাথে বাংলা/ইংরেজিতে ছোট নির্দেশ।
 * কিছু বদলে গেলে শেষে আগের অবস্থায় ফিরিয়ে দেয়। যেকোনো জায়গায় চাপ দিলে থামে।
 */
(function () {
  let run = 0;
  const T = (b, e) => (document.documentElement.lang === 'en' ? e : b);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function label(el) {
    if (el.matches('input[type=range]')) { const s = el.closest('.sl'); return s && s.querySelector('span') ? s.querySelector('span').textContent.trim() : ''; }
    return (el.innerText || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  }
  function targets(stage) {
    const vis = el => { const r = el.getBoundingClientRect(); return r.width > 8 && r.height > 8 && getComputedStyle(el).visibility !== 'hidden'; };
    const out = [], seen = new Set(), add = (el, kind) => { if (!el || seen.has(el) || !vis(el) || out.length >= 7) return; seen.add(el); out.push({ el, kind }); };
    stage.querySelectorAll('.seg').forEach(s => add(s, 'seg'));
    stage.querySelectorAll('input[type=range]').forEach(s => add(s, 'range'));
    const fig = stage.querySelector('svg.fig, canvas, .arGrid, .grid, table'); if (fig) add(fig, 'fig');
    stage.querySelectorAll('form.ask input').forEach(s => add(s, 'ask'));
    stage.querySelectorAll('button.btn.pri, button.btn').forEach(b => { if (!b.closest('.seg')) add(b, 'btn'); });
    return out.slice(0, 7);
  }
  function text(t) {
    const l = label(t.el);
    return { range: T(`স্লাইডারটা টানো${l ? ` — “${l}”` : ''}। দেখো ছবিটা কীভাবে বদলায়।`, `Drag the slider${l ? ` — “${l}”` : ''} and watch the picture change.`),
      seg: T('এখান থেকে একটা বিকল্প বেছে নাও — মোড বা মাত্রা বদলায়।', 'Pick an option here — it switches mode or level.'),
      fig: T('ছবি বা ছকে চাপ দাও, কোথাও কোথাও টেনেও দেখা যায়।', 'Tap the picture or grid — some parts can be dragged.'),
      ask: T('উত্তর এখানে লিখে “যাচাই” চাপো।', 'Type your answer here and press Check.'),
      btn: T(`“${l}” বোতাম চাপলে কাজটা শুরু হয়।`, `Press “${l}” to make it happen.`) }[t.kind];
  }
  async function moveHand(hand, el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' }); await wait(450);
    const r = el.getBoundingClientRect(); hand.style.left = (r.left + Math.min(r.width / 2, 120)) + 'px'; hand.style.top = (r.top + r.height / 2) + 'px'; await wait(650);
  }
  async function start(stage) {
    const my = ++run, ts = targets(stage); if (!ts.length) return;
    const hand = document.createElement('div'); hand.className = 'tourHand'; hand.textContent = '👆';
    const tip = document.createElement('div'); tip.className = 'tourTip';
    const veil = document.createElement('button'); veil.className = 'tourStop'; veil.textContent = T('⏹ থামাও', '⏹ Stop');
    document.body.append(hand, tip, veil); const stop = () => { run++; }; veil.onclick = stop; addEventListener('hashchange', stop, { once: true }); document.addEventListener('pointerdown', stop, { once: true, capture: true });
    const r0 = stage.getBoundingClientRect(); hand.style.left = (r0.left + 20) + 'px'; hand.style.top = (r0.top + 20) + 'px';
    const restore = [];
    try {
      for (let i = 0; i < ts.length && my === run; i++) {
        const t = ts[i]; await moveHand(hand, t.el); if (my !== run) break;
        const r = t.el.getBoundingClientRect(); tip.innerHTML = `<b>${i + 1}/${ts.length}</b> ${text(t)}`; tip.style.left = Math.max(8, Math.min(innerWidth - 290, r.left)) + 'px'; tip.style.top = (r.bottom + 10 + 70 > innerHeight ? r.top - 80 : r.bottom + 10) + 'px'; tip.classList.add('on');
        t.el.classList.add('tourGlow'); hand.classList.add('tap');
        if (t.kind === 'range') { const el = t.el, v0 = +el.value, mn = +el.min, mx = +el.max, st = +el.step || 1; restore.push(() => { if (!el.isConnected) return; el.value = v0; el.dispatchEvent(new Event('input', { bubbles: true })); });
          const go = async to => { const n = 14; for (let k = 1; k <= n && my === run && el.isConnected; k++) { const v = Math.round((+el.value + (to - +el.value) * k / n) / st) * st; el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); const rr = el.getBoundingClientRect(); hand.style.left = (rr.left + (v - mn) / (mx - mn || 1) * rr.width) + 'px'; await wait(60); } };
          await go(mn + (mx - mn) * .8); await go(mn + (mx - mn) * .25); await go(v0); }
        else await wait(1900);
        hand.classList.remove('tap'); t.el.classList.remove('tourGlow'); tip.classList.remove('on'); await wait(200);
      }
      if (my === run) { tip.innerHTML = '🎉 ' + T('এবার তুমি নিজে চেষ্টা করো!', 'Now you try!'); tip.classList.add('on'); await wait(1600); }
    } finally { restore.forEach(f => { try { f(); } catch (e) {} }); ts.forEach(t => t.el.classList.remove('tourGlow')); hand.remove(); tip.remove(); veil.remove(); }
  }
  window.LabTour = { start };
})();
