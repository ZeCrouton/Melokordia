import { plucking } from '../content/notes'
import type { Stroke } from '../content/types'

const INK = '#1d1347'
const COUNTS = ['1', 'et', '2', 'et', '3', 'et', '4', 'et']
const SLOT = 40

/**
 * Une mesure découpée en demi-temps : huit cases à quatre temps (1 et 2 et 3 et 4 et), six à trois temps.
 * Flèche vers le bas = coup vers le bas, flèche vers le haut = coup vers le haut, tiret = on ne gratte pas.
 * Une case `null` est vide (rythmique en cours de saisie).
 */
export function StrumPattern({ bass,  pattern, label = 'Rythmique', active, small = false, doigts = false }: { /** Cordes de la première et de la deuxième basse, quand l'accord joué est connu. */ bass?: number[]; /** Joué sans médiator : la lettre du doigt sous chaque corde. */ doigts?: boolean; /** Sous une chanson, la grille prend presque toute la place. */ small?: boolean; pattern: (Stroke | null)[]; label?: string; /** Case en cours de lecture (à partir de 0), pour suivre le son. */ active?: number }) {
  // Aux doigts, une mesure à trois temps occupe toute la largeur : les noms des doigts restent lisibles.
  const W = SLOT * (doigts ? pattern.length : 8) + 8
  // À trois temps, les cases gardent leur taille et se centrent.
  const left = 4 + (doigts ? 0 : (SLOT * (8 - pattern.length)) / 2)
  // Une seule basse par mesure : inutile de la numéroter.
  const alternate = pattern.includes('B2')
  /** La corde jouée seule ; inconnue pour une basse tant que l'accord n'est pas choisi. */
  const stringOf = (p: Stroke) => (p[0] === 'B' ? bass?.[p === 'B2' ? 1 : 0] : Number(p))
  const fingerOf = (p: Stroke) => (p[0] === 'B' ? 'pouce' : plucking(Number(p)).name)
  const spoken = pattern.map((p, i) => `${COUNTS[i]} ${p === 'D' ? 'bas' : p === 'U' ? 'haut' : p === '-' ? 'pause' : p === 'B1' ? (alternate ? 'première basse' : 'basse') : p === 'B2' ? 'deuxième basse' : p ? `corde ${p}` : 'vide'}${doigts && p && p !== '-' ? ` (${fingerOf(p)})` : ''}`).join(', ')
  return (
    <svg viewBox={`0 0 ${W} ${doigts ? 138 : 112}`} className={`mx-auto block w-full max-w-sm ${doigts ? (small ? 'tight:max-w-50' : 'tight:max-w-64') : small ? 'tight:max-w-44' : 'tight:max-w-60'}`} role="img" aria-label={`${label} : ${spoken}`}>
      {pattern.map((p, i) => {
        const cx = left + SLOT / 2 + i * SLOT
        const onBeat = i % 2 === 0
        return (
          <g key={i}>
            <text x={cx} y="22" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight={onBeat ? 700 : 500} fontSize={onBeat ? 22 : 15} fill={onBeat ? INK : '#6a5fa3'}>
              {COUNTS[i]}
            </text>
            <rect x={cx - SLOT / 2 + 3} y="34" width={SLOT - 6} height="70" rx="12" fill={active === i ? '#ffd23f' : p === null ? 'none' : '#fff'} stroke={INK} strokeWidth={p === null ? 2 : 3} strokeDasharray={p === null ? '5 5' : undefined} />
            {p === 'D' && <path d={`M${cx} 46v36m-11-12 11 14 11-14`} stroke="#ff5a5f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
            {p === 'U' && <path d={`M${cx} 92V56m-11 12 11-14 11 14`} stroke="#4cc9f0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
            {p && !'DU-'.includes(p) && (
              <g textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fill={INK}>
                {p[0] === 'B' && active !== i && <rect x={cx - SLOT / 2 + 3} y="34" width={SLOT - 6} height="70" rx="12" fill="#ff5a5f" fillOpacity="0.3" />}
                <text x={cx} y={stringOf(p) || alternate ? 58 : 73} fontWeight="600" fontSize="11">
                  {stringOf(p) ? 'corde' : 'basse'}
                </text>
                <text x={cx} y="86" fontWeight="700" fontSize="24">
                  {stringOf(p) ?? (alternate ? p[1] : '')}
                </text>
                {doigts && (
                  <text x={cx} y={onBeat ? 119 : 133} fontWeight="600" fontSize="13">
                    {fingerOf(p)}
                  </text>
                )}
              </g>
            )}
            {p === '-' && <path d={`M${cx - 8} 70h16`} stroke="#8277b8" strokeWidth="5" strokeLinecap="round" />}
          </g>
        )
      })}
    </svg>
  )
}

/** Le sens de chaque signe du schéma, pour ne jamais avoir à le deviner. */
export function PatternLegend({ pattern, doigts = false }: { pattern: Stroke[]; doigts?: boolean }) {
  const has = (test: RegExp) => pattern.some((p) => test.test(p))
  const items = [
    has(/^D$/) && '↓ gratte vers le bas.',
    has(/^U$/) && '↑ gratte vers le haut.',
    has(/^\d$/) ? 'Chaque numéro est la corde à jouer, seule.' : has(/^B/) && 'Case rouge : joue cette corde seule.',
    has(/^\d$/) && has(/^B/) && 'En rouge, la basse.',
    doigts && 'Dessous, le doigt qui la joue.',
    has(/^-$/) && '– ne joue rien, laisse sonner.',
    `1, 2, 3${pattern.length === 8 ? ', 4' : ''} : les temps ; « et » : entre deux temps.`,
  ]
  return (
    <ul className="flex flex-col text-center text-sm font-semibold leading-snug text-mute">
      {items.filter((x) => x !== false).map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  )
}
