import { Link } from 'react-router-dom'
import { CheckIcon, LockIcon, PlayIcon } from '../../components/icons'
import { PageHead } from '../../components/PageHead'
import { withNotes } from '../../content/notes'
import { UniverseCard } from '../../components/UniverseCard'
import { lessonById } from '../../content/lessons'
import type { Mode } from '../../content/modes'
import { UNIVERSES } from '../../content/universes'
import type { Universe } from '../../content/universes'
import { isUnlocked, pathOf } from '../../engine/curriculum'
import { useAppState } from '../../state/AppState'

/** Ce que dit la page selon le mode. */
const SAY: Record<Mode, string> = {
  debutant: 'Six modules à suivre dans l’ordre, des bases jusqu’à ton premier solo.',
  perfectionnement: 'Ton parcours commence aux changements d’accords. Les bases sont en dessous, ouvertes pour réviser un point précis.',
  libre: 'Toutes les leçons sont ouvertes : prends celle dont tu as besoin, dans l’ordre que tu veux.',
}

export function Parcours() {
  const { data } = useAppState()
  const done = data.profile.completedLessons
  const mode = data.settings.mode ?? 'debutant'
  const onPath = new Set(pathOf(mode).map((l) => l.id))
  const main = mode === 'libre' ? UNIVERSES : UNIVERSES.filter((u) => u.lessonIds.some((id) => onPath.has(id)))
  const review = UNIVERSES.filter((u) => !main.includes(u))

  const list = (universes: Universe[]) => (
    <ol className="flex flex-col gap-8">
      {universes.map((u) => (
        <li key={u.id} className="flex flex-col gap-3">
          <UniverseCard u={u} settings={data.settings} completed={done} />
          {u.lessonIds.length > 0 && (
            <ul className="ml-4 flex flex-col gap-3 border-l-[3px] border-dashed border-ink/40 pl-4">
              {u.lessonIds.map((id) => {
                const lesson = lessonById(id)
                if (!lesson) return null
                const finished = done.includes(id)
                const open = isUnlocked(id, done, data.settings.mode)
                const stat = data.profile.lessonStats[id]
                if (!open)
                  return (
                    <li key={id} className="flex items-center gap-3 rounded-2xl border-[3px] border-dashed border-ink/40 p-3 text-mute">
                      <LockIcon />
                      <div>
                        <p className="font-display text-lg font-semibold">{withNotes(lesson.title, data.settings.notation)}</p>
                        <p className="text-sm font-semibold">Termine la leçon précédente pour l’ouvrir.</p>
                      </div>
                    </li>
                  )
                return (
                  <li key={id}>
                    <Link to={`/lecon/${id}`} className={`${finished || !onPath.has(id) ? 'btn-soft' : 'btn-pop'} w-full justify-start gap-3 px-4 text-left`}>
                      {finished ? <CheckIcon /> : <PlayIcon />}
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg leading-tight">{withNotes(lesson.title, data.settings.notation)}</span>
                        <span className="block text-sm font-semibold">
                          {finished ? `Terminée, meilleur score ${Math.round((stat?.bestScore ?? 0) * 100)} %. Refaire` : `${lesson.minutes} min`}
                        </span>
                      </span>
                    </Link>
                  </li>
                )
              })}
              {u.lessonIds.every((id) => done.includes(id)) && (
                <li>
                  <Link to={`/seance/${u.id}`} className="btn-soft w-full bg-mint">
                    Réviser ce module
                  </Link>
                </li>
              )}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )

  return (
    <div className="flex flex-col gap-8">
      <PageHead title={mode === 'libre' ? 'Les leçons' : 'Mon parcours'} say={SAY[mode]} />
      {list(main)}
      {review.length > 0 && (
        <section aria-labelledby="reviser-titre" className="flex flex-col gap-6">
          <h2 id="reviser-titre" className="text-3xl">
            Réviser les bases
          </h2>
          {list(review)}
        </section>
      )}
    </div>
  )
}
