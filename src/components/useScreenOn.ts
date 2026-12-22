import { useEffect } from 'react'

/** Garde l'écran allumé pendant `on` : les deux mains sont sur la guitare. Sans effet si le navigateur ne sait pas faire. */
export function useScreenOn(on: boolean) {
  useEffect(() => {
    if (!on || !('wakeLock' in navigator)) return
    const lock = navigator.wakeLock.request('screen').catch(() => null)
    return () => void lock.then((l) => l?.release())
  }, [on])
}
