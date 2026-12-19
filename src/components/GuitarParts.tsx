import type { ReactElement } from 'react'
import type { GuitarPart } from '../content/types'

const INK = '#1d1347'
const SUN = '#ffd23f'
const GRAPE = '#7b5cff'

const LABELS: Record<GuitarPart, { text: string; ax: number; ay: number; y: number }> = {
  mecaniques: { text: 'Mécaniques', ax: 144, ay: 14, y: 12 },
  tete: { text: 'Tête', ax: 130, ay: 32, y: 40 },
  manche: { text: 'Manche', ax: 122, ay: 84, y: 84 },
  frettes: { text: 'Frettes', ax: 122, ay: 118, y: 122 },
  caisse: { text: 'Caisse', ax: 150, ay: 176, y: 178 },
  rosace: { text: 'Rosace', ax: 132, ay: 226, y: 226 },
  chevalet: { text: 'Chevalet', ax: 130, ay: 260, y: 266 },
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

        {/* frettes et cordes */}
        {[70, 94, 118, 142].map((y) => (
          <line key={y} x1="98" x2="122" y1={y} y2={y} stroke={lit('frettes') ? GRAPE : INK} strokeWidth={lit('frettes') ? 5 : 3} />
        ))}
        {[103, 110, 117].map((x) => (
          <line key={x} x1={x} x2={x} y1="44" y2="154" stroke="#fff" strokeOpacity=".85" strokeWidth="1.6" />
        ))}

        {/* mécaniques */}
        {[14, 26, 38].map((y) => (
          <g key={y}>
            <circle cx="82" cy={y} r={lit('mecaniques') ? 6.5 : 5} fill={lit('mecaniques') ? '#ff7ab8' : SUN} stroke={INK} strokeWidth="3" />
            <circle cx="138" cy={y} r={lit('mecaniques') ? 6.5 : 5} fill={lit('mecaniques') ? '#ff7ab8' : SUN} stroke={INK} strokeWidth="3" />
          </g>
        ))}

        {/* rosace et chevalet */}
        <circle cx="110" cy="226" r="22" fill={INK} />
        <circle cx="110" cy="226" r="27" fill="none" stroke={lit('rosace') ? SUN : '#fff'} strokeOpacity={lit('rosace') ? 1 : 0.85} strokeWidth={lit('rosace') ? 7 : 3.5} />
        <rect x="90" y="256" width="40" height="9" rx="4" fill={lit('chevalet') ? SUN : INK} stroke={INK} strokeWidth="3" />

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
              ['rosace', <circle key="g" cx="110" cy="226" r="28" />],
              ['chevalet', <rect key="h" x="86" y="250" width="48" height="22" />],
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
