import { openStringName } from '../content/notes'
import { universeProgress, type Universe } from '../content/universes'
import type { Settings } from '../storage/schema'
import { Pick } from './icons'

/**
 * Un univers du parcours : pastille numérotée, barre de progression et médiator qui avance.
 * En mode gaucher, la barre est inversée.
 */
export function UniverseCard({
  u,
  settings,
  completed,
  detailed = false,
}: {
  u: Universe
  settings: Settings
  completed: string[]
  detailed?: boolean
}) {
  const p = universeProgress(u, completed)
  const pct = Math.round(p * 100)
  const note = openStringName(u.string, settings.notation)
  const ready = u.lessonIds.length > 0
  return (
    <div className="sticker grid grid-cols-[3.5rem_1fr] items-center gap-x-4 p-4">
      <span
        className="sticker-text grid size-14 place-items-center rounded-full border-[3px] border-ink font-display text-3xl font-bold shadow-[0_3px_0_var(--color-ink)]"
        style={{ background: u.color }}
        aria-hidden="true"
      >
        {u.order}
      </span>
      <div className="min-w-0">
        <h3 className="text-xl">{u.title}</h3>
        {detailed && <p className="mt-1 text-mute">{u.summary}</p>}
        <div
          className="relative mt-2 h-7"
          style={settings.leftHanded ? { transform: 'scaleX(-1)' } : undefined}
          role="progressbar"
          aria-label={`Progression : ${u.title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 overflow-hidden rounded-full border-[3px] border-ink bg-lilac">
            <div
              className="h-full"
              style={{ width: `${pct}%`, background: u.color, borderRight: p > 0 ? '3px solid var(--color-ink)' : undefined }}
            />
          </div>
          <span className="absolute top-1/2 -translate-y-1/2" style={{ left: `calc(${p} * (100% - 26px))` }}>
            <Pick />
          </span>
        </div>
        <p className="mt-1 text-sm font-semibold text-mute">
          {pct} %, corde de {note}
          {detailed && !ready && ' · Leçons en préparation'}
          {detailed && ready && ` · ${u.lessonIds.length} leçons`}
        </p>
      </div>
    </div>
  )
}
