import { Link } from 'react-router-dom'
import { CheckIcon, LockIcon, PlayIcon } from '../../components/icons'
import { PageHead } from '../../components/PageHead'
import { withNotes } from '../../content/notes'
import { UniverseCard } from '../../components/UniverseCard'
import { lessonById } from '../../content/lessons'
import { UNIVERSES } from '../../content/universes'
import { isUnlocked } from '../../engine/curriculum'
import { useAppState } from '../../state/AppState'

export function Parcours() {
  const { data } = useAppState()
  const done = data.profile.completedLessons
  return (
    <div className="flex flex-col gap-8">
      <PageHead title="Mon parcours" say="Six étapes, des bases jusqu’à une première grille complète." />
      <ol className="flex flex-col gap-8">
        {UNIVERSES.map((u) => (
          <li key={u.id} className="flex flex-col gap-3">
            <UniverseCard u={u} settings={data.settings} completed={done} detailed />
            {u.lessonIds.length > 0 && (
              <ul className="ml-4 flex flex-col gap-3 border-l-[3px] border-dashed border-ink/40 pl-4">
                {u.lessonIds.map((id) => {
                  const lesson = lessonById(id)
                  if (!lesson) return null
                  const finished = done.includes(id)
                  const open = isUnlocked(id, done)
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
                      <Link to={`/lecon/${id}`} className={`${finished ? 'btn-soft' : 'btn-pop'} w-full justify-start gap-3 px-4 text-left`}>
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
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
