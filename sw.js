/* لمّة — service worker (app shell offline, API always live) */
const V = 'lumma-web-v10';
const SHELL = [
  './', 'index.html', 'app.css', 'web.css', 'app.js', 'sb.js', 'web.js', 'web-boot.js',
  'manifest.webmanifest', 'icons.js', 'icon.svg', 'cover.svg',
  'vendor/leaflet/leaflet.css', 'vendor/leaflet/leaflet.js',
  'vendor/agora/AgoraRTC_N-production.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()).catch(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== V).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // versioned URLs (?v=) are always fetched fresh so updates are never pinned in cache
  if (url.search) return;
  // never cache the database / auth / storage
  if (url.hostname.endsWith('supabase.co')) return;
  if (url.origin !== location.origin) return;

  // navigations: network first, fall back to the cached shell
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((r) => {
        const copy = r.clone();
        caches.open(V).then((c) => c.put('index.html', copy)).catch(() => {});
        return r;
      }).catch(() => caches.match('index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  // assets: cache first, refresh in the background
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) {
        fetch(req).then((r) => { if (r && r.ok) caches.open(V).then((c) => c.put(req, r)); }).catch(() => {});
        return hit;
      }
      return fetch(req).then((r) => {
        if (r && r.ok && r.type === 'basic') {
          const copy = r.clone();
          caches.open(V).then((c) => c.put(req, copy)).catch(() => {});
        }
        return r;
      });
    })
  );
});
