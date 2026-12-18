import type { Exercise } from '../../content/types'
import type { Notation } from '../../storage/schema'
import { ChoiceView } from './ChoiceView'
import { MatchView } from './MatchView'
import { OrderView } from './OrderView'

/** Affiche n'importe quel exercice. `onContinue` reçoit le nombre d'erreurs avant la bonne réponse. */
export function ExerciseView({
  exercise,
  notation,
  step,
  onContinue,
}: {
  exercise: Exercise
  notation: Notation
  step: number
  onContinue: (fails: number) => void
}) {
  const common = { notation, step, onContinue }
  switch (exercise.type) {
    case 'choice':
      return <ChoiceView ex={exercise} {...common} />
    case 'match':
      return <MatchView ex={exercise} {...common} />
    case 'order':
      return <OrderView ex={exercise} {...common} />
  }
}
