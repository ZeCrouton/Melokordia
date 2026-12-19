// Service worker de Melokordia : tout est mis en cache à l'installation, l'application marche donc sans connexion.
// La version et la liste des fichiers sont remplies à la construction (voir vite.config.ts).
const CACHE = 'melokordia-__VERSION__'
const FILES = __FILES__

self.addEventListener('install', (e) => {
  // La nouvelle version prend la main dès qu'elle est prête, sans recharger la page ouverte : la progression est dans IndexedDB, hors de ce cache.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()))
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
  // Une page s'ouvre toujours depuis le réseau (donc à jour) ; le cache ne sert qu'hors connexion ou si le réseau tarde.
  // Aucune réponse ne doit échouer à cause du cache : au pire, on retombe sur le réseau.
  const cached = (url) => caches.match(url, { ignoreSearch: true }).catch(() => undefined)
  const answer =
    req.mode === 'navigate'
      ? Promise.race([fetch(req), new Promise((_, no) => setTimeout(no, 4000))]).catch(() => cached('./index.html').then((hit) => hit || fetch(req)))
      : cached(req).then((hit) => hit || fetch(req))
  e.respondWith(answer)
})
