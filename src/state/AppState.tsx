import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { clearData, loadData, saveData } from '../storage/db'
import { defaultData, type SaveData } from '../storage/schema'

/** ready : sauvegardé sur l'appareil. unsaved : le stockage local est inaccessible, rien n'est conservé. */
type Status = 'loading' | 'ready' | 'unsaved'

interface AppState {
  data: SaveData
  status: Status
  update: (fn: (d: SaveData) => SaveData) => void
  replaceAll: (d: SaveData) => void
  reset: () => Promise<void>
}

const Ctx = createContext<AppState | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SaveData>(defaultData)
  const [status, setStatus] = useState<Status>('loading')
  const latest = useRef(data)

  useEffect(() => {
    let alive = true
    loadData()
      .then((d) => {
        if (!alive) return
        latest.current = d
        setData(d)
        setStatus('ready')
      })
      .catch(() => alive && setStatus('unsaved'))
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.motion = data.settings.reduceMotion ? 'reduced' : 'full'
  }, [data.settings.reduceMotion])

  const commit = useCallback((next: SaveData) => {
    latest.current = next
    setData(next)
    saveData(next).then(
      () => setStatus('ready'),
      () => setStatus('unsaved'),
    )
  }, [])

  const update = useCallback((fn: (d: SaveData) => SaveData) => commit(fn(latest.current)), [commit])

  const reset = useCallback(async () => {
    const fresh = defaultData()
    latest.current = fresh
    setData(fresh)
    try {
      await clearData()
      setStatus('ready')
    } catch {
      setStatus('unsaved')
    }
  }, [])

  const value = useMemo(
    () => ({ data, status, update, replaceAll: commit, reset }),
    [data, status, update, commit, reset],
  )

  if (status === 'loading') {
    return (
      <div className="grid min-h-dvh place-items-center font-display text-xl text-mute" role="status">
        Chargement…
      </div>
    )
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppState(): AppState {
  const v = useContext(Ctx)
  if (!v) throw new Error('useAppState doit être utilisé dans AppStateProvider')
  return v
}
