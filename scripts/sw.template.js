// Service worker de Melokordia : tout est mis en cache à l'installation, l'application marche donc sans connexion.
// La version et la liste des fichiers sont remplies à la construction (voir vite.config.ts).
const CACHE = 'melokordia-__VERSION__'
const FILES = __FILES__

self.addEventListener('install', (e) => {
  // Pas de skipWaiting automatique : la nouvelle version attend que l'élève choisisse de l'activer.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('melokordia-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('message', (e) => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting()
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : null) || fetch(req)),
  )
})
