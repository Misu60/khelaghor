/* অগ্রগতি, ব্যাজ, ধারাবাহিকতা (streak), আজকের চ্যালেঞ্জ, শিক্ষক/প্রজেক্টর মোড, শেয়ার।
   সব তথ্য শুধু এই ডিভাইসের localStorage-এ থাকে — কোথাও পাঠানো হয় না। */
(function () {
  const { U, tools, SUBJECTS, CATS } = Lab, t = U.t, $ = s => document.querySelector(s);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const P = Object.assign({ days: {}, seen: {}, goods: 0, wins: 0, badges: [], done: {} }, U.store.get('progress', {}));
  const save = () => U.store.set('progress', P);
  const subjOf = id => { const tl = tools.find(x => x.id === id), c = tl && CATS.find(x => x.id === tl.cat); return c ? c.s : null; };
  function bump() { const d = today(); P.days[d] = (P.days[d] || 0) + 1; }
  function streak() { let n = 0; const d = new Date(); for (;;) { const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); if (P.days[k]) { n++; d.setDate(d.getDate() - 1); } else if (n === 0 && k === today()) { d.setDate(d.getDate() - 1); } else break; } return n; }
  // আজকের চ্যালেঞ্জ: বাছা স্তরের (ছোটদের/মাধ্যমিক/…) টুল থেকেই, যেন ছোটদের ভাগে কঠিন টুল না আসে
  const daily = () => { const d = today(); let h = 0; for (const c of d) h = (h * 31 + c.charCodeAt(0)) >>> 0; let lv = null; try { lv = JSON.parse(localStorage.getItem('glab_level')); } catch (e) {} const L = (window.LEVELS || []).find(x => x.id === lv), catOf = t => (Lab.CATS || []).find(c => c.id === t.cat), pool = L ? tools.filter(t => window.levelHas(L, t, catOf)) : tools, list = pool.length ? pool : tools; return list[h % list.length]; };
  // ব্যাজ: [id, ইমোজি, বাংলা, ইংরেজি, শর্ত]
  const BADGES = [
    ['first', '🌱', 'প্রথম পা — প্রথম টুল খুলেছো', 'First step — opened your first tool', () => Object.keys(P.seen).length >= 1],
    ['explorer10', '🧭', 'অভিযাত্রী — ১০টা টুল', 'Explorer — 10 tools', () => Object.keys(P.seen).length >= 10],
    ['explorer30', '🗺️', 'মহা অভিযাত্রী — ৩০টা টুল', 'Great explorer — 30 tools', () => Object.keys(P.seen).length >= 30],
    ['all', '👑', 'সব টুল দেখা শেষ!', 'Opened every tool!', () => tools.every(x => P.seen[x.id])],
    ['good25', '✅', '২৫টা সঠিক উত্তর', '25 correct answers', () => P.goods >= 25],
    ['good100', '💯', '১০০টা সঠিক উত্তর', '100 correct answers', () => P.goods >= 100],
    ['win10', '🏆', '১০ বার জয়', '10 wins', () => P.wins >= 10],
    ['streak3', '🔥', 'টানা ৩ দিন শেখা', '3-day learning streak', () => streak() >= 3],
    ['streak7', '🌟', 'টানা ৭ দিন শেখা', '7-day learning streak', () => streak() >= 7],
    ['streak30', '🚀', 'টানা ৩০ দিন শেখা', '30-day learning streak', () => streak() >= 30],
    ['daily', '📅', 'আজকের চ্যালেঞ্জ জয়', 'Won a daily challenge', () => Object.keys(P.done).length >= 1],
    ['daily7', '🗓️', '৭টা দৈনিক চ্যালেঞ্জ', '7 daily challenges', () => Object.keys(P.done).length >= 7]
  ].concat(SUBJECTS.map(s => ['subj-' + s.id, s.icon && s.icon.length <= 2 ? s.icon : '⭐', `${s.bn} — ৩টা টুল`, `${s.en || s.bn} — 3 tools`, () => Object.keys(P.seen).filter(id => subjOf(id) === s.id).length >= 3]));
  function checkBadges() { BADGES.forEach(b => { if (!P.badges.includes(b[0]) && b[4]()) { P.badges.push(b[0]); setTimeout(() => { U.toast(t('🎖️ নতুন ব্যাজ: ', '🎖️ New badge: ') + b[1] + ' ' + t(b[2], b[3]), 'win'); Snd.play('magic'); }, 900); } }); save(); }
  // সঠিক/জয় গণনা
  const g0 = U.good, w0 = U.win;
  U.good = function (x) { P.goods++; bump(); save(); checkBadges(); return g0.apply(this, arguments); };
  U.win = function (x) { P.wins++; bump(); const id = location.hash.slice(1), dt = daily(); if (dt && id === dt.id && !P.done[today()]) { P.done[today()] = id; setTimeout(() => U.toast(t('📅 আজকের চ্যালেঞ্জ সম্পূর্ণ!', '📅 Daily challenge complete!'), 'win'), 1400); } save(); checkBadges(); return w0.apply(this, arguments); };
  // টুল খোলা গণনা
  function onRoute() { const id = location.hash.slice(1); if (tools.some(x => x.id === id)) { P.seen[id] = (P.seen[id] || 0) + 1; bump(); save(); checkBadges(); } else render(); }
  addEventListener('hashchange', onRoute);

  // হোম পেজের অগ্রগতি অংশ
  const box = document.createElement('section'); box.id = 'prog'; box.className = 'prog';
  const subj = $('#subjects'); if (subj) subj.parentNode.insertBefore(box, subj);
  function render() { if (!box.isConnected) return; const s = streak(), dt = daily(), done = !!P.done[today()], seen = Object.keys(P.seen).length;
    box.innerHTML = `<div class="progRow"><a class="progCard daily" href="#${dt.id}"><span class="pIc">📅</span><span><small>${t('আজকের চ্যালেঞ্জ', 'Today’s challenge')}${done ? ' ✅' : ''}</small><b>${U.esc(t(dt.name, dt.en || dt.name))}</b><small>${done ? t('শেষ! কাল নতুন চ্যালেঞ্জ', 'Done! New one tomorrow') : t('খোলো আর একবার জেতো', 'Open it and win once')}</small></span></a>
      <button class="progCard" id="progOpen"><span class="pIc">${s ? '🔥' : '🌱'}</span><span><small>${t('ধারাবাহিকতা', 'Streak')}</small><b>${U.bn(s)} ${t('দিন', s === 1 ? 'day' : 'days')}</b><small>${t('টুল দেখা', 'Tools')}: ${U.bn(seen)}/${U.bn(tools.length)} · 🎖️ ${U.bn(P.badges.length)}</small></span></button></div>`;
    box.querySelector('#progOpen').onclick = showAll; }
  function showAll() { Snd.play('magic'); const d = document.createElement('div'); d.className = 'progModal';
    const days = [...Array(28)].map((_, i) => { const x = new Date(); x.setDate(x.getDate() - 27 + i); const k = x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); return P.days[k] || 0; });
    const per = SUBJECTS.map(s => { const all = tools.filter(x => (CATS.find(c => c.id === x.cat) || {}).s === s.id), n = all.filter(x => P.seen[x.id]).length; return [s, n, all.length]; }).filter(x => x[2]);
    d.innerHTML = `<div class="progBox"><button class="iconBtn progX" aria-label="close">✕</button><h2>🏅 ${t('আমার অগ্রগতি', 'My progress')}</h2>
      <div class="kv"><span>🔥 ${t('ধারাবাহিকতা', 'Streak')}</span><b>${U.bn(streak())} ${t('দিন', 'days')}</b><span>✅ ${t('সঠিক উত্তর', 'Correct answers')}</span><b>${U.bn(P.goods)}</b><span>🏆 ${t('জয়', 'Wins')}</span><b>${U.bn(P.wins)}</b><span>📅 ${t('দৈনিক চ্যালেঞ্জ', 'Daily challenges')}</span><b>${U.bn(Object.keys(P.done).length)}</b></div>
      <p><b>${t('গত ২৮ দিন', 'Last 28 days')}</b></p><div class="heat">${days.map(n => `<i style="opacity:${n ? Math.min(1, .25 + n / 12) : .08}"></i>`).join('')}</div>
      <p><b>${t('বিষয় অনুযায়ী', 'By subject')}</b></p>${per.map(([s, n, a]) => `<div class="pBar"><span>${U.esc(t(s.bn, s.en || s.bn))}</span><div><i style="width:${n / a * 100}%;background:${s.c}"></i></div><small>${U.bn(n)}/${U.bn(a)}</small></div>`).join('')}
      <p><b>${t('ব্যাজ', 'Badges')} (${U.bn(P.badges.length)}/${U.bn(BADGES.length)})</b></p><div class="badges">${BADGES.map(b => `<span class="${P.badges.includes(b[0]) ? 'on' : ''}" title="${U.esc(t(b[2], b[3]))}">${b[1]}<small>${U.esc(t(b[2], b[3]))}</small></span>`).join('')}</div>
      <p class="hint">${t('সব তথ্য শুধু এই ডিভাইসে থাকে।', 'Everything stays on this device.')}</p><button class="btn" id="progReset">${t('↺ সব মুছে নতুন শুরু', '↺ Reset progress')}</button></div>`;
    document.body.appendChild(d); const close = () => d.remove(); d.onclick = e => { if (e.target === d) close(); }; d.querySelector('.progX').onclick = close;
    d.querySelector('#progReset').onclick = () => { if (d.querySelector('#progReset').dataset.sure) { Object.assign(P, { days: {}, seen: {}, goods: 0, wins: 0, badges: [], done: {} }); save(); close(); render(); } else { d.querySelector('#progReset').dataset.sure = 1; d.querySelector('#progReset').textContent = t('নিশ্চিত? আবার চাপো', 'Sure? Tap again'); } }; }

  // শিক্ষক / প্রজেক্টর মোড + শেয়ার
  const top = $('.topBtns');
  if (top) { const pb = document.createElement('button'); pb.className = 'iconBtn'; pb.id = 'proj'; pb.textContent = '📽️'; pb.title = t('শিক্ষক / প্রজেক্টর মোড (বড় করে দেখাও)', 'Teacher / projector mode (bigger)'); pb.setAttribute('aria-label', pb.title);
    const apply = on => { document.body.classList.toggle('proj', on); pb.classList.toggle('on', on); };
    apply(U.store.get('proj', false)); pb.onclick = () => { const on = !document.body.classList.contains('proj'); U.store.set('proj', on); apply(on); Snd.play(on ? 'magic' : 'click'); U.toast(on ? t('📽️ প্রজেক্টর মোড চালু — সব বড় করে দেখাবে', '📽️ Projector mode on — everything bigger') : t('প্রজেক্টর মোড বন্ধ', 'Projector mode off')); };
    top.insertBefore(pb, top.firstChild); }
  const bar = $('.tBar'), help = $('#tHelp');
  if (bar && help) { const sb = document.createElement('button'); sb.className = 'iconBtn'; sb.id = 'tShare'; sb.textContent = '🔗'; sb.title = t('এই টুলের লিংক শেয়ার করো', 'Share a link to this tool'); sb.setAttribute('aria-label', sb.title);
    sb.onclick = async () => { const id = location.hash.slice(1), tl = tools.find(x => x.id === id); const url = location.href.split('#')[0].replace(/[^/]*-offline\.html$/, '') + '#' + id; const title = tl ? t(tl.name, tl.en || tl.name) : 'Khelaghor';
      try { if (navigator.share) { await navigator.share({ title, text: t('খেলাঘরে এটা খেলে দেখো: ', 'Try this on Khelaghor: ') + title, url }); return; } } catch (e) { return; }
      try { await navigator.clipboard.writeText(url); U.toast(t('🔗 লিংক কপি হয়েছে — ক্লাসের গ্রুপে পাঠাও', '🔗 Link copied — share it with your class')); } catch (e) { prompt('Link', url); } };
    bar.insertBefore(sb, help); }
  onRoute(); render(); window.addEventListener('lab-level', render);
})();
