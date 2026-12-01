// Maakt de app offline bruikbaar: de app zelf wordt vooraf bewaard, audio zodra je die hebt gehoord.
const CACHE = 'pocoapoco-13';
const SHELL = ['./', 'index.html', 'style.css', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png', 'fonts/nunito-latin.woff2', 'fonts/nunito-latin-ext.woff2',
  'audio/index.json', 'js/app.js', 'js/content.js', 'js/session.js', 'js/fsrs.js', 'js/grade.js', 'js/verbs.js', 'js/store.js', 'js/hash.js', 'js/call.js', 'js/icons.js', 'js/wordicons.js',
  'js/content/a1a.js', 'js/content/a1b.js', 'js/content/a2.js', 'js/content/b1.js', 'js/content/b2.js', 'js/content/extra-a1.js', 'js/content/extra-a2.js', 'js/content/extra-b1.js', 'js/content/extra-b2.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.headers.has('range')) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
