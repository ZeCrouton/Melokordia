import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PracticeStep } from '../../components/exercises/PracticeStep'
import { PlayIcon } from '../../components/icons'
import { Mascot } from '../../components/Mascot'
import { NewBadges, PlayerBar } from '../../components/player'
import { withNotes } from '../../content/notes'
import { UNIVERSES } from '../../content/universes'
import type { Badge } from '../../engine/badges'
import { nextLesson } from '../../engine/curriculum'
import { applyDrillResult } from '../../engine/progress'
import { dayKey, duration } from '../../engine/stats'
import { buildSession, delayOf, minutesOf } from '../../engine/travail'
import type { PlannedDrill } from '../../engine/travail'
import { useAppState } from '../../state/AppState'

const BACK: Record<number, string> = { 1: 'demain', 3: 'dans 3 jours', 7: 'dans une semaine', 14: 'dans deux semaines' }

function SeancePlayer({ plan, title, module }: { plan: PlannedDrill[]; title: string; module: boolean }) {
  const { data, replaceAll } = useAppState()
  const { notation, leftHanded, mode } = data.settings
  const t = (s: string) => withNotes(s, notation)
  const [idx, setIdx] = useState(-1)
  /** Les séances d'avant : celle-ci s'y ajoute en une seule ligne, mise à jour après chaque exercice. */
  const [before] = useState(data.sessions)
  const [today] = useState(() => dayKey())
  const [played, setPlayed] = useState(0)
  const [done, setDone] = useState<{ title: string; back: number }[]>([])
  const [badges, setBadges] = useState<Badge[]>([])
  const heading = useRef<HTMLElement | null>(null)
  useEffect(() => {
    heading.current?.focus()
  }, [idx])
  const setHeading = (el: HTMLElement | null) => {
    heading.current = el
  }

  if (idx < 0) {
    return (
      <div className="flex flex-col gap-6">
        <Link to="/" className="btn-soft self-start !min-h-11 px-4 text-base">
          Retour à l’accueil
        </Link>
        <section className="sticker flex flex-col gap-4 p-5">
          <h1 ref={setHeading} tabIndex={-1} className="text-3xl outline-none">
            {title}
          </h1>
          <p className="text-lg font-semibold leading-snug">
            {minutesOf(plan) > 1 ? `Environ ${minutesOf(plan)} minutes` : 'Environ une minute'}, guitare en main. Accorde-la avant de commencer.
          </p>
          <ol className="flex flex-col gap-3">
            {plan.map((p, i) => (
              <li key={p.drill.id} className="rounded-2xl border-[3px] border-ink bg-white p-3">
                {p.part !== plan[i - 1]?.part && <p className="text-sm font-bold text-mute">{p.part}</p>}
                <p className="flex justify-between gap-3 font-display text-lg font-semibold">
                  <span>{t(p.drill.title)}</span>
                  <span className="shrink-0">{duration(p.drill.seconds)}</span>
                </p>
                <p className="text-sm font-semibold text-mute">{p.reason}</p>
              </li>
            ))}
          </ol>
          <p className="font-semibold text-mute">Après chaque exercice, c’est toi qui juges : l’application n’entend pas ta guitare. Ce qui est à retravailler revient dès demain, ce qui est acquis revient de plus en plus tard.</p>
          <button type="button" className="btn-pop w-full" onClick={() => setIdx(0)}>
            <PlayIcon />
            Commencer
          </button>
        </section>
      </div>
    )
  }

  if (idx >= plan.length) {
    const next = nextLesson(data.profile.completedLessons, mode)
    const minutes = Math.max(1, Math.round(played / 60))
    return (
      <div className="flex flex-col items-center gap-6 text-center">
        <Mascot size={170} mood="cheer" decorative />
        <h1 ref={setHeading} tabIndex={-1} className="text-4xl outline-none">
          Séance terminée
        </h1>
        <p className="text-xl font-semibold">{done.length ? `${minutes} minute${minutes > 1 ? 's' : ''} de travail, comptée${minutes > 1 ? 's' : ''} dans ton objectif du jour.` : 'Aucun exercice joué cette fois. Ils t’attendront à la prochaine séance.'}</p>
        {done.length > 0 && (
          <section className="sticker w-full p-4 text-left" aria-labelledby="retour-titre">
            <h2 id="retour-titre" className="text-2xl">
              Quand les revoir
            </h2>
            <ul className="mt-2 flex flex-col gap-2">
              {done.map((d, i) => (
                <li key={i} className="flex justify-between gap-3 font-semibold">
                  <span>{t(d.title)}</span>
                  <span className="shrink-0 font-bold">{BACK[d.back]}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <NewBadges badges={badges} />
        <div className="flex w-full flex-col gap-4">
          {next && (
            <Link to={`/lecon/${next.id}`} className="btn-pop w-full">
              Leçon suivante
            </Link>
          )}
          <Link to={module ? '/parcours' : '/'} className={next ? 'btn-soft w-full' : 'btn-pop w-full'}>
            {module ? 'Retour au parcours' : 'Retour à l’accueil'}
          </Link>
        </div>
      </div>
    )
  }

  const { part, drill } = plan[idx]
  const answer = (ok: boolean, seconds: number) => {
    const total = played + seconds
    const out = applyDrillResult(data, before, drill.id, ok, Math.max(1, Math.round(total / 60)), today)
    replaceAll(out.data)
    setPlayed(total)
    setBadges([...badges, ...out.badges])
    setDone([...done, { title: drill.title, back: delayOf(out.data.profile.travail[drill.id].level) }])
    setIdx(idx + 1)
  }

  return (
    <div className="flex flex-col gap-6">
      <PlayerBar to="/" quit="Quitter la séance" label="Avancement de la séance" idx={idx} total={plan.length} />
      <PracticeStep
        key={idx}
        tag={part}
        title={drill.title}
        body={drill.body}
        goal={drill.goal}
        illustration={drill.illustration}
        seconds={drill.seconds}
        click={drill.click}
        notation={notation}
        leftHanded={leftHanded}
        headingRef={setHeading}
        onDone={() => setIdx(idx + 1)}
        onJudge={answer}
      />
    </div>
  )
}

/** La séance du jour, ou celle d'un module. Le programme est fixé à l'ouverture : il ne change pas pendant qu'on joue. */
function Planned({ univers }: { univers?: string }) {
  const { data } = useAppState()
  const [plan] = useState(() => buildSession(data, dayKey(), univers))
  const module = UNIVERSES.find((u) => u.id === univers)
  if (!plan.length) return <Navigate to="/" replace />
  return <SeancePlayer plan={plan} module={!!module} title={module ? `Consolider le module « ${module.title} »` : 'Ta séance de travail'} />
}

export function Seance() {
  const { univers } = useParams()
  const { data } = useAppState()
  const module = UNIVERSES.find((u) => u.id === univers)
  // Un module se consolide une fois terminé.
  if (univers && !module?.lessonIds.every((id) => data.profile.completedLessons.includes(id))) return <Navigate to="/seance" replace />
  return (
    <main className="mx-auto min-h-dvh w-full max-w-xl px-5 py-6">
      <Planned key={univers ?? 'jour'} univers={univers} />
    </main>
  )
}
