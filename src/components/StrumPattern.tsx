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
export function StrumPattern({ leftHanded = false, bass,  pattern, label = 'Rythmique', active, small = false, doigts = false }: { leftHanded?: boolean; /** Corde de la basse, quand l'accord joué est connu. */ bass?: number; /** Joué sans médiator : la lettre du doigt sous chaque corde. */ doigts?: boolean; /** Sous une chanson, la grille prend presque toute la place. */ small?: boolean; pattern: (Stroke | null)[]; label?: string; /** Case en cours de lecture (à partir de 0), pour suivre le son. */ active?: number }) {
  if (pattern.some((p) => p !== null && /^[1-6]$/.test(p))) return <ArpeggioPattern pattern={pattern} label={label} active={active} small={small} doigts={doigts} leftHanded={leftHanded} bass={bass} />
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

const GAP = 30 // écart entre deux cordes
const LINE = 34 // hauteur d'une note

/**
 * Un arpège, dessiné comme les schémas d'accords : cordes à la verticale (la 6 à gauche, reflétées pour un gaucher).
 * On lit de haut en bas, une ligne par note : la pastille montre la corde à jouer, le mot à droite dit avec quel doigt.
 */
function ArpeggioPattern({ pattern, label, active, small, doigts, leftHanded, bass }: { pattern: (Stroke | null)[]; label: string; active?: number; small: boolean; doigts: boolean; leftHanded: boolean; bass?: number }) {
  const x = (s: number) => 58 + (leftHanded ? s - 1 : 6 - s) * GAP
  const alternate = pattern.includes('B2')
  const bassName = (p: string) => (alternate ? (p === 'B1' ? 'basse 1' : 'basse 2') : 'basse')
  const text = (p: Stroke | null) => {
    if (!p || p === '-') return 'pause'
    const isBass = p[0] === 'B'
    const where = isBass ? bassName(p) : `corde ${p}`
    if (!doigts) return where
    return isBass ? `pouce (${where})` : plucking(Number(p)).name
  }
  const H = 40 + LINE * pattern.length
  const font = "'Fredoka Variable', sans-serif"
  return (
    <svg viewBox={`0 0 360 ${H}`} className={`mx-auto block w-full max-w-sm ${small ? 'tight:max-w-52' : 'tight:max-w-64'}`} role="img" aria-label={`${label}, de haut en bas : ${pattern.map(text).join(', ')}`}>
      <text x="20" y="18" textAnchor="middle" fontFamily={font} fontWeight="600" fontSize="14" fill="#6a5fa3">temps</text>
      {[6, 5, 4, 3, 2, 1].map((s) => (
        <g key={s}>
          <text x={x(s)} y="18" textAnchor="middle" fontFamily={font} fontWeight="700" fontSize="16" fill={INK}>{s}</text>
          <line x1={x(s)} x2={x(s)} y1="26" y2={H - 4} stroke="#6b4a2a" strokeWidth={1.6 + s * 0.45} />
        </g>
      ))}
      {pattern.map((p, i) => {
        const y = 32 + LINE * i + LINE / 2
        const isBass = p?.[0] === 'B'
        const strings = !p || p === '-' ? [] : !isBass ? [Number(p)] : bass ? [bass] : [6, 5, 4]
        return (
          <g key={i}>
            {active === i && <rect x="2" y={y - LINE / 2 + 1} width="356" height={LINE - 2} rx="10" fill="#ffd23f" opacity="0.55" />}
            <text x="20" y={y + 6} textAnchor="middle" fontFamily={font} fontWeight={i % 2 === 0 ? 700 : 500} fontSize={i % 2 === 0 ? 19 : 14} fill={i % 2 === 0 ? INK : '#6a5fa3'}>
              {COUNTS[i]}
            </text>
            {strings.length > 1 && <line x1={x(6)} x2={x(4)} y1={y} y2={y} stroke="#ff5a5f" strokeWidth="6" strokeLinecap="round" />}
            {strings.map((s) => (
              <circle key={s} cx={x(s)} cy={y} r={strings.length > 1 ? 8 : 12} fill={isBass ? '#ff5a5f' : '#4cc9f0'} stroke={INK} strokeWidth="3" />
            ))}
            <text x="226" y={y + 6} fontFamily={font} fontWeight="600" fontSize="17" fill={INK}>
              {text(p)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
