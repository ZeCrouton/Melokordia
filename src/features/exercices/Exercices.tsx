import { Link } from 'react-router-dom'
import { useBpm, useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import { ListenButton, MutedNotice, TempoControl } from '../../components/audio/controls'
import { LockIcon, PlayIcon } from '../../components/icons'
import { PageHead } from '../../components/PageHead'
import { lessonById } from '../../content/lessons'
import { withNotes } from '../../content/notes'
import { FAMILIES } from '../../engine/series'
import { useAppState } from '../../state/AppState'

/** Métronome libre : le premier temps de chaque mesure est plus aigu, les quatre points suivent le battement. */
function Metronome() {
  const { getBpm } = useBpm()
  const t = useTransport()
  const playing = t.playing === 'metronome'
  const beat = playing && t.slot >= 0 ? Math.floor(t.slot / 2) : -1
  return (
    <section className="sticker flex flex-col gap-4 p-5" aria-labelledby="metronome-titre">
      <h2 id="metronome-titre" className="text-2xl">Métronome</h2>
      <p className="font-semibold text-mute">Un battement régulier pour t’entraîner. Le premier temps de chaque mesure est plus aigu.</p>
      <ol className="flex justify-center gap-4" aria-label="Les quatre temps de la mesure">
        {[0, 1, 2, 3].map((i) => (
          <li key={i} className={`grid size-14 place-items-center rounded-full border-[3px] border-ink font-display text-2xl font-bold ${beat === i ? (i === 0 ? 'bg-bubble' : 'bg-sun') : 'bg-white'}`}>
            {i + 1}
          </li>
        ))}
      </ol>
      <ListenButton
        label="Lancer le métronome"
        playing={playing}
        onPlay={() => transport.start({ id: 'metronome', bpm: getBpm, metronome: true })}
        onStop={() => transport.stop()}
        className="w-full"
      />
      <TempoControl />
      <MutedNotice />
    </section>
  )
}

export function Exercices() {
  const { data } = useAppState()
  return (
    <div className="flex flex-col gap-8">
      <PageHead title="Exercices" say="Des séries courtes pour revoir ce que tu as appris. Les questions portent seulement sur les leçons que tu as terminées." />
      <ul className="flex flex-col gap-4">
        {FAMILIES.map((f) => {
          const open = data.profile.completedLessons.includes(f.opensWith)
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
