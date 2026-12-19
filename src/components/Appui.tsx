import { Verdict } from './Verdict'

const INK = '#1d1347'
const SKIN = '#ffd9b0'
const NAIL = '#fff1e0'
const TIP = { bon: 166, loin: 84, 'sur-barre': 196, plat: 166 } as const
const CAPTION = {
  bon: 'Le bout du doigt tout près de la barre côté caisse',
  loin: 'Le doigt loin de la barre côté caisse',
  'sur-barre': 'Le doigt posé sur la barre',
  plat: 'Le doigt à plat, sur deux cordes',
} as const
const STRINGS = [
  { x: 64, w: 3.4 },
  { x: 104, w: 2.8 },
  { x: 144, w: 2.2 },
  { x: 184, w: 1.6 },
]

/** Une case du manche vue de dessus : deux barres de métal, des cordes, et le bout d'un doigt. */
export function Appui({ variant }: { variant: keyof typeof TIP }) {
  const y = TIP[variant]
  const flat = variant === 'plat'
  const cx = flat ? 124 : 104
  const half = flat ? 40 : 21
  return (
    <svg viewBox="0 0 260 250" className="mx-auto block w-full max-w-[16rem]" role="img" aria-label={CAPTION[variant]}>
      <rect x="30" y="36" width="200" height="164" rx="6" fill="#7a4a2a" stroke={INK} strokeWidth="3.5" />
      {variant === 'bon' && <rect x="33" y="144" width="194" height="52" fill="#3ddc97" opacity=".38" />}
      {STRINGS.map((s) => (
        <line key={s.x} x1={s.x} x2={s.x} y1="30" y2="206" stroke="#f4f1ff" strokeWidth={s.w} strokeLinecap="round" />
      ))}
      <rect x="26" y="26" width="208" height="12" rx="5" fill="#d7dbe8" stroke={INK} strokeWidth="3.5" />
      <rect x="26" y="198" width="208" height="12" rx="5" fill="#d7dbe8" stroke={INK} strokeWidth="3.5" />
      {/* le doigt arrive du bas */}
      <rect x={cx - half} y={y - 22} width={half * 2} height={250 - y + 22} rx={half} fill={SKIN} stroke={INK} strokeWidth="3.5" />
      <rect x={cx - half + 7} y={y - 14} width={half * 2 - 14} height="24" rx="11" fill={NAIL} stroke={INK} strokeWidth="2.5" />
      <text x="236" y="18" textAnchor="end" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        côté tête
      </text>
      <text x="236" y="230" textAnchor="end" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="13" fill={INK}>
        côté caisse
      </text>
      {variant === 'bon' && (
        <text x="212" y="174" textAnchor="end" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize="13" fill="#fff" stroke={INK} strokeWidth="3" paintOrder="stroke">
          zone idéale
        </text>
      )}
      <Verdict ok={variant === 'bon'} x={18} y={16} />
    </svg>
  )
}
