const INK = '#1d1347'
const SKIN = '#ffd9b0'
const SHIRT = '#7b5cff'
const PANTS = '#3b2f8f'
const WOOD = '#ff9a3d'
const SUN = '#ffd23f'

const ANGLE = { bon: 65, 'manche-plat': 90, 'manche-bas': 122 } as const
const CAPTION = {
  bon: 'Assis, dos droit, caisse sur la cuisse, manche un peu levé',
  'manche-plat': 'Manche à l’horizontale',
  'manche-bas': 'Manche qui descend vers le sol',
} as const

/** Une personne assise, vue de face, avec sa guitare sur la cuisse. Seul l'angle du manche change. */
export function Posture({ variant, annotated }: { variant: keyof typeof ANGLE; annotated?: boolean }) {
  const a = ANGLE[variant]
  const rad = (a * Math.PI) / 180
  // la main qui appuie suit le manche
  const hx = 112 + 128 * Math.sin(rad)
  const hy = 178 - 128 * Math.cos(rad)
  const stroke = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 340 290" className="mx-auto block w-full max-w-sm" role="img" aria-label={CAPTION[variant]}>
      <line x1="20" y1="276" x2="320" y2="276" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* chaise */}
      <rect x="112" y="196" width="116" height="10" rx="4" fill="#c98a4b" {...stroke} />
      <rect x="120" y="206" width="8" height="70" fill="#c98a4b" {...stroke} />
      <rect x="212" y="206" width="8" height="70" fill="#c98a4b" {...stroke} />
      {/* jambes et pieds à plat */}
      <rect x="128" y="206" width="26" height="62" rx="8" fill={PANTS} {...stroke} />
      <rect x="186" y="206" width="26" height="62" rx="8" fill={PANTS} {...stroke} />
      <rect x="116" y="262" width="46" height="14" rx="7" fill={INK} />
      <rect x="178" y="262" width="46" height="14" rx="7" fill={INK} />
      <rect x="124" y="176" width="92" height="30" rx="14" fill={PANTS} {...stroke} />
      {/* buste et tête */}
      <rect x="132" y="78" width="76" height="106" rx="26" fill={SHIRT} {...stroke} />
      <circle cx="170" cy="46" r="27" fill={SKIN} {...stroke} />
      <circle cx="161" cy="44" r="3" fill={INK} />
      <circle cx="179" cy="44" r="3" fill={INK} />
      <path d="M160 56 Q170 64 180 56" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* guitare : le corps est posé sur la cuisse (à gauche du dessin), le manche part vers la droite */}
      <g transform={`translate(112 178) rotate(${a})`}>
        <rect x="-10" y="-190" width="20" height="150" rx="4" fill="#8a5a2b" {...stroke} />
        <rect x="-19" y="-218" width="38" height="36" rx="8" fill={SUN} {...stroke} />
        <circle cx="0" cy="-46" r="34" fill={WOOD} {...stroke} />
        <circle cx="0" cy="0" r="44" fill={WOOD} {...stroke} />
        <circle cx="0" cy="-4" r="14" fill={INK} />
        <rect x="-16" y="26" width="32" height="7" rx="3" fill={INK} />
      </g>
      {/* bras : la main qui gratte sur la caisse, la main qui appuie sur le manche */}
      <path d="M144 96 Q104 118 108 160" fill="none" stroke={SHIRT} strokeWidth="20" strokeLinecap="round" />
      <circle cx="108" cy="162" r="12" fill={SKIN} {...stroke} />
      <path d={`M196 98 Q${(196 + hx) / 2} ${Math.min(98, hy) - 4} ${hx} ${hy}`} fill="none" stroke={SHIRT} strokeWidth="20" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r="12" fill={SKIN} {...stroke} />
      {annotated && (
        <g fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="15" fill={INK}>
          <text x="226" y="36">Dos droit</text>
          <line x1="224" y1="32" x2="196" y2="70" stroke={INK} strokeWidth="2" />
          <text x="236" y="226">Pieds à plat</text>
          <line x1="234" y1="222" x2="218" y2="268" stroke={INK} strokeWidth="2" />
          <text x="4" y="236">Caisse sur</text>
          <text x="4" y="253">la cuisse</text>
          <line x1="40" y1="212" x2="92" y2="196" stroke={INK} strokeWidth="2" />
          <text x="248" y="150">Manche un</text>
          <text x="248" y="167">peu levé</text>
        </g>
      )}
    </svg>
  )
}
