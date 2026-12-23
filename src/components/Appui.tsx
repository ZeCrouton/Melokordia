import { Flesh, INK, LABEL, Verdict } from './flesh'

const HEAD = 70 // barre du haut, côté tête
const BODY = 210 // barre du bas, côté caisse
const STRINGS = [28, 48, 68, 88, 108, 128] // de la corde 6 à la corde 1

type Spot = 'bon' | 'loin' | 'sur-barre'
const Y: Record<Spot, number> = { bon: 182, loin: 104, 'sur-barre': BODY }

/** Le manche debout, vu de face. Le doigt arrive par la droite, comme la vraie main. */
function Front({ spot, zone = false }: { spot: Spot; zone?: boolean }) {
  const y = Y[spot]
  const tip = 118
  return (
    <g>
      <rect x="14" y="30" width="128" height="220" fill="#8a5a35" stroke={INK} strokeWidth="3" />
      {zone && <rect x="16" y="162" width="124" height="43" fill="#3ddc97" opacity=".55" />}
      {[HEAD, BODY].map((f) => (
        <rect key={f} x="12" y={f - 5} width="132" height="10" rx="4" fill="#dfe3f0" stroke={INK} strokeWidth="2.5" />
      ))}
      {STRINGS.map((x, i) => (
        <line key={x} x1={x} x2={x} y1="30" y2="250" stroke="#fff" strokeWidth={3.6 - i * 0.4} />
      ))}
      <Flesh parts={[{ d: `M${tip} ${y} L190 ${y + 8}`, w: 30 }]} />
      <path d={`M${tip - 8} ${y - 8} h14 q6 0 6 8 t-6 8 h-14 q-5 -8 0 -16Z`} fill="#fff1e0" stroke={INK} strokeWidth="2" />
    </g>
  )
}

/** La même case, vue de côté : la corde, les barres qui dépassent du bois, et le doigt qui écrase la corde. */
function Side({ spot }: { spot: 'bon' | 'loin' }) {
  const y = Y[spot]
  return (
    <g>
      <rect x="226" y="30" width="26" height="220" fill="#8a5a35" stroke={INK} strokeWidth="3" />
      {[HEAD, BODY].map((f) => (
        <path key={f} d={`M252 ${f - 8} q16 8 0 16 Z`} fill="#dfe3f0" stroke={INK} strokeWidth="2.5" />
      ))}
      <path d={`M268 30 L263 ${HEAD} L257 ${y} L${spot === 'bon' ? 262 : 265} ${BODY} L274 250`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <Flesh parts={[{ d: `M276 ${y} L322 ${y - 8} L356 ${y - 34}`, w: 30 }]} />
      {/* trop loin : la corde tremble contre la barre */}
      {spot === 'loin' && <path d="M278 188 q8 8 0 16 M288 184 q12 12 0 24 M278 216 q8 8 0 16" fill="none" stroke="#ff5d73" strokeWidth="4" strokeLinecap="round" />}
    </g>
  )
}

/** Le manche vu par le bout : le doigt couché touche deux cordes au lieu d'une. */
function Flat() {
  return (
    <g>
      <rect x="30" y="40" width="22" height="200" rx="4" fill="#8a5a35" stroke={INK} strokeWidth="3" />
      <Flesh parts={[{ d: 'M78 112 L80 168 L190 226', w: 32 }]} />
      {[60, 92, 124, 156, 188, 220].map((y, i) => (
        <circle key={y} cx="59" cy={y} r={i === 3 ? 8 : 5.5} fill={i === 3 ? '#ff5d73' : INK} stroke={INK} strokeWidth="2.5" />
      ))}
    </g>
  )
}

const ERRORS = [
  { spot: 'loin', title: 'Trop loin', effect: 'la corde grésille' },
  { spot: 'sur-barre', title: 'Sur la frette', effect: 'le son est étouffé' },
  { spot: 'plat', title: 'À plat (vu par le bout)', effect: 'la corde voisine, en rouge, est touchée' },
] as const

/** Où poser le bout du doigt dans la case. */
export function Appui({ variant }: { variant: 'bon' | 'loin' | 'erreurs' }) {
  if (variant === 'erreurs')
    return (
      <div className="mx-auto grid w-full max-w-lg grid-cols-3 gap-2">
        {ERRORS.map((e) => (
          <figure key={e.spot} className="text-center">
            <svg viewBox="6 24 172 232" className="block w-full" role="img" aria-label={`${e.title} : ${e.effect}`}>
              {e.spot === 'plat' ? <Flat /> : <Front spot={e.spot} />}
              <Verdict ok={false} x={e.spot === 'plat' ? 150 : 30} y={46} />
            </svg>
            <figcaption className="mt-1 text-sm leading-tight">
              <strong className="block font-display">{e.title}</strong>
              {e.effect}
            </figcaption>
          </figure>
        ))}
      </div>
    )
  const good = variant === 'bon'
  return (
    <svg
      viewBox="0 0 390 280"
      className="mx-auto block w-full max-w-sm"
      role="img"
      aria-label={good ? 'Le bout du doigt juste au-dessus de la frette du bas, côté caisse, sans la toucher' : 'Le doigt est posé près de la frette du haut, loin de la frette du bas'}
    >
      <text x="78" y="20" textAnchor="middle" {...LABEL}>
        vu de face
      </text>
      <text x="276" y="20" textAnchor="middle" {...LABEL}>
        vu de côté
      </text>
      <Front spot={variant} zone={good} />
      <Side spot={variant} />
      <text x="78" y="272" textAnchor="middle" {...LABEL}>
        côté caisse ↓
      </text>
      <path d="M284 250 L266 218" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <text x="284" y="266" {...LABEL}>
        barre du bas
      </text>
    </svg>
  )
}
