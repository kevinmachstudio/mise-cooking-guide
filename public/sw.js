/* The build injects a version and the exported app's hashed assets. */
const version = '__PASSPORT_VERSION__'
const assets = __PASSPORT_ASSETS__
const cacheName = 'city-passport-' + version
const scope = self.registration.scope
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets.map(path => new URL(path, scope).href))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('city-passport-') && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(scope)) return
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match(scope)))
    return
  }
  const listed = assets.includes(new URL(event.request.url).pathname.slice(new URL(scope).pathname.length))
  if (listed) event.respondWith(caches.match(event.request, {ignoreSearch:true}).then(cached => cached || fetch(event.request)))
})
