import { openStringName } from '../content/notes'
import { STRINGS } from '../engine/fretboard'
import type { Notation } from '../storage/schema'

const INK = '#1d1347'

/**
 * Les six cordes, vues comme sur le manche : guitare debout, la corde 6 (grave, épaisse) à gauche,
 * la corde 1 (aiguë, fine) à droite. Numéro en haut, note à vide en bas.
 */
export function StringsDiagram({
  notation,
  highlight,
  leftHanded = false,
}: {
  notation: Notation
  highlight?: 1 | 2 | 3 | 4 | 5 | 6
  leftHanded?: boolean
}) {
  const order = leftHanded ? [...STRINGS].reverse() : STRINGS
  return (
    <svg viewBox="0 0 330 250" className="mx-auto w-full max-w-xs" role="img" aria-label="Les six cordes, de la 6 à gauche à la 1 à droite">
      {order.map((n, i) => {
        const x = 30 + i * 54
        const lit = highlight === n
        const dim = highlight !== undefined && !lit
        return (
          <g key={n}>
            <circle cx={x} cy="26" r="17" fill={lit ? '#ffd23f' : '#fff'} stroke={INK} strokeWidth="3" />
            <text x={x} y="33" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize="20" fill={INK}>
              {n}
            </text>
            <line x1={x} x2={x} y1="52" y2="206" stroke={lit ? '#7b5cff' : dim ? '#a89ed6' : INK} strokeWidth={1.2 + n * 0.55 + (lit ? 1.5 : 0)} strokeLinecap="round" />
            <text x={x} y="236" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="21" fill={dim ? '#8277b8' : INK}>
              {openStringName(n, notation)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
