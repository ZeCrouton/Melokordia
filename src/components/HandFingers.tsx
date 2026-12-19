import { FINGERS } from '../content/notes'
import { CREASE, Flesh, INK, LABEL } from './flesh'

const DIGITS = [
  { n: 4, name: 'auriculaire', base: [108, 222], tip: [66, 138], label: [48, 104], w: 33 },
  { n: 3, name: 'annulaire', base: [146, 210], tip: [124, 88], label: [108, 54], w: 37 },
  { n: 2, name: 'majeur', base: [186, 206], tip: [184, 68], label: [186, 34], w: 38 },
  { n: 1, name: 'index', base: [226, 214], tip: [244, 92], label: [256, 58], w: 37 },
] as const

/** La main qui appuie, paume vers soi. En mode gaucher, c'est la main droite : le dessin est reflété. */
export function HandFingers({ leftHanded = false }: { leftHanded?: boolean }) {
  const X = (x: number) => (leftHanded ? 340 - x : x)
  return (
    <svg
      viewBox="0 0 340 370"
      className="mx-auto block w-full max-w-xs"
      role="img"
      aria-label={`Main ${leftHanded ? 'droite' : 'gauche'}, paume vers toi : index 1, majeur 2, annulaire 3, auriculaire 4. Le pouce n’a pas de numéro.`}
    >
      <g transform={leftHanded ? 'translate(340 0) scale(-1 1)' : undefined}>
        <Flesh
          parts={[
            ...DIGITS.map((f) => ({ d: `M${f.base.join(' ')} L${f.tip.join(' ')}`, w: f.w })),
            { d: 'M118 232 L218 226 L208 296 L136 298 Z M140 250 H206 M140 275 H206', w: 44 },
            { d: 'M196 292 L262 262 L304 206', w: 40 },
            { d: 'M170 300 V390', w: 92 },
          ]}
        />
        {/* plis de la paume et des doigts */}
        <g fill="none" stroke={CREASE} strokeWidth="3" strokeLinecap="round">
          <path d="M222 240 Q176 238 168 300" />
          <path d="M112 262 Q150 268 190 246" />
          {DIGITS.map((f) => {
            const at = (t: number) => [f.base[0] + (f.tip[0] - f.base[0]) * t, f.base[1] + (f.tip[1] - f.base[1]) * t]
            return [0.22, 0.6].map((t) => <path key={`${f.n}${t}`} d={`M${at(t)[0] - 9} ${at(t)[1]} h18`} />)
          })}
        </g>
      </g>
      {DIGITS.map((f) => (
        <g key={f.n}>
          <circle cx={X(f.tip[0])} cy={f.tip[1]} r="16" fill={FINGERS[f.n - 1].color} stroke={INK} strokeWidth="3" />
          <text x={X(f.tip[0])} y={f.tip[1] + 7} textAnchor="middle" {...LABEL} fontWeight={700} fontSize={20} fill={f.n === 1 ? '#fff' : INK}>
            {f.n}
          </text>
          <text x={X(f.label[0])} y={f.label[1]} textAnchor="middle" {...LABEL}>
            {f.name}
          </text>
        </g>
      ))}
      <text x={X(306)} y="172" textAnchor="middle" {...LABEL}>
        pouce
      </text>
    </svg>
  )
}
