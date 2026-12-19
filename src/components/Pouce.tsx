import { Verdict } from './Verdict'

const INK = '#1d1347'
const SKIN = '#ffd9b0'
const CAPTION = { derriere: 'Le pouce est derrière le manche', dessus: 'Le pouce est passé par-dessus le manche' } as const
const ARROW = { fill: 'none', stroke: INK, strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Le manche vu par le bout : les cordes en haut, le dos du manche en bas, et le pouce. */
export function Pouce({ variant }: { variant: keyof typeof CAPTION }) {
  const back = variant === 'derriere'
  return (
    <svg viewBox="0 0 260 250" className="mx-auto block w-full max-w-[16rem]" role="img" aria-label={CAPTION[variant]}>
      {/* manche : touche (dessus) et dos arrondi */}
      <path d="M62 96 H198 Q204 164 130 170 Q56 164 62 96 Z" fill="#c98a4b" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="62" y="90" width="136" height="14" rx="4" fill="#5b3a21" stroke={INK} strokeWidth="3.5" />
      {[76, 96, 116, 136, 156, 176].map((x) => (
        <circle key={x} cx={x} cy="84" r="3.5" fill={INK} />
      ))}
      {/* doigts qui appuient sur les cordes */}
      <rect x="66" y="14" width="42" height="68" rx="21" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      <rect x="114" y="22" width="42" height="60" rx="21" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      {back ? (
        <>
          <rect x="102" y="178" width="56" height="44" rx="22" fill={SKIN} stroke={INK} strokeWidth="3.5" />
          <path d="M130 172 v-18" {...ARROW} />
          <path d="M123 162 l7-8 7 8" {...ARROW} />
          <path d="M87 8 v8 M135 14 v8" {...ARROW} />
        </>
      ) : (
        <path d="M198 92 Q226 70 206 34 L184 40 Q202 64 188 96 Z" fill={SKIN} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      )}
      <text x="130" y="140" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="14" fill="#fff" stroke={INK} strokeWidth="3" paintOrder="stroke">
        manche
      </text>
      <text x="34" y="50" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        doigts
      </text>
      <text x="130" y="244" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        {back ? 'pouce derrière le manche' : 'pouce par-dessus'}
      </text>
      <Verdict ok={back} x={232} y={214} />
    </svg>
  )
}
