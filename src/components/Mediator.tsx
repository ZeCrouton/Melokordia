import { Verdict } from './Verdict'

const INK = '#1d1347'
const SKIN = '#ffd9b0'
const CAPTION = { bon: 'Seule la pointe du médiator dépasse', 'trop-sort': 'Presque tout le médiator dépasse' } as const

/** Le médiator pincé entre le pouce et le côté de l'index, vu de dessus. */
export function Mediator({ variant }: { variant: keyof typeof CAPTION }) {
  const good = variant === 'bon'
  const cover = good ? 128 : 72 // où s'arrêtent les doigts, en haut du médiator
  return (
    <svg viewBox="0 0 260 230" className="mx-auto block w-full max-w-[16rem]" role="img" aria-label={CAPTION[variant]}>
      <path d="M78 30 H182 Q196 30 190 44 L146 188 Q130 208 114 188 L70 44 Q64 30 78 30 Z" fill="#ff7ab8" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      {/* index : la tranche du doigt, qui vient de la gauche */}
      <rect x="6" y={cover - 58} width="150" height="58" rx="29" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      <path d={`M40 ${cover - 36} h56 M40 ${cover - 22} h56`} stroke="#f0b98b" strokeWidth="3" strokeLinecap="round" />
      {/* pouce : vient de la droite et appuie sur le dessus */}
      <rect x="104" y={cover - 66} width="150" height="58" rx="29" fill={SKIN} stroke={INK} strokeWidth="3.5" />
      <rect x="208" y={cover - 56} width="34" height="38" rx="14" fill="#fff1e0" stroke={INK} strokeWidth="2.5" />
      <text x="40" y={cover - 66} fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        index
      </text>
      <text x="226" y={cover - 74} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        pouce
      </text>
      <Verdict ok={good} x={232} y={206} />
    </svg>
  )
}
