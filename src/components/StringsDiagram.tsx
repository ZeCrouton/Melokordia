import { openStringName } from '../content/notes'
import type { Notation } from '../storage/schema'

const INK = '#1d1347'

/**
 * Les six cordes comme on les voit en jouant : la 6 (grave, épaisse) en haut, la 1 (aiguë, fine) en bas.
 * Chaque corde porte son numéro et sa note à vide.
 */
export function StringsDiagram({
  notation,
  highlight,
}: {
  notation: Notation
  highlight?: 1 | 2 | 3 | 4 | 5 | 6
}) {
  const rows = [6, 5, 4, 3, 2, 1] as const
  return (
    <svg viewBox="0 0 330 228" className="mx-auto w-full max-w-sm" role="img" aria-label="Les six cordes, de la 6 en haut à la 1 en bas">
      {rows.map((n, i) => {
        const y = 24 + i * 36
        const lit = highlight === n
        const dim = highlight !== undefined && !lit
        return (
          <g key={n}>
            <line
              x1="54"
              x2="268"
              y1={y}
              y2={y}
              stroke={lit ? '#7b5cff' : dim ? '#a89ed6' : INK}
              strokeWidth={1.2 + n * 0.55 + (lit ? 1.5 : 0)}
              strokeLinecap="round"
            />
            <circle cx="26" cy={y} r="14" fill={lit ? '#ffd23f' : '#fff'} stroke={INK} strokeWidth="3" />
            <text x="26" y={y + 6.5} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize="19" fill={INK}>
              {n}
            </text>
            <text x="298" y={y + 7} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="21" fill={dim ? '#8277b8' : INK}>
              {openStringName(n, notation)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
