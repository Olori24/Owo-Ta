/* Owo Ta Lagos Chase service worker, v15.
   Precaches the app shell so the installed game opens offline.
   The NSOS Radio stream is never cached: live audio always goes to network. */
const CACHE = 'owo-ta-v16';
const SHELL = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon.svg', './icons/maskable.svg', './icons/favicon.svg', './icons/og.svg',
  './vendor/three.module.js', './vendor/hls.min.js'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Never cache the live radio stream or any cross-origin request.
  if (url.origin !== self.location.origin) return;
  if (/\.(m3u8|ts|aac|mp3)(\?|$)/.test(url.pathname + url.search)) return;
  if (req.mode === 'navigate') {
    // Network first for the page, cached shell when offline.
    event.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put('./index.html', copy));
      return res;
    }).catch(() => caches.match('./index.html', {ignoreSearch: true})));
    return;
  }
  // Cache first for shell assets, refresh in the background.
  event.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => {
    const refresh = fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => hit);
    return hit || refresh;
  }));
});
