import type { ReactElement } from 'react'
import type { GuitarPart } from '../content/types'

const INK = '#1d1347'
const SUN = '#ffd23f'
const GRAPE = '#7b5cff'

/** Les six cordes, de la 6 à la 1 : leur place sur le manche et la mécanique où chacune s'enroule. */
const CORDES = [
  { x: 101, px: 95, py: 38 },
  { x: 104.6, px: 96, py: 26 },
  { x: 108.2, px: 98, py: 14 },
  { x: 111.8, px: 122, py: 14 },
  { x: 115.4, px: 124, py: 26 },
  { x: 119, px: 125, py: 38 },
]

const LABELS: Record<GuitarPart, { text: string; ax: number; ay: number; y: number }> = {
  mecaniques: { text: 'Mécaniques', ax: 144, ay: 14, y: 12 },
  tete: { text: 'Tête', ax: 130, ay: 32, y: 40 },
  manche: { text: 'Manche', ax: 122, ay: 84, y: 84 },
  frettes: { text: 'Frettes', ax: 122, ay: 118, y: 122 },
  rosace: { text: 'Rosace', ax: 128, ay: 182, y: 180 },
  chevalet: { text: 'Chevalet', ax: 132, ay: 239, y: 228 },
  caisse: { text: 'Caisse', ax: 142, ay: 254, y: 270 },
}

/**
 * Schéma d'une guitare acoustique. Sans `highlight`, toutes les pièces sont nommées ;
 * avec `highlight`, seules ces pièces sont en couleur et nommées.
 */
export function GuitarParts({
  highlight,
  labels = true,
  onPick,
}: {
  highlight?: GuitarPart[]
  labels?: boolean
  /** Rend chaque pièce touchable (pour un exercice). */
  onPick?: (p: GuitarPart) => void
}) {
  const on = (p: GuitarPart) => !highlight || highlight.includes(p)
  const lit = (p: GuitarPart) => !!highlight && highlight.includes(p)
  const dim = !!highlight
  const wood = (p: GuitarPart) => (lit(p) ? SUN : dim ? '#ead7bb' : '#c98a4b')
  const body = lit('caisse') ? SUN : dim ? '#ffe0c2' : '#ff9a3d'

  return (
    <svg viewBox={labels ? '0 0 330 290' : '40 0 170 290'} className={`mx-auto w-full ${labels ? 'max-w-sm' : 'max-w-[15rem]'}`} role="img" aria-label="Schéma d’une guitare acoustique">
      <g transform="translate(14 4)">
        {/* contours */}
        <g fill={INK} stroke={INK} strokeWidth="7" strokeLinejoin="round">
          <rect x="90" y="6" width="40" height="44" rx="10" />
          <rect x="98" y="44" width="24" height="110" rx="4" />
          <circle cx="110" cy="160" r="44" />
          <circle cx="110" cy="218" r="54" />
        </g>
        {/* couleurs */}
        <rect x="90" y="6" width="40" height="44" rx="10" fill={wood('tete')} />
        <rect x="98" y="44" width="24" height="110" rx="4" fill={wood('manche')} />
        <circle cx="110" cy="160" r="44" fill={body} />
        <circle cx="110" cy="218" r="54" fill={body} />

        {/* frettes */}
        {[70, 94, 118, 142].map((y) => (
          <line key={y} x1="98" x2="122" y1={y} y2={y} stroke={lit('frettes') ? GRAPE : INK} strokeWidth={lit('frettes') ? 5 : 3} />
        ))}

        {/* mécaniques */}
        {[14, 26, 38].map((y) => (
          <g key={y}>
            <circle cx="82" cy={y} r={lit('mecaniques') ? 6.5 : 5} fill={lit('mecaniques') ? '#ff7ab8' : SUN} stroke={INK} strokeWidth="3" />
            <circle cx="138" cy={y} r={lit('mecaniques') ? 6.5 : 5} fill={lit('mecaniques') ? '#ff7ab8' : SUN} stroke={INK} strokeWidth="3" />
          </g>
        ))}

        {/* rosace et chevalet */}
        <circle cx="110" cy="182" r="17" fill={INK} />
        <circle cx="110" cy="182" r="21" fill="none" stroke={lit('rosace') ? SUN : '#fff'} strokeOpacity={lit('rosace') ? 1 : 0.85} strokeWidth={lit('rosace') ? 7 : 3.5} />
        <rect x="88" y="235" width="44" height="9" rx="4" fill={lit('chevalet') ? SUN : INK} stroke={INK} strokeWidth="3" />

        {/* cordes, de la mécanique au chevalet, en passant sur la barre du haut du manche */}
        <line x1="97" x2="123" y1="48" y2="48" stroke={INK} strokeWidth="4" />
        {CORDES.map(({ x, px, py }, i) => (
          <g key={x} fill="none" strokeLinejoin="round">
            <path d={`M${px} ${py}L${x} 48V239`} stroke={INK} strokeOpacity=".35" strokeWidth={2.9 - i * 0.2} />
            <path d={`M${px} ${py}L${x} 48V239`} stroke="#fff" strokeWidth={1.8 - i * 0.18} />
          </g>
        ))}

        {/* noms */}
        {labels && (Object.keys(LABELS) as GuitarPart[]).filter(on).map((p) => {
          const l = LABELS[p]
          return (
            <g key={p}>
              <line x1={l.ax} y1={l.ay} x2="184" y2={l.y - 5} stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
              <circle cx={l.ax} cy={l.ay} r="3.5" fill={INK} />
              <text x="190" y={l.y} fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="19" fill={INK}>
                {l.text}
              </text>
            </g>
          )
        })}
        {onPick && (
          <g fill="transparent" stroke="none" className="cursor-pointer">
            {([
              ['caisse', <circle key="a" cx="110" cy="160" r="44" />],
              ['caisse', <circle key="b" cx="110" cy="218" r="54" />],
              ['manche', <rect key="c" x="94" y="50" width="32" height="106" />],
              ...[70, 94, 118, 142].map((y) => ['frettes', <rect key={`f${y}`} x="94" y={y - 6} width="32" height="12" />] as [GuitarPart, ReactElement]),
              ['tete', <rect key="d" x="90" y="6" width="40" height="44" />],
              ['mecaniques', <rect key="e" x="70" y="4" width="20" height="46" />],
              ['mecaniques', <rect key="f" x="130" y="4" width="20" height="46" />],
              ['rosace', <circle key="g" cx="110" cy="182" r="24" />],
              ['chevalet', <rect key="h" x="84" y="228" width="52" height="24" />],
            ] as [GuitarPart, ReactElement][]).map(([p, shape], i) => (
              <g key={i} role="button" tabIndex={0} aria-label={LABELS[p].text} onClick={() => onPick(p)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onPick(p)}>
                {shape}
              </g>
            ))}
          </g>
        )}
      </g>
    </svg>
  )
}
