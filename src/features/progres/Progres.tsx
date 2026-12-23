import { PageHead } from '../../components/PageHead'
import { BASE_CHORDS, chordById, CHORDS, chordName } from '../../content/chords'
import type { ChordId } from '../../content/chords'
import { BADGES, isMastered } from '../../engine/badges'
import { levelInfo } from '../../engine/level'
import { bestOf, lastAndBest } from '../../engine/scores'
import { practiceDays, streak, totalMinutes } from '../../engine/stats'
import { useAppState } from '../../state/AppState'

export function Progres() {
  const { data } = useAppState()
  const { profile, sessions } = data
  const lvl = levelInfo(profile.xp)
  const stats: [string, string, string][] = [
    ['Leçons terminées', String(profile.completedLessons.length), 'var(--color-sky)'],
    ['Jours d’affilée', String(streak(sessions)), 'var(--color-mint)'],
    ['Jours de pratique', String(practiceDays(sessions)), 'var(--color-sun)'],
    ['Temps de pratique', `${totalMinutes(sessions)} min`, 'var(--color-bubble)'],
  ]
  const { notation } = data.settings
  const counted = Object.entries(profile.scores).filter(([key, s]) => s.length && key.split('-').every((id) => CHORDS.some((c) => c.id === id)))
  const recent = [...sessions].reverse().slice(0, 10)

  return (
    <div className="flex flex-col gap-8">
      <PageHead title="Mes progrès" say="Ton parcours, ta régularité et ce qu’il te reste à travailler." />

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
            {lvl.xpIntoLevel} sur {lvl.xpForLevel} points d’expérience (XP) pour le niveau suivant. Tu en gagnes en terminant des leçons et en jouant.
          </p>
        </div>
      </div>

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
          Un accord est maîtrisé quand tu as réussi un exercice qui le contient, guitare en main, lors de deux jours différents : le savoir de tête ne suffit pas, et réussir une seule fois peut être de la chance.
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {CHORDS.filter((c) => BASE_CHORDS.includes(c.id) || profile.chordDays[c.id]?.length || profile.playedDays[c.id]?.length).map((c) => {
            const mastered = isMastered(data, c.id)
            const state = mastered ? 'Maîtrisé' : profile.playedDays[c.id]?.length ? 'Réussi une fois, à refaire un autre jour' : profile.chordDays[c.id]?.length ? 'Connu, à jouer sur ta guitare' : 'À travailler'
            return (
              <li key={c.id} className={`tile p-2 ${mastered ? 'bg-mint' : ''}`}>
                <p className="font-display text-lg font-semibold">{chordName(c, notation)}</p>
                <p className="text-sm font-bold">{state}</p>
              </li>
            )
          })}
        </ul>
      </section>

      {counted.length > 0 && (
        <section className="sticker p-4" aria-labelledby="changements-titre">
          <h2 id="changements-titre" className="text-2xl">Changements en une minute</h2>
          <ul className="mt-3 flex flex-col gap-4">
            {counted.map(([key, scores]) => {
              const best = bestOf(scores)
              const shown = scores.slice(-12)
              return (
                <li key={key} className="flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold leading-tight">{key.split('-').map((id) => chordName(chordById(id as ChordId), notation)).join(' et ')}</p>
                    <p className="font-semibold text-mute">{lastAndBest(scores)}</p>
                  </div>
                  <div className="flex h-14 shrink-0 items-end gap-1" role="img" aria-label={`Du plus ancien au plus récent : ${shown.map((s) => s.n).join(', ')}`}>
                    {shown.map((s, i) => (
                      <span key={i} className={`w-2.5 rounded-t-md border-2 border-ink ${i === shown.length - 1 ? 'bg-sun' : 'bg-lilac-2'}`} style={{ height: `${Math.max(12, (s.n / Math.max(1, best)) * 100)}%` }} />
                    ))}
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}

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
