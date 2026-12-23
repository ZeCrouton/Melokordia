import { Link } from 'react-router-dom'
import { Metronome } from '../../components/audio/Metronome'
import { LockIcon, PlayIcon } from '../../components/icons'
import { PageHead } from '../../components/PageHead'
import { lessonById } from '../../content/lessons'
import { withNotes } from '../../content/notes'
import { UNIVERSES } from '../../content/universes'
import { FAMILIES, practiceScope } from '../../engine/series'
import type { Family } from '../../engine/series'
import { dayKey } from '../../engine/stats'
import { buildSession, drillsOf, minutesOf, themeDrills } from '../../engine/travail'
import { useAppState } from '../../state/AppState'
import { ChoixAccords } from './ChoixAccords'

/** Une carte de la liste : un lien si elle est ouverte, un contour pointillé sinon. */
function Card({ to, color, title, text }: { to?: string; color: string; title: string; text: string }) {
  const inner = (
    <>
      <span className="w-3 shrink-0 rounded-full border-[3px] border-ink" style={{ background: color }} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <h3 className="text-xl">{title}</h3>
        <p className="mt-1 font-semibold text-mute">{text}</p>
      </div>
      <span className="self-center">{to ? <PlayIcon /> : <LockIcon />}</span>
    </>
  )
  return (
    <li>
      {to ? (
        <Link to={to} className="card-link">
          <div className="sticker flex items-stretch gap-4 p-4">{inner}</div>
        </Link>
      ) : (
        <div className="flex items-stretch gap-4 rounded-[22px] border-[3px] border-dashed border-ink/40 p-4">{inner}</div>
      )}
    </li>
  )
}

export function Exercices() {
  const { data } = useAppState()
  const { lessons } = practiceScope(data)
  const plan = buildSession(data, dayKey())
  const guided = data.settings.mode === 'debutant'
  const lockedBy = (id = '') => `Termine la leçon « ${withNotes(lessonById(id)?.title ?? '', data.settings.notation)} » pour l’ouvrir.`
  const series = (f: Family) => {
    const open = lessons.includes(f.opensWith)
    return <Card key={f.id} to={open ? `/serie/${f.id}` : undefined} color={f.color} title={f.title} text={open ? f.text : `${f.text} ${lockedBy(f.opensWith)}`} />
  }
  return (
    <div className="flex flex-col gap-8">
      <PageHead
        title="Exercices"
        say={
          guided
            ? 'Ici, on joue. Chaque leçon terminée ajoute ses exercices au thème correspondant.'
            : 'Ici, on joue. Coche les accords que tu veux travailler, puis choisis un thème.'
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
      <section aria-labelledby="jouer-titre" className="flex flex-col gap-4">
        <div>
          <h2 id="jouer-titre" className="text-3xl">
            Guitare en main
          </h2>
          <p className="mt-1 font-semibold text-mute">Choisis un thème, puis un exercice. C’est en répétant le geste qu’il devient automatique.</p>
        </div>
        <ul className="flex flex-col gap-4">
          {UNIVERSES.map((u) => {
            const n = themeDrills(data, u).length
            const opens = u.lessonIds.find((id) => drillsOf(id).length)
            return (
              <Card
                key={u.id}
                to={n ? `/exercices/${u.id}` : undefined}
                color={u.color}
                title={u.title}
                text={n ? `${n} exercice${n > 1 ? 's' : ''} à jouer` : guided ? lockedBy(opens) : 'Coche d’autres accords plus haut pour l’ouvrir.'}
              />
            )
          })}
          {FAMILIES.filter((f) => f.size === 0).map(series)}
        </ul>
      </section>
      <section aria-labelledby="questions-titre" className="flex flex-col gap-4">
        <div>
          <h2 id="questions-titre" className="text-3xl">
            Sans la guitare
          </h2>
          <p className="mt-1 font-semibold text-mute">Des questions courtes pour entraîner l’œil, l’oreille et la mémoire quand tu ne peux pas jouer.</p>
        </div>
        <ul className="flex flex-col gap-4">{FAMILIES.filter((f) => f.size > 0).map(series)}</ul>
      </section>
      <Metronome />
      <Link to="/accordeur" className="btn-soft w-full">
        Accorder ma guitare
      </Link>
      <Link to="/explorer" className="btn-soft w-full">
        Explorer le manche, les accords et le lexique
      </Link>
    </div>
  )
}
