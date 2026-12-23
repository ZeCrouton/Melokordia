import { useEffect, useRef, useState } from 'react'
import { audio } from '../../audio/engine'
import { useBpm, useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import { ListenButton, MutedNotice, TempoControl } from '../audio/controls'
import { GridPlayer, StrumPlayer } from '../audio/Players'
import { StrumPattern } from '../StrumPattern'
import { barsOf } from '../../content/travail'
import type { DrillStage } from '../../content/travail'
import { basses, chordById } from '../../content/chords'
import { withNotes } from '../../content/notes'
import type { Illustration } from '../../content/types'
import type { TransportConfig } from '../../audio/transport'
import { lastAndBest, scoreIsGood } from '../../engine/scores'
import { duration } from '../../engine/stats'
import type { Notation, Score } from '../../storage/schema'
import { PlayIcon } from '../icons'
import { Mascot } from '../Mascot'
import { ChordDiagram } from '../ChordDiagram'
import { MotsDeLaPage } from '../Lexique'
import { Picture } from '../Picture'
import { CountEntry } from './CountEntry'
import { useScreenOn } from '../useScreenOn'

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Ce que l'écran suit pendant le jeu, et ce que l'application peut jouer avec l'élève. Sans accord précis (cordes à vide, étouffées), elle ne joue rien. */
function trackOf(it?: Illustration, stages?: DrillStage[]): { track: Pick<TransportConfig, 'pattern' | 'chords' | 'melody' | 'stages'>; playable: boolean } {
  if (stages) return { track: { stages }, playable: true }
  if (it?.kind === 'grille') return { track: { pattern: it.pattern, chords: it.chords }, playable: !it.seul }
  if (it?.kind === 'melodie') return { track: { melody: it.melody }, playable: true }
  if (it?.kind === 'strum') return { track: { pattern: it.pattern, chords: it.chord && [it.chord] }, playable: !!it.chord }
  return { track: {}, playable: false }
}

/**
 * « À toi de jouer » : l'application ne peut pas entendre la guitare, c'est donc l'élève qui dit qu'il a essayé.
 * Un minuteur facultatif sert à jouer en boucle pendant un temps donné, sans jamais bloquer ni pénaliser.
 * Le minuteur part après une mesure de décompte, le temps de placer les mains.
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
  click: clickFirst = true,
  notation,
  leftHanded,
  count,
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
  /** L'élève compte ses changements : les comptages précédents, du plus ancien au plus récent. Son chiffre remplace le verdict. */
  count?: Score[]
  /** Passer à la suite sans juger. Absent quand l'exercice est joué seul. */
  onDone?: (score?: number) => void
  /** Reçoit le verdict, les secondes jouées et, s'il y a lieu, les changements comptés. */
  onJudge?: (ok: boolean, seconds: number, score?: number) => void
  headingRef: (el: HTMLElement | null) => void
}) {
  const t = (s: string) => withNotes(s, notation)
  // Compter ses changements demande d'aller à sa propre vitesse, pas à celle du métronome.
  const click = clickFirst && !count
  const [left, setLeft] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [withClick, setWithClick] = useState(click)
  const { track, playable } = trackOf(illustration, stages)
  // En leçon, l'application joue avec l'élève ; en séance il se juge, il doit donc s'entendre seul. Entre des étapes, le son annonce le changement : il reste.
  const withBacking = playable && (!onJudge || !!stages)
  const [backing, setBacking] = useState(withBacking)
  const sound = useRef({ click, backing: withBacking })
  /** Le décompte est passé : le temps court. */
  const [ready, setReady] = useState(false)
  const [silentCount, setSilentCount] = useState(1)
  const { getBpm } = useBpm()
  const pattern = track.stages?.[0].pattern ?? track.pattern
  const beats = (pattern?.length ?? 8) / 2
  const t2 = useTransport()
  const clickId = `pratique-${title}`
  const clicking = t2.playing === clickId
  const playing = left !== null
  const active = playing && left > 0 && !paused
  const running = active && ready
  const counting = active && !ready
  useScreenOn(active)
  // Une pause reprend à l'étape en cours.
  const [stage, setStage] = useState(0)
  if (stages && clicking && t2.stage !== stage) setStage(t2.stage)
  const current = stages?.[stage]
  const bars = stages ? barsOf(stages).filter((c) => c !== null) : []
  /** Les étapes changent d'accord : on montre la grille, tous les accords visibles d'avance. */
  const grid = new Set(bars).size > 1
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
  // Les yeux sont sur la guitare et rien d'autre ne sonne : deux clics annoncent le départ et la fin.
  const bell = !!count && (left === 0 || running)
  const over = left === 0
  useEffect(() => {
    if (!bell) return
    audio.click(true)
    audio.click(true, audio.now() + 0.15)
  }, [bell, over])
  useEffect(() => () => transport.stop(), [])

  // Avec du son, le décompte suit le métronome ; sans lui, il avance chaque seconde.
  if (counting && clicking && t2.chord >= 0) setReady(true)
  useEffect(() => {
    if (!counting || clicking) return
    const id = window.setTimeout(() => (silentCount < beats ? setSilentCount(silentCount + 1) : setReady(true)), 1000)
    return () => window.clearTimeout(id)
  }, [counting, clicking, silentCount, beats])

  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => setLeft((l) => (l === null ? l : l - 1)), 1000)
    return () => window.clearTimeout(id)
  }, [running, left])

  const startClick = () => transport.start({ id: clickId, bpm: getBpm, metronome: true, pattern, accompany: () => false })
  const startTrack = (countIn: boolean) =>
    transport.start({ id: clickId, bpm: getBpm, metronome: () => sound.current.click, accompany: () => sound.current.backing, ...track, firstStage: stage, countIn })
  const play = () => {
    setPaused(false)
    setReady(false)
    setSilentCount(1)
    if (left === null) setLeft(seconds ?? null)
    // Avec des étapes, la lecture tourne même sans son : c'est elle qui fait avancer l'affichage.
    if (withClick || backing || stages) startTrack(true)
    else transport.stop()
  }
  /** Pendant le jeu, les deux cases agissent tout de suite, sans repartir au début de la grille. */
  const setSound = (kind: 'click' | 'backing', on: boolean) => {
    sound.current = { ...sound.current, [kind]: on }
    ;(kind === 'click' ? setWithClick : setBacking)(on)
    if (!active) return
    if (!sound.current.click && !sound.current.backing && !stages) transport.stop()
    else if (!clicking) startTrack(!ready)
  }
  const pause = () => {
    setPaused(true)
    transport.stop()
  }

  const paragraphs = (texts: string[]) =>
    texts.map((p) => (
      <p key={p} className="text-lg font-semibold leading-snug">
        {t(p)}
      </p>
    ))
  const instructions = paragraphs(body)

  return (
    <section ref={card} data-playing={playing || undefined} className="sticker flex scroll-mt-3 flex-col gap-4 p-5 tight:gap-2 tight:p-3">
      {!playing && <p className="w-fit rounded-full border-[3px] border-ink bg-mint px-3 py-1 font-display text-base font-semibold">{tag}</p>}
      <h1 ref={headingRef} tabIndex={-1} className={`${playing ? 'text-2xl tight:text-lg' : 'text-3xl'} outline-none`}>
        {t(title)}
      </h1>
      {illustration && <Picture it={illustration} notation={notation} leftHanded={leftHanded} compact={seconds !== undefined} follow={playing ? clickId : undefined} />}
      {current && playing && (
        <p className="font-display text-lg font-semibold leading-tight" aria-live={grid ? undefined : 'polite'}>
          {grid ? '' : `Étape ${stage + 1} sur ${stages.length} : `}
          {t(current.title)}
        </p>
      )}
      {current && (grid ? (
        <GridPlayer id={`${clickId}-grille`} chords={bars} pattern={current.pattern} notation={notation} leftHanded={leftHanded} compact follow={playing ? clickId : undefined} />
      ) : (
        <>
          {bars[0] && <ChordDiagram id={bars[0]} notation={notation} leftHanded={leftHanded} size="small" />}
          {playing && (
            <>
              <StrumPattern pattern={current.pattern} bass={bars[0] ? basses(chordById(bars[0])).map((b) => b.string) : undefined} label={t(current.title)} active={clicking && ready ? t2.slot : undefined} />
              <p className="text-lg font-semibold leading-snug">{t(current.text)}</p>
            </>
          )}
        </>
      ))}
      {!playing && instructions}
      {!playing && stages && (
        <ol className="flex flex-col gap-4" aria-label="Les étapes de l’exercice">
          {stages.map((st, i) => (
            <li key={st.title} className="tile flex flex-col gap-2 p-3">
              <h2 className="text-xl">
                {i + 1}. {t(st.title)}
              </h2>
              <p className="text-lg font-semibold leading-snug">{t(st.text)}</p>
              {!grid && <StrumPlayer id={`${clickId}-aperçu-${i}`} pattern={st.pattern} chord={bars[0] ?? null} label={t(st.title)} showTempo={false} legend={i === 0 && !!bars[0]} />}
            </li>
          ))}
        </ol>
      )}
      {!playing && why && (
        <details className="font-semibold">
          <summary className="min-h-11 cursor-pointer py-2 font-bold">Pourquoi ?</summary>
          <div className="flex flex-col gap-3">{paragraphs(why)}</div>
        </details>
      )}
      {goal && (
        <p className="rounded-2xl border-[3px] border-ink bg-sky p-3 text-lg font-semibold leading-snug">
          <strong className="block font-display">C’est acquis quand</strong>
          {t(goal)}
        </p>
      )}
      {!playing && <MotsDeLaPage texts={[...body, ...(stages ?? []).map((st) => st.text), ...(why ?? []), goal ?? '']} />}
      {!playing && !!count?.length && <p className="font-display text-xl font-semibold">{lastAndBest(count)}</p>}
      {seconds !== undefined && !playing && (
        <button type="button" className="btn-pop w-full" onClick={play}>
          <PlayIcon />
          Jouer pendant {duration(seconds)}
        </button>
      )}
      {count && <MutedNotice />}
      {seconds !== undefined && left !== 0 && !count && (
        <div className="flex flex-col gap-3">
          <TempoControl />
          <label className="flex items-center gap-3 font-semibold">
            <input type="checkbox" className="size-6 accent-[var(--color-ink)]" checked={withClick} onChange={(e) => setSound('click', e.target.checked)} />
            Métronome : un clic à chaque battement
          </label>
          {playable && (
            <label className="flex items-center gap-3 font-semibold">
              <input type="checkbox" className="size-6 accent-[var(--color-ink)]" checked={backing} onChange={(e) => setSound('backing', e.target.checked)} />
              L’application joue avec moi
            </label>
          )}
          {left === null && <ListenButton label="Écouter le métronome" playing={clicking} onPlay={startClick} onStop={() => transport.stop()} />}
          <MutedNotice />
        </div>
      )}
      {playing && (
        <details className="font-semibold">
          <summary className="min-h-11 cursor-pointer py-2 font-bold">Revoir les consignes</summary>
          <div className="flex flex-col gap-3">
            {instructions}
            {stages && paragraphs(stages.map((st, i) => `${i + 1}. ${st.title} : ${st.text}`))}
            {why && paragraphs(why)}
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
              <p role="timer" className="font-display text-4xl font-bold leading-none tabular-nums">
                {ready ? (
                  clock(left)
                ) : (
                  <>
                    <span className="block whitespace-nowrap text-sm font-semibold leading-tight">Prépare-toi</span>
                    {clicking ? Math.floor(Math.max(0, t2.slot) / 2) + 1 : silentCount}
                  </>
                )}
              </p>
              <button ref={pauseButton} type="button" className="btn-soft flex-1" onClick={paused ? play : pause}>
                {paused ? 'Reprendre' : 'Pause'}
              </button>
            </div>
          )}
          <p role="status" className={left === 0 ? 'text-center font-display text-2xl font-bold' : 'sr-only'}>
            {left === 0 ? 'Temps écoulé' : ''}
          </p>
          {!active && (count ? (
            left === 0 ? (
              <CountEntry
                previous={count}
                onSave={(n) => (onJudge ? onJudge(scoreIsGood(count, n), seconds, n) : onDone?.(n))}
                onSkip={() => (onDone ? onDone() : setLeft(null))}
              />
            ) : (
              onDone && (
                <button type="button" className="btn-soft w-full" onClick={() => onDone()}>
                  Continuer sans compter
                </button>
              )
            )
          ) : onJudge ? (
            <div className="flex gap-3">
              <button type="button" className="btn-soft flex-auto whitespace-nowrap !px-2" onClick={() => onJudge(false, seconds - left)}>
                À retravailler
              </button>
              <button type="button" className="btn-soft flex-auto whitespace-nowrap !bg-mint !px-2" onClick={() => onJudge(true, seconds - left)}>
                C’est acquis
              </button>
            </div>
          ) : (
            <button type="button" className="btn-soft w-full" onClick={() => onDone?.()}>
              J’ai essayé, on continue
            </button>
          ))}
        </div>
      ) : onJudge && !onDone ? null : onJudge ? (
        <button type="button" className="btn-soft mt-2 w-full" onClick={() => onDone?.()}>
          Passer cet exercice
        </button>
      ) : (
        <button type="button" className={`${seconds === undefined ? 'btn-pop' : 'btn-soft'} mt-2 w-full`} onClick={() => onDone?.()}>
          {seconds !== undefined ? 'Continuer sans jouer' : 'J’ai essayé, on continue'}
        </button>
      )}
    </section>
  )
}
