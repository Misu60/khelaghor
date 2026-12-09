// অফলাইন সাপোর্ট: আগে ইন্টারনেট থেকে সর্বশেষ ফাইল আনে (তাই আপডেট সাথে সাথে আসে),
// নেট না থাকলে আগে সেভ করা কপি দেখায়।
const CACHE = 'app-cache';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
});
