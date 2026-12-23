import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { transport } from '../../audio/transport'
import { ExerciseView } from '../../components/exercises/ExerciseView'
import { StarIcon } from '../../components/icons'
import { Mascot } from '../../components/Mascot'
import { NewBadges, PlayerBar } from '../../components/player'
import { Picture } from '../../components/Picture'
import { MotsDeLaPage } from '../../components/Lexique'
import { PracticeStep } from '../../components/exercises/PracticeStep'
import type { ChordId } from '../../content/chords'
import type { Lesson } from '../../content/types'
import { withNotes } from '../../content/notes'
import { lessonById } from '../../content/lessons'
import { isUnlocked, nextLesson } from '../../engine/curriculum'
import { levelInfo } from '../../engine/level'
import { applyLessonResult } from '../../engine/progress'
import { scoresOf } from '../../engine/scores'
import type { Pair } from '../../engine/scores'
import { dayKey } from '../../engine/stats'
import { buildSession, drillsOf, finishedModule, minutesOf } from '../../engine/travail'
import { useAppState } from '../../state/AppState'

type Counted = { pair: Pair; n: number }[]

interface Summary {
  xpGained: number
  score: number
  firstCompletion: boolean
  levelUp: number | null
  nextId: string | null
  badges: { id: string; title: string; how: string }[]
  /** La séance de travail proposée, s'il y a de quoi travailler. */
  work: { to: string; minutes: number; module: boolean } | null
}

function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const { data, replaceAll } = useAppState()
  const notation = data.settings.notation
  const t = (s: string) => withNotes(s, notation)
  const [idx, setIdx] = useState(0)
  const [fails, setFails] = useState<number[]>([])
  const [chordsOk, setChordsOk] = useState<ChordId[]>([])
  const [counted, setCounted] = useState<Counted>([])
  const [summary, setSummary] = useState<Summary | null>(null)
  const startedAt = useRef(Date.now())
  const heading = useRef<HTMLElement | null>(null)

  const total = lesson.steps.length
  const step = lesson.steps[idx]

  // À chaque nouvelle étape, le focus revient en haut pour les lecteurs d'écran et le clavier.
  useEffect(() => {
    heading.current?.focus()
  }, [idx, summary])

  const finish = (allFails: number[], okChords: ChordId[], scores: Counted) => {
    const minutes = Math.min(20, Math.max(1, Math.round((Date.now() - startedAt.current) / 60000)))
    const before = levelInfo(data.profile.xp).level
    const out = applyLessonResult(data, lesson.id, allFails, minutes, dayKey(), okChords, scores)
    replaceAll(out.data)
    const module = finishedModule(lesson.id, out.data.profile.completedLessons)
    const plan = drillsOf(lesson.id).length ? buildSession(out.data, dayKey(), module?.id) : []
    const after = levelInfo(out.data.profile.xp).level
    setSummary({
      xpGained: out.xpGained,
      score: out.score,
      firstCompletion: out.firstCompletion,
      levelUp: after > before ? after : null,
      nextId: nextLesson(out.data.profile.completedLessons, out.data.settings.mode)?.id ?? null,
      badges: out.badges,
      work: plan.length ? { to: module ? `/seance/${module.id}` : '/seance', minutes: minutesOf(plan), module: !!module } : null,
    })
  }

  const advance = (newFails: number[], okChords: ChordId[] = chordsOk, scores: Counted = counted) => {
    transport.stop()
    if (idx + 1 >= total) finish(newFails, okChords, scores)
    else setIdx(idx + 1)
  }

  if (summary) {
    const stars = summary.score >= 0.9 ? 3 : summary.score >= 0.6 ? 2 : 1
    return (
      <div className="flex flex-col items-center gap-6 text-center">
        <Mascot size={170} mood="cheer" decorative />
        <h1 ref={(el) => { heading.current = el }} tabIndex={-1} className="text-4xl outline-none">
          Leçon terminée
        </h1>
        <p className="text-xl font-semibold">{t(lesson.title)}</p>
        <div className="flex gap-2" role="img" aria-label={`${stars} étoile${stars > 1 ? 's' : ''} sur 3`}>
          {[1, 2, 3].map((n) => (
            <span key={n} className={n <= stars ? 'text-sun drop-shadow-[0_3px_0_var(--color-ink)]' : 'text-lilac-2'} style={{ filter: n <= stars ? undefined : 'none' }}>
              <svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z" fill="currentColor" stroke="#1d1347" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </span>
          ))}
        </div>
        <p className="-mt-3 font-semibold text-mute">Les étoiles comptent les questions réussies du premier coup.</p>
        <div className="sticker flex w-full items-center justify-center gap-3 bg-sun p-4">
          <StarIcon />
          <p className="font-display text-3xl font-bold">+{summary.xpGained} XP</p>
        </div>
        {!summary.firstCompletion && (
          <p className="font-semibold text-mute">Leçon déjà terminée une fois : les points d’expérience (XP) se gagnent seulement la première fois.</p>
        )}
        <NewBadges badges={summary.badges} />
        {summary.levelUp && (
          <p className="sticker w-full bg-bubble p-3 font-display text-2xl font-semibold">Niveau {summary.levelUp} atteint</p>
        )}
        <div className="flex w-full flex-col gap-4">
          {summary.work && (
            <>
              <p className="text-lg font-semibold leading-snug">
                {summary.work.module ? 'Tu as terminé ce module. Une séance qui le reprend en entier t’aidera à le garder en main.' : 'Comprendre prend quelques minutes, jouer sans réfléchir demande de répéter. Commence maintenant, pendant que c’est frais.'}
              </p>
              <Link to={summary.work.to} replace className="btn-pop w-full">
                {summary.work.module ? 'Réviser le module' : 'Travailler'} : {summary.work.minutes} min
              </Link>
            </>
          )}
          {summary.nextId && (
            <Link to={`/lecon/${summary.nextId}`} replace className={summary.work ? 'btn-soft w-full' : 'btn-pop w-full'}>
              Leçon suivante
            </Link>
          )}
          <Link to="/parcours" className={summary.nextId || summary.work ? 'btn-soft w-full' : 'btn-pop w-full'}>
            Retour au parcours
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <PlayerBar to="/parcours" quit="Quitter la leçon" label="Avancement de la leçon" idx={idx} total={total} />

      {step.kind === 'practice' ? (
        <PracticeStep
          key={idx}
          title={step.title}
          body={step.body}
          illustration={step.illustration}
          seconds={step.seconds}
          notation={notation}
          leftHanded={data.settings.leftHanded}
          headingRef={(el) => {
            heading.current = el
          }}
          count={step.count && scoresOf(data, step.count)}
          onDone={(n) => {
            // Le chiffre est enregistré avec la leçon, en une seule écriture.
            const scores = step.count && n !== undefined ? [...counted, { pair: step.count, n }] : counted
            setCounted(scores)
            advance(fails, chordsOk, scores)
          }}
        />
      ) : step.kind === 'info' ? (
        <section className="sticker flex flex-col gap-4 p-5">
          <h1 ref={(el) => { heading.current = el }} tabIndex={-1} className="text-3xl outline-none">
            {t(step.title)}
          </h1>
          {step.illustration && <Picture it={step.illustration} notation={notation} leftHanded={data.settings.leftHanded} />}
          {step.body.map((p) => (
            <p key={p} className="text-lg font-semibold leading-snug">
              {t(p)}
            </p>
          ))}
          <MotsDeLaPage key={idx} texts={step.body} />
          <button type="button" className="btn-pop mt-2 w-full" onClick={() => advance(fails)}>
            Suivant
          </button>
        </section>
      ) : (
        <section className="sticker p-5">
          <span ref={(el) => { heading.current = el }} tabIndex={-1} className="sr-only outline-none">
            Exercice
          </span>
          <ExerciseView
            key={idx}
            exercise={step.exercise}
            notation={notation}
            leftHanded={data.settings.leftHanded}
            step={idx}
            onContinue={(f) => {
              const next = [...fails, f]
              // Un accord placé du premier coup compte pour la maîtrise de l'accord.
              const ok = step.exercise.type === 'chord' && f === 0 ? [...chordsOk, step.exercise.chord] : chordsOk
              setFails(next)
              setChordsOk(ok)
              advance(next, ok)
            }}
          />
        </section>
      )}
    </div>
  )
}

export function Lecon() {
  const { id } = useParams()
  const { data } = useAppState()
  const lesson = lessonById(id)
  if (!lesson || !isUnlocked(lesson.id, data.profile.completedLessons, data.settings.mode)) return <Navigate to="/parcours" replace />
  return (
    <main className="mx-auto min-h-dvh w-full max-w-xl px-5 py-6">
      <LessonPlayer key={lesson.id} lesson={lesson} />
    </main>
  )
}
