import { PageHead } from '../../components/PageHead'
import { levelInfo } from '../../engine/level'
import { practiceDays, streak, totalMinutes } from '../../engine/stats'
import { useAppState } from '../../state/AppState'

export function Progres() {
  const { data } = useAppState()
  const { profile, sessions } = data
  const lvl = levelInfo(profile.xp)
  const stats: [string, string, string][] = [
    ['Niveau', `${lvl.level}, ${lvl.title}`, 'var(--color-sun)'],
    ['Expérience', `${profile.xp} XP`, 'var(--color-bubble)'],
    ['Leçons terminées', String(profile.completedLessons.length), 'var(--color-sky)'],
    ['Série en cours', `${streak(sessions)} j`, 'var(--color-mint)'],
    ['Jours de pratique', String(practiceDays(sessions)), 'var(--color-sun)'],
    ['Temps de pratique', `${totalMinutes(sessions)} min`, 'var(--color-bubble)'],
  ]
  const recent = [...sessions].reverse().slice(0, 10)

  return (
    <div className="flex flex-col gap-8">
      <PageHead title="Mes progrès" say="Ton parcours, ta régularité et ce qu’il te reste à consolider." />

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([label, value, color]) => (
          <div key={label} className="sticker p-3" style={{ background: color }}>
            <dt className="text-sm font-bold">{label}</dt>
            <dd className="font-display text-2xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="sticker p-4">
        <h2 className="text-2xl">Accords</h2>
        <p className="mt-1 font-semibold text-mute">
          Tu verras ici les accords maîtrisés et ceux à réviser, une fois les premiers accords appris.
        </p>
      </section>

      <section className="sticker p-4">
        <h2 className="text-2xl">Historique des sessions</h2>
        {recent.length === 0 ? (
          <p className="mt-1 font-semibold text-mute">Aucune session pour l’instant.</p>
        ) : (
          <ul className="mt-3 divide-y-2 divide-ink/15">
            {recent.map((s, i) => (
              <li key={i} className="flex justify-between py-2 font-semibold">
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
