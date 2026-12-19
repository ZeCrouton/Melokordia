export const INK = '#1d1347'
export const SKIN = '#ffd9b0'
export const CREASE = '#d9955f'

export const LABEL = { fontFamily: "'Fredoka Variable', sans-serif", fontWeight: 600, fontSize: 16, fill: INK } as const

/**
 * Des morceaux de main (traits épais à bouts ronds) fondus en une seule forme :
 * tous les contours d'abord, puis toutes les couleurs par-dessus.
 */
export function Flesh({ parts }: { parts: { d: string; w: number }[] }) {
  const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  return (
    <>
      {parts.map((p, i) => (
        <path key={i} d={p.d} {...line} stroke={INK} strokeWidth={p.w + 7} />
      ))}
      {parts.map((p, i) => (
        <path key={i} d={p.d} {...line} stroke={SKIN} strokeWidth={p.w} />
      ))}
    </>
  )
}

/** Pastille ✓ (à faire) ou ✗ (à éviter). */
export function Verdict({ ok, x, y }: { ok: boolean; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <circle r="14" fill={ok ? '#3ddc97' : '#ff5d73'} stroke={INK} strokeWidth="3" />
      <path d={ok ? 'M-6 0l4 5 8-10' : 'M-5-5l10 10m0-10l-10 10'} fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
