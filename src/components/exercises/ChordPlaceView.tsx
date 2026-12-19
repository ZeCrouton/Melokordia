import { audio } from '../../audio/engine'
import { ListenButton } from '../audio/controls'
import { useState } from 'react'
import { barre, chordById, fretted } from '../../content/chords'
import { withNotes } from '../../content/notes'
import type { ChordExercise } from '../../content/types'
import type { Pos } from '../../engine/fretboard'
import { describePos, samePos } from '../../engine/fretboard'
import type { Notation } from '../../storage/schema'
import { ChordDiagram } from '../ChordDiagram'
import { Fretboard } from '../Fretboard'
import type { Mark } from '../Fretboard'
import { Feedback } from './Feedback'
import { praise, tryAgain } from './feedback-texts'

/** Poser les doigts de l'accord : une case par corde au maximum, on peut défaire en retouchant. */
export function ChordPlaceView({
  ex,
  notation,
  leftHanded,
  step,
  fromMemory = false,
  onContinue,
}: {
  ex: ChordExercise
  notation: Notation
  leftHanded: boolean
  step: number
  /** Le schéma n'est proposé qu'après une erreur : réussir du premier coup prouve qu'on connaît l'accord. */
  fromMemory?: boolean
  onContinue: (fails: number) => void
}) {
  const t = (s: string) => withNotes(s, notation)
  const chord = chordById(ex.chord)
  const target = fretted(chord)
  const [placed, setPlaced] = useState<Pos[]>([])
  const [fails, setFails] = useState(0)
  const [state, setState] = useState<'idle' | 'wrong' | 'right'>('idle')
  const [report, setReport] = useState<string[]>([])
  const [model, setModel] = useState(false)

  const toggle = (p: Pos) => {
    if (p.fret === 0) {
      // toucher une corde à vide retire le doigt de cette corde
      setPlaced((cur) => cur.filter((q) => q.string !== p.string))
      return
    }
    audio.pluck(p.string, p.fret)
    setPlaced((cur) => (cur.some((q) => samePos(q, p)) ? cur.filter((q) => !samePos(q, p)) : [...cur.filter((q) => q.string !== p.string), p]))
  }

  const validate = () => {
    const missing = target.filter((p) => !placed.some((q) => samePos(q, p)))
    const extra = placed.filter((q) => !target.some((p) => samePos(q, p)))
    if (!missing.length && !extra.length) {
      setState('right')
      return
    }
    const lines: string[] = []
    if (extra.length) lines.push(`À retirer ou déplacer : ${extra.map(describePos).join(' ; ')}.`)
    if (missing.length) lines.push(missing.length === 1 ? 'Il te manque une case.' : `Il te manque ${missing.length} cases.`)
    setReport(lines)
    setFails((f) => f + 1)
    setState('wrong')
  }

  const marks: Mark[] =
    state === 'right'
      ? target.map((p) => ({ ...p, finger: p.finger }))
      : placed.map((p) => {
          const ok = state === 'wrong' ? target.some((q) => samePos(p, q)) : undefined
          return { ...p, tone: ok === undefined ? 'lit' : ok ? 'ok' : 'bad' }
        })

  return (
    <div>
      <h2 className="text-3xl">{t(ex.prompt)}</h2>
      <p className="mt-2 font-semibold text-mute">Touche chaque case où il faut poser un doigt. Une seule case par corde.{barre(chord) && ' Pour l’index couché, touche chaque corde où aucun autre doigt n’appuie.'}</p>
      {state === 'idle' && (!fromMemory || fails > 0) && (
        <div className="mt-3">
          <button type="button" className="btn-soft !min-h-11 px-4 text-base" aria-expanded={model} onClick={() => setModel((m) => !m)}>
            {model ? 'Cacher le schéma' : 'Voir le schéma de l’accord'}
          </button>
          {model && (
            <div className="mt-3">
              <ChordDiagram id={chord.id} notation={notation} leftHanded={leftHanded} size="small" />
            </div>
          )}
        </div>
      )}
      <div className="mt-5">
        <Fretboard
          frets={4}
          notation={notation}
          leftHanded={leftHanded}
          marks={marks}
          onPick={state === 'idle' ? toggle : undefined}
          label="Manche de guitare : place les doigts de l’accord"
        />
      </div>
      {state === 'idle' && placed.length > 0 && (
        <button type="button" className="btn-pop mt-6 w-full" onClick={validate}>
          Valider
        </button>
      )}
      {state === 'wrong' && (
        <Feedback ok={false} title={tryAgain(fails - 1)} actionLabel="Réessayer" onAction={() => setState('idle')}>
          {report.map((r) => (
            <p key={r}>{r}</p>
          ))}
          {ex.hint && <p>Indice : {t(ex.hint)}</p>}
        </Feedback>
      )}
      {state === 'right' && (
        <Feedback ok title={praise(step)} actionLabel="Continuer" onAction={() => onContinue(fails)}>
          <p>{t(ex.explain)}</p>
          <ListenButton label="Écouter l’accord" playing={false} onPlay={() => audio.listenChord(ex.chord)} className="mt-2 w-full" />
        </Feedback>
      )}
    </div>
  )
}
