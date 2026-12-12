/*
 * install.js — “📲 অ্যাপ হিসেবে ইনস্টল করো”
 * ওয়েবসাইটটাকে ফোন বা কম্পিউটারে আলাদা অ্যাপের মতো বসানো (PWA)।
 *  - Chrome / Edge / Samsung / Opera (Android ও কম্পিউটার): এক চাপে ইনস্টল
 *  - iPhone/iPad (Safari, Chrome), Firefox, Mac Safari: ছবিসহ ধাপে ধাপে নির্দেশনা
 *  - WeChat, Facebook, Messenger-এর ভেতরের ব্রাউজার: আগে আসল ব্রাউজারে খোলার নির্দেশনা আর লিংক কপি
 *  - ইতিমধ্যে ইনস্টল করা অবস্থায় চললে বোতাম দেখায় না
 * কোনো তথ্য কোথাও পাঠানো হয় না।
 */
(function () {
  const en = () => window.HSK_LANG === 'en' || document.documentElement.lang === 'en';
  const L = (bn, e) => (en() ? e : bn);
  const KEY = 'pwaInstallHide', ua = navigator.userAgent || '';
  const standalone = () => matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true;
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const inApp = /MicroMessenger|WeChat/i.test(ua) ? 'wechat' : /FBAN|FBAV|FB_IAB|Messenger/i.test(ua) ? 'facebook' : /Instagram|Line\/|imo|Telegram/i.test(ua) ? 'inapp' : '';
  const browser = /SamsungBrowser/i.test(ua) ? 'samsung' : /EdgA|EdgiOS|Edg\//i.test(ua) ? 'edge' : /OPR|Opera/i.test(ua) ? 'opera' : /Firefox|FxiOS/i.test(ua) ? 'firefox' : /CriOS|Chrome/i.test(ua) ? 'chrome' : /Safari/i.test(ua) ? 'safari' : 'other';
  const name = (document.querySelector('meta[name="application-name"]') || {}).content || document.title.split(/[—|-]/)[0].trim();
  let deferred = null;

  // ---------- স্টাইল ----------
  const css = document.createElement('style');
  css.textContent = `.pwaPill{position:fixed;right:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:6px;border:0;border-radius:999px;padding:10px 14px 10px 12px;font:600 15px/1 inherit;color:#fff;background:linear-gradient(135deg,#1c7ed6,#7048e8);box-shadow:0 8px 24px rgba(28,126,214,.4);cursor:pointer;animation:pwaIn .5s cubic-bezier(.3,1.5,.5,1) both}
.pwaPill b{font-size:18px}.pwaPill i{font-style:normal;opacity:.75;margin-left:4px;padding:0 2px}@keyframes pwaIn{from{transform:translateY(80px);opacity:0}}
.pwaBox{border:0;border-radius:22px;padding:0;width:min(94vw,460px);max-height:88vh;overflow:auto;background:var(--bg,#fff);color:var(--ink,#1d2340);box-shadow:0 24px 60px rgba(0,0,0,.35)}.pwaBox::backdrop{background:rgba(0,0,0,.45)}
.pwaHead{display:flex;gap:12px;align-items:center;padding:18px 18px 10px}.pwaHead img{width:56px;height:56px;border-radius:14px;box-shadow:0 4px 12px rgba(0,0,0,.15)}.pwaHead b{font-size:19px;display:block}.pwaHead small{opacity:.7}
.pwaBody{padding:0 18px 14px}.pwaBody ol{padding-left:22px;margin:8px 0}.pwaBody li{margin:10px 0;line-height:1.55}.pwaKey{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:28px;padding:0 6px;border-radius:8px;background:#e7f5ff;color:#1c7ed6;font-weight:800;border:1px solid #a5d8ff;vertical-align:middle}
.pwaWhy{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:10px 0}.pwaWhy span{background:rgba(112,72,232,.08);border-radius:10px;padding:8px;font-size:13.5px}
.pwaFoot{display:flex;gap:8px;justify-content:flex-end;padding:12px 18px 18px;flex-wrap:wrap}.pwaFoot button{border:1px solid rgba(0,0,0,.15);border-radius:12px;padding:10px 16px;font:600 15px inherit;background:transparent;color:inherit;cursor:pointer}.pwaFoot .go{background:#1c7ed6;color:#fff;border-color:#1c7ed6}
.pwaArrow{position:fixed;z-index:61;font-size:40px;animation:pwaBob 1s infinite;pointer-events:none}@keyframes pwaBob{50%{transform:translateY(-10px)}}`;
  document.head.appendChild(css);

  // ---------- বোতাম ----------
  let pill = null;
  function showPill() {
    if (pill || standalone()) return;
    try { const h = +localStorage.getItem(KEY) || 0; if (Date.now() < h) return; } catch (e) {}
    pill = document.createElement('button'); pill.className = 'pwaPill'; pill.setAttribute('data-nosay', ''); pill.setAttribute('data-keep-bn', '');
    pill.innerHTML = `<b>📲</b><span>${L('অ্যাপ হিসেবে ইনস্টল', 'Install app')}</span><i title="${L('লুকাও', 'Hide')}">✕</i>`;
    pill.addEventListener('click', e => { if (e.target.tagName === 'I') { e.stopPropagation(); hide(7); return; } open(); });
    document.body.appendChild(pill);
  }
  function hide(days) { try { localStorage.setItem(KEY, String(Date.now() + days * 864e5)); } catch (e) {} if (pill) { pill.remove(); pill = null; } }

  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; showPill(); });
  addEventListener('appinstalled', () => { deferred = null; if (pill) { pill.remove(); pill = null; } toast(L('✅ ইনস্টল হয়েছে! হোম স্ক্রিন বা অ্যাপের তালিকায় খুঁজে নাও।', '✅ Installed! Find it on your home screen or app list.')); });

  // ---------- নির্দেশনা ----------
  function steps() {
    if (location.protocol === 'file:' || location.protocol === 'content:') return { t: L('এটা অফলাইন ফাইল', 'This is the offline file'), s: [L('ইনস্টল শুধু ওয়েবসাইট থেকে করা যায়। নিচের “ওয়েবসাইট খোলো” চাপো, তারপর সেখান থেকে ইনস্টল করো।', 'Installing works only from the website. Tap “Open website” below, then install from there.')], site: 1 };
    if (inApp === 'wechat') return { t: L('WeChat-এর ভেতরের ব্রাউজার', 'WeChat’s built-in browser'), s: [L('ওপরে ডান কোণে <span class="pwaKey">···</span> চাপো।', 'Tap <span class="pwaKey">···</span> at the top right.'), L('“在浏览器打开” / “Open in Browser” বাছো।', 'Choose “在浏览器打开” / “Open in Browser”.'), L('ব্রাউজারে খুললে আবার এই 📲 বোতামে চাপো।', 'In the browser, tap this 📲 button again.')], copy: 1, arrow: 'tr' };
    if (inApp) return { t: L('অ্যাপের ভেতরের ব্রাউজার', 'In-app browser'), s: [L('ওপরে <span class="pwaKey">⋮</span> বা <span class="pwaKey">···</span> চাপো।', 'Tap <span class="pwaKey">⋮</span> or <span class="pwaKey">···</span> at the top.'), L('“Open in Chrome / Safari / Browser” বাছো।', 'Choose “Open in Chrome / Safari / Browser”.'), L('সেখান থেকে আবার 📲 বোতামে চাপো।', 'Then tap 📲 again there.')], copy: 1, arrow: 'tr' };
    if (isIOS) {
      if (browser === 'safari' || browser === 'chrome' || browser === 'edge') return { t: 'iPhone / iPad', s: [L(`নিচে বা ওপরে <span class="pwaKey">⬆️</span> শেয়ার বোতামে চাপো${browser !== 'safari' ? ' (Chrome/Edge-এ ঠিকানার ঘরের পাশে)' : ''}।`, `Tap the <span class="pwaKey">⬆️</span> Share button${browser !== 'safari' ? ' (next to the address bar in Chrome/Edge)' : ''}.`), L('একটু নিচে নেমে <b>“Add to Home Screen” / “হোম স্ক্রিনে যোগ করুন”</b> চাপো।', 'Scroll down and tap <b>“Add to Home Screen”</b>.'), L('ডানে ওপরে <b>“Add”</b> চাপো — হোম স্ক্রিনে আইকন চলে আসবে!', 'Tap <b>“Add”</b> — the icon appears on your home screen!')], arrow: browser === 'safari' ? 'bc' : 'tr' };
      return { t: 'iPhone / iPad', s: [L('এই পাতাটা <b>Safari</b>-তে খোলো (লিংক কপি করে Safari-তে পেস্ট করো)।', 'Open this page in <b>Safari</b> (copy the link and paste it in Safari).'), L('তারপর ⬆️ শেয়ার → “Add to Home Screen”।', 'Then ⬆️ Share → “Add to Home Screen”.')], copy: 1 };
    }
    if (isAndroid) {
      if (browser === 'samsung') return { t: 'Samsung Internet', s: [L('নিচে <span class="pwaKey">≡</span> মেনুতে চাপো।', 'Tap the <span class="pwaKey">≡</span> menu at the bottom.'), L('“Add page to” → “Home screen” বাছো।', 'Choose “Add page to” → “Home screen”.')], arrow: 'br' };
      if (browser === 'firefox') return { t: 'Firefox', s: [L('<span class="pwaKey">⋮</span> মেনুতে চাপো।', 'Tap the <span class="pwaKey">⋮</span> menu.'), L('“Install” বা “Add to Home screen” বাছো।', 'Choose “Install” or “Add to Home screen”.')], arrow: 'tr' };
      return { t: 'Android', s: [L('ওপরে ডানে <span class="pwaKey">⋮</span> মেনুতে চাপো।', 'Tap the <span class="pwaKey">⋮</span> menu at the top right.'), L('<b>“Install app” / “অ্যাপ ইনস্টল করুন”</b> বা “Add to Home screen” বাছো।', 'Choose <b>“Install app”</b> or “Add to Home screen”.'), L('“Install” চাপো — অ্যাপের তালিকায় আইকন চলে আসবে।', 'Tap “Install” — the icon appears in your apps.')], arrow: 'tr' };
    }
    if (browser === 'safari') return { t: 'Mac Safari', s: [L('মেনুবারে <b>File</b> (ফাইল) চাপো।', 'Click <b>File</b> in the menu bar.'), L('<b>“Add to Dock…”</b> বাছো (macOS Sonoma বা নতুন)।', 'Choose <b>“Add to Dock…”</b> (macOS Sonoma or later).')] };
    if (browser === 'firefox') return { t: 'Firefox', s: [L('কম্পিউটারের Firefox সরাসরি ইনস্টল সমর্থন করে না।', 'Desktop Firefox can’t install web apps.'), L('এই লিংকটা <b>Chrome</b> বা <b>Edge</b>-এ খোলো, তারপর 📲 বোতাম।', 'Open this link in <b>Chrome</b> or <b>Edge</b>, then tap 📲.'), L('অথবা <span class="pwaKey">Ctrl</span>+<span class="pwaKey">D</span> দিয়ে বুকমার্ক রাখো।', 'Or bookmark it with <span class="pwaKey">Ctrl</span>+<span class="pwaKey">D</span>.')], copy: 1 };
    return { t: L('কম্পিউটার', 'Computer'), s: [L('ঠিকানার ঘরের ডান পাশে <span class="pwaKey">⊕</span> বা 🖥️⬇ ইনস্টল চিহ্নে ক্লিক করো।', 'Click the <span class="pwaKey">⊕</span> install icon at the right of the address bar.'), L('না দেখলে: Chrome-এ <span class="pwaKey">⋮</span> → “Cast, save and share” → “Install page as app”; Edge-এ <span class="pwaKey">···</span> → “Apps” → “Install this site as an app”।', 'If not: Chrome <span class="pwaKey">⋮</span> → “Cast, save and share” → “Install page as app”; Edge <span class="pwaKey">···</span> → “Apps” → “Install this site as an app”.')], arrow: 'tr' };
  }
  function open() {
    if (deferred) { deferred.prompt(); deferred.userChoice.then(c => { if (c && c.outcome === 'accepted') hide(365); deferred = null; }).catch(() => {}); return; }
    const S = steps(), icon = (document.querySelector('link[rel="apple-touch-icon"]') || {}).href || 'icons/icon-192.png';
    let d = document.getElementById('pwaBox'); if (!d) { d = document.createElement('dialog'); d.id = 'pwaBox'; d.className = 'pwaBox'; d.setAttribute('data-nosay', ''); d.setAttribute('data-keep-bn', ''); document.body.appendChild(d); }
    const SITE = location.protocol.startsWith('http') ? location.href.split('#')[0] : (document.querySelector('meta[name="pwa-site"]') || {}).content || '';
    d.innerHTML = `<div class="pwaHead"><img src="${icon}" alt=""><div><b>${name}</b><small>${L('অ্যাপ হিসেবে ইনস্টল করো', 'Install as an app')} · ${S.t}</small></div></div>
      <div class="pwaBody"><div class="pwaWhy"><span>⚡ ${L('এক চাপে খোলে', 'Opens in one tap')}</span><span>📴 ${L('নেট ছাড়াও চলে', 'Works offline')}</span><span>🖥️ ${L('পুরো পর্দায়, ঠিকানার ঘর ছাড়া', 'Full screen, no address bar')}</span><span>🔒 ${L('বিজ্ঞাপন নেই, তথ্য যায় না', 'No ads, no tracking')}</span></div>
      <ol>${S.s.map(x => `<li>${x}</li>`).join('')}</ol>${!S.site && !S.copy ? `<p style="opacity:.75;font-size:13.5px">${L('ইনস্টল-অপশন না দেখলে পাতাটা একবার রিলোড করে কয়েক সেকেন্ড অপেক্ষা করো।', 'If the option doesn’t appear, reload the page and wait a few seconds.')}</p>` : ''}</div>
      <div class="pwaFoot">${S.copy ? `<button id="pwaCopy">📋 ${L('লিংক কপি', 'Copy link')}</button>` : ''}${S.site && SITE ? `<a class="pwaFoot go" href="${SITE}" style="text-decoration:none;padding:10px 16px;border-radius:12px;background:#1c7ed6;color:#fff">🌐 ${L('ওয়েবসাইট খোলো', 'Open website')}</a>` : ''}<button id="pwaLater">${L('পরে', 'Later')}</button><button class="go" id="pwaOk">${L('বুঝেছি', 'Got it')}</button></div>`;
    d.querySelector('#pwaOk').onclick = () => { d.close(); arrow(S.arrow); };
    d.querySelector('#pwaLater').onclick = () => { d.close(); hide(3); };
    const cp = d.querySelector('#pwaCopy'); if (cp) cp.onclick = () => { const u = SITE || location.href; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => { cp.textContent = L('✅ কপি হয়েছে', '✅ Copied'); }).catch(() => { prompt(L('লিংকটা কপি করো:', 'Copy this link:'), u); }); };
    if (!d.open) d.showModal();
  }
  function arrow(pos) { if (!pos) return; const a = document.createElement('div'); a.className = 'pwaArrow'; a.textContent = pos === 'bc' ? '👇' : '👆'; Object.assign(a.style, pos === 'tr' ? { top: '6px', right: '14px' } : pos === 'br' ? { bottom: '60px', right: '20px' } : { bottom: '60px', left: '50%' }); document.body.appendChild(a); setTimeout(() => a.remove(), 6000); }
  function toast(s) { const t = document.createElement('div'); t.textContent = s; Object.assign(t.style, { position: 'fixed', left: '50%', top: '70px', transform: 'translateX(-50%)', background: '#2f9e44', color: '#fff', padding: '12px 20px', borderRadius: '999px', fontWeight: '700', zIndex: 90, boxShadow: '0 8px 24px rgba(0,0,0,.25)' }); document.body.appendChild(t); setTimeout(() => t.remove(), 4000); }

  // Chrome/Edge না হলে (iPhone, Firefox, ইন-অ্যাপ) নিজেই বোতাম দেখাও; Chrome-এ beforeinstallprompt এলে দেখাবে
  const ready = () => { if (standalone()) return; if (isIOS || inApp || browser === 'firefox' || browser === 'safari' || browser === 'samsung' || location.protocol === 'file:') setTimeout(showPill, 2500); else setTimeout(() => { if (!deferred) showPill(); }, 8000); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
  window.PWA_INSTALL = { open, show: showPill, standalone };
})();
