import { useMemo, useState } from 'react'
import { withNotes } from '../../content/notes'
import type { OrderExercise } from '../../content/types'
import { shuffled } from '../../engine/shuffle'
import type { Notation } from '../../storage/schema'
import { Feedback } from './Feedback'
import { praise, tryAgain } from './feedback-texts'

const Arrow = ({ up }: { up: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
    <path d={up ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/** Remise en ordre avec des flèches : plus fiable au toucher et au clavier qu'un glisser-déposer. */
export function OrderView({
  ex,
  notation,
  step,
  onContinue,
}: {
  ex: OrderExercise
  notation: Notation
  step: number
  onContinue: (fails: number) => void
}) {
  const t = (s: string) => withNotes(s, notation)
  /** order[position] = indice de l'élément dans le bon ordre */
  const initial = useMemo(() => shuffled(ex.items.map((_, i) => i), true), [ex])
  const [order, setOrder] = useState<number[]>(initial)
  const [fails, setFails] = useState(0)
  const [checked, setChecked] = useState(false)
  const [state, setState] = useState<'idle' | 'wrong' | 'right'>('idle')

  const move = (pos: number, dir: -1 | 1) => {
    setChecked(false)
    setOrder((o) => {
      const next = [...o]
      ;[next[pos], next[pos + dir]] = [next[pos + dir], next[pos]]
      return next
    })
  }
  const wrongPositions = order.map((item, pos) => (item === pos ? -1 : pos)).filter((p) => p >= 0)

  const validate = () => {
    setChecked(true)
    if (wrongPositions.length === 0) setState('right')
    else {
      setFails((f) => f + 1)
      setState('wrong')
    }
  }

  return (
    <div>
      <h2 className="text-3xl">{t(ex.prompt)}</h2>
      <p className="mt-2 font-semibold text-mute">Utilise les flèches pour monter ou descendre un élément.</p>
      <ol className="mt-5 flex flex-col gap-3">
        {order.map((item, pos) => {
          const ok = checked && item === pos
          const ko = checked && item !== pos
          return (
            <li key={item} className={`sticker flex items-center gap-3 p-2 pl-3 ${ok ? 'bg-mint' : ko ? 'bg-bubble' : ''}`}>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-sun font-display text-lg font-bold" aria-hidden="true">
                {pos + 1}
              </span>
              <span className="min-w-0 flex-1 text-xl font-bold">
                {t(ex.items[item])}
                {ok && <span className="sr-only"> (bien placé)</span>}
                {ko && <span className="sr-only"> (mal placé)</span>}
              </span>
              <div className="flex gap-2">
                {pos > 0 ? (
                  <button type="button" className="btn-soft size-12 !min-h-12 !p-0" aria-label={`Monter : ${t(ex.items[item])}`} onClick={() => move(pos, -1)} disabled={state === 'right'}>
                    <Arrow up />
                  </button>
                ) : (
                  <span className="size-12" aria-hidden="true" />
                )}
                {pos < order.length - 1 ? (
                  <button type="button" className="btn-soft size-12 !min-h-12 !p-0" aria-label={`Descendre : ${t(ex.items[item])}`} onClick={() => move(pos, 1)} disabled={state === 'right'}>
                    <Arrow up={false} />
                  </button>
                ) : (
                  <span className="size-12" aria-hidden="true" />
                )}
              </div>
            </li>
          )
        })}
      </ol>

      {state !== 'right' && !(state === 'wrong' && checked) && (
        <button type="button" className="btn-pop mt-6 w-full" onClick={validate}>
          Valider
        </button>
      )}
      {state === 'wrong' && checked && (
        <Feedback ok={false} title={tryAgain(fails - 1)} actionLabel="Réessayer" onAction={() => { setChecked(false); setState('idle') }}>
          <p>
            {wrongPositions.length === 1 ? 'Un élément est mal placé' : `${wrongPositions.length} éléments sont mal placés`} : repère ceux en rose, puis déplace-les.
          </p>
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
