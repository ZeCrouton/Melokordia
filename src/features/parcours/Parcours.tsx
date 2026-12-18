import { PageHead } from '../../components/PageHead'
import { UniverseCard } from '../../components/UniverseCard'
import { UNIVERSES } from '../../content/universes'
import { useAppState } from '../../state/AppState'

export function Parcours() {
  const { data } = useAppState()
  return (
    <div className="flex flex-col gap-8">
      <PageHead title="Mon parcours" say="Six univers à explorer, du plus simple au plus costaud !" />
      <ol className="flex flex-col gap-4">
        {UNIVERSES.map((u) => (
          <li key={u.id}>
            <UniverseCard u={u} settings={data.settings} completed={data.profile.completedLessons} detailed />
          </li>
        ))}
      </ol>
    </div>
  )
}
