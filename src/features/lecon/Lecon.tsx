import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ExerciseView } from '../../components/exercises/ExerciseView'
import { CloseIcon, StarIcon } from '../../components/icons'
import { Mascot } from '../../components/Mascot'
import { Picture } from '../../components/Picture'
import { PracticeStep } from '../../components/exercises/PracticeStep'
import type { ChordId } from '../../content/chords'
import type { Lesson } from '../../content/types'
import { withNotes } from '../../content/notes'
import { lessonById } from '../../content/lessons'
import { isUnlocked, nextLesson } from '../../engine/curriculum'
import { levelInfo } from '../../engine/level'
import { applyLessonResult } from '../../engine/progress'
import { dayKey } from '../../engine/stats'
import { useAppState } from '../../state/AppState'

interface Summary {
  xpGained: number
  score: number
  firstCompletion: boolean
  levelUp: number | null
  nextId: string | null
  badges: { id: string; title: string; how: string }[]
}

function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const { data, replaceAll } = useAppState()
  const notation = data.settings.notation
  const t = (s: string) => withNotes(s, notation)
  const [idx, setIdx] = useState(0)
  const [fails, setFails] = useState<number[]>([])
  const [chordsOk, setChordsOk] = useState<ChordId[]>([])
  const [summary, setSummary] = useState<Summary | null>(null)
  const startedAt = useRef(Date.now())
  const heading = useRef<HTMLElement | null>(null)

  const total = lesson.steps.length
  const step = lesson.steps[idx]

  // À chaque nouvelle étape, le focus revient en haut pour les lecteurs d'écran et le clavier.
  useEffect(() => {
    heading.current?.focus()
  }, [idx, summary])

  const finish = (allFails: number[], okChords: ChordId[]) => {
    const minutes = Math.min(20, Math.max(1, Math.round((Date.now() - startedAt.current) / 60000)))
    const before = levelInfo(data.profile.xp).level
    const out = applyLessonResult(data, lesson.id, allFails, minutes, dayKey(), okChords)
    replaceAll(out.data)
    const after = levelInfo(out.data.profile.xp).level
    setSummary({
      xpGained: out.xpGained,
      score: out.score,
      firstCompletion: out.firstCompletion,
      levelUp: after > before ? after : null,
      nextId: nextLesson(out.data.profile.completedLessons)?.id ?? null,
      badges: out.badges,
    })
  }

  const advance = (newFails: number[], okChords: ChordId[] = chordsOk) => {
    if (idx + 1 >= total) finish(newFails, okChords)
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
        <div className="sticker flex w-full items-center justify-center gap-3 bg-sun p-4">
          <StarIcon />
          <p className="font-display text-3xl font-bold">+{summary.xpGained} XP</p>
        </div>
        {!summary.firstCompletion && (
          <p className="font-semibold text-mute">Leçon déjà validée : l’XP n’est attribué qu’à la première réussite.</p>
        )}
        {summary.badges.length > 0 && (
          <section className="sticker w-full bg-mint p-4 text-left" aria-label="Badges obtenus">
            <h2 className="font-display text-2xl">{summary.badges.length > 1 ? 'Nouveaux badges' : 'Nouveau badge'}</h2>
            <ul className="mt-2 flex flex-col gap-2">
              {summary.badges.map((b) => (
                <li key={b.id}>
                  <p className="font-display text-xl font-semibold">{b.title}</p>
                  <p className="font-semibold">{b.how}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        {summary.levelUp && (
          <p className="sticker w-full bg-bubble p-3 font-display text-2xl font-semibold">Niveau {summary.levelUp} atteint</p>
        )}
        <div className="flex w-full flex-col gap-4">
          {summary.nextId && (
            <Link to={`/lecon/${summary.nextId}`} replace className="btn-pop w-full">
              Leçon suivante
            </Link>
          )}
          <Link to="/parcours" className={summary.nextId ? 'btn-soft w-full' : 'btn-pop w-full'}>
            Retour au parcours
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link to="/parcours" className="btn-soft size-12 shrink-0 !min-h-12 !p-0" aria-label="Quitter la leçon">
          <CloseIcon />
        </Link>
        <div
          className="h-6 flex-1 overflow-hidden rounded-full border-[3px] border-ink bg-paper"
          role="progressbar"
          aria-label="Avancement de la leçon"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={idx}
        >
          <div className="h-full bg-mint" style={{ width: `${(idx / total) * 100}%`, borderRight: idx > 0 ? '3px solid var(--color-ink)' : undefined }} />
        </div>
        <p className="w-14 text-right font-display text-lg font-semibold" aria-live="polite">
          {idx + 1}/{total}
        </p>
      </div>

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
          onDone={() => advance(fails)}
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
  if (!lesson || !isUnlocked(lesson.id, data.profile.completedLessons)) return <Navigate to="/parcours" replace />
  return (
    <main className="mx-auto min-h-dvh w-full max-w-xl px-5 py-6">
      <LessonPlayer key={lesson.id} lesson={lesson} />
    </main>
  )
}
