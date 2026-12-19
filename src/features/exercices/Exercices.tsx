import { Link } from 'react-router-dom'
import { useBpm, useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import { ListenButton, MutedNotice, TempoControl } from '../../components/audio/controls'
import { PageHead } from '../../components/PageHead'

const FAMILIES: [string, string, string][] = [
  ['Reconnaissance visuelle', 'Retrouver une corde, une frette, un accord ou un doigt.', 'var(--color-u1)'],
  ['Placement des doigts', 'Poser un doigt au bon endroit sur le manche virtuel.', 'var(--color-u2)'],
  ['Mémorisation des accords', 'Reconstituer un diagramme à partir du nom, et l’inverse.', 'var(--color-u3)'],
  ['Rythmes', 'Reproduire une suite de flèches vers le bas et vers le haut.', 'var(--color-u4)'],
  ['Changements d’accords', 'Passer d’un accord à l’autre dans un temps qui diminue.', 'var(--color-u5)'],
  ['Jeux de mémoire', 'Notes des cordes, séquences rythmiques, erreurs à repérer.', 'var(--color-u6)'],
]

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
  return (
    <div className="flex flex-col gap-8">
      <PageHead title="Exercices" say="Les exercices se font pour l’instant dans les leçons. Des séries d’entraînement libres arriveront ici." />
      <Link to="/explorer" className="btn-pop w-full">
        Explorer le manche et les accords
      </Link>
      <Metronome />
      <ul className="flex flex-col gap-4">
        {FAMILIES.map(([title, text, color]) => (
          <li key={title} className="sticker flex items-stretch gap-4 p-4">
            <span className="w-3 shrink-0 rounded-full border-[3px] border-ink" style={{ background: color }} aria-hidden="true" />
            <div>
              <h2 className="text-xl">{title}</h2>
              <p className="mt-1 font-semibold text-mute">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
