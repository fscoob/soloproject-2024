// عامل الخدمة: يجعل التطبيق قابلاً للتثبيت ويفتح الواجهة بسرعة.
// الطلبات والبيانات (/api) تذهب دائماً للخادم ولا تُخزَّن.
const CACHE = 'zahrati-v2';
const SHELL = ['/', '/admin', '/static/style.css', '/static/icon.svg', '/manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  // الشبكة أولاً حتى تظهر أي تحديثات، والنسخة المحفوظة عند انقطاع الاتصال
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
