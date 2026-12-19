import { PageHead } from '../../components/PageHead'
import { BASE_CHORDS, CHORDS, chordName } from '../../content/chords'
import { BADGES, isMastered } from '../../engine/badges'
import { levelInfo } from '../../engine/level'
import { practiceDays, streak, totalMinutes } from '../../engine/stats'
import { useAppState } from '../../state/AppState'

export function Progres() {
  const { data } = useAppState()
  const { profile, sessions } = data
  const lvl = levelInfo(profile.xp)
  const stats: [string, string, string][] = [
    ['Leçons terminées', String(profile.completedLessons.length), 'var(--color-sky)'],
    ['Série en cours', `${streak(sessions)} j`, 'var(--color-mint)'],
    ['Jours de pratique', String(practiceDays(sessions)), 'var(--color-sun)'],
    ['Temps de pratique', `${totalMinutes(sessions)} min`, 'var(--color-bubble)'],
  ]
  const { notation } = data.settings
  const recent = [...sessions].reverse().slice(0, 10)

  return (
    <div className="flex flex-col gap-8">
      <PageHead title="Mes progrès" say="Ton parcours, ta régularité et ce qu’il te reste à consolider." />

      {/* Sans parcours, il n'y a pas d'XP à gagner : le niveau n'aurait pas de sens. */}
      {data.settings.mode !== 'libre' && (
        <div className="tile flex items-center gap-4 p-4">
          <span className="sticker-text grid size-16 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-grape font-display text-4xl font-bold shadow-[0_3px_0_var(--color-ink)]">
            {lvl.level}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl font-semibold">
              Niveau {lvl.level} : {lvl.title}
            </p>
            <div
              className="mt-2 h-5 overflow-hidden rounded-full border-[3px] border-ink bg-lilac"
              role="progressbar"
              aria-label="Progression vers le niveau suivant"
              aria-valuemin={0}
              aria-valuemax={lvl.xpForLevel}
              aria-valuenow={lvl.xpIntoLevel}
            >
              <div
                className="h-full bg-sun"
                style={{ width: `${Math.max(0, lvl.ratio) * 100}%`, borderRight: lvl.ratio > 0 ? '3px solid var(--color-ink)' : undefined }}
              />
            </div>
            <p className="mt-1 text-sm font-semibold text-mute">
              {lvl.xpIntoLevel} sur {lvl.xpForLevel} XP pour le niveau suivant
            </p>
          </div>
        </div>
      )}

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([label, value, color]) => (
          <div key={label} className="tile p-3" style={{ background: color }}>
            <dt className="text-sm font-bold">{label}</dt>
            <dd className="font-display text-2xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="sticker p-4">
        <h2 className="text-2xl">Accords</h2>
        <p className="mt-1 font-semibold text-mute">
          Un accord est maîtrisé quand tu l’as placé sans erreur lors de deux jours différents.
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {CHORDS.filter((c) => BASE_CHORDS.includes(c.id) || profile.chordDays[c.id]?.length).map((c) => {
            const days = profile.chordDays[c.id]?.length ?? 0
            const state = isMastered(data, c.id) ? 'Maîtrisé' : days === 1 ? 'Un jour sur deux' : 'À travailler'
            return (
              <li key={c.id} className={`tile p-2 ${days >= 2 ? 'bg-mint' : ''}`}>
                <p className="font-display text-lg font-semibold">{chordName(c, notation)}</p>
                <p className="text-sm font-bold">{state}</p>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="sticker p-4" aria-labelledby="badges-titre">
        <h2 id="badges-titre" className="text-2xl">Badges</h2>
        <p className="mt-1 font-semibold text-mute">
          {profile.badges.length} sur {BADGES.length}. Chaque badge récompense quelque chose que tu sais faire.
        </p>
        <ul className="mt-3 flex flex-col gap-2">
          {BADGES.map((b) => {
            const got = profile.badges.includes(b.id)
            return (
              <li key={b.id} className={`flex flex-col rounded-xl border-[3px] border-ink px-3 py-2 ${got ? 'bg-sun' : 'bg-paper'}`}>
                <span className="font-display text-lg font-semibold">
                  {b.title}
                  <span className="sr-only">{got ? ' : obtenu' : ' : pas encore obtenu'}</span>
                </span>
                <span className="text-sm font-semibold">{got ? 'Obtenu. ' : ''}{b.how}</span>
              </li>
            )
          })}
        </ul>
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
