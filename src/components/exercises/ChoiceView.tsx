import { useMemo, useState } from 'react'
import { withNotes } from '../../content/notes'
import type { ChoiceExercise } from '../../content/types'
import { shuffled } from '../../engine/shuffle'
import type { Notation } from '../../storage/schema'
import { Picture } from '../Picture'
import { Feedback } from './Feedback'
import { praise, tryAgain } from './feedback-texts'

export function ChoiceView({
  ex,
  notation,
  leftHanded,
  step,
  onContinue,
}: {
  ex: ChoiceExercise
  notation: Notation
  leftHanded: boolean
  step: number
  onContinue: (fails: number) => void
}) {
  const t = (s: string) => withNotes(s, notation)
  const options = useMemo(() => shuffled(ex.options.map((o, i) => ({ ...o, i }))), [ex])
  const [picked, setPicked] = useState<number | null>(null)
  const [wrong, setWrong] = useState<number[]>([])
  const [state, setState] = useState<'idle' | 'wrong' | 'right'>('idle')

  const validate = () => {
    if (picked === null) return
    if (picked === ex.answer) setState('right')
    else {
      setWrong((w) => [...w, picked])
      setState('wrong')
    }
  }

  const why = picked !== null ? ex.options[picked].why : undefined

  return (
    <div>
      <h2 className="text-3xl">{t(ex.prompt)}</h2>
      {ex.illustration && (
        <div className="mt-4">
          <Picture it={ex.illustration} notation={notation} leftHanded={leftHanded} />
        </div>
      )}
      <div role="radiogroup" aria-label={t(ex.prompt)} className="mt-5 flex flex-col gap-3">
        {options.map((o) => {
          const isWrong = wrong.includes(o.i)
          const isRight = state === 'right' && o.i === ex.answer
          const selected = picked === o.i && state === 'idle'
          return (
            <button
              key={o.i}
              type="button"
              role="radio"
              aria-checked={picked === o.i}
              disabled={isWrong || state !== 'idle'}
              onClick={() => setPicked(o.i)}
              className={`btn-soft w-full px-5 text-left text-xl ${o.picture ? 'flex-col gap-1 py-3' : 'min-h-16 justify-start'} ${
                isRight ? 'bg-mint' : selected ? 'bg-sun' : isWrong ? 'bg-lilac-2 line-through opacity-70' : ''
              }`}
            >
              {o.picture && (
                <span aria-hidden="true" className="pointer-events-none block w-full">
                  <Picture it={o.picture} notation={notation} leftHanded={leftHanded} />
                </span>
              )}
              {t(o.text)}
              {isWrong && <span className="sr-only"> (mauvaise réponse)</span>}
            </button>
          )
        })}
      </div>

      {state === 'idle' && picked !== null && (
        <button type="button" className="btn-pop mt-6 w-full" onClick={validate}>
          Valider
        </button>
      )}
      {state === 'wrong' && (
        <Feedback ok={false} title={tryAgain(wrong.length - 1)} actionLabel="Réessayer" onAction={() => { setPicked(null); setState('idle') }}>
          {why && <p>{t(why)}</p>}
          {ex.hint && <p>Indice : {t(ex.hint)}</p>}
        </Feedback>
      )}
      {state === 'right' && (
        <Feedback ok title={praise(step)} actionLabel="Continuer" onAction={() => onContinue(wrong.length)}>
          <p>{t(ex.explain)}</p>
        </Feedback>
      )}
    </div>
  )
}
