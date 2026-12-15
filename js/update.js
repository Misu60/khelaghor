/* অটো-আপডেট: ভার্সন দেখায়, নতুন ভার্সন এলে জানায়, অফলাইনেও চালায়।
   ভার্সন নম্বর আসে version.json থেকে — GitHub Actions প্রতিবার নতুন কিছু main-এ গেলে নিজেই বাড়িয়ে দেয়। */
(function () {
  var meta = document.querySelector('meta[name="app-version"]');
  var CUR = meta ? meta.content : '0.0.0';
  var KEY = 'appver_' + location.pathname;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var css = document.createElement('style');
  css.textContent = '.upd-badge{position:fixed;left:10px;bottom:10px;z-index:50;transition:opacity .6s,transform .6s;font:600 12px system-ui,sans-serif;background:rgba(0,0,0,.55);color:#fff;border-radius:99px;padding:4px 10px;cursor:pointer;opacity:.75}.upd-bar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;max-width:min(560px,94vw);background:#1d2340;color:#fff;border-radius:16px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.3);font:15px/1.5 system-ui,sans-serif;animation:updIn .4s}.upd-bar b{color:#ffd43b}.upd-bar ul{margin:6px 0 8px 18px;padding:0}.upd-bar button{border:0;border-radius:10px;padding:8px 14px;font-weight:700;margin:2px;cursor:pointer}.upd-go{background:#40c057;color:#fff}.upd-x{background:#495057;color:#fff}@keyframes updIn{from{transform:translate(-50%,40px);opacity:0}}';
  document.head.appendChild(css);
  function badge() { var b = document.createElement('div'); b.className = 'upd-badge'; b.textContent = 'v' + CUR; b.title = 'ভার্সন — চাপলে কী নতুন দেখাবে'; b.onclick = function () { fetchInfo(function (j) { bar(j, false); }); }; document.body.appendChild(b);
    // ভুল করে চাপ লাগা ঠেকাতে: চালুর ৩ সেকেন্ড পরে ভার্সন-লেখা নিজে থেকে মিলিয়ে যায় (নতুন ভার্সন এলে আপডেট-বার্তা তবুও আসবে)
    setTimeout(function () { b.style.opacity = '0'; b.style.transform = 'translateY(8px)'; b.style.pointerEvents = 'none'; setTimeout(function () { b.remove(); }, 700); }, 3000); }
  function bar(j, isNew) { var old = document.querySelector('.upd-bar'); if (old) old.remove(); var d = document.createElement('div'); d.className = 'upd-bar';
    var notes = (j.notes || []).slice(0, 6).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('');
    d.innerHTML = (isNew === 'done' ? '✅ আপডেট হয়েছে — <b>v' + esc(j.version) + '</b>' : isNew ? '🎉 নতুন ভার্সন এসেছে: <b>v' + esc(j.version) + '</b> (এখন চলছে v' + esc(CUR) + ')' : 'এই ভার্সন: <b>v' + esc(j.version) + '</b> · ' + esc(j.date || '')) + (notes ? '<ul>' + notes + '</ul>' : '<br>') + (isNew === true ? '<button class="upd-go">🔄 এখনই আপডেট করো</button>' : '') + '<button class="upd-x">ঠিক আছে</button>';
    document.body.appendChild(d);
    var go = d.querySelector('.upd-go'); if (go) go.onclick = function () { update(); };
    d.querySelector('.upd-x').onclick = function () { d.remove(); }; }
  function fetchInfo(cb) { if (location.protocol === 'file:') return cb({ version: CUR, notes: [] }); fetch('version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(cb).catch(function () {}); }
  function newer(a, b) { a = a.split('.').map(Number); b = b.split('.').map(Number); for (var i = 0; i < 3; i++) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0); } return false; }
  function update() { var done = function () { location.reload(); }; if ('caches' in window) caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }).then(done, done); else done(); }
  function check() { fetchInfo(function (j) { if (j.version && newer(j.version, CUR)) bar(j, true); }); }
  window.addEventListener('load', function () {
    badge();
    var seen = get(KEY); if (seen && seen !== CUR && newer(CUR, seen)) fetchInfo(function (j) { bar(j, 'done'); }); set(KEY, CUR);
    check(); setInterval(check, 30 * 60 * 1000); document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
    if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {} }
  });
})();
