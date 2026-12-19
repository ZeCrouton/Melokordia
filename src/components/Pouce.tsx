import { Flesh, INK, LABEL, Verdict } from './flesh'

const VIEWS = [
  {
    ok: true,
    title: 'Pouce derrière',
    effect: 'les doigts sont arrondis et libres',
    parts: [
      { d: 'M172 276 V360', w: 84 },
      { d: 'M160 262 Q100 236 110 142', w: 34 },
      { d: 'M186 262 L262 230 L276 148 L219 122', w: 32 },
    ],
  },
  {
    ok: false,
    title: 'Pouce par-dessus',
    effect: 'la paume colle au manche, les doigts s’aplatissent',
    parts: [
      { d: 'M172 250 V360', w: 84 },
      { d: 'M150 228 Q96 190 112 112 Q122 70 172 68', w: 34 },
      { d: 'M186 232 L222 208 L226 150', w: 32 },
    ],
  },
]

/** Le manche coupé, vu par le bout, tenu par la main : pouce derrière, ou pouce qui passe par-dessus. */
export function Pouce() {
  return (
    <div className="mx-auto grid w-full max-w-lg grid-cols-2 gap-3">
      {VIEWS.map((v) => (
        <figure key={v.title} className="text-center">
          <svg viewBox="60 30 250 300" className="block w-full" role="img" aria-label={`Le manche vu par le bout. ${v.title} : ${v.effect}`}>
            <Flesh parts={v.parts} />
            {/* le manche : dos arrondi à gauche, touche et cordes à droite */}
            <path d="M184 90 V190 Q130 186 130 140 Q130 94 184 90 Z" fill="#d9a066" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
            <rect x="182" y="90" width="12" height="100" rx="3" fill="#5b3a21" stroke={INK} strokeWidth="3" />
            {[98, 115, 132, 149, 166, 183].map((y, i) => (
              <circle key={y} cx="199" cy={y} r={4.4 - i * 0.4} fill={INK} />
            ))}
            <text x="158" y="145" textAnchor="middle" {...LABEL} fontSize={13}>
              manche
            </text>
            <Verdict ok={v.ok} x={80} y={50} />
          </svg>
          <figcaption className="mt-1 text-sm leading-tight">
            <strong className="block font-display">{v.title}</strong>
            {v.effect}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
