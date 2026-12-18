/* Service Worker : cache-first, 100 % hors-ligne. Incrémenter CACHE_NAME avec CONFIG.BUILD. */
const CACHE_NAME = 'tikimaths-v1';
const FILES = [
  './', 'index.html', 'styles.css', 'manifest.json', 'icons/icon.svg',
  'js/1-config.js', 'js/9-main.js'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
