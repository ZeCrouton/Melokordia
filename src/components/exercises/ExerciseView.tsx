import type { Exercise } from '../../content/types'
import type { Notation } from '../../storage/schema'
import { ChoiceView } from './ChoiceView'
import { MatchView } from './MatchView'
import { ChordPlaceView } from './ChordPlaceView'
import { FretView } from './FretView'
import { OrderView } from './OrderView'
import { PartView } from './PartView'
import { StrumView } from './StrumView'

/** Affiche n'importe quel exercice. `onContinue` reçoit le nombre d'erreurs avant la bonne réponse. */
export function ExerciseView({
  exercise,
  notation,
  leftHanded,
  step,
  fromMemory,
  onContinue,
}: {
  exercise: Exercise
  notation: Notation
  leftHanded: boolean
  step: number
  /** En série : la réponse n'est pas affichée d'avance. */
  fromMemory?: boolean
  onContinue: (fails: number) => void
}) {
  const common = { notation, step, onContinue }
  const hand = { ...common, leftHanded }
  switch (exercise.type) {
    case 'choice':
      return <ChoiceView ex={exercise} {...hand} />
    case 'match':
      return <MatchView ex={exercise} {...common} />
    case 'order':
      return <OrderView ex={exercise} {...common} />
    case 'fret':
      return <FretView ex={exercise} {...hand} />
    case 'chord':
      return <ChordPlaceView ex={exercise} {...hand} fromMemory={fromMemory} />
    case 'part':
      return <PartView ex={exercise} {...common} />
    case 'strum':
      return <StrumView ex={exercise} {...common} fromMemory={fromMemory} />
  }
}
