const INK = '#1d1347'

/** Pastille ✓ (à faire) ou ✗ (à éviter) à poser dans un schéma. */
export function Verdict({ ok, x, y }: { ok: boolean; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <circle r="15" fill={ok ? '#3ddc97' : '#ff5d73'} stroke={INK} strokeWidth="3" />
      <path d={ok ? 'M-7 0l5 6 9-12' : 'M-6-6l12 12m0-12l-12 12'} fill="none" stroke={ok ? INK : '#fff'} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}
