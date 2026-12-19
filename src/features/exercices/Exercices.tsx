import { Link } from 'react-router-dom'
import { Metronome } from '../../components/audio/Metronome'
import { LockIcon, PlayIcon } from '../../components/icons'
import { PageHead } from '../../components/PageHead'
import { lessonById } from '../../content/lessons'
import { withNotes } from '../../content/notes'
import { FAMILIES, practiceScope } from '../../engine/series'
import { dayKey } from '../../engine/stats'
import { buildSession, minutesOf } from '../../engine/travail'
import { useAppState } from '../../state/AppState'
import { ChoixAccords } from './ChoixAccords'

export function Exercices() {
  const { data } = useAppState()
  const { lessons } = practiceScope(data)
  const plan = buildSession(data, dayKey())
  const guided = data.settings.mode === 'debutant'
  return (
    <div className="flex flex-col gap-8">
      <PageHead
        title="Exercices"
        say={
          guided
            ? 'Des séries courtes pour revoir ce que tu as appris. Les questions portent seulement sur les leçons que tu as terminées.'
            : 'Des séries courtes, toutes ouvertes. Coche les accords que tu veux travailler, puis lance une série.'
        }
      />
      {!guided && <ChoixAccords />}
      {plan.length > 0 && (
        <Link to="/seance" className="card-link">
          <div className="sticker flex items-center gap-4 bg-mint p-4">
            <div className="min-w-0 flex-1">
              <h2 className="text-xl">Ta séance de travail</h2>
              <p className="mt-1 font-semibold">{minutesOf(plan)} min guitare en main : un programme qui mêle ta dernière leçon et tes acquis.</p>
            </div>
            <PlayIcon />
          </div>
        </Link>
      )}
      <ul className="flex flex-col gap-4">
        {FAMILIES.map((f) => {
          const open = lessons.includes(f.opensWith)
          const inner = (
            <>
              <span className="w-3 shrink-0 rounded-full border-[3px] border-ink" style={{ background: f.color }} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <h2 className="text-xl">{f.title}</h2>
                <p className="mt-1 font-semibold text-mute">{f.text}</p>
                {!open && <p className="mt-2 font-bold">Termine la leçon « {withNotes(lessonById(f.opensWith)?.title ?? '', data.settings.notation)} » pour l’ouvrir.</p>}
              </div>
              <span className="self-center">{open ? <PlayIcon /> : <LockIcon />}</span>
            </>
          )
          return (
            <li key={f.id}>
              {open ? (
                <Link to={`/serie/${f.id}`} className="card-link">
                  <div className="sticker flex items-stretch gap-4 p-4">{inner}</div>
                </Link>
              ) : (
                <div className="flex items-stretch gap-4 rounded-[22px] border-[3px] border-dashed border-ink/40 p-4">{inner}</div>
              )}
            </li>
          )
        })}
      </ul>
      <Metronome />
      <Link to="/explorer" className="btn-soft w-full">
        Explorer le manche et les accords
      </Link>
    </div>
  )
}
