import { useState } from 'react'
import { audio } from '../../audio/engine'
import { MutedNotice } from '../../components/audio/controls'
import { ChordDiagram } from '../../components/ChordDiagram'
import { Fretboard } from '../../components/Fretboard'
import type { Mark } from '../../components/Fretboard'
import { PageHead } from '../../components/PageHead'
import { Segmented } from '../../components/Segmented'
import { CHORDS } from '../../content/chords'
import { STRINGS, describePos, isNatural, noteName, pitchAt, positionsOf } from '../../engine/fretboard'
import type { Pos } from '../../engine/fretboard'
import { useAppState } from '../../state/AppState'

const FRETS = 12

export function Explorer() {
  const { data } = useAppState()
  const { notation, leftHanded } = data.settings
  const [touched, setTouched] = useState<Pos | null>(null)
  const [mode, setMode] = useState<'touch' | 'all'>('touch')

  let marks: Mark[] = []
  if (mode === 'all') {
    marks = STRINGS.flatMap((string) =>
      Array.from({ length: FRETS + 1 }, (_, fret) => ({ string, fret })).filter((p) => isNatural(pitchAt(p.string, p.fret))).map((p) => ({ ...p, tone: 'plain' as const, label: noteName(p, notation) })),
    )
  } else if (touched) {
    const pitch = pitchAt(touched.string, touched.fret)
    marks = positionsOf(pitch, FRETS).map((p) => ({ ...p, tone: p.string === touched.string && p.fret === touched.fret ? ('ok' as const) : ('lit' as const), label: noteName(p, notation) }))
  }
  const same = touched ? positionsOf(pitchAt(touched.string, touched.fret), FRETS).length : 0

  return (
    <div className="flex flex-col gap-8">
      <PageHead title="Explorer" say="Touche une case : je t’indique où la même note se joue ailleurs sur le manche." />

      <section className="sticker flex flex-col gap-4 p-5" aria-labelledby="manche-titre">
        <h2 id="manche-titre" className="text-2xl">Le manche</h2>
        <Segmented
          label="Affichage du manche"
          value={mode}
          options={[
            { value: 'touch', label: 'Toucher une case' },
            { value: 'all', label: 'Voir les notes' },
          ]}
          onChange={setMode}
        />
        <Fretboard
          frets={FRETS}
          notation={notation}
          leftHanded={leftHanded}
          marks={marks}
          onPick={mode === 'touch' ? (p) => { audio.pluck(p.string, p.fret); setTouched(p) } : undefined}
          label="Manche de guitare de 12 cases"
        />
        <p className="min-h-12 font-semibold" aria-live="polite">
          {mode === 'all'
            ? 'Seules les notes naturelles sont nommées. Les cases sans nom sont des notes avec dièse (♯), situées entre deux notes naturelles.'
            : touched
              ? `${describePos(touched)[0].toUpperCase()}${describePos(touched).slice(1)} : ${noteName(touched, notation)}. Cette note se trouve ${same} fois sur le manche, en jaune.`
              : 'Touche une case pour voir sa note et l’entendre.'}
        </p>
        <MutedNotice />
      </section>

      <section aria-labelledby="accords-titre" className="flex flex-col gap-4">
        <h2 id="accords-titre" className="text-2xl">Les accords ouverts</h2>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {CHORDS.map((c) => (
            <li key={c.id} className="sticker flex flex-col items-center p-3">
              <ChordDiagram id={c.id} notation={notation} leftHanded={leftHanded} size="small" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
