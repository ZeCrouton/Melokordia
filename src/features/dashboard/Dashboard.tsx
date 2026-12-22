import { Link } from 'react-router-dom'
import { FlameIcon, PlayIcon } from '../../components/icons'
import { Metronome } from '../../components/audio/Metronome'
import { MascotSays } from '../../components/Mascot'
import { withNotes } from '../../content/notes'
import { modeInfo } from '../../content/modes'
import { nextLesson } from '../../engine/curriculum'
import { dayKey, minutesOn, streak } from '../../engine/stats'
import { buildSession, minutesOf } from '../../engine/travail'
import { useAppState } from '../../state/AppState'

function greeting(date = new Date()) {
  const h = date.getHours()
  if (h < 5 || h >= 18) return 'Bonsoir'
  if (h < 12) return 'Bonjour'
  return 'Salut'
}

export function Dashboard() {
  const { data } = useAppState()
  const { profile, sessions, settings } = data
  const today = minutesOn(sessions, dayKey())
  const goal = settings.dailyGoalMin
  const goalRatio = Math.min(1, today / goal)
  const next = nextLesson(profile.completedLessons, settings.mode)
  const libre = settings.mode === 'libre'
  const plan = buildSession(data, dayKey())
  const days = streak(sessions)

  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="titre-accueil" className="flex flex-col gap-6">
        <MascotSays size={124}>
          <h1 id="titre-accueil" className="text-3xl">
            {greeting()}
          </h1>
          <p className="mt-1 text-lg font-semibold leading-snug">Quelques minutes de pratique régulière valent mieux qu’une longue séance.</p>
        </MascotSays>

        <p className="-mt-4 flex flex-wrap items-center gap-x-3 font-semibold">
          Mode {modeInfo(settings.mode).title}
          <Link to="/mode" className="inline-flex min-h-11 items-center font-bold underline">
            Changer de mode
          </Link>
        </p>

        {libre ? (
          <>
            <Link to="/exercices" className="btn-pop sm:self-start">
              <PlayIcon />
              Choisir un exercice
            </Link>
            <Link to="/parcours" className="btn-soft sm:self-start">
              Consulter les leçons
            </Link>
          </>
        ) : (
          <>
            <Link to={next ? `/lecon/${next.id}` : '/parcours'} className="btn-pop sm:self-start">
              <PlayIcon />
              Continuer mon apprentissage
            </Link>
            {next ? (
              <p className="-mt-2 font-semibold text-mute">Prochaine leçon : {withNotes(next.title, data.settings.notation)}</p>
            ) : (
              <p className="-mt-2 font-semibold text-mute">Tu as terminé toutes les leçons disponibles. D’autres arriveront bientôt.</p>
            )}
          </>
        )}
      </section>

      <section aria-labelledby="titre-jour" className="flex flex-col gap-4">
        <h2 id="titre-jour" className="text-3xl">
          Aujourd’hui
        </h2>
        {plan.length > 0 && (
          <Link to="/seance" className="card-link">
            <div className="sticker flex items-center gap-4 bg-mint p-4">
              <div className="min-w-0 flex-1">
                <h3 className="text-2xl">Ta séance de travail</h3>
                <p className="mt-1 font-semibold">{minutesOf(plan) > 1 ? `Environ ${minutesOf(plan)} minutes` : 'Une minute'}, guitare en main, pour consolider ce que tu sais jouer.</p>
              </div>
              <PlayIcon />
            </div>
          </Link>
        )}
        <Link to="/accordeur" className="btn-soft sm:self-start">
          Accorder ma guitare
        </Link>
        <div className="tile p-4">
          <p className="font-display text-lg font-semibold">Objectif du jour</p>
          <div
            className="mt-2 h-6 overflow-hidden rounded-full border-[3px] border-ink bg-lilac"
            role="progressbar"
            aria-label="Objectif quotidien"
            aria-valuemin={0}
            aria-valuemax={goal}
            aria-valuenow={Math.min(today, goal)}
          >
            <div
              className="h-full bg-mint"
              style={{ width: `${goalRatio * 100}%`, borderRight: goalRatio > 0 ? '3px solid var(--color-ink)' : undefined }}
            />
          </div>
          <p className="mt-1 font-semibold">
            {today} sur {goal} minutes de pratique
          </p>
          {days > 0 && (
            <p className="mt-2 flex items-center gap-2 font-semibold">
              <FlameIcon />
              {days > 1 ? `${days} jours de pratique d’affilée` : 'Premier jour de ta série'}
            </p>
          )}
        </div>
      </section>

      {libre && <Metronome />}
    </div>
  )
}
