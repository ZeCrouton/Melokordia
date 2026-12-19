const INK = '#1d1347'
const SKIN = '#ffd9b0'
const CAPTION = { derriere: 'Le pouce est derrière le manche', dessus: 'Le pouce est passé par-dessus le manche' } as const

/** Le manche vu par le bout : les cordes en haut, le dos du manche en bas, et le pouce. */
export function Pouce({ variant }: { variant: keyof typeof CAPTION }) {
  return (
    <svg viewBox="0 0 260 230" className="mx-auto block w-full max-w-[16rem]" role="img" aria-label={CAPTION[variant]}>
      <path d="M70 90 H190 Q196 150 130 156 Q64 150 70 90 Z" fill="#c98a4b" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      {[84, 106, 128, 150, 172].map((x) => (
        <circle key={x} cx={x} cy="84" r="3.5" fill={INK} />
      ))}
      {/* les doigts qui appuient, au-dessus des cordes */}
      <rect x="62" y="14" width="40" height="68" rx="20" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      <rect x="108" y="26" width="40" height="56" rx="20" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      {variant === 'derriere' ? (
        <rect x="104" y="162" width="52" height="40" rx="20" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      ) : (
        <path d="M206 76 Q218 40 190 24 L170 30 Q192 48 186 80 Z" fill={SKIN} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      )}
      <text x="130" y="128" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="14" fill="#fff">
        manche
      </text>
      <text x="36" y="46" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        doigts
      </text>
      <text x="130" y="224" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        {variant === 'derriere' ? 'pouce (derrière)' : 'pouce (par-dessus)'}
      </text>
    </svg>
  )
}
