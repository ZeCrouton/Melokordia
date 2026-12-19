const INK = '#1d1347'
const SKIN = '#ffd9b0'
const POS = { bon: 138, loin: 70, 'sur-barre': 168, plat: 138 } as const
const CAPTION = {
  bon: 'Le bout du doigt tout près de la barre côté caisse',
  loin: 'Le doigt loin de la barre côté caisse',
  'sur-barre': 'Le doigt posé sur la barre',
  plat: 'Le doigt à plat, sur deux cordes',
} as const

/** Une case du manche vue de dessus : deux barres de métal, des cordes, et un doigt. */
export function Appui({ variant }: { variant: keyof typeof POS }) {
  const y = POS[variant]
  return (
    <svg viewBox="0 0 260 220" className="mx-auto block w-full max-w-[16rem]" role="img" aria-label={CAPTION[variant]}>
      <rect x="30" y="30" width="200" height="140" fill="#f3d9a4" stroke={INK} strokeWidth="3" />
      <rect x="30" y="24" width="200" height="10" rx="3" fill="#b9bfd6" stroke={INK} strokeWidth="3" />
      <rect x="30" y="166" width="200" height="10" rx="3" fill="#b9bfd6" stroke={INK} strokeWidth="3" />
      {[80, 130, 180].map((x) => (
        <line key={x} x1={x} x2={x} y1="14" y2="206" stroke="#fff" strokeWidth="3" />
      ))}
      {variant === 'plat' ? (
        <ellipse cx="105" cy={y} rx="42" ry="17" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      ) : (
        <ellipse cx="130" cy={y} rx="19" ry="17" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      )}
      <text x="238" y="20" textAnchor="end" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        côté tête
      </text>
      <text x="238" y="200" textAnchor="end" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        côté caisse
      </text>
    </svg>
  )
}
