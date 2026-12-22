import { useId } from 'react'
import { useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import type { ChordId } from '../../content/chords'
import { UN_COUP } from '../../content/lessons/rythme'
import { ListenButton, MutedNotice } from './controls'

/** Des accords à reconnaître à l'oreille : leur rang s'allume, leur nom n'apparaît nulle part. */
export function EcoutePlayer({ chords }: { chords: ChordId[] }) {
  const id = useId()
  const t = useTransport()
  const playing = t.playing === id
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-center gap-3" aria-hidden="true">
        {chords.map((_, i) => (
          <span key={i} className={`grid size-14 place-items-center rounded-full border-[3px] border-ink font-display text-2xl font-semibold ${playing && t.slot >= 0 && t.chord === i ? 'bg-sun' : 'bg-white'}`}>
            {i + 1}
          </span>
        ))}
      </div>
      {/* Tempo fixe : deux secondes par accord, pour que le premier soit encore en mémoire quand le dernier sonne. */}
      <ListenButton label={`Écouter les ${chords.length === 2 ? 'deux' : 'quatre'} accords`} playing={playing} onPlay={() => transport.start({ id, bpm: () => 120, metronome: false, pattern: UN_COUP, chords, bars: chords.length })} onStop={() => transport.stop()} className="w-full" />
      <MutedNotice />
    </div>
  )
}
