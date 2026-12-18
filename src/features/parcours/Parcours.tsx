import { openStringName } from '../../content/notes'
import { UNIVERSES, universeProgress } from '../../content/universes'
import { useAppState } from '../../state/AppState'

export function Parcours() {
  const { data } = useAppState()
  return (
    <div>
      <h1 className="text-4xl">Mon parcours</h1>
      <p className="mt-2 text-lg text-mute">
        Six univers, du plus simple au plus avancé. Chaque nouvelle notion s’appuie sur la précédente.
      </p>
      <ol className="mt-8 flex flex-col gap-8">
        {UNIVERSES.map((u) => {
          const p = Math.round(universeProgress(u, data.profile.completedLessons) * 100)
          const ready = u.lessonIds.length > 0
          return (
            <li key={u.id} className="grid grid-cols-[2rem_1fr] gap-x-4">
              <span className="font-display text-3xl font-bold leading-none text-brass" aria-hidden="true">
                {u.order}
              </span>
              <div>
                <h2 className="text-2xl">{u.title}</h2>
                <p className="mt-1 text-mute">{u.summary}</p>
                <p className="mt-2 text-sm text-mute">
                  Corde de {openStringName(u.string, data.settings.notation)} ·{' '}
                  {ready ? `${u.lessonIds.length} leçons, ${p} % terminé` : 'Leçons en préparation'}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
