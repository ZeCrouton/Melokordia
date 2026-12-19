import { useEffect, useRef, useState } from 'react'
import { useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import { ListenButton, MutedNotice } from '../../components/audio/controls'
import { ChordDiagram } from '../../components/ChordDiagram'
import { PlayerBar } from '../../components/player'
import { withNotes } from '../../content/notes'
import type { Strum } from '../../content/types'
import { changeTip, pickPair, practiceScope } from '../../engine/series'
import { useAppState } from '../../state/AppState'
import { BPM_MIN } from '../../storage/schema'

const ROUNDS = 5
const BARS = 8
const START_BPM = 60
const ID = 'changements'
/** Un seul coup par mesure : le reste de la mesure sert à changer d'accord. */
const ONE_STROKE: Strum[] = ['D', '-', '-', '-', '-', '-', '-', '-']

/** L'application n'entend pas la guitare : c'est l'élève qui juge ses changements, et le tempo suit sa réponse. */
export function Changements({ onDone }: { onDone: (best: number | null) => void }) {
  const { data } = useAppState()
  const { notation, leftHanded } = data.settings
  const chords = practiceScope(data).chords
  const [pair, setPair] = useState(() => pickPair(chords))
  const [bpm, setBpm] = useState(START_BPM)
  const [best, setBest] = useState<number | null>(null)
  const [round, setRound] = useState(0)
  const [started, setStarted] = useState(false)
  const t = useTransport()
  const playing = t.playing === ID
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [round])

  const play = () => {
    setStarted(true)
    transport.start({ id: ID, bpm: () => bpm, metronome: true, pattern: ONE_STROKE, chords: pair, bars: BARS, countIn: true })
  }
  const answer = (held: boolean) => {
    transport.stop()
    const top = held ? Math.max(best ?? 0, bpm) : best
    if (round + 1 >= ROUNDS) return onDone(top)
    setBest(top)
    setBpm(held ? bpm + 10 : Math.max(BPM_MIN, bpm - 5))
    setStarted(false)
    setRound(round + 1)
  }

  return (
    <div className="flex flex-col gap-6">
      <PlayerBar to="/exercices" quit="Quitter l’entraînement" label="Avancement de l’entraînement" idx={round} total={ROUNDS} />
      <section className="sticker flex flex-col gap-4 p-5">
        <h1 ref={heading} tabIndex={-1} className="text-3xl outline-none">
          {withNotes(`{c:${pair[0]}} et {c:${pair[1]}}`, notation)}
        </h1>
        <p className="text-lg font-semibold leading-snug">
          Prends ta guitare. Gratte un coup au début de chaque mesure, puis change d’accord pendant les temps qui restent. Une première mesure de métronome te laisse te placer.
        </p>
        <p className="text-lg font-semibold leading-snug">{changeTip(pair)}</p>
        <ol className="grid grid-cols-2 gap-3" aria-label="Les deux accords à enchaîner">
          {pair.map((c, i) => (
            <li
              key={c}
              className={`sticker flex flex-col items-center p-2 ${playing && t.chord === i ? 'bg-sun' : ''}`}
              aria-current={playing && t.chord === i ? 'step' : undefined}
            >
              <ChordDiagram id={c} notation={notation} leftHanded={leftHanded} size="small" />
            </li>
          ))}
        </ol>
        <p className="text-center font-display text-xl font-semibold">{playing && t.chord < 0 ? 'Place-toi sur le premier accord' : `Tempo : ${bpm} battements par minute`}</p>
        <ListenButton label={started ? 'Rejouer à ce tempo' : `Lancer les ${BARS} mesures`} playing={playing} onPlay={play} onStop={() => transport.stop()} className="w-full" />
        <MutedNotice />
        {started && !playing && (
          <div className="flex flex-col gap-4">
            <p className="text-lg font-semibold" role="status">
              As-tu changé d’accord à temps à chaque mesure ?
            </p>
            <button type="button" className="btn-pop w-full" onClick={() => answer(true)}>
              Oui, à temps
            </button>
            <button type="button" className="btn-soft w-full" onClick={() => answer(false)}>
              Non, c’était trop rapide
            </button>
          </div>
        )}
        {!started && round === 0 && chords.length > 2 && (
          <button type="button" className="btn-soft w-full" onClick={() => setPair(pickPair(chords, pair))}>
            Changer d’accords
          </button>
        )}
      </section>
    </div>
  )
}
