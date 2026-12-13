const SHELL = 'qk-shell-v6';
const AUDIO = 'qk-audio-v1';
const CORE = [
  './', 'index.html', 'app.css', 'app.js', 'manifest.webmanifest',
  'data/quran.json', 'fonts/amiri-quran.ttf', 'fonts/baloo-ar.woff2',
  'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SHELL);
    for (const u of CORE) { try { await c.add(new Request(u, { cache: 'reload' })); } catch (err) { } }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== SHELL && k !== AUDIO).map(k => caches.delete(k)));
    self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // التلاوة تُترك للمتصفح مباشرة (طلبات المدى لا تعمل عبر العامل)
  if (url.origin !== location.origin) return;
  // لا نتدخل في طلب ملف العامل نفسه حتى تصل التحديثات
  if (url.pathname.endsWith('/sw.js')) return;

  // الشبكة أولًا حتى تصل التحديثات، والكاش عند انقطاع الإنترنت
  e.respondWith((async () => {
    const cache = await caches.open(SHELL);
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req);
      return hit || new Response('غير متاح بدون إنترنت', { status: 504, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
  })());
});
