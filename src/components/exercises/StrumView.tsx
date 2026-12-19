import { useState } from 'react'
import { useTransport } from '../../audio/hooks'
import { withNotes } from '../../content/notes'
import type { Strum, StrumExercise } from '../../content/types'
import type { Notation } from '../../storage/schema'
import { StrumPattern } from '../StrumPattern'
import { StrumPlayer } from '../audio/Players'
import { Feedback } from './Feedback'
import { praise, tryAgain } from './feedback-texts'

const COUNTS = ['1', 'et', '2', 'et', '3', 'et', '4', 'et']

/** Reproduire une rythmique : on remplit les 8 cases une à une avec bas, haut ou pause. */
export function StrumView({
  ex,
  notation,
  step,
  fromMemory = false,
  onContinue,
}: {
  ex: StrumExercise
  notation: Notation
  step: number
  /** Le modèle s'écoute d'abord ; il reste affichable, par exemple si le son est coupé. */
  fromMemory?: boolean
  onContinue: (fails: number) => void
}) {
  const t = (s: string) => withNotes(s, notation)
  const [entered, setEntered] = useState<Strum[]>([])
  const [fails, setFails] = useState(0)
  const [state, setState] = useState<'idle' | 'wrong' | 'right'>('idle')
  const [bad, setBad] = useState<string[]>([])

  const [shown, setShown] = useState(!fromMemory)
  const modelId = `modele-${ex.pattern.join('')}`
  const lecture = useTransport()

  const slots: (Strum | null)[] = Array.from({ length: 8 }, (_, i) => entered[i] ?? null)
  const full = entered.length === 8

  const validate = () => {
    const wrong = ex.pattern.map((p, i) => (p === entered[i] ? null : `${COUNTS[i]} (case ${i + 1})`)).filter((x): x is string => x !== null)
    if (!wrong.length) setState('right')
    else {
      setBad(wrong)
      setFails((f) => f + 1)
      setState('wrong')
    }
  }

  return (
    <div>
      <h2 className="text-3xl">{t(ex.prompt)}</h2>
      <p className="my-4 font-semibold text-mute">
        {fromMemory ? 'Pendant l’écoute, la case jouée s’allume dans ta rythmique. Le clic du métronome marque les temps 1, 2, 3 et 4.' : 'Le modèle : écoute-le, puis reproduis-le.'}
      </p>
      <StrumPlayer id={modelId} pattern={ex.pattern} label="Modèle" showPattern={shown} />
      {fromMemory && (
        <button type="button" className="btn-soft mt-3 !min-h-11 px-4 text-base" aria-expanded={shown} onClick={() => setShown((s) => !s)}>
          {shown ? 'Cacher le modèle' : 'Voir le modèle'}
        </button>
      )}
      <p className="mt-4 font-semibold text-mute">À toi : remplis les cases dans l’ordre.</p>
      <StrumPattern pattern={slots} label="Ta rythmique" active={fromMemory && lecture.playing === modelId ? lecture.slot : undefined} />
      {state === 'idle' && (
        <>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {([['D', 'Bas ↓'], ['U', 'Haut ↑'], ['-', 'Pause']] as const).map(([v, label]) => (
              <button key={v} type="button" className="btn-soft !min-h-14 px-2" disabled={full} onClick={() => setEntered((e) => [...e, v])}>
                {label}
              </button>
            ))}
          </div>
          <button type="button" className="btn-soft mt-3 w-full !min-h-12" disabled={!entered.length} onClick={() => setEntered((e) => e.slice(0, -1))}>
            Effacer la dernière case
          </button>
          {full && (
            <button type="button" className="btn-pop mt-5 w-full" onClick={validate}>
              Valider
            </button>
          )}
        </>
      )}
      {state === 'wrong' && (
        <Feedback ok={false} title={tryAgain(fails - 1)} actionLabel="Réessayer" onAction={() => { setEntered([]); setState('idle') }}>
          <p>À revoir : {bad.join(' ; ')}.</p>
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
