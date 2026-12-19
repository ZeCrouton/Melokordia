import { useEffect, useRef, useState } from 'react'
import { useBpm, useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import { ListenButton, MutedNotice, TempoControl } from '../audio/controls'
import { withNotes } from '../../content/notes'
import type { Illustration } from '../../content/types'
import { duration } from '../../engine/stats'
import type { Notation } from '../../storage/schema'
import { PlayIcon } from '../icons'
import { Mascot } from '../Mascot'
import { Picture } from '../Picture'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Garde l'écran allumé pendant `on` : les deux mains sont sur la guitare. Sans effet si le navigateur ne sait pas faire. */
function useScreenOn(on: boolean) {
  useEffect(() => {
    if (!on || !('wakeLock' in navigator)) return
    const lock = navigator.wakeLock.request('screen').catch(() => null)
    return () => void lock.then((l) => l?.release())
  }, [on])
}

/**
 * « À toi de jouer » : l'application ne peut pas entendre la guitare, c'est donc l'élève qui dit qu'il a essayé.
 * Un minuteur facultatif sert à jouer en boucle pendant un temps donné, sans jamais bloquer ni pénaliser.
 * Pendant le minuteur, il ne reste que ce qui se regarde en jouant : le schéma, le but et le temps, toujours visible en bas.
 * En séance de travail (`onJudge`), l'élève dit en plus si l'exercice est acquis.
 */
export function PracticeStep({
  tag = 'À toi de jouer',
  title,
  body,
  goal,
  illustration,
  seconds,
  click = true,
  notation,
  leftHanded,
  onDone,
  onJudge,
  headingRef,
}: {
  tag?: string
  title: string
  body: string[]
  /** Ce qu'il faut réussir. */
  goal?: string
  illustration?: Illustration
  seconds?: number
  /** Métronome coché d'office. */
  click?: boolean
  notation: Notation
  leftHanded: boolean
  /** Passer à la suite sans juger. Absent quand l'exercice est joué seul. */
  onDone?: () => void
  /** Reçoit le verdict et les secondes jouées. */
  onJudge?: (ok: boolean, seconds: number) => void
  headingRef: (el: HTMLElement | null) => void
}) {
  const t = (s: string) => withNotes(s, notation)
  const [left, setLeft] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [withClick, setWithClick] = useState(click)
  const { getBpm } = useBpm()
  const t2 = useTransport()
  const clickId = `pratique-${title}`
  const clicking = t2.playing === clickId
  const running = left !== null && left > 0 && !paused
  useScreenOn(running)
  const playing = left !== null
  const card = useRef<HTMLElement>(null)
  const pauseButton = useRef<HTMLButtonElement>(null)

  // Le bouton de départ est sous les consignes : au lancement, on remonte au schéma.
  useEffect(() => {
    if (!playing) return
    card.current?.scrollIntoView({ block: 'start' })
    pauseButton.current?.focus({ preventScroll: true })
  }, [playing])

  // Le métronome s'arrête avec le minuteur, et quand on quitte l'étape.
  useEffect(() => {
    if (left === 0) transport.stop()
  }, [left])
  useEffect(() => () => transport.stop(), [])

  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => setLeft((l) => (l === null ? l : l - 1)), 1000)
    return () => window.clearTimeout(id)
  }, [running, left])

  const startClick = () => transport.start({ id: clickId, bpm: getBpm, metronome: true })
  const play = () => {
    setPaused(false)
    if (left === null) setLeft(seconds ?? null)
    if (withClick) startClick()
  }
  const pause = () => {
    setPaused(true)
    transport.stop()
  }

  const instructions = body.map((p) => (
    <p key={p} className="text-lg font-semibold leading-snug">
      {t(p)}
    </p>
  ))

  return (
    <section ref={card} data-playing={playing || undefined} className="sticker flex scroll-mt-3 flex-col gap-4 p-5 tight:gap-2 tight:p-3">
      {!playing && <p className="w-fit rounded-full border-[3px] border-ink bg-mint px-3 py-1 font-display text-base font-semibold">{tag}</p>}
      <h1 ref={headingRef} tabIndex={-1} className={`${playing ? 'text-2xl tight:text-lg' : 'text-3xl'} outline-none`}>
        {t(title)}
      </h1>
      {illustration && <Picture it={illustration} notation={notation} leftHanded={leftHanded} compact={seconds !== undefined} />}
      {!playing && instructions}
      {goal && (
        <p className="rounded-2xl border-[3px] border-ink bg-sky p-3 text-lg font-semibold leading-snug">
          <strong className="block font-display">C’est acquis quand</strong>
          {t(goal)}
        </p>
      )}
      {seconds !== undefined && !playing && (
        <button type="button" className="btn-pop w-full" onClick={play}>
          <PlayIcon />
          Jouer pendant {duration(seconds)}
        </button>
      )}
      {seconds !== undefined && left !== 0 && (
        <div className="flex flex-col gap-3">
          <TempoControl />
          <label className="flex items-center gap-3 font-semibold">
            <input type="checkbox" className="size-6 accent-[var(--color-ink)]" checked={withClick} onChange={(e) => {
              setWithClick(e.target.checked)
              // Pendant le minuteur, la case agit tout de suite.
              if (running) {
                if (e.target.checked) startClick()
                else transport.stop()
              }
            }} />
            Jouer avec le métronome pendant le minuteur
          </label>
          {left === null && <ListenButton label="Écouter le métronome" playing={clicking} onPlay={startClick} onStop={() => transport.stop()} />}
          <MutedNotice />
        </div>
      )}
      {playing && (
        <details className="font-semibold">
          <summary className="min-h-11 cursor-pointer py-2 font-bold">Revoir les consignes</summary>
          <div className="flex flex-col gap-3">{instructions}</div>
        </details>
      )}
      {seconds !== undefined && left !== null ? (
        <div className="sticker sticky bottom-3 z-10 flex flex-col gap-3 bg-sun p-3">
          {left > 0 && (
            <div className="flex items-center justify-between gap-3">
              {/* Immobile sans métronome : il suit seulement ce qui joue. */}
              <span className="beat shrink-0" data-beat={t2.slot < 0 ? undefined : Math.floor(t2.slot / 2)}>
                <Mascot size={42} decorative />
              </span>
              <p role="timer" className="font-display text-4xl font-bold tabular-nums">
                {clock(left)}
              </p>
              <button ref={pauseButton} type="button" className="btn-soft flex-1" onClick={paused ? play : pause}>
                {paused ? 'Reprendre' : 'Pause'}
              </button>
            </div>
          )}
          <p role="status" className={left === 0 ? 'text-center font-display text-2xl font-bold' : 'sr-only'}>
            {left === 0 ? 'Temps écoulé' : ''}
          </p>
          {!running && (onJudge ? (
            <div className="flex gap-3">
              <button type="button" className="btn-soft flex-auto whitespace-nowrap !px-2" onClick={() => onJudge(false, seconds - left)}>
                À retravailler
              </button>
              <button type="button" className="btn-soft flex-auto whitespace-nowrap !bg-mint !px-2" onClick={() => onJudge(true, seconds - left)}>
                C’est acquis
              </button>
            </div>
          ) : (
            <button type="button" className="btn-soft w-full" onClick={onDone}>
              J’ai essayé, on continue
            </button>
          ))}
        </div>
      ) : onJudge && !onDone ? null : onJudge ? (
        <button type="button" className="btn-soft mt-2 w-full" onClick={onDone}>
          Passer cet exercice
        </button>
      ) : (
        <button type="button" className={`${seconds === undefined ? 'btn-pop' : 'btn-soft'} mt-2 w-full`} onClick={onDone}>
          {seconds !== undefined ? 'Passer le minuteur' : 'J’ai essayé, on continue'}
        </button>
      )}
    </section>
  )
}
