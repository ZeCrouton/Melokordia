import { Verdict } from './Verdict'

const INK = '#1d1347'
const SKIN = '#ffd9b0'
const CAPTION = { bon: 'Seule la pointe du médiator dépasse', 'trop-sort': 'Presque tout le médiator dépasse' } as const

const PICK = 'M84 22 H176 Q190 22 184 36 L146 184 Q130 206 114 184 L76 36 Q70 22 84 22 Z'
const LABEL = { fontFamily: "'Fredoka Variable', sans-serif", fontWeight: 600, fontSize: 13, fill: INK } as const

/** Le médiator pincé : le côté de l'index d'un côté, la pulpe du pouce de l'autre. Seul l'endroit du pincement change. */
export function Mediator({ variant }: { variant: keyof typeof CAPTION }) {
  const good = variant === 'bon'
  const y = good ? 112 : 64 // hauteur du pincement
  // largeur du médiator à cette hauteur : les doigts s'arrêtent sur ses bords
  const half = 46 - ((y - 22) / 162) * 26
  return (
    <svg viewBox="0 0 280 240" className="mx-auto block w-full max-w-[17rem]" role="img" aria-label={CAPTION[variant]}>
      <path d={PICK} fill="#ff7ab8" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      {/* index (côté gauche) et pouce (côté droit) : deux capsules face à face */}
      <line x1="40" y1={y} x2={130 - half + 6} y2={y} stroke={INK} strokeWidth="47" strokeLinecap="round" />
      <line x1="240" y1={y} x2={130 + half - 6} y2={y} stroke={INK} strokeWidth="47" strokeLinecap="round" />
      <line x1="40" y1={y} x2={130 - half + 6} y2={y} stroke={SKIN} strokeWidth="40" strokeLinecap="round" />
      <line x1="240" y1={y} x2={130 + half - 6} y2={y} stroke={SKIN} strokeWidth="40" strokeLinecap="round" />
      <text x="62" textAnchor="middle" {...LABEL}>
        <tspan x="62" y={y - 42}>côté de</tspan>
        <tspan x="62" y={y - 27}>l’index</tspan>
      </text>
      <text x="212" textAnchor="middle" {...LABEL}>
        <tspan x="212" y={y - 42}>pulpe du</tspan>
        <tspan x="212" y={y - 27}>pouce</tspan>
      </text>
      {/* partie qui dépasse sous les doigts */}
      <path d={`M218 ${y + 30} V190 M210 ${y + 30} h16 M210 190 h16`} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <text x="232" y={(y + 30 + 190) / 2 + 4} {...LABEL}>
        {good ? 'pointe' : 'trop'}
      </text>
      <Verdict ok={good} x={22} y={214} />
    </svg>
  )
}
