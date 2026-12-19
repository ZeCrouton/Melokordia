import { useBpm, useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import { ListenButton, MutedNotice, TempoControl } from './controls'

/** Métronome libre : le premier temps de chaque mesure est plus aigu, les quatre points suivent le battement. */
export function Metronome() {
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
