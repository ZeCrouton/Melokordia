/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

/** Écrit dist/sw.js : la liste de tous les fichiers à garder hors connexion, et une version qui change si l'un d'eux change. */
function offline(): Plugin {
  const walk = (dir: string): string[] => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]))
  return {
    name: 'melokordia-offline',
    apply: 'build',
    writeBundle(opts) {
      const out = opts.dir ?? 'dist'
      const files = walk(out)
        .map((f) => relative(out, f).replaceAll('\\', '/'))
        // Les polices cyrilliques, grecques et vietnamiennes ne servent pas en français : inutile de les garder.
        .filter((f) => f !== 'sw.js' && !/(cyrillic|greek|vietnamese)/.test(f))
        .sort()
      const hash = createHash('sha256')
      for (const f of files) hash.update(f).update(readFileSync(join(out, f)))
      const urls = ['./', ...files.map((f) => `./${f}`)]
      const sw = readFileSync('scripts/sw.template.js', 'utf8').replace('__VERSION__', hash.digest('hex').slice(0, 12)).replace('__FILES__', JSON.stringify(urls))
      writeFileSync(join(out, 'sw.js'), sw)
    },
  }
}

// Chemins relatifs : le site marche quelle que soit la casse du nom du dépôt sur GitHub Pages (/Melokordia/)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), offline()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
