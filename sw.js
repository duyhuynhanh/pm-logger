const CACHE = 'pm-logger-v1';
const ASSETS = ['/', '/index.html', '/manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
});

self.addEventListener('fetch', e => {
  // Don't cache ESP32 API calls
  if (e.request.url.includes('192.168.4.1')) return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
