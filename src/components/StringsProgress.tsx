import { Link } from 'react-router-dom'
import { openStringName } from '../content/notes'
import { UNIVERSES, universeProgress } from '../content/universes'
import type { Settings } from '../storage/schema'

/**
 * Les six univers du parcours, représentés par les six cordes d'une guitare :
 * la corde la plus grave (la plus épaisse) est le premier univers.
 * Plus on avance, plus la corde se remplit. En mode gaucher, tout le dessin est inversé.
 */
export function StringsProgress({ settings, completed }: { settings: Settings; completed: string[] }) {
  return (
    <ol className="divide-y divide-line/70">
      {UNIVERSES.map((u, i) => {
        const p = universeProgress(u, completed)
        const thickness = 1.2 + u.string * 0.45
        const note = openStringName(u.string, settings.notation)
        return (
          <li key={u.id}>
            <Link
              to="/parcours"
              className="grid min-h-16 grid-cols-[1.75rem_1fr_auto] items-center gap-x-3 py-3 hover:bg-deep/60"
            >
              <span className="font-display text-xl font-bold text-brass" aria-hidden="true">
                {u.order}
              </span>
              <span className="min-w-0">
                <span className="block font-medium">{u.title}</span>
                <span
                  className="relative mt-2 block h-5"
                  style={settings.leftHanded ? { transform: 'scaleX(-1)' } : undefined}
                  role="progressbar"
                  aria-label={`Progression : ${u.title}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(p * 100)}
                >
                  <span
                    className="string-line absolute inset-x-0 top-1/2 block -translate-y-1/2 rounded-full bg-brass-dim"
                    style={{ height: thickness, ['--i' as string]: i }}
                  />
                  <span
                    className="string-line absolute left-0 top-1/2 block -translate-y-1/2 rounded-full bg-brass"
                    style={{ height: thickness, width: `${p * 100}%`, ['--i' as string]: i }}
                  />
                  <span className="absolute inset-y-0 left-0 w-1 rounded-full bg-ink" />
                  <span
                    className="absolute top-1/2 size-5 -translate-y-1/2 rounded-full border-2 border-night bg-ink"
                    style={{ left: `calc(8px + ${p} * (100% - 28px))` }}
                  />
                </span>
              </span>
              <span className="w-14 text-right text-sm text-mute">
                <span className="block font-display text-base font-semibold text-ink">{Math.round(p * 100)} %</span>
                <span className="sr-only">Corde </span>
                {note}
              </span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
