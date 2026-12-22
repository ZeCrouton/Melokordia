import { STRINGS, describePos } from '../engine/fretboard'
import type { Pos } from '../engine/fretboard'

const INK = '#1d1347'
const COL = 18 // largeur d'une croche
const GAP = 17 // écart entre deux lignes
const LEFT = 20 // place des lettres
/** De la ligne du haut à celle du bas, comme sur toutes les tablatures. */
const LETTERS = ['e', 'B', 'G', 'D', 'A', 'E']

/**
 * Une tablature telle qu'on la trouve partout : corde 1 en haut, les chiffres sont les cases.
 * Jamais reflétée pour un gaucher : elle se lit de gauche à droite, comme un texte.
 * `beats` : les colonnes sont des croches, par mesures de huit ; les temps sont écrits au-dessus.
 */
export function Tablature({ columns, beats = false, active }: { columns: Pos[][]; beats?: boolean; /** Colonne en cours de lecture. */ active?: number }) {
  const rows = Array.from({ length: Math.ceil(columns.length / 16) }, (_, r) => columns.slice(r * 16, r * 16 + 16))
  // Place des temps, au-dessus des lignes.
  const TOP = beats ? 26 : 12
  const y = (string: number) => TOP + (string - 1) * GAP
  const H = TOP + 5 * GAP + 12
  const spoken = columns
    .flatMap((c, i) => (c.length ? [`${beats ? `mesure ${Math.floor(i / 8) + 1}, temps ${Math.floor((i % 8) / 2) + 1}${i % 2 ? ' et' : ''} : ` : ''}${c.map(describePos).join(' avec ')}`] : []))
    .join(' ; ')
  return (
    <div role="img" aria-label={`Tablature. ${spoken}`} className="flex flex-col gap-3 tight:gap-1">
      {rows.map((row, r) => {
        const end = LEFT + row.length * COL + 4
        // Une tablature courte garde la même taille de chiffres, et se centre.
        const W = LEFT + (beats ? 16 : Math.max(9, row.length)) * COL + 6
        const left = beats ? 0 : (end + 2 - W) / 2
        return (
          <svg key={r} viewBox={`${left} 0 ${W} ${H}`} className="mx-auto block w-full max-w-md" aria-hidden="true">
            {row.map((_, i) => (active === r * 16 + i ? <rect key={i} x={LEFT + 4 + i * COL} y={TOP - 10} width={COL} height={5 * GAP + 20} rx="6" fill="#ffd23f" /> : null))}
            {STRINGS.map((s) => (
              <g key={s}>
                <text x="2" y={y(s) + 5} fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="14" fill={INK}>
                  {LETTERS[s - 1]}
                </text>
                <path d={`M${LEFT} ${y(s)}H${end}`} stroke="#8277b8" strokeWidth="1.5" />
              </g>
            ))}
            {(beats ? [0, 8, 16].filter((b) => b <= row.length) : [0, row.length]).map((b) => (
              <path key={b} d={`M${LEFT + b * COL + (b ? 4 : 0)} ${y(1)}V${y(6)}`} stroke={INK} strokeWidth="2" />
            ))}
            {row.map((col, i) => (
              <g key={i}>
                {beats && i % 2 === 0 && (
                  <text x={LEFT + 4 + (i + 0.5) * COL} y="11" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="12" fill="#5a4f8a">
                    {(i % 8) / 2 + 1}
                  </text>
                )}
                {col.map((p) => (
                  <g key={p.string}>
                    <rect x={LEFT + 4 + (i + 0.5) * COL - 6} y={y(p.string) - 8} width="12" height="16" fill={active === r * 16 + i ? '#ffd23f' : '#fff'} />
                    <text x={LEFT + 4 + (i + 0.5) * COL} y={y(p.string) + 6} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize="17" fill={INK}>
                      {p.fret}
                    </text>
                  </g>
                ))}
              </g>
            ))}
          </svg>
        )
      })}
    </div>
  )
}
