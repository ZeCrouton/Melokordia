import { FINGERS } from '../content/notes'
import { STRINGS, describePos, noteName, samePos } from '../engine/fretboard'
import type { Pos, StringNo } from '../engine/fretboard'
import type { Notation } from '../storage/schema'

const INK = '#1d1347'
const MARGIN = 48 // zone des cordes à vide, à gauche du sillet
const ROW = 34
const TOP = 24

export type MarkTone = 'plain' | 'ok' | 'bad' | 'lit'

export interface Mark extends Pos {
  /** Texte dans le pion : numéro de doigt, nom de note… */
  label?: string
  /** Numéro de doigt 1 à 4 : colore le pion comme dans toute l'application. */
  finger?: number
  tone?: MarkTone
}

const TONE_FILL: Record<MarkTone, string> = { plain: '#7b5cff', ok: '#35d07f', bad: '#ff5a5f', lit: '#ffd23f' }

interface Props {
  /** Nombre de cases visibles (sans compter la corde à vide). */
  frets: number
  notation: Notation
  leftHanded?: boolean
  marks?: Mark[]
  /** Si fourni, chaque case devient un bouton. */
  onPick?: (p: Pos) => void
  /** Écrit le nom de la note sur les pions. */
  showNames?: boolean
  /** Largeur minimale d'une case en pixels : au-dessous, le manche défile horizontalement. */
  minFretWidth?: number
  label: string
}

/**
 * Le manche vu de face, la corde 6 (grave) en haut, comme sur une tablature.
 * Pour un gaucher, tout est reflété : le sillet passe à droite.
 */
export function Fretboard({ frets, notation, leftHanded = false, marks = [], onPick, showNames = false, minFretWidth = 44, label }: Props) {
  const FW = 56
  const END = MARGIN + frets * FW + 8
  const W = END + 18
  const H = TOP + 5 * ROW + 54
  const x = (v: number) => (leftHanded ? W - v : v)
  const fretX = (f: number) => (f === 0 ? MARGIN / 2 : MARGIN + (f - 0.5) * FW)
  const rowY = (s: StringNo) => TOP + STRINGS.indexOf(s) * ROW
  const inlays = [3, 5, 7, 9, 12].filter((f) => f <= frets)

  return (
    <div className="overflow-x-auto rounded-2xl" tabIndex={-1}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        style={{ minWidth: `${frets * minFretWidth + 40}px` }}
        className="mx-auto block w-full"
        role={onPick ? 'group' : 'img'}
        aria-label={label}
      >
        {/* bois du manche */}
        <rect x={Math.min(x(MARGIN), x(END))} y={TOP - 14} width={END - MARGIN} height={5 * ROW + 28} fill="#f3d9a4" />
        {/* repères */}
        {inlays.map((f) =>
          f === 12 ? (
            <g key={f} fill="#d9b574">
              <circle cx={x(fretX(f))} cy={TOP + 1.5 * ROW} r="6" />
              <circle cx={x(fretX(f))} cy={TOP + 3.5 * ROW} r="6" />
            </g>
          ) : (
            <circle key={f} cx={x(fretX(f))} cy={TOP + 2.5 * ROW} r="6" fill="#d9b574" />
          ),
        )}
        {/* frettes */}
        {Array.from({ length: frets + 1 }, (_, f) => (
          <line
            key={f}
            x1={x(MARGIN + f * FW)}
            x2={x(MARGIN + f * FW)}
            y1={TOP - 14}
            y2={TOP + 5 * ROW + 14}
            stroke={INK}
            strokeWidth={f === 0 ? 7 : 2}
            strokeLinecap="butt"
          />
        ))}
        {/* numéros de cases */}
        {inlays.map((f) => (
          <text key={f} x={x(fretX(f))} y={TOP + 5 * ROW + 40} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="17" fill={INK}>
            {f}
          </text>
        ))}
        {/* cordes */}
        {STRINGS.map((s) => (
          <line key={s} x1={x(MARGIN / 2 - 4)} x2={x(END)} y1={rowY(s)} y2={rowY(s)} stroke="#5a4a86" strokeWidth={1 + (7 - s) * 0.45} strokeLinecap="round" />
        ))}
        {/* pions */}
        {marks.map((m) => {
          const cx = x(fretX(m.fret))
          const cy = rowY(m.string)
          const fill = m.finger ? FINGERS[m.finger - 1].color : TONE_FILL[m.tone ?? 'plain']
          const text = m.label ?? (showNames ? noteName(m, notation) : m.finger ? String(m.finger) : '')
          const dark = m.tone === 'lit' || m.finger === 2 || m.finger === 3 || m.finger === 4 || m.tone === 'ok'
          return (
            <g key={`${m.string}-${m.fret}`} pointerEvents="none">
              <circle cx={cx} cy={cy} r={14} fill={fill} stroke={INK} strokeWidth={3} />
              {text && (
                <text x={cx} y={cy + 6} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize={text.length > 2 ? 12.5 : 16} fill={dark ? INK : '#fff'}>
                  {text}
                </text>
              )}
            </g>
          )
        })}
        {/* numéros de cordes, au bout du manche */}
        {STRINGS.map((s) => (
          <text key={s} x={x(END + 10)} y={rowY(s) + 5} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill="#6a5fa3" aria-hidden="true">
            {s}
          </text>
        ))}
        {/* cases cliquables */}
        {onPick &&
          STRINGS.flatMap((s) =>
            Array.from({ length: frets + 1 }, (_, f) => {
              const p: Pos = { string: s, fret: f }
              const w = f === 0 ? MARGIN : FW
              const left = f === 0 ? 0 : MARGIN + (f - 1) * FW
              const rx = leftHanded ? W - left - w : left
              const picked = marks.some((m) => samePos(m, p))
              return (
                <rect
                  key={`${s}-${f}`}
                  x={rx}
                  y={rowY(s) - ROW / 2}
                  width={w}
                  height={ROW}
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
