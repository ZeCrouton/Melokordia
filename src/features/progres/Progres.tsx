import { levelInfo } from '../../engine/level'
import { practiceDays, streak, totalMinutes } from '../../engine/stats'
import { useAppState } from '../../state/AppState'

export function Progres() {
  const { data } = useAppState()
  const { profile, sessions } = data
  const lvl = levelInfo(profile.xp)
  const stats: [string, string][] = [
    ['Niveau', `${lvl.level}, ${lvl.title}`],
    ['Expérience', `${profile.xp} XP`],
    ['Leçons terminées', String(profile.completedLessons.length)],
    ['Série en cours', `${streak(sessions)} j`],
    ['Jours de pratique', String(practiceDays(sessions))],
    ['Temps de pratique', `${totalMinutes(sessions)} min`],
  ]
  const recent = [...sessions].reverse().slice(0, 10)

  return (
    <div className="flex flex-col gap-12">
      <div>
        <h1 className="text-4xl">Mes progrès</h1>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
          {stats.map(([label, value]) => (
            <div key={label}>
              <dt className="text-mute">{label}</dt>
              <dd className="font-display text-2xl font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section>
        <h2 className="text-2xl">Accords</h2>
        <p className="mt-1 text-mute">
          Tu verras ici les accords maîtrisés et ceux à réviser, une fois les premiers accords appris.
        </p>
      </section>

      <section>
        <h2 className="text-2xl">Historique des sessions</h2>
        {recent.length === 0 ? (
          <p className="mt-1 text-mute">Aucune session pour l’instant.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line/70">
            {recent.map((s, i) => (
              <li key={i} className="flex justify-between py-2">
                <span>{s.date}</span>
                <span className="text-mute">
                  {s.minutes} min, {s.xp} XP
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
