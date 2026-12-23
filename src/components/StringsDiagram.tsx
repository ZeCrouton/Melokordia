import { openStringName, plucking } from '../content/notes'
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
  doigts = false,
}: {
  notation: Notation
  highlight?: 1 | 2 | 3 | 4 | 5 | 6
  leftHanded?: boolean
  /** Écrit sous chaque corde le nom du doigt qui la joue. */
  doigts?: boolean
}) {
  const order = leftHanded ? [...STRINGS].reverse() : STRINGS
  return (
    <svg viewBox={`0 0 330 ${doigts ? 292 : 250}`} className="mx-auto w-full max-w-xs" role="img" aria-label={doigts ? `Le doigt qui joue chaque corde : ${order.map((n) => `corde ${n}, ${plucking(n).name}`).join(' ; ')}` : `Les six cordes, de la ${order[0]} à gauche à la ${order[5]} à droite`}>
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
      {doigts && (
        <g fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="16" fill={INK}>
          <path d={leftHanded ? 'M184 252H316' : 'M14 252H146'} stroke="#ff5a5f" strokeWidth="6" strokeLinecap="round" />
          <text x={leftHanded ? 246 : 84} y="278" textAnchor="middle">pouce</text>
          <text x={leftHanded ? 138 : 192} y="258" textAnchor="middle">index</text>
          <text x={leftHanded ? 84 : 246} y="278" textAnchor="middle">majeur</text>
          <text x={leftHanded ? 2 : 328} y="258" textAnchor={leftHanded ? 'start' : 'end'}>annulaire</text>
        </g>
      )}
    </svg>
  )
}
