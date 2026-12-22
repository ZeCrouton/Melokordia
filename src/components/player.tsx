import { Link } from 'react-router-dom'
import type { Badge } from '../engine/badges'
import { CloseIcon, StarIcon } from './icons'

/** Haut d'écran d'une leçon ou d'une série : quitter, barre d'avancement, compteur. */
export function PlayerBar({ to, quit, label, idx, total }: { to: string; quit: string; label: string; idx: number; total: number }) {
  return (
    <div className="flex items-center gap-3">
      <Link to={to} className="btn-soft size-12 shrink-0 !min-h-12 !p-0" aria-label={quit}>
        <CloseIcon />
      </Link>
      <div
        className="h-6 flex-1 overflow-hidden rounded-full border-[3px] border-ink bg-paper"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={idx}
      >
        <div className="h-full bg-mint" style={{ width: `${(idx / total) * 100}%`, borderRight: idx > 0 ? '3px solid var(--color-ink)' : undefined }} />
      </div>
      <p className="w-14 text-right font-display text-lg font-semibold" aria-live="polite">
        {idx + 1}/{total}
      </p>
    </div>
  )
}

/** L'XP gagné guitare en main, et le niveau atteint s'il vient de changer. Rien ne s'affiche si l'exercice avait déjà compté aujourd'hui. */
export function Gains({ xp, level }: { xp: number; level: number | null }) {
  return (
    <>
      {xp > 0 && (
        <p className="flex items-center justify-center gap-2 font-display text-3xl font-bold">
          <StarIcon />+{xp} XP
        </p>
      )}
      {level && <p className="sticker w-full bg-bubble p-3 font-display text-2xl font-semibold">Niveau {level} atteint</p>}
    </>
  )
}

/** Les badges qui viennent d'être obtenus. Rien ne s'affiche s'il n'y en a pas. */
export function NewBadges({ badges }: { badges: Pick<Badge, 'id' | 'title' | 'how'>[] }) {
  if (!badges.length) return null
  return (
    <section className="sticker w-full bg-mint p-4 text-left" aria-label="Badges obtenus">
      <h2 className="font-display text-2xl">{badges.length > 1 ? 'Nouveaux badges' : 'Nouveau badge'}</h2>
      <ul className="mt-2 flex flex-col gap-2">
        {badges.map((b) => (
          <li key={b.id}>
            <p className="font-display text-xl font-semibold">{b.title}</p>
            <p className="font-semibold">{b.how}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
