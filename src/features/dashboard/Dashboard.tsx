import { Link } from 'react-router-dom'
import { StringsProgress } from '../../components/StringsProgress'
import { FINGERS } from '../../content/notes'
import { levelInfo } from '../../engine/level'
import { dayKey, minutesOn, practiceDays, streak } from '../../engine/stats'
import { useAppState } from '../../state/AppState'

function greeting(date = new Date()) {
  const h = date.getHours()
  if (h < 5 || h >= 18) return 'Bonsoir'
  if (h < 12) return 'Bonjour'
  return 'Bon après-midi'
}

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`

export function Dashboard() {
  const { data } = useAppState()
  const { profile, sessions, settings } = data
  const lvl = levelInfo(profile.xp)
  const today = minutesOn(sessions, dayKey())
  const goal = settings.dailyGoalMin
  const goalRatio = Math.min(1, today / goal)

  return (
    <div className="flex flex-col gap-12">
      <section aria-labelledby="titre-accueil">
        <h1 id="titre-accueil" className="text-4xl md:text-5xl">
          {greeting()}
        </h1>
        <p className="mt-2 text-lg text-mute">
          Niveau {lvl.level} : {lvl.title}. {lvl.xpIntoLevel} sur {lvl.xpForLevel} XP pour le suivant.
        </p>
        <Link
          to="/parcours"
          className="mt-6 inline-flex min-h-14 items-center rounded-2xl bg-ink px-7 font-display text-lg font-bold text-night hover:bg-white"
        >
          Continuer mon apprentissage
        </Link>
      </section>

      <section aria-labelledby="titre-cordes">
        <h2 id="titre-cordes" className="mb-1 text-2xl">
          Ton parcours, corde par corde
        </h2>
        <p className="mb-4 text-mute">Six univers, comme les six cordes. Tu commences par la plus grave.</p>
        <StringsProgress settings={settings} completed={profile.completedLessons} />
      </section>

      <section aria-labelledby="titre-jour">
        <h2 id="titre-jour" className="mb-4 text-2xl">
          Aujourd’hui
        </h2>
        <div
          className="h-3 overflow-hidden rounded-full bg-slate"
          role="progressbar"
          aria-label="Objectif quotidien"
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-valuenow={Math.min(today, goal)}
        >
          <div className="h-full rounded-full bg-brass" style={{ width: `${goalRatio * 100}%` }} />
        </div>
        <p className="mt-2">
          {today} sur {goal} minutes de pratique
        </p>
        <dl className="mt-6 grid grid-cols-3 gap-4">
          <div>
            <dt className="text-mute">Expérience</dt>
            <dd className="font-display text-3xl font-bold">{profile.xp} XP</dd>
          </div>
          <div>
            <dt className="text-mute">Série</dt>
            <dd className="font-display text-3xl font-bold">{plural(streak(sessions), 'jour', 'jours')}</dd>
          </div>
          <div>
            <dt className="text-mute">Pratique</dt>
            <dd className="font-display text-3xl font-bold">{plural(practiceDays(sessions), 'jour', 'jours')}</dd>
          </div>
        </dl>
      </section>

      <section className="grid gap-6 sm:grid-cols-2" aria-label="Dernière leçon et récompenses">
        <div>
          <h2 className="text-xl">Dernière leçon</h2>
          <p className="mt-1 text-mute">
            {profile.lastLessonId ? profile.lastLessonId : 'Aucune pour l’instant. Les premières leçons arrivent bientôt.'}
          </p>
        </div>
        <div>
          <h2 className="text-xl">Récompenses</h2>
          <p className="mt-1 text-mute">Pas encore de badge. Les premiers se gagnent avec les premières leçons.</p>
        </div>
      </section>

      <section aria-labelledby="titre-doigts">
        <h2 id="titre-doigts" className="text-xl">
          Un doigt, une couleur
        </h2>
        <p className="mt-1 text-mute">Main gauche : chaque doigt garde sa couleur dans toute l’application.</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          {FINGERS.map((f) => (
            <li key={f.n} className="flex items-center gap-2">
              <span
                className="grid size-9 place-items-center rounded-full font-display font-bold text-night"
                style={{ background: f.color }}
              >
                {f.n}
              </span>
              {f.name}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
