import { useId } from 'react'
import { useBpm, useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import type { Melody } from '../../content/types'
import { samePos } from '../../engine/fretboard'
import type { Pos } from '../../engine/fretboard'
import type { Notation } from '../../storage/schema'
import { Fretboard } from '../Fretboard'
import { Tablature } from '../Tablature'
import { ListenButton, MutedNotice, TempoControl } from './controls'

const COUNTS = ['1', 'et', '2', 'et', '3', 'et', '4', 'et']

/** `compact` : sans tempo, les temps ne sont écrits qu'une fois, et le manche ne montre que les cases jouées. Une mélodie à écouter et à suivre : la note jouée s'allume sur le manche et dans le tableau des cordes et des cases. */
export function MelodyPlayer({ melody, frets, marks, notation, leftHanded, compact = false, follow, tab = false }: { follow?: string; /** Écrite en tablature, sans le manche. */ tab?: boolean; melody: Melody; frets: number; marks: (Pos & { finger?: number })[]; notation: Notation; leftHanded: boolean; compact?: boolean }) {
  const id = useId()
  const { getBpm } = useBpm()
  const t = useTransport()
  const playing = t.playing === id
  const step = (playing || t.playing === follow) && t.chord >= 0 && t.slot >= 0 ? t.chord * 8 + t.slot : -1
  // Une case vide laisse sonner la note précédente : elle reste allumée.
  const sounding = step < 0 ? undefined : melody.slice(0, step + 1).findLast((p) => p !== null)
  const bars = Array.from({ length: Math.ceil(melody.length / 8) }, (_, b) => melody.slice(b * 8, b * 8 + 8))

  return (
    <div className={`flex flex-col ${compact ? 'gap-2 tight:gap-0.5' : 'gap-4'}`}>
      {tab ? <Tablature columns={melody.map((p) => (p ? [p] : []))} beats active={step < 0 ? undefined : step} /> : <Fretboard
        frets={frets}
        first={compact ? Math.max(1, Math.min(...marks.map((m) => m.fret))) : 1}
        notation={notation}
        leftHanded={leftHanded}
        marks={marks.map((m) => (sounding && samePos(m, sounding) ? { string: m.string, fret: m.fret, label: m.finger ? String(m.finger) : undefined, tone: 'lit' as const } : m))}
        label="Les notes à jouer sur le manche, avec le numéro du doigt"
      />}
      {!tab && bars.map((bar, b) => (
        <table key={b} className="w-full table-fixed tight:leading-tight border-separate border-spacing-x-1 border-spacing-y-0.5 text-center font-display font-semibold">
          <caption className={compact ? 'sr-only' : 'mb-1 text-left text-base'}>Mesure {b + 1}</caption>
          <colgroup>
            <col className="w-14" />
          </colgroup>
          <thead className={compact && b > 0 ? 'sr-only' : undefined}>
            <tr>
              <th scope="col" className="text-left text-sm text-mute">
                Temps
              </th>
              {COUNTS.map((c, i) => (
                <th key={i} scope="col" className={i % 2 ? 'text-sm text-mute' : 'text-lg'}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(['string', 'fret'] as const).map((k) => (
              <tr key={k}>
                <th scope="row" className="text-left text-sm text-mute">
                  {k === 'string' ? 'Corde' : 'Case'}
                </th>
                {bar.map((p, i) => (
                  <td key={i} className={`rounded-lg text-lg tight:text-base tight:leading-tight ${step === b * 8 + i ? 'bg-sun' : p ? 'bg-lilac' : ''}`}>
                    {p ? p[k] : <span className="text-mute">–</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
      {follow === undefined && <ListenButton
        label="Écouter"
        playing={playing}
        onPlay={() => transport.start({ id, bpm: getBpm, metronome: true, melody, bars: bars.length })}
        onStop={() => transport.stop()}
        className="w-full tight:hidden"
      />}
      {!compact && <TempoControl />}
      <MutedNotice />
    </div>
  )
}
