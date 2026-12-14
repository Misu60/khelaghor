/*
 * smart-coach.js — স্মার্ট কোচ (খেলাঘর)
 *  ডিভাইসের ভেতরের তথ্য দেখে নিয়ম-ভিত্তিক সাহায্য (বাইরের কোনো AI বা সার্ভার নয়):
 *  - রোজকার পরিকল্পনা: দিনে কটা টুল (২–৬) — শ্রেণি অনুযায়ী, কম-দেখা বিষয় আগে। আজ শেষ না হলে বাকিগুলো কাল সবার আগে আসে।
 *  - একটা টুল "শেষ" ধরা হয় যখন জেতো, ২টা সঠিক উত্তর দাও, বা ২ মিনিট খেলো।
 *  - পুরোনো টুল ঝালাই (৭ দিন আগে খেলা), বারবার ভুল হওয়া টুল আবার চেষ্টা, বিষয়ের ভারসাম্য, দিনে কটা টুল ভালো — পরামর্শ।
 *  - রিমাইন্ডার: অ্যান্ড্রয়েড অ্যাপে নোটিফিকেশন; ওয়েবে অ্যাপ খোলা থাকলে নোটিফিকেশন আর ক্যালেন্ডারে (.ics) যোগ।
 *  - জ্ঞান-সহায়ক: “ভগ্নাংশ কীভাবে শিখব?”, “আলো কেন বাঁকে” — লিখে বা বলে খোঁজো; মিলে যাওয়া টুল খুলে দেয়।
 */
(function () {
  const { U, tools, CATS, SUBJECTS } = Lab, t = U.t, $ = s => document.querySelector(s);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const dayOf = s => Math.floor(new Date(s + 'T00:00:00').getTime() / 864e5);
  const C = Object.assign({ n: 3, grade: 0, plan: null, hist: {}, last: {}, bad: {}, goodT: {} }, U.store.get('coach', {}));
  ['hist', 'last', 'bad', 'goodT'].forEach(k => { if (!C[k] || typeof C[k] !== 'object') C[k] = {}; });
  const save = () => U.store.set('coach', C);
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const subjOf = tl => { const c = CATS.find(x => x.id === tl.cat); return c ? c.s : ''; };
  const tn = tl => t(tl.name, tl.en || tl.name);
  const SELF = ['smart-coach', 'scan-read'];

  // ---------- পরিকল্পনা ----------
  function fits(tl) { if (!C.grade || !tl.grades || !tl.grades.length) return true; return C.grade >= Math.min(...tl.grades) - 1 && C.grade <= Math.max(...tl.grades) + 1; }
  function makePlan() {
    const td = today(); if (C.plan && C.plan.date === td) return C.plan;
    let carry = [];
    if (C.plan && C.plan.date) { const left = C.plan.list.filter(id => !C.plan.done[id]); C.hist[C.plan.date] = [C.plan.list.length - left.length, C.plan.list.length]; carry = left.slice(0, C.n); }
    const P = U.store.get('progress', {}), seen = P.seen || {};
    const bySubj = {}; tools.forEach(tl => { const s = subjOf(tl); bySubj[s] = bySubj[s] || [0, 0]; bySubj[s][1]++; if (seen[tl.id]) bySubj[s][0]++; });
    const cov = s => bySubj[s] ? bySubj[s][0] / bySubj[s][1] : 1;
    let h = 0; for (const c of td) h = (h * 31 + c.charCodeAt(0)) >>> 0; const rnd = i => ((h ^ (i * 2654435761)) >>> 0) % 1000;
    const cand = tools.filter(tl => !SELF.includes(tl.id) && !carry.includes(tl.id) && fits(tl));
    const fresh = cand.filter(tl => !seen[tl.id]).sort((a, b) => cov(subjOf(a)) - cov(subjOf(b)) || rnd(tools.indexOf(a)) - rnd(tools.indexOf(b)));
    const list = carry.slice(); const used = new Set(list.map(id => subjOf(tools.find(x => x.id === id) || {})));
    // ১টা পুরোনো টুল ঝালাই
    const old = cand.filter(tl => C.last[tl.id] && dayOf(td) - dayOf(C.last[tl.id]) >= 7).sort((a, b) => (C.last[a.id] < C.last[b.id] ? -1 : 1))[0];
    for (const tl of fresh) { if (list.length >= C.n - (old ? 1 : 0)) break; if (used.has(subjOf(tl)) && fresh.length > C.n * 3) continue; list.push(tl.id); used.add(subjOf(tl)); }
    for (const tl of fresh) { if (list.length >= C.n - (old ? 1 : 0)) break; if (!list.includes(tl.id)) list.push(tl.id); }
    if (old && list.length < C.n) list.push(old.id);
    for (const tl of cand) { if (list.length >= C.n) break; if (!list.includes(tl.id)) list.push(tl.id); }
    C.plan = { date: td, list: list.slice(0, Math.max(C.n, carry.length)), done: {}, carry: carry.length, review: old ? old.id : '' };
    save(); return C.plan;
  }
  function mark(id) { const p = makePlan(); if (p.list.includes(id) && !p.done[id]) { p.done[id] = 1; save(); const left = p.list.filter(x => !p.done[x]).length;
      setTimeout(() => U.toast(left ? t(`🧠 কোচ: আজকের পরিকল্পনার একটা শেষ! আর ${U.bn(left)}টা বাকি`, `🧠 Coach: one done! ${left} to go today`) : t('🧠 কোচ: আজকের সব কাজ শেষ — দারুণ! 🎉', '🧠 Coach: today’s plan complete — great! 🎉'), 'win'), 1600); } }
  // খেলার তথ্য সংগ্রহ (শুধু এই ডিভাইসে)
  const cur = () => location.hash.slice(1);
  const g0 = U.good, w0 = U.win, b0 = U.bad;
  U.good = function () { const id = cur(); if (id && !SELF.includes(id)) { const k = today() + id; C.goodT[k] = (C.goodT[k] || 0) + 1; for (const x in C.goodT) if (!x.startsWith(today())) delete C.goodT[x]; save(); if (C.goodT[k] >= 2) mark(id); } return g0.apply(this, arguments); };
  U.win = function () { const id = cur(); if (id && !SELF.includes(id)) mark(id); return w0.apply(this, arguments); };
  U.bad = function () { const id = cur(); if (id && !SELF.includes(id)) { C.bad[id] = (C.bad[id] || 0) + 1; save(); } return b0.apply(this, arguments); };
  let timer = 0;
  function onRoute() { clearTimeout(timer); const id = cur(); if (tools.some(x => x.id === id) && !SELF.includes(id)) { C.last[id] = today(); save(); timer = setTimeout(() => { if (cur() === id && document.visibilityState === 'visible') mark(id); }, 120000); } else homeCard(); }
  addEventListener('hashchange', onRoute);
  (function hours() { const h = new Date().getHours(), hrs = U.store.get('hours', Array(24).fill(0)), st = new Date().toDateString() + h; if (Array.isArray(hrs) && hrs.length === 24 && U.store.get('hourSeen', '') !== st) { hrs[h] = (+hrs[h] || 0) + 1; U.store.set('hours', hrs); U.store.set('hourSeen', st); } })();
  const fmtH = h => { const d = new Date(); d.setHours(h, 0, 0, 0); return d.toLocaleTimeString(Lab.lang === 'en' ? 'en-GB' : 'bn-BD', { hour: 'numeric', minute: '2-digit' }); };

  function tips() {
    const out = [], P = U.store.get('progress', {}), seen = P.seen || {}, td = today();
    const hk = Object.keys(C.hist).sort().slice(-3);
    if (hk.length === 3) { const full = hk.filter(k => C.hist[k][0] >= C.hist[k][1]).length;
      if (full === 3 && C.n < 6) out.push({ ic: '🚀', tx: t(`টানা ৩ দিন সব কাজ শেষ করেছ! দিনে ${U.bn(C.n + 1)}টা টুল নেবে?`, `You finished everything 3 days in a row! Try ${C.n + 1} tools a day?`), act: 'n', v: C.n + 1 });
      else if (full <= 1 && C.n > 2) out.push({ ic: '🧘', tx: t(`শেষ কয়েক দিন পরিকল্পনা শেষ হচ্ছে না — দিনে ${U.bn(C.n - 1)}টা নিলে সহজ হবে।`, `Plans haven’t been finished lately — ${C.n - 1} a day will be easier.`), act: 'n', v: C.n - 1 }); }
    const weak = Object.keys(C.bad).filter(id => C.bad[id] >= 5 && tools.some(x => x.id === id)).sort((a, b) => C.bad[b] - C.bad[a])[0];
    if (weak) { const tl = tools.find(x => x.id === weak); out.push({ ic: '💪', tx: t(`“${tl.name}”-এ অনেকবার ভুল হয়েছে — নিচের “কীভাবে খেলবে” দেখে আবার চেষ্টা করো, ভুল থেকেই শেখা হয়!`, `Lots of tries on “${tl.en || tl.name}” — read “How to play” and try again; mistakes teach!`), href: '#' + weak }); }
    const subjCov = SUBJECTS.map(s => { const all = tools.filter(x => subjOf(x) === s.id); return [s, all.filter(x => seen[x.id]).length, all.length]; }).filter(x => x[2]);
    const low = subjCov.filter(x => x[1] / x[2] < .2).sort((a, b) => a[1] / a[2] - b[1] / b[2])[0];
    if (low && Object.keys(seen).length >= 5) out.push({ ic: '🧭', tx: t(`“${low[0].bn}”-এ এখনো কম ঘোরা হয়েছে (${U.bn(low[1])}/${U.bn(low[2])})। নতুন কিছু জানতে সেখানে একটা টুল খোলো।`, `You haven’t explored “${low[0].en || low[0].bn}” much yet (${low[1]}/${low[2]}). Open one there to learn something new.`) });
    const hrs = U.store.get('hours', []), tot = Array.isArray(hrs) ? hrs.reduce((a, b) => a + (+b || 0), 0) : 0, R = U.store.get('remind', {});
    if (tot >= 5 && !R.on) { const top = hrs.indexOf(Math.max(...hrs)); out.push({ ic: '⏰', tx: t(`তুমি সাধারণত ${fmtH(top)}-এর দিকে খেলো। তখন রোজ মনে করিয়ে দিই?`, `You usually play around ${fmtH(top)}. Remind you daily then?`), act: 'rem', v: top }); }
    const days = P.days || {}, last = Object.keys(days).filter(k => k !== td).sort().pop();
    if (last && dayOf(td) - dayOf(last) >= 3) out.push({ ic: '👋', tx: t(`${U.bn(dayOf(td) - dayOf(last))} দিন পর ফিরেছ — স্বাগতম! আজ ছোট করে শুরু করি।`, `Welcome back after ${dayOf(td) - dayOf(last)} days! Let’s start small today.`) });
    return out;
  }

  // ---------- রিমাইন্ডার ----------
  const native = () => { const W = window.Capacitor; return W && W.isNativePlatform && W.isNativePlatform() && W.Plugins && W.Plugins.LocalNotifications; };
  async function setRemind(on, time) {
    const R = { on: !!on, time: /^\d\d:\d\d$/.test(time || '') ? time : '19:00' }; U.store.set('remind', R);
    const [hh, mm] = R.time.split(':').map(Number), LN = native();
    if (LN) { try { await LN.cancel({ notifications: [{ id: 2001 }] }); if (!R.on) return t('রিমাইন্ডার বন্ধ।', 'Reminder off.');
        const p = await LN.requestPermissions(); if (p.display !== 'granted') return t('নোটিফিকেশনের অনুমতি পাওয়া যায়নি।', 'Notification permission not granted.');
        await LN.schedule({ notifications: [{ id: 2001, title: t('খেলাঘর: আজকের খেলা-শেখা', 'Khelaghor: today’s learning'), body: t('কোচ আজকের টুলগুলো সাজিয়ে রেখেছে — চলো খেলি আর শিখি! 🎈', 'Your coach has today’s tools ready — let’s play and learn! 🎈'), schedule: { on: { hour: hh, minute: mm }, allowWhileIdle: true } }] });
        return t(`রোজ ${R.time}-এ মনে করিয়ে দেব ✓`, `Daily reminder at ${R.time} ✓`); } catch (e) { return t('রিমাইন্ডার সেট করা গেল না।', 'Couldn’t set the reminder.'); } }
    if (R.on && 'Notification' in window && Notification.permission === 'default') { try { await Notification.requestPermission(); } catch (e) {} }
    return R.on ? t(`ঠিক আছে — ${R.time}-এ অ্যাপ খোলা থাকলে মনে করিয়ে দেব। বন্ধ থাকলেও চাইলে “ক্যালেন্ডারে যোগ করো” চাপো।`, `OK — at ${R.time} you’ll be reminded if the app is open. For reminders even when closed, tap “Add to calendar”.`) : t('রিমাইন্ডার বন্ধ।', 'Reminder off.');
  }
  setInterval(() => { const R = U.store.get('remind', {}); if (!R.on || native()) return; const now = new Date(), [hh, mm] = (R.time || '19:00').split(':').map(Number);
    if (U.store.get('remindShown', '') === now.toDateString() || now.getHours() * 60 + now.getMinutes() < hh * 60 + mm) return;
    const p = makePlan(), left = p.list.filter(x => !p.done[x]).length; if (!left) return; U.store.set('remindShown', now.toDateString());
    const body = t(`আজকের পরিকল্পনায় আরও ${U.bn(left)}টা টুল বাকি — চলো শেষ করি!`, `${left} tools left in today’s plan — let’s finish!`);
    try { if ('Notification' in window && Notification.permission === 'granted') { if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(r => r ? r.showNotification('খেলাঘর 🎈', { body, icon: 'icons/icon-192.png', tag: 'kg-remind' }) : new Notification('খেলাঘর 🎈', { body })); else new Notification('খেলাঘর 🎈', { body }); } } catch (e) {}
    U.toast('⏰ ' + body, 'good');
  }, 60000);
  function ics(time) {
    const [hh, mm] = time.split(':'), d = new Date(), p = n => String(n).padStart(2, '0');
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Khelaghor//BN', 'BEGIN:VEVENT', 'UID:kg-' + Date.now() + '@misu60.github.io', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      `DTSTART:${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${hh}${mm}00`, 'DURATION:PT20M', 'RRULE:FREQ=DAILY', 'SUMMARY:' + t('খেলাঘর — খেলে খেলে শেখা (২০ মিনিট)', 'Khelaghor — learn by playing (20 min)'),
      'URL:https://misu60.github.io/khelaghor/#smart-coach', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:খেলাঘর 🎈', 'TRIGGER:-PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = 'khelaghor-reminder.ics'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  // ---------- জ্ঞান-সহায়ক: কথা/লেখা থেকে টুল খোঁজা ----------
  const STOP = new Set(['কী', 'কি', 'কীভাবে', 'কিভাবে', 'কেন', 'শিখব', 'শিখবো', 'শেখা', 'শিখতে', 'চাই', 'আমি', 'আমাকে', 'বলো', 'বল', 'দেখাও', 'করে', 'করব', 'হয়', 'কোথায়', 'এর', 'ও', 'আর', 'একটু', 'সম্পর্কে', 'নিয়ে', 'how', 'what', 'why', 'is', 'the', 'a', 'to', 'learn', 'about', 'i', 'want', 'do', 'does', 'show', 'me', 'of', 'and', 'in']);
  const bn2en = s => s.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d));
  function find(q, max) {
    const toks = bn2en(String(q || '').toLowerCase()).replace(/[?？!।,.;:"“”()]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w));
    if (!toks.length) return [];
    const WHY = window.LAB_WHY || {}, EN = window.LAB_EN || {};
    return tools.filter(tl => !SELF.includes(tl.id)).map(tl => {
      const name = (tl.name + ' ' + (tl.en || '') + ' ' + (tl.zh || '')).toLowerCase(), desc = ((tl.desc || '') + ' ' + (tl.descEn || EN[tl.id] || '')).toLowerCase(), why = (WHY[tl.id] || []).join(' ').toLowerCase(), cat = CATS.find(c => c.id === tl.cat) || {}, cn = ((cat.bn || '') + ' ' + (cat.en || '')).toLowerCase();
      let sc = 0; toks.forEach(w => { const stem = w.length > 4 ? w.slice(0, -1) : w; if (name.includes(w)) sc += 10; else if (name.includes(stem)) sc += 7; if (cn.includes(stem)) sc += 4; if (desc.includes(stem)) sc += 3; if (why.includes(stem)) sc += 1; });
      return [sc, tl]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, max || 5).map(x => x[1]);
  }

  // ---------- হোমের কোচ-কার্ড ----------
  function homeCard() {
    const prog = $('#prog'); if (!prog || !prog.isConnected) return; let box = $('#coachHome');
    if (!box) { box = document.createElement('a'); box.id = 'coachHome'; box.className = 'coachHome'; box.href = '#smart-coach'; prog.parentNode.insertBefore(box, prog); }
    const p = makePlan(), left = p.list.filter(x => !p.done[x]), nx = tools.find(x => x.id === left[0]);
    box.innerHTML = `<span class="chIc">🧠</span><span><small>${t('স্মার্ট কোচ', 'Smart coach')} · ${left.length ? t(`আজ ${U.bn(p.list.length - left.length)}/${U.bn(p.list.length)} শেষ`, `${p.list.length - left.length}/${p.list.length} done today`) : t('আজকের সব শেষ ✓', 'all done today ✓')}</small><b>${p.carry && left.length ? '↩️ ' + t('গতকালের বাকি আগে: ', 'Yesterday’s first: ') : ''}${nx ? U.esc(tn(nx)) : t('সাবাশ! কাল নতুন পরিকল্পনা', 'Well done! New plan tomorrow')}</b></span><i>→</i>`;
  }

  Lab.register({
    id: 'smart-coach', order: 0, name: 'স্মার্ট কোচ', en: 'Smart coach', zh: '学习助手', cat: 'study', grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], icon: '🧠',
    desc: 'রোজকার পরিকল্পনা, অসম্পূর্ণ কাজ মনে করানো, পরামর্শ, রিমাইন্ডার আর জ্ঞান-সহায়ক', descEn: 'Daily plan, unfinished-task carry-over, tips, reminders and a knowledge helper',
    help: '<p>কোচ তোমার খেলা দেখে প্রতিদিন কয়েকটা টুল বেছে দেয়। একটা টুলে জিতলে, ২টা ঠিক উত্তর দিলে বা ২ মিনিট খেললে সেটা “শেষ” হয়। আজ শেষ না হলে বাকিগুলো কাল সবার আগে আসে। নিচে যা খুশি জিজ্ঞেস করো — কোন টুলে শিখবে দেখিয়ে দেবে।</p>',
    helpEn: '<p>The coach picks a few tools for you every day. A tool is “done” when you win, get 2 answers right or play for 2 minutes. Anything unfinished comes first tomorrow. Ask anything below — it shows which tool teaches it.</p>',
    mount(root) {
      const p = makePlan(), tp = tips(), R = U.store.get('remind', { on: false, time: '19:00' });
      const hr = new Date().getHours(), hi = hr < 12 ? t('সুপ্রভাত', 'Good morning') : hr < 17 ? t('শুভ দুপুর', 'Good afternoon') : t('শুভ সন্ধ্যা', 'Good evening');
      const done = p.list.filter(x => p.done[x]).length;
      const wk = []; for (let k = 6; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); wk.push([d, ((U.store.get('progress', {}).days || {})[key]) || 0]); }
      const mx = Math.max(5, ...wk.map(x => x[1]));
      root.innerHTML = `<div class="coach">
        <p class="hint">${hi}! ${t('তোমার খেলা দেখে আজকের পরিকল্পনা সাজিয়েছি। সব হিসাব এই ফোনের ভেতরেই হয়।', 'I planned today from how you play. Everything is worked out on this device.')}</p>
        <div class="chHead"><b>${t('আজকের পরিকল্পনা', 'Today’s plan')}</b><span class="chRing" style="--p:${p.list.length ? done / p.list.length * 100 : 0}">${U.bn(done)}/${U.bn(p.list.length)}</span></div>
        ${p.carry ? `<p class="chCarry">↩️ ${t(`গতকালের ${U.bn(p.carry)}টা কাজ শেষ হয়নি — সেগুলো আজ সবার আগে রাখলাম।`, `${p.carry} unfinished from yesterday — they come first today.`)}</p>` : ''}
        <div class="chList">${p.list.map((id, i) => { const tl = tools.find(x => x.id === id); if (!tl) return ''; return `<a class="chItem ${p.done[id] ? 'ok' : ''}" href="#${id}"><span class="chNo">${p.done[id] ? '✓' : U.bn(i + 1)}</span><span class="ic sm">${tl.icon || ''}</span><span><b>${U.esc(tn(tl))}</b><small>${i < p.carry ? t('গতকালের বাকি', 'from yesterday') : id === p.review ? t('পুরোনো টুল ঝালাই', 'review an old one') : U.esc(t(tl.desc || '', tl.descEn || tl.desc || ''))}</small></span></a>`; }).join('')}</div>
        <div class="chSet"><label>${t('দিনে কটা টুল', 'Tools per day')} <select id="chN">${[2, 3, 4, 5, 6].map(n => `<option ${n === C.n ? 'selected' : ''} value="${n}">${U.bn(n)}</option>`).join('')}</select></label>
          <label>${t('শ্রেণি', 'Class')} <select id="chG"><option value="0">${t('সব', 'Any')}</option>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(g => `<option ${g === C.grade ? 'selected' : ''} value="${g}">${U.bn(g)}</option>`).join('')}</select></label>
          <button class="btn" id="chNew">↻ ${t('নতুন করে সাজাও', 'Re-plan')}</button></div>
        ${tp.length ? `<h3>💡 ${t('কোচের পরামর্শ', 'Coach’s tips')}</h3><div class="chTips">${tp.map((x, i) => `<div class="chTip"><span>${x.ic}</span><p>${U.esc(x.tx)}</p>${x.act ? `<button class="btn pri" data-tip="${i}">${t('হ্যাঁ', 'Yes')}</button>` : x.href ? `<a class="btn" href="${x.href}">${t('খোলো', 'Open')}</a>` : ''}</div>`).join('')}</div>` : ''}
        <h3>📊 ${t('গত ৭ দিন (কাজের সংখ্যা)', 'Last 7 days (activity)')}</h3>
        <div class="chWeek">${wk.map(([d, n]) => `<div><i style="height:${Math.round(100 * n / mx)}%"></i><b>${U.bn(n)}</b><small>${d.toLocaleDateString(Lab.lang === 'en' ? 'en-GB' : 'bn-BD', { weekday: 'short' })}</small></div>`).join('')}</div>
        <h3>🗣 ${t('জ্ঞান-সহায়ক — কী শিখতে চাও বলো বা লেখো', 'Knowledge helper — say or type what you want to learn')}</h3>
        <div class="chAsk"><input id="chQ" maxlength="200" placeholder="${t('যেমন: ভগ্নাংশ কীভাবে শিখব? · আলো কেন বাঁকে · binary', 'e.g. fractions · why does light bend · ভগ্নাংশ')}">${SR ? `<button class="iconBtn" id="chMic" aria-label="${t('বলে খোঁজো', 'Ask by voice')}">🎤</button>` : ''}<button class="btn pri" id="chGo">${t('খোঁজো', 'Find')}</button></div>
        <div id="chAns"></div>
        <h3>⏰ ${t('রোজকার রিমাইন্ডার', 'Daily reminder')}</h3>
        <div class="chRem"><label><input type="checkbox" id="chRon" ${R.on ? 'checked' : ''}> ${t('রোজ মনে করিয়ে দাও', 'Remind me daily')}</label><input type="time" id="chRt" value="${U.esc(R.time)}">${native() ? '' : `<button class="btn" id="chIcs">📆 ${t('ক্যালেন্ডারে যোগ করো', 'Add to calendar')}</button>`}<p class="hint" id="chRm"></p></div>
      </div>`;
      const q = s => root.querySelector(s);
      const replan = () => { const o = C.plan || { list: [], done: {}, carry: 0 }, keep = o.list.filter(id => o.done[id]), carry = o.list.slice(0, o.carry || 0).filter(id => !o.done[id]); C.plan = null; save(); makePlan();
        const rest = C.plan.list.filter(id => !keep.includes(id) && !carry.includes(id)); C.plan.list = carry.concat(rest).slice(0, Math.max(C.n, carry.length)); keep.forEach(id => { if (!C.plan.list.includes(id)) C.plan.list.push(id); C.plan.done[id] = 1; }); C.plan.carry = carry.length; save(); dispatchEvent(new HashChangeEvent('hashchange')); };
      q('#chN').onchange = e => { C.n = +e.target.value; save(); replan(); };
      q('#chG').onchange = e => { C.grade = +e.target.value; save(); replan(); };
      q('#chNew').onclick = replan;
      root.querySelectorAll('[data-tip]').forEach(b => b.onclick = async () => { const x = tp[+b.dataset.tip]; if (x.act === 'n') { C.n = x.v; save(); b.textContent = '✓'; } if (x.act === 'rem') { const tm = String(x.v).padStart(2, '0') + ':00'; q('#chRt').value = tm; q('#chRon').checked = true; q('#chRm').textContent = await setRemind(true, tm); b.textContent = '✓'; } b.disabled = true; U.good(t('ঠিক আছে!', 'Done!')); });
      const ask = () => { const res = find(q('#chQ').value, 5); q('#chAns').innerHTML = res.length ? `<div class="chList">${res.map(tl => `<a class="chItem" href="#${tl.id}"><span class="ic sm">${tl.icon || ''}</span><span><b>${U.esc(tn(tl))}</b><small>${U.esc(t(tl.desc || '', tl.descEn || tl.desc || ''))}</small></span></a>`).join('')}</div>` : `<p class="hint">${t('মিল পাইনি। ছোট করে একটা বিষয় লেখো, যেমন “ভগ্নাংশ”, “চুম্বক”, “ঘড়ি”।', 'No match. Try one topic word, like “fraction”, “magnet”, “clock”.')}</p>`;
        if (res[0]) U.say(t('এটা দেখো: ', 'Try this: ') + tn(res[0])); };
      q('#chGo').onclick = ask; q('#chQ').onkeydown = e => { if (e.key === 'Enter') ask(); };
      let rec = null;
      if (SR && q('#chMic')) q('#chMic').onclick = () => { try { rec = new SR(); rec.lang = Lab.lang === 'en' ? 'en-US' : 'bn-BD'; rec.interimResults = false; rec.onresult = e => { q('#chQ').value = String(e.results[0][0].transcript).slice(0, 200); ask(); }; rec.onend = () => { const m = q('#chMic'); if (m) m.classList.remove('on'); }; rec.start(); q('#chMic').classList.add('on'); } catch (e) {} };
      q('#chRon').onchange = async () => { q('#chRm').textContent = await setRemind(q('#chRon').checked, q('#chRt').value); };
      q('#chRt').onchange = async () => { if (q('#chRon').checked) q('#chRm').textContent = await setRemind(true, q('#chRt').value); };
      if (q('#chIcs')) q('#chIcs').onclick = () => ics(q('#chRt').value || '19:00');
      return () => { try { rec && rec.abort(); } catch (e) {} };
    }
  });
  window.KG_COACH = { plan: makePlan, find, tips };
  addEventListener('load', () => setTimeout(onRoute, 50));
})();
