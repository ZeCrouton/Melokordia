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
export function StrumPattern({ pattern, label = 'Rythmique', active, small = false, doigts = false }: { /** Joué sans médiator : la lettre du doigt sous chaque corde. */ doigts?: boolean; /** Sous une chanson, la grille prend presque toute la place. */ small?: boolean; pattern: (Stroke | null)[]; label?: string; /** Case en cours de lecture (à partir de 0), pour suivre le son. */ active?: number }) {
  const W = SLOT * 8 + 8
  // À trois temps, les cases gardent leur taille et se centrent.
  const left = 4 + (SLOT * (8 - pattern.length)) / 2
  // Une seule basse par mesure : inutile de la numéroter.
  const alternate = pattern.includes('B2')
  const spoken = pattern.map((p, i) => `${COUNTS[i]} ${p === 'D' ? 'bas' : p === 'U' ? 'haut' : p === '-' ? 'pause' : p === 'B1' ? (alternate ? 'première basse' : 'basse') : p === 'B2' ? 'deuxième basse' : p ? `corde ${p}` : 'vide'}${doigts && p && p !== '-' ? ` (${plucking(Number(p)).name})` : ''}`).join(', ')
  return (
    <svg viewBox={`0 0 ${W} 112`} className={`mx-auto block w-full max-w-sm ${small ? 'tight:max-w-44' : 'tight:max-w-60'}`} role="img" aria-label={`${label} : ${spoken}`}>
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
              <text x={cx} y={doigts ? 62 : 76} textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="700" fontSize="20" fill={INK}>
                {p === 'B1' && !alternate ? 'B' : p}
              </text>
            )}
            {doigts && p && p !== '-' && (
              <text x={cx} y="92" textAnchor="middle" fontFamily="'Fredoka Variable', sans-serif" fontWeight="600" fontSize="22" fill={INK}>
                {plucking(Number(p)).letter}
              </text>
            )}
            {p === '-' && <path d={`M${cx - 8} 70h16`} stroke="#8277b8" strokeWidth="5" strokeLinecap="round" />}
          </g>
        )
      })}
    </svg>
  )
}
