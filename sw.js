// অফলাইন সাপোর্ট ও ইনস্টলযোগ্য অ্যাপ (PWA)
// - ইনস্টলের সময় মূল পাতা আর তার সব CSS/JS/ডেটা আগেই সেভ করে রাখে, তাই প্রথমবার থেকেই নেট ছাড়া চলে
// - পরে সবসময় আগে ইন্টারনেট থেকে সর্বশেষ ফাইল আনে (তাই আপডেট সাথে সাথে আসে); নেট না থাকলে সেভ করা কপি দেখায়
const CACHE = 'app-cache';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    try {
      const c = await caches.open(CACHE), res = await fetch('./', { cache: 'no-store' }), html = await res.clone().text();
      await c.put('./', res); await c.put('index.html', new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
      const urls = [...html.matchAll(/(?:src|href)="([^"#]+?\.(?:js|css|webmanifest|png|svg|json)(?:\?[^"]*)?)"/g)].map(m => m[1]).filter(u => !/^https?:|^\/\//.test(u));
      await Promise.all([...new Set(urls)].map(u => c.add(u).catch(() => {})));
    } catch (err) { /* নেট না থাকলে পরে চালানোর সময় সেভ হবে */ }
  })());
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok && !res.headers.get('Content-Range')) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : undefined)).then(m => m || Response.error())));
});
