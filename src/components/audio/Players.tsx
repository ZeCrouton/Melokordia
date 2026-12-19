import { useBpm, useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import { basses, chordById } from '../../content/chords'
import type { ChordId } from '../../content/chords'
import type { Stroke } from '../../content/types'
import type { Notation } from '../../storage/schema'
import { ChordDiagram } from '../ChordDiagram'
import { StrumPattern } from '../StrumPattern'
import { ListenButton, MutedNotice, TempoControl } from './controls'

/** Une rythmique qu'on peut écouter : la case jouée s'allume au rythme du son. */
export function StrumPlayer({ id, pattern, chord = 'Em', label = 'Rythmique', showTempo = true, showPattern = true }: { id: string; pattern: Stroke[]; chord?: ChordId; label?: string; showTempo?: boolean; showPattern?: boolean }) {
  const { getBpm } = useBpm()
  const t = useTransport()
  const playing = t.playing === id
  return (
    <div className="flex flex-col gap-3">
      {showPattern && <StrumPattern pattern={pattern} label={label} active={playing ? t.slot : undefined} />}
      <ListenButton
        label="Écouter la rythmique"
        playing={playing}
        onPlay={() => transport.start({ id, bpm: getBpm, metronome: true, pattern, chords: [chord], bars: 4 })}
        onStop={() => transport.stop()}
        className="w-full"
      />
      {showTempo && <TempoControl />}
      <MutedNotice />
    </div>
  )
}

/** Une grille d'accords : un accord par mesure, surlignés à tour de rôle, avec le métronome. */
export function GridPlayer({ id, chords, pattern, notation, leftHanded }: { id: string; chords: ChordId[]; pattern: Stroke[]; notation: Notation; leftHanded: boolean }) {
  const { getBpm } = useBpm()
  const t = useTransport()
  const playing = t.playing === id
  return (
    <div className="flex flex-col gap-3">
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Grille d’accords, une case par mesure">
        {chords.map((c, i) => (
          <li
            key={i}
            className={`sticker flex flex-col items-center p-1 transition-colors ${playing && t.chord === i ? 'bg-sun' : ''}`}
            aria-current={playing && t.chord === i ? 'step' : undefined}
          >
            <span className="text-sm font-bold text-mute">Mesure {i + 1}</span>
            <ChordDiagram id={c} notation={notation} leftHanded={leftHanded} size="small" />
            {pattern.includes('B1') && <span className="pb-1 text-sm font-bold">Basses : {basses(chordById(c)).map((b) => b.string).join(' puis ')}</span>}
          </li>
        ))}
      </ol>
      <StrumPattern pattern={pattern} label="Rythmique de la grille" active={playing ? t.slot : undefined} />
      <ListenButton
        label="Écouter la grille"
        playing={playing}
        onPlay={() => transport.start({ id, bpm: getBpm, metronome: true, pattern, chords, bars: chords.length * 2 })}
        onStop={() => transport.stop()}
        className="w-full"
      />
      <TempoControl />
      <MutedNotice />
    </div>
  )
}
