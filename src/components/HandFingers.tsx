import { FINGERS } from '../content/notes'

const INK = '#1d1347'
const SKIN = '#ffd9b0'
const SHADE = '#f0b98b'

// de gauche à droite : auriculaire (4), annulaire (3), majeur (2), index (1)
const FING = [
  { n: 4, x: 46, w: 40, h: 104 },
  { n: 3, x: 92, w: 44, h: 138 },
  { n: 2, x: 142, w: 46, h: 156 },
  { n: 1, x: 194, w: 44, h: 130 },
]
const BASE = 190

/** La main gauche, paume vers toi, avec le numéro de chaque doigt. Le pouce n'a pas de numéro. */
export function HandFingers() {
  const shapes = (stroke: boolean) => {
    const s = stroke ? { stroke: INK, strokeWidth: 3.5 } : {}
    return (
      <>
        {FING.map((f) => (
          <rect key={f.n} x={f.x} y={BASE - f.h} width={f.w} height={f.h + 30} rx={f.w / 2} fill={SKIN} {...s} />
        ))}
        <path d="M46 176 H238 Q246 176 246 196 V250 Q246 298 200 298 H92 Q46 298 46 250 Z" fill={SKIN} {...s} />
        <line x1="226" y1="268" x2="292" y2="204" stroke={stroke ? INK : SKIN} strokeWidth={stroke ? 49 : 42} strokeLinecap="round" />
      </>
    )
  }
  return (
    <svg viewBox="0 0 340 330" className="mx-auto block w-full max-w-xs" role="img" aria-label="Main gauche, paume vers toi : index 1, majeur 2, annulaire 3, auriculaire 4. Le pouce n’a pas de numéro.">
      {shapes(true)}
      {shapes(false)}
      {FING.map((f) => (
        <g key={f.n} fill="none" stroke={SHADE} strokeWidth="3" strokeLinecap="round">
          <path d={`M${f.x + 9} ${BASE - f.h * 0.42} q${f.w / 2 - 9} 6 ${f.w - 18} 0`} />
          <path d={`M${f.x + 9} ${BASE - f.h * 0.12} q${f.w / 2 - 9} 6 ${f.w - 18} 0`} />
        </g>
      ))}
      <path d="M90 232 Q148 250 206 232" fill="none" stroke={SHADE} strokeWidth="3" strokeLinecap="round" />
      {FING.map((f) => (
        <g key={f.n}>
          <circle cx={f.x + f.w / 2} cy={BASE - f.h + 27} r="17" fill={FINGERS[f.n - 1].color} stroke={INK} strokeWidth="3.5" />
          <text x={f.x + f.w / 2} y={BASE - f.h + 34} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize="21" fill={f.n === 1 ? '#fff' : INK}>
            {f.n}
          </text>
        </g>
      ))}
      <text x="300" y="170" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="16" fill={INK}>
        pouce
      </text>
      <text x="170" y="322" textAnchor="middle" fontFamily="'Nunito Variable', sans-serif" fontWeight="700" fontSize="14" fill={INK}>
        1 index · 2 majeur · 3 annulaire · 4 auriculaire
      </text>
    </svg>
  )
}
