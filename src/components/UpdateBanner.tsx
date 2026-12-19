import { useEffect, useState } from 'react'

/**
 * Enregistre le service worker (mode hors connexion) et prévient quand une nouvelle version attend.
 * La mise à jour n'a lieu que si l'élève la demande : la progression est dans l'appareil (IndexedDB), jamais perdue.
 */
export function UpdateBanner() {
  const [waiting, setWaiting] = useState<ServiceWorker | null>(null)

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
    let reg: ServiceWorkerRegistration | undefined
    const watch = (r: ServiceWorkerRegistration) => {
      if (r.waiting && navigator.serviceWorker.controller) setWaiting(r.waiting)
      r.addEventListener('updatefound', () => {
        const w = r.installing
        w?.addEventListener('statechange', () => {
          if (w.state === 'installed' && navigator.serviceWorker.controller) setWaiting(w)
        })
      })
    }
    navigator.serviceWorker.register('./sw.js').then((r) => {
      reg = r
      watch(r)
    })
    // Quand l'élève revient sur l'application, on cherche une nouvelle version.
    const check = () => document.visibilityState === 'visible' && reg?.update()
    document.addEventListener('visibilitychange', check)
    return () => document.removeEventListener('visibilitychange', check)
  }, [])

  if (!waiting) return null
  return (
    <div role="status" className="sticker fixed inset-x-3 bottom-24 z-40 mx-auto flex max-w-md flex-wrap items-center justify-between gap-3 bg-sun p-3 md:bottom-6">
      <p className="font-semibold">Une nouvelle version est disponible. Ta progression est conservée.</p>
      <button
        type="button"
        className="btn-pop !min-h-11 px-4"
        onClick={() => {
          navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true })
          waiting.postMessage('SKIP_WAITING')
        }}
      >
        Mettre à jour
      </button>
    </div>
  )
}
