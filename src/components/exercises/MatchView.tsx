import { useMemo, useState } from 'react'
import { withNotes } from '../../content/notes'
import type { MatchExercise } from '../../content/types'
import { shuffled } from '../../engine/shuffle'
import type { Notation } from '../../storage/schema'
import { Feedback } from './Feedback'
import { praise, tryAgain } from './feedback-texts'

const COLORS = ['var(--color-u1)', 'var(--color-u2)', 'var(--color-u3)', 'var(--color-u4)', 'var(--color-u5)', 'var(--color-u6)']

/**
 * Association par deux touchers : on touche un élément à gauche, puis sa correspondance à droite.
 * Chaque paire prend une couleur, et un nombre ou une coche garde l'information sans dépendre de la couleur.
 */
export function MatchView({
  ex,
  notation,
  step,
  onContinue,
}: {
  ex: MatchExercise
  notation: Notation
  step: number
  onContinue: (fails: number) => void
}) {
  const t = (s: string) => withNotes(s, notation)
  const lefts = ex.pairs.map((p) => t(p[0]))
  const rights = useMemo(() => shuffled(ex.pairs.map((p, i) => ({ text: p[1], i })), true), [ex])
  const [sel, setSel] = useState<number | null>(null)
  /** link[l] = indice de la correspondance choisie pour l'élément l */
  const [link, setLink] = useState<Record<number, number>>({})
  const [locked, setLocked] = useState<number[]>([])
  const [bad, setBad] = useState<number[]>([])
  const [fails, setFails] = useState(0)
  const [state, setState] = useState<'idle' | 'wrong' | 'right'>('idle')

  const allLinked = ex.pairs.every((_, l) => link[l] !== undefined)
  const leftOf = (r: number) => Number(Object.keys(link).find((l) => link[Number(l)] === r) ?? -1)

  const tapLeft = (l: number) => {
    if (state !== 'idle' || locked.includes(l)) return
    if (link[l] !== undefined) {
      setLink(({ [l]: _, ...rest }) => rest)
      setSel(l)
    } else setSel(sel === l ? null : l)
  }
  const tapRight = (r: number) => {
    if (state !== 'idle') return
    const owner = leftOf(r)
    if (owner >= 0 && locked.includes(owner)) return
    if (sel === null) {
      if (owner >= 0) {
        setLink(({ [owner]: _, ...rest }) => rest)
        setSel(owner)
      }
      return
    }
    setLink((cur) => {
      const next = { ...cur }
      if (owner >= 0) delete next[owner]
      next[sel] = r
      return next
    })
    setSel(null)
  }

  const validate = () => {
    const wrongOnes = ex.pairs.map((_, l) => l).filter((l) => link[l] !== l)
    setBad(wrongOnes)
    if (wrongOnes.length === 0) setState('right')
    else {
      setFails((f) => f + 1)
      setLocked(ex.pairs.map((_, l) => l).filter((l) => link[l] === l))
      setState('wrong')
    }
  }
  const retry = () => {
    setLink((cur) => Object.fromEntries(Object.entries(cur).filter(([l]) => locked.includes(Number(l)))))
    setBad([])
    setSel(null)
    setState('idle')
  }

  return (
    <div>
      <h2 className="text-3xl">{t(ex.prompt)}</h2>
      <p className="mt-2 font-semibold text-mute">Touche un élément à gauche, puis son association à droite.</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <ul className="flex flex-col gap-3">
          {lefts.map((text, l) => {
            const linked = link[l] !== undefined
            return (
              <li key={l}>
                <button
                  type="button"
                  aria-pressed={sel === l}
                  disabled={locked.includes(l) || state !== 'idle'}
                  onClick={() => tapLeft(l)}
                  className={`btn-soft min-h-20 w-full flex-col gap-1 px-3 text-center text-lg leading-tight ${sel === l ? 'bg-sun' : ''} ${locked.includes(l) ? 'bg-mint' : ''} ${bad.includes(l) ? 'bg-bubble' : ''}`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="grid size-7 shrink-0 place-items-center rounded-full border-[3px] border-ink text-sm font-bold"
                      style={{ background: linked || sel === l ? COLORS[l] : '#fff' }}
                      aria-hidden="true"
                    >
                      {l + 1}
                    </span>
                    {text}
                  </span>
                  {locked.includes(l) && <span className="text-sm">✓ Juste</span>}
                  {bad.includes(l) && <span className="text-sm">✗ À revoir</span>}
                  {linked && <span className="sr-only"> (associé)</span>}
                </button>
              </li>
            )
          })}
        </ul>
        <ul className="flex flex-col gap-3">
          {rights.map((r) => {
            const owner = leftOf(r.i)
            return (
              <li key={r.i}>
                <button
                  type="button"
                  disabled={state !== 'idle' || (owner >= 0 && locked.includes(owner))}
                  onClick={() => tapRight(r.i)}
                  className={`btn-soft min-h-20 w-full gap-2 px-3 text-center text-lg leading-tight ${owner >= 0 && locked.includes(owner) ? 'bg-mint' : ''}`}
                  aria-label={owner >= 0 ? `${t(r.text)}, associé à l’élément ${owner + 1}` : t(r.text)}
                >
                  {owner >= 0 && (
                    <span
                      className="grid size-7 shrink-0 place-items-center rounded-full border-[3px] border-ink text-sm font-bold"
                      style={{ background: COLORS[owner] }}
                      aria-hidden="true"
                    >
                      {owner + 1}
                    </span>
                  )}
                  {t(r.text)}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {state === 'idle' && allLinked && (
        <button type="button" className="btn-pop mt-6 w-full" onClick={validate}>
          Valider
        </button>
      )}
      {state === 'wrong' && (
        <Feedback ok={false} title={tryAgain(fails - 1)} actionLabel="Réessayer" onAction={retry}>
          <p>
            {bad.length === 1 ? 'Une association est à revoir' : `${bad.length} associations sont à revoir`} : {bad.map((l) => lefts[l]).join(', ')}.
            Les bonnes réponses restent en place.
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
