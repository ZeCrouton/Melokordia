import { useBpm, useMute } from '../../audio/hooks'
import { BPM_MAX, BPM_MIN } from '../../storage/schema'

export const SpeakerIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
    <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
  </svg>
)

export const MutedIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
    <path d="m16 9.500 5 5m0-5-5 5" />
  </svg>
)

export const StopIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
)

/** Bouton « Écouter » ou « Arrêter » selon l'état. Le son démarre sur ce clic, comme l'exigent les navigateurs. */
export function ListenButton({
  label,
  playing,
  onPlay,
  onStop,
  className = '',
}: {
  label: string
  playing: boolean
  onPlay: () => void
  onStop?: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      className={`btn-soft inline-flex items-center justify-center gap-2 ${className}`}
      onClick={playing && onStop ? onStop : onPlay}
      aria-pressed={playing}
    >
      {playing && onStop ? <StopIcon /> : <SpeakerIcon />}
      {playing && onStop ? 'Arrêter' : label}
    </button>
  )
}

/** Prévient que le son est coupé, avec de quoi le remettre. Invisible quand le son est actif. */
export function MutedNotice() {
  const { muted, setMuted } = useMute()
  if (!muted) return null
  return (
    <p className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-mute" role="status">
      <MutedIcon /> Le son est coupé.
      <button type="button" className="font-bold underline" onClick={() => setMuted(false)}>
        Réactiver le son
      </button>
    </p>
  )
}

/** Réglage du tempo en battements par minute : boutons précis et curseur. */
export function TempoControl() {
  const { bpm, setBpm } = useBpm()
  const step = (d: number) => setBpm(bpm + d)
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <span className="font-display text-xl font-semibold" id="tempo-label">
          Tempo : {bpm}
          <span className="block text-sm text-mute">vitesse, en battements par minute</span>
        </span>
        <div className="flex gap-2">
          <button type="button" className="btn-soft size-11 !min-h-11 !p-0 text-2xl" aria-label="Ralentir de 5" onClick={() => step(-5)} disabled={bpm <= BPM_MIN}>
            −
          </button>
          <button type="button" className="btn-soft size-11 !min-h-11 !p-0 text-2xl" aria-label="Accélérer de 5" onClick={() => step(5)} disabled={bpm >= BPM_MAX}>
            +
          </button>
        </div>
      </div>
      <input
        type="range"
        min={BPM_MIN}
        max={BPM_MAX}
        step={1}
        value={bpm}
        onChange={(e) => setBpm(Number(e.target.value))}
        aria-labelledby="tempo-label"
        className="h-8 w-full accent-[var(--color-ink)]"
      />
    </div>
  )
}
