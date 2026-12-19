import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CalendarIcon, FlameIcon, PlayIcon, StarIcon } from '../../components/icons'
import { MascotSays } from '../../components/Mascot'
import { UniverseCard } from '../../components/UniverseCard'
import { lessonById } from '../../content/lessons'
import { FINGERS, withNotes } from '../../content/notes'
import { UNIVERSES } from '../../content/universes'
import { nextLesson } from '../../engine/curriculum'
import { levelInfo } from '../../engine/level'
import { dayKey, minutesOn, practiceDays, streak } from '../../engine/stats'
import { useAppState } from '../../state/AppState'

function greeting(date = new Date()) {
  const h = date.getHours()
  if (h < 5 || h >= 18) return 'Bonsoir'
  if (h < 12) return 'Bonjour'
  return 'Salut'
}

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`

function Stat({ icon, value, label, color }: { icon: ReactNode; value: string; label: string; color: string }) {
  return (
    <div className="sticker flex flex-col items-center px-2 py-3 text-center" style={{ background: color }}>
      {icon}
      <dd className="mt-1 font-display text-xl font-bold leading-tight">{value}</dd>
      <dt className="text-sm font-bold">{label}</dt>
    </div>
  )
}

export function Dashboard() {
  const { data } = useAppState()
  const { profile, sessions, settings } = data
  const lvl = levelInfo(profile.xp)
  const today = minutesOn(sessions, dayKey())
  const goal = settings.dailyGoalMin
  const goalRatio = Math.min(1, today / goal)
  const next = nextLesson(profile.completedLessons)
  const last = lessonById(profile.lastLessonId ?? undefined)

  return (
    <div className="flex flex-col gap-10">
      <section aria-labelledby="titre-accueil" className="flex flex-col gap-6">
        <MascotSays size={124}>
          <h1 id="titre-accueil" className="text-3xl">
            {greeting()}
          </h1>
          <p className="mt-1 text-lg font-semibold leading-snug">Quelques minutes de pratique régulière valent mieux qu’une longue séance.</p>
        </MascotSays>

        <div className="sticker flex items-center gap-4 p-4">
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

        <Link to={next ? `/lecon/${next.id}` : '/parcours'} className="btn-pop sm:self-start">
          <PlayIcon />
          Continuer mon apprentissage
        </Link>
        {next ? (
          <p className="-mt-2 font-semibold text-mute">Prochaine leçon : {withNotes(next.title, data.settings.notation)}</p>
        ) : (
          <p className="-mt-2 font-semibold text-mute">Tu as terminé toutes les leçons disponibles. D’autres arriveront bientôt.</p>
        )}
      </section>

      <section aria-labelledby="titre-jour" className="flex flex-col gap-4">
        <h2 id="titre-jour" className="text-3xl">
          Aujourd’hui
        </h2>
        <div className="sticker p-4">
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
        </div>
        <dl className="grid grid-cols-3 gap-3">
          <Stat icon={<StarIcon />} value={`${profile.xp} XP`} label="Expérience" color="var(--color-sun)" />
          <Stat
            icon={<FlameIcon />}
            value={plural(streak(sessions), 'jour', 'jours')}
            label="Série"
            color="var(--color-bubble)"
          />
          <Stat
            icon={<CalendarIcon />}
            value={plural(practiceDays(sessions), 'jour', 'jours')}
            label="Pratique"
            color="var(--color-sky)"
          />
        </dl>
      </section>

      <section aria-labelledby="titre-cordes" className="flex flex-col gap-4">
        <div>
          <h2 id="titre-cordes" className="text-3xl">
            Ton parcours
          </h2>
          <p className="mt-1 font-semibold text-mute">Six univers, comme les six cordes. On commence par la plus grave.</p>
        </div>
        <ol className="flex flex-col gap-4">
          {UNIVERSES.map((u) => (
            <li key={u.id}>
              <Link to="/parcours" className="card-link">
                <UniverseCard u={u} settings={settings} completed={profile.completedLessons} />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-4 sm:grid-cols-2" aria-label="Dernière leçon et récompenses">
        <div className="sticker p-4" style={{ background: 'var(--color-bubble)' }}>
          <h2 className="text-xl">Dernière leçon</h2>
          <p className="mt-1 font-semibold">
            {last ? withNotes(last.title, data.settings.notation) : 'Aucune pour l’instant.'}
          </p>
        </div>
        <div className="sticker p-4" style={{ background: 'var(--color-sky)' }}>
          <h2 className="text-xl">Récompenses</h2>
          <p className="mt-1 font-semibold">Pas encore de badge. Ils arrivent bientôt, et se gagneront en progressant.</p>
        </div>
      </section>

      <section aria-labelledby="titre-doigts" className="sticker p-4">
        <h2 id="titre-doigts" className="text-2xl">
          Un doigt, une couleur
        </h2>
        <p className="mt-1 font-semibold text-mute">Main gauche : chaque doigt garde sa couleur partout dans l’appli.</p>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {FINGERS.map((f) => (
            <li key={f.n} className="flex items-center gap-2 font-bold">
              <span
                className="grid size-11 place-items-center rounded-full border-[3px] border-ink font-display text-xl font-bold shadow-[0_3px_0_var(--color-ink)]"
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
