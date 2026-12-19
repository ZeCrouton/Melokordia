import { useEffect } from 'react'

/**
 * Enregistre le service worker (mode hors connexion) et cherche une nouvelle version à chaque retour sur l'application.
 * La nouvelle version s'active seule : la progression est dans IndexedDB, jamais dans le cache.
 */
export function Offline() {
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
    let reg: ServiceWorkerRegistration | undefined
    navigator.serviceWorker.register('./sw.js')
      .then((r) => (reg = r))
      // Sans service worker, l'application marche quand même ; seul le mode hors connexion manque.
      .catch(() => undefined)
    const check = () => document.visibilityState === 'visible' && reg?.update()
    document.addEventListener('visibilitychange', check)
    return () => document.removeEventListener('visibilitychange', check)
  }, [])
  return null
}
