const INK = '#1d1347'
const SKIN = '#ffd9b0'
const CAPTION = { bon: 'Seule la pointe du médiator dépasse', 'trop-sort': 'Presque tout le médiator dépasse' } as const

/** Le médiator pincé entre le pouce et l'index. */
export function Mediator({ variant }: { variant: keyof typeof CAPTION }) {
  const coverTo = variant === 'bon' ? 112 : 66
  return (
    <svg viewBox="0 0 260 200" className="mx-auto block w-full max-w-[16rem]" role="img" aria-label={CAPTION[variant]}>
      <path d="M82 24 H178 Q190 24 184 36 L142 156 Q130 176 118 156 L76 36 Q70 24 82 24 Z" fill="#ff7ab8" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="54" y="6" width="152" height={coverTo - 6} rx="26" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      <line x1="130" y1="14" x2="130" y2={coverTo - 8} stroke={INK} strokeWidth="2.5" strokeDasharray="4 6" />
      <text x="92" y="38" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        index
      </text>
      <text x="168" y="38" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        pouce
      </text>
    </svg>
  )
}
