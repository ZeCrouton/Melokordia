import { Verdict } from './Verdict'

const INK = '#1d1347'
const SKIN = '#ffd9b0'
const CAPTION = {
  derriere: 'Le manche vu par le bout : le pouce est derrière le manche, face aux doigts qui appuient',
  dessus: 'Le manche vu par le bout : le pouce dépasse sur le dessus du manche',
} as const

/** Un doigt dessiné comme une capsule (contour dessiné en dessous, couleur au-dessus). */
function Digit({ d, pass }: { d: string; pass: 'ink' | 'skin' }) {
  return <path d={d} fill="none" stroke={pass === 'ink' ? INK : SKIN} strokeWidth={pass === 'ink' ? 45 : 38} strokeLinecap="round" strokeLinejoin="round" />
}

const ARROW = { fill: 'none', stroke: INK, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Le manche coupé en travers, vu par le bout : cordes et touche en haut, dos arrondi en bas. */
export function Pouce({ variant }: { variant: keyof typeof CAPTION }) {
  const back = variant === 'derriere'
  const fingers = ['M92 40 V82', 'M138 40 V82']
  const thumb = back ? 'M115 236 V196' : 'M150 232 Q214 228 214 160 V76'
  return (
    <svg viewBox="0 0 280 290" className="mx-auto block w-full max-w-[17rem]" role="img" aria-label={CAPTION[variant]}>
      {/* manche : touche et dos arrondi */}
      <path d="M60 114 H196 Q206 190 128 196 Q50 190 60 114 Z" fill="#c98a4b" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="60" y="100" width="136" height="16" rx="4" fill="#5b3a21" stroke={INK} strokeWidth="3.5" />
      {[72, 92, 112, 132, 152, 172].map((x) => (
        <circle key={x} cx={x + 8} cy="93" r="3.6" fill={INK} />
      ))}
      {[fingers[0], fingers[1], thumb].map((d, i) => (
        <Digit key={i} d={d} pass="ink" />
      ))}
      {[fingers[0], fingers[1], thumb].map((d, i) => (
        <Digit key={i} d={d} pass="skin" />
      ))}
      <text x="128" y="156" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="15" fill="#fff" stroke={INK} strokeWidth="3" paintOrder="stroke">
        manche
      </text>
      <text x="115" y="14" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        index et majeur
      </text>
      {back ? (
        <>
          <text x="115" y="282" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="14" fill={INK}>
            pouce derrière le manche
          </text>
          {/* les doigts d'un côté, le pouce de l'autre : le manche est pincé entre les deux */}
          <path d="M244 44 V90 M235 82 l9 9 9-9" {...ARROW} />
          <path d="M244 232 V186 M235 194 l9-9 9 9" {...ARROW} />
        </>
      ) : (
        <text x="140" y="282" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="14" fill={INK}>
          pouce par-dessus
        </text>
      )}
      <Verdict ok={back} x={256} y={130} />
    </svg>
  )
}
