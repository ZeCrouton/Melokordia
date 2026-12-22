import { useState } from 'react'
import { withNotes } from '../../content/notes'
import type { FretExercise } from '../../content/types'
import { describePos, noteName, samePos } from '../../engine/fretboard'
import type { Pos } from '../../engine/fretboard'
import type { Notation } from '../../storage/schema'
import { audio } from '../../audio/engine'
import { Fretboard } from '../Fretboard'
import type { Mark } from '../Fretboard'
import { Picture } from '../Picture'
import { Feedback } from './Feedback'
import { praise, tryAgain } from './feedback-texts'

/** Toucher la bonne case. Une erreur dit sur quelle note on est tombé, pour apprendre en se trompant. */
export function FretView({
  ex,
  notation,
  leftHanded,
  step,
  onContinue,
}: {
  ex: FretExercise
  notation: Notation
  leftHanded: boolean
  step: number
  onContinue: (fails: number) => void
}) {
  const t = (s: string) => withNotes(s, notation)
  const [picked, setPicked] = useState<Pos | null>(null)
  const [fails, setFails] = useState(0)
  const [state, setState] = useState<'idle' | 'wrong' | 'right'>('idle')

  const validate = () => {
    if (!picked) return
    if (ex.targets.some((p) => samePos(p, picked))) setState('right')
    else {
      setFails((f) => f + 1)
      setState('wrong')
    }
  }

  const marks: Mark[] =
    state === 'right'
      ? [{ ...(picked as Pos), tone: 'ok', label: noteName(picked as Pos, notation) }]
      : picked
        ? [{ ...picked, tone: state === 'wrong' ? 'bad' : 'lit', label: state === 'wrong' ? noteName(picked, notation) : undefined }]
        : []

  return (
    <div>
      <h2 className="text-3xl">{t(ex.prompt)}</h2>
      {ex.illustration && (
        <div className="mt-4">
          <Picture it={ex.illustration} notation={notation} leftHanded={leftHanded} />
        </div>
      )}
      <div className="mt-5">
        <Fretboard
          frets={ex.frets}
          notation={notation}
          leftHanded={leftHanded}
          marks={marks}
          onPick={state === 'idle' ? (p) => { audio.pluck(p.string, p.fret); setPicked(p) } : undefined}
          label="Manche de guitare : touche une case"
        />
      </div>
      {state === 'idle' && picked && (
        <button type="button" className="btn-pop mt-6 w-full" onClick={validate}>
          Valider
        </button>
      )}
      {state === 'wrong' && picked && (
        <Feedback ok={false} title={tryAgain(fails - 1)} actionLabel="Réessayer" onAction={() => { setPicked(null); setState('idle') }}>
          <p>Tu as touché la {describePos(picked)} : c’est un {noteName(picked, notation)}.</p>
          {ex.hint && <p>Indice : {t(ex.hint)}</p>}
        </Feedback>
      )}
      {state === 'right' && (
        <Feedback ok title={praise(step)} actionLabel="Continuer" onAction={() => onContinue(fails)}>
          <p>{t(ex.explain)}</p>
        </Feedback>
      )}
    </div>
  )
}
