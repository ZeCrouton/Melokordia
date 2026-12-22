import { useState } from 'react'
import { scoreText } from '../../engine/scores'
import { MAX_SCORE } from '../../storage/schema'
import type { Score } from '../../storage/schema'

/** L'élève entre le nombre de changements qu'il a comptés. La comparaison s'affiche avant d'enregistrer. */
export function CountEntry({ previous, onSave, onSkip }: { previous: Score[]; onSave: (n: number) => void; onSkip: () => void }) {
  const [text, setText] = useState('')
  const n = text === '' ? null : Math.min(MAX_SCORE, Math.max(0, Math.floor(Number(text))))
  const start = previous.at(-1)?.n ?? 10
  const step = (d: number) => setText(String(n === null ? start : Math.min(MAX_SCORE, Math.max(0, n + d))))
  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        if (n !== null) onSave(n)
      }}
    >
      <label htmlFor="changements" className="text-center font-display text-lg font-semibold leading-tight">
        Combien de changements nets ?
      </label>
      <div className="flex items-center justify-center gap-3">
        <button type="button" className="btn-soft size-13 !p-0 text-2xl" aria-label="Un de moins" onClick={() => step(-1)}>
          −
        </button>
        <input
          id="changements"
          type="number"
          inputMode="numeric"
          min={0}
          max={MAX_SCORE}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="h-14 w-24 rounded-2xl border-[3px] border-ink bg-paper text-center font-display text-3xl font-bold"
        />
        <button type="button" className="btn-soft size-13 !p-0 text-2xl" aria-label="Un de plus" onClick={() => step(1)}>
          +
        </button>
      </div>
      {n !== null && (
        <p className="text-center font-semibold leading-snug" role="status">
          {scoreText(previous, n)}
        </p>
      )}
      <button type="submit" className="btn-soft w-full !bg-mint" disabled={n === null}>
        Enregistrer mon score
      </button>
      <button type="button" className="min-h-11 font-bold underline" onClick={onSkip}>
        Je n’ai pas compté
      </button>
    </form>
  )
}
