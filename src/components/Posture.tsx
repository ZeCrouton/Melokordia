const INK = '#1d1347'
const SKIN = '#ffd9b0'
const HAIR = '#4a2c17'
const SHIRT = '#7b5cff'
const SLEEVE = '#6247e0'
const PANTS = '#3b2f8f'
const WOOD = '#ff9a3d'
const WOOD_DARK = '#c8651b'
const SUN = '#ffd23f'

const ANGLE = { bon: 65, 'manche-plat': 90, 'manche-bas': 112 } as const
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
      <path d="M118 276 V266 Q118 258 128 258 H152 Q164 258 164 270 V276 Z" fill={INK} />
      <path d="M176 276 V270 Q176 258 188 258 H212 Q222 258 222 266 V276 Z" fill={INK} />
      <rect x="124" y="176" width="92" height="30" rx="14" fill={PANTS} {...stroke} />
      {/* buste, cou et tête */}
      <rect x="132" y="78" width="76" height="106" rx="26" fill={SHIRT} {...stroke} />
      <rect x="160" y="64" width="20" height="20" rx="8" fill={SKIN} {...stroke} />
      <circle cx="170" cy="44" r="27" fill={SKIN} {...stroke} />
      <path d="M143 42 Q142 16 170 15 Q198 16 197 42 Q190 28 170 28 Q150 28 143 42 Z" fill={HAIR} {...stroke} />
      <circle cx="161" cy="46" r="3" fill={INK} />
      <circle cx="179" cy="46" r="3" fill={INK} />
      <path d="M161 57 Q170 65 179 57" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* guitare : le corps est posé sur la cuisse (à gauche du dessin), le manche part vers la droite */}
      <g transform={`translate(112 178) rotate(${a})`}>
        <rect x="-10" y="-192" width="20" height="150" rx="4" fill="#8a5a2b" {...stroke} />
        {[-72, -100, -124, -146, -166].map((y) => (
          <line key={y} x1="-10" x2="10" y1={y} y2={y} stroke="#d7dbe8" strokeWidth="2.4" />
        ))}
        <rect x="-19" y="-222" width="38" height="38" rx="9" fill={SUN} {...stroke} />
        <circle cx="-25" cy="-212" r="4" fill={INK} />
        <circle cx="25" cy="-212" r="4" fill={INK} />
        <circle cx="0" cy="-46" r="34" fill={WOOD} {...stroke} />
        <circle cx="0" cy="0" r="44" fill={WOOD} {...stroke} />
        <circle cx="0" cy="-46" r="32.2" fill={WOOD} />
        <circle cx="0" cy="-30" r="13" fill={INK} />
        <rect x="-18" y="24" width="36" height="8" rx="3" fill={WOOD_DARK} {...stroke} />
        <line x1="-3" x2="-3" y1="28" y2="-200" stroke="#f4f1ff" strokeWidth="1.4" />
        <line x1="0" x2="0" y1="28" y2="-200" stroke="#f4f1ff" strokeWidth="1.4" />
        <line x1="3" x2="3" y1="28" y2="-200" stroke="#f4f1ff" strokeWidth="1.4" />
      </g>
      {/* bras : la main qui gratte sur la caisse, la main qui appuie sur le manche */}
      <path d="M144 96 Q104 118 108 160" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
      <path d="M144 96 Q104 118 108 160" fill="none" stroke={SLEEVE} strokeWidth="19" strokeLinecap="round" />
      <circle cx="108" cy="164" r="13" fill={SKIN} {...stroke} />
      <path d={`M196 98 Q${(196 + hx) / 2} ${Math.min(98, hy) - 4} ${hx} ${hy}`} fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" />
      <path d={`M196 98 Q${(196 + hx) / 2} ${Math.min(98, hy) - 4} ${hx} ${hy}`} fill="none" stroke={SLEEVE} strokeWidth="19" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r="13" fill={SKIN} {...stroke} />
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
