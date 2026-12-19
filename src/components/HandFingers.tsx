import { FINGERS } from '../content/notes'

const INK = '#1d1347'

/** La main gauche, vue de dessus, avec le numéro de chaque doigt. Le pouce n'a pas de numéro. */
export function HandFingers() {
  // de gauche à droite : auriculaire (4), annulaire (3), majeur (2), index (1), puis le pouce
  const fingers = [
    { n: 4, x: 40, h: 82 },
    { n: 3, x: 98, h: 110 },
    { n: 2, x: 156, h: 124 },
    { n: 1, x: 214, h: 108 },
  ]
  return (
    <svg viewBox="0 0 330 290" className="mx-auto block w-full max-w-xs" role="img" aria-label="Main gauche : index 1, majeur 2, annulaire 3, auriculaire 4. Le pouce n’a pas de numéro.">
      {fingers.map((f) => (
        <g key={f.n}>
          <rect x={f.x} y={150 - f.h} width="48" height={f.h + 40} rx="24" fill="#ffd9b0" stroke={INK} strokeWidth="3" />
          <circle cx={f.x + 24} cy={150 - f.h + 24} r="16" fill={FINGERS[f.n - 1].color} stroke={INK} strokeWidth="3" />
          <text x={f.x + 24} y={150 - f.h + 31} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize="20" fill={f.n === 1 ? '#fff' : INK}>
            {f.n}
          </text>
        </g>
      ))}
      <rect x="40" y="150" width="222" height="104" rx="38" fill="#ffd9b0" stroke={INK} strokeWidth="3" />
      <rect x="258" y="170" width="58" height="104" rx="29" transform="rotate(-24 287 222)" fill="#ffd9b0" stroke={INK} strokeWidth="3" />
      <text x="40" y="282" fontFamily="'Nunito Variable', sans-serif" fontWeight="700" fontSize="15" fill={INK}>
        4 petit · 3 annulaire · 2 majeur · 1 index
      </text>
      <text x="286" y="150" textAnchor="middle" fontFamily="'Nunito Variable', sans-serif" fontWeight="700" fontSize="15" fill={INK}>
        pouce
      </text>
    </svg>
  )
}
