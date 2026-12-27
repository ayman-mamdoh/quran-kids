/* تعليم القرآن — العمل بدون إنترنت
   - هيكل التطبيق + البيانات + الخطوط + الأيقونات: تُخزَّن عند التثبيت وتُقدَّم من الكاش أولًا.
   - الصوت من cdn.islamic.network وMP3Quran: يُخزَّن وقت التشغيل (cache-first)،
     فكل آية تُشغَّل أو تُنزَّل بزر «تنزيل للاستخدام بدون نت» تبقى متاحة بدون نت.
   عند تغيير أي ملف من الهيكل ارفع رقم إصدار SHELL حتى يصل التحديث للمستخدمين. */
const SHELL = 'qk-shell-v35';
const BOOK = 'qk-book-v4'; // v2: نسخة PDF مهيأة للعرض السريع (linearized) // كتاب قيم القرآن + فهرسه + عارض PDF
const AUDIO = 'qk-audio-v1'; // لا تغيّر هذا الاسم: يحفظ الصوت المنزَّل سابقًا
const TAFSIR = 'qk-tafsir-v1'; // تفسير وترجمة الآيات التي فُتحت سابقًا
const CORE = [
  './', 'index.html', 'app.css', 'app.js', 'manifest.webmanifest', 'favicon.svg',
  'data/quran.json','data/adhkar.json', 'data/tabarak.json', 'data/qadsamia.json', 'fonts/amiri-quran.ttf', 'fonts/baloo-ar.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SHELL);
    // كل ملف على حدة حتى لا يمنع ملف مفقود تثبيت الباقي
    await Promise.all(CORE.map(async u => {
      try { await c.add(new Request(u, { cache: 'reload' })); } catch (err) { /* يُعاد جلبه وقت الحاجة */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== SHELL && k !== AUDIO && k !== TAFSIR && k !== BOOK).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    if (clients.openWindow) return clients.openWindow('./');
  }));
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

/* ---------------- الصوت ---------------- */
function isAudio(url) {
  return (url.hostname === 'cdn.islamic.network' && url.pathname.includes('/quran/audio/')) ||
    (url.hostname.endsWith('.mp3quran.net') && url.pathname.endsWith('.mp3')) ||
    (url.hostname === 'api.mp3quran.net' && url.pathname.endsWith('/ayah-timings')) ||
    url.pathname.includes('/data/refaat/') || url.pathname.includes('/data/adhkar/') ||
    (url.hostname === 'cdn.aladhan.com' && url.pathname.endsWith('.mp3')) ||
    (url.hostname === 'prayertime.live' && url.pathname.includes('/audio/adhan/')) ||
    (url.hostname.endsWith('.archive.org') && url.pathname.endsWith('.mp3'));
}

async function fetchAndCacheAudio(cache, key) {
  let res;
  try {
    res = await fetch(key, { mode: 'cors' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
  } catch (err) {
    // إن لم يسمح الخادم بـ CORS نخزّن الرد المعتم (opaque) كما هو
    res = await fetch(key, { mode: 'no-cors' });
  }
  try { await cache.put(key, res.clone()); } catch (err) { /* مساحة ممتلئة مثلًا: شغّل بدون تخزين */ }
  return res;
}

/* مشغّلات الصوت تطلب أجزاء (Range) خصوصًا في سفاري، فنرد بـ 206 عند توفر الملف كاملًا */
async function rangeResponse(res, range) {
  try {
    const buf = await res.clone().arrayBuffer();
    const m = /bytes=(\d*)-(\d*)/.exec(range || '');
    if (!m || !buf.byteLength) return res;
    const start = m[1] ? parseInt(m[1], 10) : 0;
    let end = m[2] ? parseInt(m[2], 10) : buf.byteLength - 1;
    if (start >= buf.byteLength) {
      return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + buf.byteLength } });
    }
    end = Math.min(end, buf.byteLength - 1);
    return new Response(buf.slice(start, end + 1), {
      status: 206,
      headers: {
        'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
        'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength,
        'Content-Length': String(end - start + 1),
        'Accept-Ranges': 'bytes'
      }
    });
  } catch (err) {
    return res; // رد معتم لا يمكن قصّه: يُعاد كاملًا
  }
}

async function audioResponse(req, url) {
  const cache = await caches.open(AUDIO);
  const key = url.origin + url.pathname; // مفتاح ثابت بلا معاملات
  let res = await cache.match(key, { ignoreVary: true });
  if (!res) res = await fetchAndCacheAudio(cache, key);
  const range = req.headers.get('range');
  if (range && res.type !== 'opaque' && res.status === 200) return rangeResponse(res, range);
  return res;
}

/* ---------------- هيكل التطبيق ---------------- */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (isAudio(url)) { e.respondWith(audioResponse(req, url)); return; }
  // كتاب قيم القرآن وبياناته وعارض PDF: كاش أولًا فيعمل بدون نت بعد أول فتح
  if ((url.origin === location.origin && /\/data\/qiyam-[\w/-]+\.(pdf|json|xlsx|jpg)$/.test(url.pathname))) {
    e.respondWith((async () => {
      const cache = await caches.open(BOOK);
      const key = url.origin + url.pathname;
      const hit = await cache.match(key, { ignoreVary: true });
      if (hit) {
        const range = req.headers.get('range');
        if (range && hit.status === 200) return rangeResponse(hit, range);
        return hit;
      }
      const res = await fetch(req);
      if (res && (res.status === 200 || res.type === 'opaque')) {
        try { await cache.put(key, res.clone()); } catch (err) { }
      }
      return res;
    })());
    return;
  }
  // الأربعون النووية من CDN مفتوح: تُخزَّن بعد أول تحميل فتعمل بدون نت
  if (url.hostname === 'cdn.jsdelivr.net' && url.pathname.includes('ara-nawawi')) {
    e.respondWith((async () => {
      const cache = await caches.open(TAFSIR);
      const hit = await cache.match(req, { ignoreVary: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res && res.status === 200) { try { await cache.put(req, res.clone()); } catch (err) {} }
      return res;
    })());
    return;
  }
  if (url.origin !== location.origin) return;
  // لا نتدخل في طلب ملف العامل نفسه حتى تصل التحديثات
  if (url.pathname.endsWith('/sw.js')) return;

  e.respondWith((async () => {
    const cache = await caches.open(SHELL);
    const hit = await cache.match(req, { ignoreSearch: true, ignoreVary: true });
    const network = fetch(req, { cache: 'no-cache' }).then(async res => {
      if (res && res.status === 200) {
        try { await cache.put(req, res.clone()); } catch (err) { /* تجاهل */ }
      }
      return res;
    });
    if (hit) { // الكاش أولًا لفتح فوري وبدون نت، والتحديث في الخلفية للزيارة القادمة
      e.waitUntil(network.catch(() => {}));
      return hit;
    } // الكاش أولًا: يفتح التطبيق فورًا وبدون نت
    try {
      const res = await network;
      if (res && res.status === 200) {
        try { await cache.put(req, res.clone()); } catch (err) { /* تجاهل */ }
      }
      return res;
    } catch (err) {
      if (req.mode === 'navigate') {
        const shell = await cache.match('index.html') || await cache.match('./');
        if (shell) return shell;
      }
      return new Response('غير متاح بدون إنترنت', {
        status: 504, headers: { 'content-type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
