import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'

/** Fait tourner scripts/sw.template.js dans un faux navigateur : cache, fetch et événements simulés. */
function boot(files: string[], existing: Record<string, Set<string>> = {}) {
  const store: Record<string, Set<string>> = { ...existing }
  const handlers: Record<string, (e: any) => void> = {}
  const network: string[] = []
  const cachesApi = {
    open: async (name: string) => ({ addAll: async (urls: string[]) => void (store[name] = new Set(urls)) }),
    keys: async () => Object.keys(store),
    delete: async (k: string) => delete store[k],
    match: async (req: { url: string } | string) => {
      const url = new URL(typeof req === 'string' ? req : req.url, 'https://x.test/Melokordia/sw.js').href
      for (const set of Object.values(store)) for (const u of set) if (new URL(u, 'https://x.test/Melokordia/sw.js').href === url.split('?')[0] || new URL(u, 'https://x.test/Melokordia/sw.js').href === url) return `cache:${u}`
      return undefined
    },
  }
  let skipped = false
  let claimed = false
  const self = {
    addEventListener: (t: string, h: (e: any) => void) => void (handlers[t] = h),
    location: { origin: 'https://x.test' },
    skipWaiting: () => void (skipped = true),
    clients: { claim: async () => void (claimed = true) },
  }
  const src = readFileSync('scripts/sw.template.js', 'utf8').replace('__VERSION__', 'v2').replace('__FILES__', JSON.stringify(files))
  runInNewContext(src, { self, caches: cachesApi, URL, fetch: async (r: { url: string }) => (network.push(r.url), 'network') })
  const wait = async (type: string, e: Record<string, unknown> = {}) => {
    let p: Promise<unknown> = Promise.resolve()
    handlers[type]({ waitUntil: (x: Promise<unknown>) => (p = x), respondWith: (x: Promise<unknown>) => (p = x), ...e })
    return p
  }
  return { store, network, wait, state: () => ({ skipped, claimed }) }
}

const FILES = ['./', './index.html', './assets/app.js', './icons/icon-192.png']

describe('service worker (hors connexion)', () => {
  it('garde tous les fichiers à l’installation', async () => {
    const sw = boot(FILES)
    await sw.wait('install')
    expect([...sw.store['melokordia-v2']]).toEqual(FILES)
  })
  it('sert les fichiers depuis le cache, sans réseau', async () => {
    const sw = boot(FILES)
    await sw.wait('install')
    const hit = await sw.wait('fetch', { request: { method: 'GET', url: 'https://x.test/Melokordia/assets/app.js', mode: 'no-cors' } })
    expect(hit).toBe('cache:./assets/app.js')
    expect(sw.network).toEqual([])
  })
  it('ouvre l’application hors connexion sur n’importe quelle adresse de navigation', async () => {
    const sw = boot(FILES)
    await sw.wait('install')
    const nav = await sw.wait('fetch', { request: { method: 'GET', url: 'https://x.test/Melokordia/inconnu', mode: 'navigate' } })
    expect(nav).toBe('cache:./index.html')
  })
  it('laisse passer ce qui n’est pas à lui : autre site, envois de données', async () => {
    const sw = boot(FILES)
    await sw.wait('install')
    // Ces requêtes ne doivent pas être interceptées : respondWith n'est pas appelé.
    for (const request of [
      { method: 'POST', url: 'https://x.test/Melokordia/' },
      { method: 'GET', url: 'https://autre.site/x.js' },
    ]) {
      let intercepted = false
      await sw.wait('fetch', { request, respondWith: () => (intercepted = true) })
      expect(intercepted).toBe(false)
    }
  })
  it('supprime les anciennes versions seulement, et prend la main à l’activation', async () => {
    const sw = boot(FILES, { 'melokordia-v1': new Set(['./old.js']), 'autre-app': new Set(['./z']) })
    await sw.wait('install')
    await sw.wait('activate')
    expect(Object.keys(sw.store).sort()).toEqual(['autre-app', 'melokordia-v2'])
    expect(sw.state().claimed).toBe(true)
  })
  it('n’active la nouvelle version que sur demande (pas de skipWaiting tout seul)', async () => {
    const sw = boot(FILES)
    await sw.wait('install')
    expect(sw.state().skipped).toBe(false)
    await sw.wait('message', { data: 'SKIP_WAITING' })
    expect(sw.state().skipped).toBe(true)
  })
})
