import { useEffect, useRef, useState } from 'react'
import { useBpm, useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import { ListenButton, MutedNotice, TempoControl } from '../audio/controls'
import { withNotes } from '../../content/notes'
import { gridStages } from '../../content/travail'
import type { DrillStage } from '../../content/travail'
import type { Illustration } from '../../content/types'
import { duration } from '../../engine/stats'
import type { Notation } from '../../storage/schema'
import { PlayIcon } from '../icons'
import { Mascot } from '../Mascot'
import { Picture } from '../Picture'
import { StrumPlayer } from '../audio/Players'
import { StrumPattern } from '../StrumPattern'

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
  stages,
  why,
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
  /** Exercice guidé : les étapes s'enchaînent, le schéma montré et le son joué suivent l'étape en cours. */
  stages?: DrillStage[]
  /** Le pourquoi, dans un encart repliable. */
  why?: string[]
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
  const [withGuide, setWithGuide] = useState(true)
  const guideRef = useRef(true)
  const stageRef = useRef(0)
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

  const staged = !!stages?.length
  // Un schéma de rythme sans étapes est joué tel quel pendant le minuteur : le schéma suit toujours le son.
  const derived: DrillStage[] | null =
    staged || seconds === undefined || !illustration
      ? null
      : illustration.kind === 'strum'
        ? [{ title: 'Rythmique', text: '', pattern: illustration.pattern, chord: illustration.chord, bars: 1 }]
        : illustration.kind === 'grille'
          ? gridStages(illustration.chords, illustration.pattern, () => '')
          : null
  const live = staged ? stages! : derived
  const guided = !!live
  const stage = live ? Math.min(t2.playing === clickId ? t2.stage : stageRef.current, live.length - 1) : 0
  useEffect(() => {
    if (t2.playing === clickId) stageRef.current = t2.stage
  }, [t2.playing, t2.stage, clickId])
  useEffect(() => {
    guideRef.current = withGuide
  }, [withGuide])
  // Avec étapes, le transport joue toujours : le clic est coupé par `metronome`, le guide par `guide`.
  const startClick = (clickOn = withClick) =>
    transport.start({
      id: clickId,
      bpm: getBpm,
      metronome: clickOn || !guided,
      ...(guided ? { stages: live!.map((s) => ({ pattern: s.pattern, chord: s.chord, bars: s.bars })), firstStage: stageRef.current, guide: () => guideRef.current, countIn: true } : {}),
    })
  const play = () => {
    setPaused(false)
    if (left === null) setLeft(seconds ?? null)
    if (withClick || guided) startClick()
  }
  const pause = () => {
    setPaused(true)
    transport.stop()
  }

  const current = live ? live[stage] : null
  const counting = guided && t2.playing === clickId && t2.chord === -1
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
      {illustration && !(guided && (illustration.kind === 'strum' || illustration.kind === 'grille') && (staged || playing)) && <Picture it={illustration} notation={notation} leftHanded={leftHanded} compact={seconds !== undefined} />}
      {!playing && instructions}
      {!playing && staged && (
        <ol className="flex flex-col gap-4" aria-label="Les étapes de l’exercice">
          {stages!.map((st, i) => (
            <li key={st.title} className="tile flex flex-col gap-2 p-3">
              <h2 className="text-xl">
                {i + 1}. {t(st.title)}
              </h2>
              <p className="text-lg font-semibold leading-snug">{t(st.text)}</p>
              <StrumPlayer id={`${clickId}-aperçu-${i}`} pattern={st.pattern} chord={st.chord} label={st.title} showTempo={false} />
            </li>
          ))}
        </ol>
      )}
      {playing && current && (
        <div className="sticky top-0 z-20 -mx-5 flex flex-col gap-2 border-b-[3px] border-ink bg-paper px-5 py-2 tight:-mx-3 tight:px-3" aria-live="polite">
          <p className="font-display text-lg font-semibold">
            {counting ? 'Mesure d’attente, écoute le clic' : staged ? (current.grid ? `Maintenant : ${t(current.title)}` : `Étape ${stage + 1} sur ${live!.length} : ${t(current.title)}`) : t(current.title)}
          </p>
          <StrumPattern pattern={current.pattern} label={current.title} active={t2.playing === clickId && !counting ? t2.slot : undefined} />
          {current.text && <p className="text-lg font-semibold leading-snug">{t(current.text)}</p>}
        </div>
      )}
      {!playing && why && (
        <details className="font-semibold">
          <summary className="min-h-11 cursor-pointer py-2 font-bold">Pourquoi ?</summary>
          <div className="flex flex-col gap-3">
            {why.map((p) => (
              <p key={p} className="text-lg leading-snug">
                {t(p)}
              </p>
            ))}
          </div>
        </details>
      )}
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
                if (guided) startClick(e.target.checked)
                else if (e.target.checked) startClick(true)
                else transport.stop()
              }
            }} />
            Jouer avec le métronome pendant le minuteur
          </label>
          {left === null && <ListenButton label="Écouter le métronome" playing={clicking} onPlay={startClick} onStop={() => transport.stop()} />}
          {guided && (
            <label className="flex items-center gap-3 font-semibold">
              <input type="checkbox" className="size-6 accent-[var(--color-ink)]" checked={withGuide} onChange={(e) => setWithGuide(e.target.checked)} />
              Entendre la rythmique pendant que je joue
            </label>
          )}
          <MutedNotice />
        </div>
      )}
      {playing && (
        <details className="font-semibold">
          <summary className="min-h-11 cursor-pointer py-2 font-bold">Revoir les consignes</summary>
          <div className="flex flex-col gap-3">
            {instructions}
            {staged && (
              <ol className="list-decimal pl-6">
                {stages!.map((st) => (
                  <li key={st.title} className="text-lg leading-snug">
                    {t(st.text)}
                  </li>
                ))}
              </ol>
            )}
            {why?.map((p) => (
              <p key={p} className="text-lg leading-snug">
                {t(p)}
              </p>
            ))}
          </div>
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
