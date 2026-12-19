import { FINGERS } from '../content/notes'
import { STRINGS, describePos, noteName, samePos } from '../engine/fretboard'
import type { Pos, StringNo } from '../engine/fretboard'
import type { Notation } from '../storage/schema'

const INK = '#1d1347'
const COL = 46 // écart entre deux cordes
const ROW = 44 // hauteur d'une case
const LEFT = 30 // place des numéros de cases
const LABELS = 24 // place des numéros de cordes, en haut
const OPEN = 42 // zone des cordes à vide, au-dessus de la barre épaisse

export type MarkTone = 'plain' | 'ok' | 'bad' | 'lit'

export interface Mark extends Pos {
  /** Texte dans le pion : numéro de doigt, nom de note... */
  label?: string
  /** Numéro de doigt 1 à 4 : colore le pion comme dans toute l'application. */
  finger?: number
  tone?: MarkTone
}

const TONE_FILL: Record<MarkTone, string> = { plain: '#7b5cff', ok: '#35d07f', bad: '#ff5a5f', lit: '#ffd23f' }

interface Props {
  /** Dernière case visible. */
  frets: number
  /** Première case visible. Au-delà de 1, ni les cordes à vide ni le haut du manche ne sont dessinés. */
  first?: number
  notation: Notation
  leftHanded?: boolean
  marks?: Mark[]
  /** Si fourni, chaque case devient un bouton. */
  onPick?: (p: Pos) => void
  /** Écrit le nom de la note sur les pions qui n'ont pas de texte. */
  showNames?: boolean
  /** Case où un capodastre serre toutes les cordes. */
  capo?: number
  label: string
}

/**
 * Le manche vu de face, guitare debout : la tete en haut, la corde 6 (la plus grave) a gauche.
 * C'est la même vue que les diagrammes d'accords. Pour un gaucher, tout est reflété.
 */
export function Fretboard({ frets, first = 1, notation, leftHanded = false, marks = [], onPick, showNames = false, capo, label }: Props) {
  const W = LEFT + 6 * COL + 8
  const skip = first - 1
  const rows = frets - skip
  const nutY = LABELS + (skip ? 10 : OPEN)
  const endY = nutY + rows * ROW
  const H = endY + 14
  const cx = (s: StringNo) => {
    const i = STRINGS.indexOf(s)
    return LEFT + COL / 2 + (leftHanded ? 5 - i : i) * COL
  }
  const cy = (f: number) => (f === 0 ? LABELS + OPEN / 2 : nutY + (f - skip - 0.5) * ROW)
  const inlays = [3, 5, 7, 9, 12].filter((f) => f >= first && f <= frets)
  const mid = LEFT + 3 * COL

  return (
    <div className="mx-auto w-full max-w-[330px] tight:max-w-56">
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role={onPick ? 'group' : 'img'} aria-label={label}>
        <rect x={LEFT} y={nutY} width={6 * COL} height={rows * ROW} fill="#f3d9a4" />
        {inlays.map((f) =>
          f === 12 ? (
            <g key={f} fill="#d9b574">
              <circle cx={LEFT + 2 * COL} cy={cy(f)} r="6" />
              <circle cx={LEFT + 4 * COL} cy={cy(f)} r="6" />
            </g>
          ) : (
            <circle key={f} cx={mid} cy={cy(f)} r="6" fill="#d9b574" />
          ),
        )}
        {Array.from({ length: rows + 1 }, (_, f) => (
          <line key={f} x1={LEFT} x2={LEFT + 6 * COL} y1={nutY + f * ROW} y2={nutY + f * ROW} stroke={INK} strokeWidth={f === 0 && !skip ? 7 : 2} />
        ))}
        {STRINGS.map((s) => (
          <line key={s} x1={cx(s)} x2={cx(s)} y1={LABELS + 4} y2={endY + 6} stroke="#5a4a86" strokeWidth={1 + s * 0.45} strokeLinecap="round" />
        ))}
        {/* numéros des cordes, en haut */}
        {STRINGS.map((s) => (
          <text key={s} x={cx(s)} y={17} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize="17" fill={INK} aria-hidden="true">
            {s}
          </text>
        ))}
        {/* numéros des cases, à gauche */}
        {Array.from({ length: rows }, (_, i) => (
          <text key={i} x={LEFT - 8} y={cy(i + first) + 6} textAnchor="end" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="16" fill="#6a5fa3" aria-hidden="true">
            {i + first}
          </text>
        ))}
        {capo && <rect x={LEFT + 3} y={cy(capo) - 2} width={6 * COL - 6} height={18} rx={9} fill={INK} />}
        {marks.map((m) => {
          const x = cx(m.string)
          const y = cy(m.fret)
          const fill = m.finger ? FINGERS[m.finger - 1].color : TONE_FILL[m.tone ?? 'plain']
          const text = m.label ?? (showNames ? noteName(m, notation) : m.finger ? String(m.finger) : '')
          const dark = m.tone === 'lit' || m.finger === 2 || m.finger === 3 || m.finger === 4 || m.tone === 'ok'
          return (
            <g key={`${m.string}-${m.fret}`} pointerEvents="none">
              <circle cx={x} cy={y} r={15} fill={fill} stroke={INK} strokeWidth={3} />
              {text && (
                <text x={x} y={y + 6} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize={text.length > 2 ? 12.5 : 16} fill={dark ? INK : '#fff'}>
                  {text}
                </text>
              )}
            </g>
          )
        })}
        {onPick &&
          STRINGS.flatMap((s) =>
            Array.from({ length: frets + 1 }, (_, f) => {
              const p: Pos = { string: s, fret: f }
              const picked = marks.some((m) => samePos(m, p))
              return (
                <rect
                  key={`${s}-${f}`}
                  x={cx(s) - COL / 2}
                  y={f === 0 ? LABELS : nutY + (f - 1) * ROW}
                  width={COL}
                  height={f === 0 ? OPEN : ROW}
                  fill="transparent"
                  role="button"
                  tabIndex={0}
                  aria-label={`${describePos(p)}${picked ? ', choisie' : ''}`}
                  aria-pressed={picked}
                  className="cursor-pointer outline-none focus-visible:stroke-ink focus-visible:[stroke-width:3]"
                  onClick={() => onPick(p)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onPick(p)
                    }
                  }}
                />
              )
            }),
          )}
      </svg>
    </div>
  )
}
