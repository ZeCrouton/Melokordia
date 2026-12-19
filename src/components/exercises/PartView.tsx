import { useState } from 'react'
import { withNotes } from '../../content/notes'
import type { GuitarPart, PartExercise } from '../../content/types'
import type { Notation } from '../../storage/schema'
import { GuitarParts } from '../GuitarParts'
import { Feedback } from './Feedback'
import { praise, tryAgain } from './feedback-texts'

const NAME: Record<GuitarPart, string> = {
  tete: 'la tête',
  mecaniques: 'les mécaniques',
  manche: 'le manche',
  frettes: 'les barres du manche',
  caisse: 'la caisse',
  rosace: 'la rosace',
  chevalet: 'le chevalet',
}

/** Toucher une pièce sur le dessin de la guitare, sans les noms. Une erreur dit ce qu'on a touché. */
export function PartView({ ex, notation, step, onContinue }: { ex: PartExercise; notation: Notation; step: number; onContinue: (fails: number) => void }) {
  const t = (s: string) => withNotes(s, notation)
  const [picked, setPicked] = useState<GuitarPart | null>(null)
  const [fails, setFails] = useState(0)

  const right = picked === ex.target
  const choose = (p: GuitarPart) => {
    if (right) return
    setPicked(p)
    if (p !== ex.target) setFails((f) => f + 1)
  }

  return (
    <div>
      <h2 className="text-3xl">{t(ex.prompt)}</h2>
      <p className="mt-2 text-lg font-semibold">Touche la bonne pièce sur le dessin.</p>
      <div className="mt-4">
        <GuitarParts labels={right} highlight={right ? [ex.target] : picked ? [picked] : undefined} onPick={choose} />
      </div>
      {picked && !right && (
        <Feedback ok={false} title={tryAgain(fails - 1)} actionLabel="Réessayer" onAction={() => setPicked(null)}>
          <p>Tu as touché {NAME[picked]}.</p>
          {ex.hint && <p>Indice : {t(ex.hint)}</p>}
        </Feedback>
      )}
      {right && (
        <Feedback ok title={praise(step)} actionLabel="Continuer" onAction={() => onContinue(fails)}>
          <p>{t(ex.explain)}</p>
        </Feedback>
      )}
    </div>
  )
}
