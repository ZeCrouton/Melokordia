import { useEffect, useState } from 'react'
import { useBpm, useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import { ListenButton, MutedNotice, TempoControl } from '../audio/controls'
import { withNotes } from '../../content/notes'
import type { Illustration } from '../../content/types'
import type { Notation } from '../../storage/schema'
import { Picture } from '../Picture'

/**
 * « À toi de jouer » : l'application ne peut pas entendre la guitare, c'est donc l'élève qui dit qu'il a essayé.
 * Un minuteur facultatif sert à jouer en boucle pendant un temps donné, sans jamais bloquer ni pénaliser.
 */
export function PracticeStep({
  title,
  body,
  illustration,
  seconds,
  notation,
  leftHanded,
  onDone,
  headingRef,
}: {
  title: string
  body: string[]
  illustration?: Illustration
  seconds?: number
  notation: Notation
  leftHanded: boolean
  onDone: () => void
  headingRef: (el: HTMLElement | null) => void
}) {
  const t = (s: string) => withNotes(s, notation)
  const [left, setLeft] = useState<number | null>(null)
  const [withClick, setWithClick] = useState(true)
  const { getBpm } = useBpm()
  const t2 = useTransport()
  const clickId = `pratique-${title}`
  const clicking = t2.playing === clickId

  // Le métronome s'arrête avec le minuteur, et quand on quitte l'étape.
  useEffect(() => {
    if (left === 0) transport.stop()
  }, [left])
  useEffect(() => () => transport.stop(), [])

  useEffect(() => {
    if (left === null || left <= 0) return
    const id = window.setTimeout(() => setLeft((l) => (l === null ? l : l - 1)), 1000)
    return () => window.clearTimeout(id)
  }, [left])

  return (
    <section className="sticker flex flex-col gap-4 p-5">
      <p className="w-fit rounded-full border-[3px] border-ink bg-mint px-3 py-1 font-display text-base font-semibold">À toi de jouer</p>
      <h1 ref={headingRef} tabIndex={-1} className="text-3xl outline-none">
        {t(title)}
      </h1>
      {illustration && <Picture it={illustration} notation={notation} leftHanded={leftHanded} />}
      {body.map((p) => (
        <p key={p} className="text-lg font-semibold leading-snug">
          {t(p)}
        </p>
      ))}
      {seconds !== undefined && (
        <div className="sticker bg-sun p-4 text-center" aria-live="polite">
          {left === null ? (
            <button
              type="button"
              className="btn-soft w-full"
              onClick={() => {
                setLeft(seconds)
                if (withClick) transport.start({ id: clickId, bpm: getBpm, metronome: true })
              }}
            >
              Jouer pendant {seconds} s
            </button>
          ) : left > 0 ? (
            <p className="font-display text-4xl font-bold">{left} s</p>
          ) : (
            <p className="font-display text-2xl font-bold">Temps écoulé.</p>
          )}
        </div>
      )}
      {seconds !== undefined && (
        <div className="flex flex-col gap-3">
          <TempoControl />
          <label className="flex items-center gap-3 font-semibold">
            <input type="checkbox" className="size-6 accent-[var(--color-ink)]" checked={withClick} onChange={(e) => setWithClick(e.target.checked)} />
            Jouer avec le métronome pendant le minuteur
          </label>
          {left === null && (
            <ListenButton label="Écouter le métronome" playing={clicking} onPlay={() => transport.start({ id: clickId, bpm: getBpm, metronome: true })} onStop={() => transport.stop()} />
          )}
          <MutedNotice />
        </div>
      )}
      <button type="button" className="btn-pop mt-2 w-full" onClick={onDone}>
        {seconds !== undefined && left === null ? 'Passer le minuteur' : 'J’ai essayé, on continue'}
      </button>
    </section>
  )
}
