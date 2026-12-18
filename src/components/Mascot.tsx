import type { ReactNode } from 'react'

const INK = '#1d1347'
const BODY = '#ff9a3d'

/**
 * Mélo, la guitare mascotte. Deux humeurs : contente, ou en fête (yeux fermés, bouche ouverte).
 * Le contour est dessiné d'abord en encre un peu plus grand, puis les couleurs par-dessus :
 * l'assemblage des formes se lit comme un seul autocollant.
 */
export function Mascot({
  size = 130,
  mood = 'happy',
  decorative = false,
}: {
  size?: number
  mood?: 'happy' | 'cheer'
  decorative?: boolean
}) {
  const shapes = (fill: string, grow = 0) => (
    <>
      <rect x={90 - grow} y={6 - grow} width={40 + grow * 2} height={44 + grow * 2} rx="10" fill={fill} />
      <rect x={98 - grow} y={44} width={24 + grow * 2} height={110} rx="4" fill={fill} />
      <circle cx="110" cy="160" r={44 + grow} fill={fill} />
      <circle cx="110" cy="218" r={54 + grow} fill={fill} />
    </>
  )
  return (
    <svg
      viewBox="0 0 230 290"
      width={size}
      height={(size * 290) / 230}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': 'Mélo, la guitare mascotte' })}
      className="shrink-0"
    >
      {shapes(INK, 7)}
      {/* bras du fond */}
      <ellipse cx="50" cy="206" rx="13" ry="20" fill="#fff" stroke={INK} strokeWidth="5" transform="rotate(-20 50 206)" />
      {shapes(BODY)}
      <path d="M78 140 Q84 118 104 114" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round" />

      {/* manche : cordes et frettes */}
      <rect x="98" y="44" width="24" height="110" rx="4" fill="#c98a4b" />
      {[70, 94, 118, 142].map((y) => (
        <line key={y} x1="98" x2="122" y1={y} y2={y} stroke={INK} strokeWidth="3" />
      ))}
      {[103, 110, 117].map((x) => (
        <line key={x} x1={x} x2={x} y1="44" y2="154" stroke="#fff" strokeOpacity=".8" strokeWidth="1.6" />
      ))}
      {/* mécaniques */}
      {[14, 26, 38].map((y) => (
        <g key={y}>
          <circle cx="82" cy={y} r="5" fill="#ffd23f" stroke={INK} strokeWidth="3" />
          <circle cx="138" cy={y} r="5" fill="#ffd23f" stroke={INK} strokeWidth="3" />
        </g>
      ))}

      {/* visage */}
      {mood === 'happy' ? (
        <>
          {[94, 126].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="150" rx="10" ry="12" fill="#fff" stroke={INK} strokeWidth="3" />
              <circle cx={x + 1.5} cy="152" r="5.5" fill={INK} />
              <circle cx={x + 3.5} cy="149" r="1.8" fill="#fff" />
            </g>
          ))}
          <path d="M98 172 Q110 186 122 172" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          {[94, 126].map((x) => (
            <path key={x} d={`M${x - 9} 154 Q${x} 140 ${x + 9} 154`} fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
          ))}
          <path d="M97 168 Q110 194 123 168 Z" fill={INK} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M103 180 Q110 188 117 180 Q110 175 103 180Z" fill="#ff6b8a" />
        </>
      )}
      <circle cx="80" cy="172" r="7" fill="#ff6b8a" fillOpacity=".7" />
      <circle cx="140" cy="172" r="7" fill="#ff6b8a" fillOpacity=".7" />

      {/* rosace et chevalet */}
      <circle cx="110" cy="226" r="22" fill={INK} />
      <circle cx="110" cy="226" r="27" fill="none" stroke="#fff" strokeOpacity=".85" strokeWidth="3.5" />
      <rect x="90" y="256" width="40" height="9" rx="4" fill={INK} />

      {/* bras qui salue */}
      <g className="wave">
        <ellipse cx="170" cy="196" rx="13" ry="20" fill="#fff" stroke={INK} strokeWidth="5" transform="rotate(22 170 196)" />
      </g>

      {mood === 'cheer' && (
        <g fill="#ffd23f" stroke={INK} strokeWidth="3" strokeLinejoin="round">
          <path d="M200 60 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5z" />
          <path d="M30 90 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" />
        </g>
      )}
    </svg>
  )
}

/** Mélo à gauche, une bulle de texte à droite. */
export function MascotSays({
  children,
  size = 110,
  mood = 'happy',
}: {
  children: ReactNode
  size?: number
  mood?: 'happy' | 'cheer'
}) {
  return (
    <div className="flex items-end gap-1">
      <Mascot size={size} mood={mood} />
      <div className="sticker relative mb-8 min-w-0 flex-1 px-5 py-4">
        <span
          aria-hidden="true"
          className="absolute -left-[11px] bottom-6 size-5 rotate-45 border-b-[3px] border-l-[3px] border-ink bg-paper"
        />
        {children}
      </div>
    </div>
  )
}
