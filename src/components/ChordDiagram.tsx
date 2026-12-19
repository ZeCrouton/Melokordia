import { chordById, chordName, chordSymbol, fretted, mutedStrings, openStrings } from '../content/chords'
import type { ChordId } from '../content/chords'
import { FINGERS } from '../content/notes'
import type { Notation } from '../storage/schema'

const INK = '#1d1347'
const COL = 34 // écart entre deux cordes
const ROW = 36 // hauteur d'une case
const LEFT = 30
const TOP = 56
const ROWS = 4

/**
 * Diagramme d'accord classique : cordes à la verticale (la 6 à gauche), cases vers le bas.
 * Au-dessus du sillet : × pour une corde qu'on ne joue pas, ○ pour une corde à vide.
 * Pour un gaucher, le diagramme est reflété.
 */
export function ChordDiagram({
  id,
  notation,
  leftHanded = false,
  size = 'normal',
  hideName = false,
}: {
  id: ChordId
  notation: Notation
  leftHanded?: boolean
  size?: 'normal' | 'small'
  /** Pour les questions « Quel est cet accord ? » : le schéma ne doit pas donner la réponse. */
  hideName?: boolean
}) {
  const c = chordById(id)
  const W = LEFT * 2 + COL * 5
  const H = TOP + ROW * ROWS + 30
  const colX = (s: number) => {
    const i = 6 - s // corde 6 -> 0
    return leftHanded ? LEFT + (5 - i) * COL : LEFT + i * COL
  }
  const muted = mutedStrings(c)
  const open = openStrings(c)
  const desc = `Accord ${chordName(c, notation)}. ${fretted(c)
    .map((p) => `doigt ${p.finger} corde ${p.string} case ${p.fret}`)
    .join(', ')}.`

  return (
    <figure className={`mx-auto ${size === 'small' ? 'w-full max-w-36' : 'w-56'}`}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label={desc}>
        <rect x={LEFT} y={TOP} width={COL * 5} height={ROW * ROWS} fill="#fff" />
        {Array.from({ length: ROWS + 1 }, (_, r) => (
          <line key={r} x1={LEFT} x2={LEFT + COL * 5} y1={TOP + r * ROW} y2={TOP + r * ROW} stroke={INK} strokeWidth={r === 0 ? 7 : 2} />
        ))}
        {[6, 5, 4, 3, 2, 1].map((s) => (
          <line key={s} x1={colX(s)} x2={colX(s)} y1={TOP} y2={TOP + ROW * ROWS} stroke={INK} strokeWidth={1.2 + (7 - s) * 0.35} />
        ))}
        {muted.map((s) => (
          <path key={s} d={`m${colX(s) - 7} ${TOP - 26}l14 14m0-14l-14 14`} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        ))}
        {open.map((s) => (
          <circle key={s} cx={colX(s)} cy={TOP - 19} r="7.500" fill="none" stroke={INK} strokeWidth="3.400" />
        ))}
        {[6, 5, 4, 3, 2, 1].map((s) => (
          <text key={s} x={colX(s)} y={TOP + ROW * ROWS + 22} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="15" fill="#6a5fa3" aria-hidden="true">
            {s}
          </text>
        ))}
        {fretted(c).map((p) => (
          <g key={p.string}>
            <circle cx={colX(p.string)} cy={TOP + (p.fret - 0.5) * ROW} r="13.500" fill={FINGERS[p.finger - 1].color} stroke={INK} strokeWidth="3" />
            <text x={colX(p.string)} y={TOP + (p.fret - 0.5) * ROW + 6} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize="16" fill={p.finger === 1 ? '#fff' : INK}>
              {p.finger}
            </text>
          </g>
        ))}
      </svg>
      {!hideName && (
      <figcaption className="mt-1 text-center">
        <span className={`block font-display font-bold leading-tight ${size === 'small' ? 'text-lg' : 'text-2xl'}`}>{chordName(c, notation)}</span>
        <span className="block text-sm font-semibold text-mute">{chordSymbol(c, notation)}</span>
      </figcaption>
      )}
    </figure>
  )
}
